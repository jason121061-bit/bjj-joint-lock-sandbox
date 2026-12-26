import * as THREE from 'three';
import { Mannequin } from '../body/Mannequin';
import type { CameraPresetConfig, JointAngles } from '../model/types';
import { CameraRig } from './CameraRig';

/**
 * Three.js 3D 舞台：
 * - 柔和主光 + 半球环境光 + 轮廓背光 + 真实柔和阴影
 * - 浅灰柔术垫面与细腻网格（y = 0）
 * - 像素比上限 2，兼顾清晰度与中端手机顺滑度
 */
export class Stage3D {
  public readonly mannequin = new Mannequin();
  private readonly scene = new THREE.Scene();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly cameraRig: CameraRig;
  private readonly resizeObserver: ResizeObserver;
  private rafId = 0;

  constructor(private readonly container: HTMLElement, initialCamera: CameraPresetConfig) {
    this.scene.background = new THREE.Color(0xeef2f6);
    this.scene.fog = new THREE.Fog(0xeef2f6, 5.2, 11.5);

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
    this.renderer.toneMappingExposure = 1.04;

    const canvas = this.renderer.domElement;
    canvas.className = 'stage-canvas';
    canvas.setAttribute('aria-label', '3D 柔术受技者人偶视角区域');
    this.container.appendChild(canvas);

    this.setupLights();
    this.setupFloor();
    this.scene.add(this.mannequin.root);

    this.cameraRig = new CameraRig(this.camera, canvas, initialCamera);

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);
    this.handleResize();

    this.startLoop();
  }

  private setupLights(): void {
    // 环境补光：让深石板灰后背和深炭灰球铰保持细腻层次，不死黑
    const hemi = new THREE.HemisphereLight(0xffffff, 0x9aa9b8, 0.92);
    hemi.position.set(0, 4, 0);
    this.scene.add(hemi);

    // 柔和暖白主光：产生清晰的体积感与真实地面阴影
    const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.38);
    keyLight.position.set(-2.2, 4.4, 2.8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.8;
    keyLight.shadow.camera.far = 11;
    const d = 1.85;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0006;
    keyLight.shadow.normalBias = 0.02;
    this.scene.add(keyLight);

    // 后侧冷白轮廓补光：分离深色后背与浅灰背景
    const rimLight = new THREE.DirectionalLight(0xdceaff, 0.55);
    rimLight.position.set(2.4, 2.2, -2.6);
    this.scene.add(rimLight);
  }

  private setupFloor(): void {
    // 柔术垫实体圆面（接收真实投影阴影）
    const matGeo = new THREE.CircleGeometry(3.2, 64);
    const matMesh = new THREE.Mesh(
      matGeo,
      new THREE.MeshStandardMaterial({
        color: 0xe3e9f0,
        roughness: 0.92,
        metalness: 0.0,
      }),
    );
    matMesh.rotation.x = -Math.PI / 2;
    matMesh.position.y = 0;
    matMesh.receiveShadow = true;
    this.scene.add(matMesh);

    // 细腻地面参考网格（不喧宾夺主）
    const grid = new THREE.GridHelper(4.8, 16, 0xb8c5d4, 0xcfd9e4);
    grid.position.y = 0.001;
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    for (const m of gridMats) {
      m.transparent = true;
      m.opacity = 0.58;
    }
    this.scene.add(grid);
  }

  setPose(pose: JointAngles): void {
    this.mannequin.applyPose(pose);
  }

  moveCamera(preset: CameraPresetConfig): void {
    this.cameraRig.goToPreset(preset, 360);
  }

  /** 动态特写到当前右肘/前臂/大拇指，不管躺姿还是坐姿都稳稳居中 */
  focusRightArm(): void {
    const target = this.mannequin.getRightArmFocusTarget();
    this.cameraRig.goToPreset(
      {
        position: { x: target.x - 0.62, y: target.y + 0.36, z: target.z + 0.72 },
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
    this.resizeObserver.disconnect();
    this.cameraRig.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
