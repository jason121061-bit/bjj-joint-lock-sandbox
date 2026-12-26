import * as THREE from 'three';
import { AnatomyOverlay } from '../body/AnatomyOverlay';
import { Mannequin } from '../body/Mannequin';
import type { CameraPresetConfig, JointAngles, MechanicsOutput } from '../model/types';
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
  ctx.font = 'bold 46px "PingFang SC", "Microsoft YaHei", sans-serif';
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
 * Three.js 3D 高对比舞台：
 * - 深岩灰实体柔术垫面（#232B38）衬托实体分段人偶
 * - 四边直接印有「头侧 / 脚侧 / 右肢侧（受攻） / 左肢侧」，转视角永不迷失方向
 * - 支持纯轻点支点垫块塞入/拔出（拖动绝不误触，只转视角）
 */
export class Stage3D {
  public readonly mannequin = new Mannequin();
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
    this.scene.fog = new THREE.Fog(0x1b222e, 5.5, 13.0);

    const rect = this.container.getBoundingClientRect();
    const width = Math.max(200, rect.width);
    const height = Math.max(200, rect.height);

    this.camera = new THREE.PerspectiveCamera(36, width / height, 0.08, 30);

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
    this.scene.add(this.mannequin.root);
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
      if (!this.pointerDownPos || !this.onTapFulcrum) return;
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      const dt = performance.now() - this.pointerDownPos.t;
      this.pointerDownPos = null;
      // 仅纯轻点（位移 <8px、时长 <350ms）才触发支点开关，绝不干扰单指旋转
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
    const hemi = new THREE.HemisphereLight(0xf8fbff, 0x2b3648, 0.95);
    hemi.position.set(0, 5, 0);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.48);
    keyLight.position.set(-2.4, 4.6, 2.6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.8;
    keyLight.shadow.camera.far = 12;
    const d = 2.0;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcde2ff, 0.65);
    rimLight.position.set(2.8, 2.6, -2.8);
    this.scene.add(rimLight);
  }

  private setupFloor(): void {
    // 深岩灰高对比柔术垫面
    const matMesh = new THREE.Mesh(
      new THREE.CircleGeometry(3.2, 64),
      new THREE.MeshStandardMaterial({
        color: 0x232b38,
        roughness: 0.90,
        metalness: 0.02,
      }),
    );
    matMesh.rotation.x = -Math.PI / 2;
    matMesh.receiveShadow = true;
    this.scene.add(matMesh);

    // 清晰细网格
    const grid = new THREE.GridHelper(4.2, 14, 0x45546c, 0x323d50);
    grid.position.y = 0.001;
    this.scene.add(grid);

    // 地面四边清晰空间方位路标（旋转镜头永不迷失方向，且默认斜视全部入镜）
    const headLbl = createFloorLabelMesh('▲ 头侧', '#e2e8f0');
    headLbl.position.set(0, 0.004, -0.98);
    const footLbl = createFloorLabelMesh('▼ 脚侧', '#e2e8f0');
    footLbl.position.set(0, 0.004, 1.04);
    const rightLbl = createFloorLabelMesh('◀ 右肢侧（受攻）', '#cbd5e1');
    rightLbl.position.set(-0.98, 0.004, 0.02);
    rightLbl.rotation.z = Math.PI / 2;
    const leftLbl = createFloorLabelMesh('左肢侧 ▶', '#60a5fa');
    leftLbl.position.set(0.98, 0.004, 0.02);
    leftLbl.rotation.z = -Math.PI / 2;
    this.scene.add(headLbl, footLbl, rightLbl, leftLbl);
  }

  updateSceneState(
    pose: JointAngles,
    enabledFulcrums: ReadonlySet<string>,
    sliderValues: Record<string, number>,
    mech: MechanicsOutput,
  ): void {
    this.mannequin.applyPose(pose);
    const lm = this.mannequin.getLandmarks();
    this.anatomy.update(lm, mech.jointStress);
    this.fulcrums.update(lm, enabledFulcrums, sliderValues, mech);
  }

  moveCamera(preset: CameraPresetConfig): void {
    this.cameraRig.goToPreset(preset, 360);
  }

  focusRightArm(): void {
    const target = this.mannequin.getRightArmFocusTarget();
    this.cameraRig.goToPreset(
      {
        position: { x: target.x - 0.72, y: target.y + 0.34, z: target.z + 0.78 },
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
