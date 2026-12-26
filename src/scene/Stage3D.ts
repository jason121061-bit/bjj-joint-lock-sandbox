import * as THREE from 'three';
import { AnatomyOverlay } from '../body/AnatomyOverlay';
import { ATTACKER_PALETTE, DEFENDER_PALETTE, Mannequin, toWorldLandmarks } from '../body/Mannequin';
import { resolveCoreTorsoCollisions, resolveDualCollisions } from '../model/collision';
import type { BlendedMannequinFrame, FighterProfile } from '../engine/tacticalTypes';
import type {
  AnatomyLayerState,
  BiArticularMuscleId,
  BodyParams,
  CameraPresetConfig,
  CollisionMode,
  DualScenePose,
  EscapeProgress,
  MechanicsOutput,
  ScenarioConfig,
} from '../model/types';
import { CameraRig } from './CameraRig';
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
 * Three.js 双实体高对比舞台：
 * - defender：象牙白/石板灰 + 蓝左/钢灰右（我方/受技者）
 * - attacker：战术青绿无道服实体人偶（对手/施技者）
 * - 兼容两种模式：
 *   1) 实战推演关键帧动画（updateAnimatedFrame）：插值帧 → 核心躯干防穿模 → postIK → clampToMat
 *   2) 自由调姿沙盒（updateSceneState）：保留原有支点垫块、解剖高亮层与完整交互
 */
export class Stage3D {
  public readonly defender = new Mannequin(DEFENDER_PALETTE);
  public readonly attacker = new Mannequin(ATTACKER_PALETTE);
  public readonly anatomy = new AnatomyOverlay();
  public readonly fulcrums = new FulcrumPads();

  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly cameraRig: CameraRig;
  private readonly resizeObserver: ResizeObserver;
  private rafId = 0;
  private onTapFulcrum: ((id: string) => void) | null = null;
  private pointerDownPos: { x: number; y: number; t: number } | null = null;
  private cleanupTapListeners: Array<() => void> = [];

  constructor(private readonly container: HTMLElement, initialCamera: CameraPresetConfig) {
    this.scene.background = new THREE.Color(0x1b222e);
    this.scene.fog = new THREE.Fog(0x1b222e, 6.2, 14.5);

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
    this.renderer.toneMappingExposure = 1.07;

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

    this.cameraRig = new CameraRig(this.camera, canvas, initialCamera);
    this.setupTapHandler(canvas);

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);
    this.handleResize();

    this.startLoop();
  }

  setOnTapFulcrum(fn: (id: string) => void): void {
    this.onTapFulcrum = fn;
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
    const hemi = new THREE.HemisphereLight(0xf8fbff, 0x2b3648, 0.98);
    hemi.position.set(0, 5.5, 0);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.48);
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

    const rimLight = new THREE.DirectionalLight(0xcde2ff, 0.68);
    rimLight.position.set(3.0, 2.8, -3.0);
    this.scene.add(rimLight);
  }

  private setupFloor(): void {
    const matMesh = new THREE.Mesh(
      new THREE.CircleGeometry(3.6, 64),
      new THREE.MeshStandardMaterial({
        color: 0x232b38,
        roughness: 0.90,
        metalness: 0.02,
      }),
    );
    matMesh.rotation.x = -Math.PI / 2;
    matMesh.receiveShadow = true;
    this.scene.add(matMesh);

    const grid = new THREE.GridHelper(4.8, 16, 0x45546c, 0x323d50);
    grid.position.y = 0.001;
    this.scene.add(grid);

    const headLbl = createFloorLabelMesh('▲ 北 / 头侧', '#e2e8f0');
    headLbl.position.set(0, 0.004, -1.16);
    const footLbl = createFloorLabelMesh('▼ 南 / 脚侧', '#e2e8f0');
    footLbl.position.set(0, 0.004, 1.18);
    const rightLbl = createFloorLabelMesh('◀ 我方右肢侧', '#cbd5e1');
    rightLbl.position.set(-1.12, 0.004, 0.02);
    rightLbl.rotation.z = Math.PI / 2;
    const leftLbl = createFloorLabelMesh('我方左肢侧 ▶', '#60a5fa');
    leftLbl.position.set(1.12, 0.004, 0.02);
    leftLbl.rotation.z = -Math.PI / 2;
    this.scene.add(headLbl, footLbl, rightLbl, leftLbl);
  }

  /**
   * 实战推演关键帧动画渲染管线（严格遵循微调顺序，避免 IK 与碰撞互相抖动）：
   * 1. 应用身高/体重/臂展体型变形
   * 2. 应用四元数 Slerp 插值帧
   * 3. 核心躯干胶囊体防穿模（允许贴身压制接触，不动手臂）
   * 4. 执行步级 postIK（抓腕/压脸/封闭腿锁不飘离）
   * 5. 最终垫面防穿透钳位 clampToMat(0.002)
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
  ): void {
    this.fulcrums.group.visible = false;
    this.anatomy.group.visible = false;

    this.defender.setBodyProfile(userProfile);
    this.attacker.setBodyProfile(opponentProfile);

    this.defender.applyBlendedFrame(defFrame);
    this.attacker.applyBlendedFrame(atkFrame);
    this.attacker.root.visible = showAttacker;

    if (showAttacker) {
      resolveCoreTorsoCollisions(this.defender, this.attacker, collisionMode, 0.016);
    }

    if (postIK && showAttacker) {
      postIK(this.defender, this.attacker, postIKT, userProfile, opponentProfile);
    }

    this.defender.clampToMat(0.002);
    this.attacker.clampToMat(0.002);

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

    // 1. 真实体重体型变形
    this.defender.setBodyWeight(body.defenderKg);
    this.attacker.setBodyWeight(body.attackerKg);

    // 2. 初定位
    this.defender.applyPlacement(dualPose.defender);
    this.attacker.applyPlacement(dualPose.attacker);
    this.attacker.root.visible = showAttacker;

    // 3. 实时双骨 IK（抓腕、扣颈、4字三角锁、支撑脚/膝落地）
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

    // 4. 胶囊体迭代碰撞分离（防双 125kg 互穿及手臂穿大腿）
    if (showAttacker) {
      resolveDualCollisions(this.defender, this.attacker, sc.collisionMode ?? 'joint_lock');
    }

    // 5. 最终垫面防穿透钳位
    this.defender.clampToMat(0.002);
    this.attacker.clampToMat(0.002);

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
