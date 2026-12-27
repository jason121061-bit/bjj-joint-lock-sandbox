import * as THREE from 'three';
import { AnatomyOverlay } from '../body/AnatomyOverlay';
import { ATTACKER_PALETTE, DEFENDER_PALETTE, Mannequin, toWorldLandmarks } from '../body/Mannequin';
import {
  resolveCoreTorsoCollisions,
  resolveDualCollisions,
  resolveFinalCapsulePushOut,
  type DebugOverlapReport,
} from '../model/collision';
import type { BlendedMannequinFrame, FighterProfile } from '../engine/tacticalTypes';
import type {
  ActiveLimbsConfig,
  AnatomyLayerState,
  BiArticularMuscleId,
  BodyParams,
  CameraPresetConfig,
  CollisionMode,
  DualScenePose,
  EscapeProgress,
  ForceArrowSpec,
  MechanicsOutput,
  ScenarioConfig,
} from '../model/types';
import { CameraRig } from './CameraRig';
import { CapsuleDebugOverlay } from './CapsuleDebugOverlay';
import { ForceArrows } from './ForceArrows';
import { FulcrumPads } from './FulcrumPads';

function createFloorLabelMesh(text: string, color: string): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 112;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.roundRect(16, 12, 480, 88, 18);
  ctx.fill();
  ctx.fillStyle = color;
  ctx.font = 'bold 44px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 56);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.21),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true }),
  );
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

/**
 * Three.js 战术解剖双实体舞台：
 * - defender：亮雾面珊瑚橙 / 白（我方/受技者）
 * - attacker：冷静雾面天蓝 / 深灰（对手/施技者）
 * - 双侧强 Rim Light + 均匀轮廓描边 + 3D 受力方向箭头 + 单一 rAF 帧驱动
 */
export class Stage3D {
  public readonly defender = new Mannequin(DEFENDER_PALETTE);
  public readonly attacker = new Mannequin(ATTACKER_PALETTE);
  public readonly anatomy = new AnatomyOverlay();
  public readonly fulcrums = new FulcrumPads();
  public readonly forceArrows = new ForceArrows();
  public readonly capsuleDebug = new CapsuleDebugOverlay();

  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly cameraRig: CameraRig;
  private readonly resizeObserver: ResizeObserver;
  private rafId = 0;
  private frameDriver: ((now: number) => void) | null = null;
  private onTapFulcrum: ((id: string) => void) | null = null;
  private onDebugReportChange: ((report: DebugOverlapReport, visible: boolean) => void) | null = null;
  private lastOverlapReport: DebugOverlapReport | null = null;
  private pointerDownPos: { x: number; y: number; t: number } | null = null;
  private cleanupTapListeners: Array<() => void> = [];

  constructor(private readonly container: HTMLElement, initialCamera: CameraPresetConfig) {
    this.scene.background = new THREE.Color(0x161c26);
    this.scene.fog = new THREE.Fog(0x161c26, 6.2, 14.5);

    const rect = this.container.getBoundingClientRect();
    const width = Math.max(200, rect.width);
    const height = Math.max(200, rect.height);

    this.camera = new THREE.PerspectiveCamera(37, width / height, 0.08, 30);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height, false);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;

    const canvas = this.renderer.domElement;
    canvas.className = 'stage-canvas';
    canvas.setAttribute('aria-label', '3D 柔术关节锁舞台区域');
    this.container.appendChild(canvas);

    this.setupLights();
    this.setupFloor();
    this.scene.add(this.defender.root);
    this.scene.add(this.attacker.root);
    this.scene.add(this.anatomy.group);
    this.scene.add(this.fulcrums.group);
    this.scene.add(this.forceArrows.group);
    this.scene.add(this.capsuleDebug.group);

    this.cameraRig = new CameraRig(this.camera, canvas, initialCamera);
    this.setupTapHandler(canvas);

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);
    this.handleResize();

    this.startLoop();
  }

  /** 注册单一 requestAnimationFrame 帧驱动回调（在相机更新和渲染前同步驱动骨骼/IK/滑块） */
  setFrameDriver(fn: ((now: number) => void) | null): void {
    this.frameDriver = fn;
  }

  setOnTapFulcrum(fn: (id: string) => void): void {
    this.onTapFulcrum = fn;
  }

  setOnDebugReportChange(fn: ((report: DebugOverlapReport, visible: boolean) => void) | null): void {
    this.onDebugReportChange = fn;
  }

  setCapsuleDebugVisible(visible: boolean): void {
    this.capsuleDebug.group.visible = visible;
    this.lastOverlapReport = this.capsuleDebug.update(this.defender, this.attacker, this.attacker.root.visible);
    if (this.onDebugReportChange) {
      this.onDebugReportChange(this.lastOverlapReport, visible);
    }
  }

  isCapsuleDebugVisible(): boolean {
    return this.capsuleDebug.group.visible;
  }

  getLastDebugOverlapReport(): DebugOverlapReport | null {
    return this.lastOverlapReport;
  }

  private setupTapHandler(canvas: HTMLCanvasElement): void {
    const onDown = (e: PointerEvent) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY, t: performance.now() };
    };
    const onUp = (e: PointerEvent) => {
      if (!this.pointerDownPos || !this.onTapFulcrum || !this.fulcrums.group.visible) return;
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      const dt = performance.now() - this.pointerDownPos.t;
      this.pointerDownPos = null;
      if (Math.hypot(dx, dy) < 8 && dt < 350) {
        const hitId = this.fulcrums.pick(e.clientX, e.clientY, this.camera, canvas);
        if (hitId) this.onTapFulcrum(hitId);
      }
    };
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointerup', onUp);
    this.cleanupTapListeners.push(
      () => canvas.removeEventListener('pointerdown', onDown),
      () => canvas.removeEventListener('pointerup', onUp),
    );
  }

  private setupLights(): void {
    const hemi = new THREE.HemisphereLight(0xf8fbff, 0x263142, 0.92);
    hemi.position.set(0, 5.5, 0);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.38);
    keyLight.position.set(-2.6, 5.2, 2.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.8;
    keyLight.shadow.camera.far = 14;
    const d = 2.6;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    this.scene.add(keyLight);

    // 强化双侧轮廓 Rim Light，贴身缠斗时清晰勾勒双人边缘
    const rimLightCool = new THREE.DirectionalLight(0x93c5fd, 1.25);
    rimLightCool.position.set(3.2, 2.6, -3.2);
    this.scene.add(rimLightCool);

    const rimLightWarm = new THREE.DirectionalLight(0xffedd5, 0.95);
    rimLightWarm.position.set(-3.2, 2.2, -2.6);
    this.scene.add(rimLightWarm);
  }

  private setupFloor(): void {
    const matMesh = new THREE.Mesh(
      new THREE.CircleGeometry(3.6, 64),
      new THREE.MeshStandardMaterial({
        color: 0x202734,
        roughness: 0.92,
        metalness: 0.02,
      }),
    );
    matMesh.rotation.x = -Math.PI / 2;
    matMesh.receiveShadow = true;
    this.scene.add(matMesh);

    const grid = new THREE.GridHelper(4.8, 16, 0x3f4e66, 0x2c3648);
    grid.position.y = 0.001;
    this.scene.add(grid);

    const headLbl = createFloorLabelMesh('▲ 北 / 头侧', '#e2e8f0');
    headLbl.position.set(0, 0.004, -1.16);
    const footLbl = createFloorLabelMesh('▼ 南 / 脚侧', '#e2e8f0');
    footLbl.position.set(0, 0.004, 1.18);
    const rightLbl = createFloorLabelMesh('◀ 我方右肢(橙)', '#fb923c');
    rightLbl.position.set(-1.12, 0.004, 0.02);
    rightLbl.rotation.z = Math.PI / 2;
    const leftLbl = createFloorLabelMesh('我方左肢(白) ▶', '#f1f5f9');
    leftLbl.position.set(1.12, 0.004, 0.02);
    leftLbl.rotation.z = -Math.PI / 2;
    this.scene.add(headLbl, footLbl, rightLbl, leftLbl);
  }

  /**
   * 实战推演关键帧渲染管线：
   * 1. 体型变形 → 2. 四元数帧 → 3. 核心躯干/骨盆胶囊防穿模 → 4. postIK
   * 5. 大腿胶囊防穿模推出 + 轻量复检躯干防穿模 → 6. 垫面钳位
   * 7. activeLimbs 发光高亮 → 8. 3D 受力方向箭头
   */
  updateAnimatedFrame(
    defFrame: BlendedMannequinFrame,
    atkFrame: BlendedMannequinFrame,
    userProfile: FighterProfile,
    opponentProfile: FighterProfile,
    collisionMode: CollisionMode,
    postIK: ((d: Mannequin, a: Mannequin, t: number, u: FighterProfile, o: FighterProfile) => void) | undefined,
    postIKT: number,
    showAttacker: boolean,
    cameraTargetY?: number,
    activeLimbs?: ActiveLimbsConfig,
    computeForceArrows?: (d: Mannequin, a: Mannequin) => ForceArrowSpec[],
  ): void {
    this.fulcrums.group.visible = false;
    this.anatomy.group.visible = false;

    this.defender.setBodyProfile(userProfile);
    this.attacker.setBodyProfile(opponentProfile);

    this.defender.applyBlendedFrame(defFrame);
    this.attacker.applyBlendedFrame(atkFrame);
    this.attacker.root.visible = showAttacker;

    if (showAttacker) {
      resolveCoreTorsoCollisions(this.defender, this.attacker, collisionMode, 0.008);
    }

    if (postIK && showAttacker) {
      postIK(this.defender, this.attacker, postIKT, userProfile, opponentProfile);
    }

    if (showAttacker) {
      resolveFinalCapsulePushOut(this.defender, this.attacker, collisionMode);
    } else {
      this.defender.clampToMat(0.002);
    }

    this.lastOverlapReport = this.capsuleDebug.update(this.defender, this.attacker, showAttacker);
    if (this.onDebugReportChange) {
      this.onDebugReportChange(this.lastOverlapReport, this.capsuleDebug.group.visible);
    }

    const intensity = activeLimbs?.intensity ?? 0.55;
    this.defender.setActiveLimbs(activeLimbs?.defender ?? [], intensity);
    this.attacker.setActiveLimbs(showAttacker ? (activeLimbs?.attacker ?? []) : [], intensity);

    if (computeForceArrows && showAttacker) {
      this.forceArrows.update(computeForceArrows(this.defender, this.attacker));
    } else {
      this.forceArrows.clear();
    }

    if (typeof cameraTargetY === 'number' && Number.isFinite(cameraTargetY)) {
      this.cameraRig.softTrackTargetY(cameraTargetY, 0.14);
    }
  }

  recenterOnMannequins(): void {
    const defChest = this.defender.getLandmarks().chest;
    if (this.attacker.root.visible) {
      const atkChest = this.attacker.getLandmarks().chest;
      this.cameraRig.recenterOnPoint({
        x: (defChest.x + atkChest.x) * 0.5,
        y: Math.max(0.24, (defChest.y + atkChest.y) * 0.5),
        z: (defChest.z + atkChest.z) * 0.5,
      });
    } else {
      this.cameraRig.recenterOnPoint({ x: defChest.x, y: Math.max(0.24, defChest.y), z: defChest.z });
    }
  }

  updateSceneState(
    sc: ScenarioConfig,
    dualPose: DualScenePose,
    enabledFulcrums: ReadonlySet<string>,
    sliderValues: Record<string, number>,
    mech: MechanicsOutput,
    body: BodyParams,
    showAttacker: boolean,
    layers: AnatomyLayerState,
    focusedMuscle: BiArticularMuscleId | null,
    escapeProgress: EscapeProgress | null,
  ): void {
    this.fulcrums.group.visible = true;
    this.anatomy.group.visible = true;

    this.defender.setBodyWeight(body.defenderKg);
    this.attacker.setBodyWeight(body.attackerKg);

    this.defender.applyPlacement(dualPose.defender);
    this.attacker.applyPlacement(dualPose.attacker);
    this.attacker.root.visible = showAttacker;

    if (sc.applyPostPoseIK) {
      sc.applyPostPoseIK(
        this.defender,
        this.attacker,
        sliderValues,
        enabledFulcrums,
        body,
        escapeProgress,
      );
    }

    if (showAttacker) {
      resolveDualCollisions(this.defender, this.attacker, sc.collisionMode ?? 'joint_lock');
    } else {
      this.defender.clampToMat(0.002);
    }

    this.lastOverlapReport = this.capsuleDebug.update(this.defender, this.attacker, showAttacker);
    if (this.onDebugReportChange) {
      this.onDebugReportChange(this.lastOverlapReport, this.capsuleDebug.group.visible);
    }

    const glowStrength = Math.min(1, 0.35 + mech.jointStress * 0.65);
    this.defender.setActiveLimbs(sc.activeLimbs?.defender ?? [], glowStrength);
    this.attacker.setActiveLimbs(showAttacker ? (sc.activeLimbs?.attacker ?? []) : [], glowStrength);

    if (sc.computeForceArrows && showAttacker) {
      this.forceArrows.update(sc.computeForceArrows(this.defender, this.attacker, sliderValues, enabledFulcrums));
    } else {
      this.forceArrows.clear();
    }

    const defLm = this.defender.getLandmarks();
    const atkLm = this.attacker.getLandmarks();
    const defWorld = toWorldLandmarks(defLm);
    const atkWorld = toWorldLandmarks(atkLm);

    this.anatomy.update(defLm, mech.jointStress, sc.targetAnatomy, layers, focusedMuscle);
    const padSpecs = sc.computePadLayout(defWorld, atkWorld, sliderValues);
    const arrowAnchor = sc.escapeArrowAnchor(defWorld);
    this.fulcrums.update(sc.id, padSpecs, enabledFulcrums, showAttacker, arrowAnchor, mech);
  }

  moveCamera(preset: CameraPresetConfig): void {
    this.cameraRig.goToPreset(preset, 360);
  }

  focusScenarioTarget(sc: ScenarioConfig): void {
    const defLm = this.defender.getLandmarks();
    const target = this.anatomy.getFocusTargetForAnatomy(sc.targetAnatomy, defLm);
    this.cameraRig.goToPreset(
      {
        position: { x: target.x - 0.85, y: target.y + 0.42, z: target.z + 0.92 },
        target: { x: target.x, y: target.y, z: target.z },
      },
      360,
    );
  }

  focusMuscle(id: BiArticularMuscleId): void {
    const defLm = this.defender.getLandmarks();
    const target = this.anatomy.getFocusTargetForMuscle(id, defLm);
    this.cameraRig.goToPreset(
      {
        position: { x: target.x - 0.82, y: target.y + 0.36, z: target.z + 0.86 },
        target: { x: target.x, y: target.y, z: target.z },
      },
      360,
    );
  }

  private handleResize(): void {
    const rect = this.container.getBoundingClientRect();
    const width = Math.max(200, Math.floor(rect.width));
    const height = Math.max(200, Math.floor(rect.height));
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  }

  private startLoop(): void {
    const tick = (now: number) => {
      if (this.frameDriver) this.frameDriver(now);
      this.cameraRig.update(now);
      this.renderer.render(this.scene, this.camera);
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  dispose(): void {
    cancelAnimationFrame(this.rafId);
    for (const fn of this.cleanupTapListeners) fn();
    this.resizeObserver.disconnect();
    this.cameraRig.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
