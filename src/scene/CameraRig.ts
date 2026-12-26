import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { CameraPresetConfig } from '../model/types';

interface CamTransition {
  startTime: number;
  duration: number;
  fromPos: THREE.Vector3;
  toPos: THREE.Vector3;
  fromTarget: THREE.Vector3;
  toTarget: THREE.Vector3;
}

/**
 * 相机与手势控制：
 * - 单指拖动仅旋转视角，绝不扯动四肢；
 * - 双指仅缩放 3D 镜头，并拦截 iOS Safari gesturestart/change/end 与长按菜单，防止网页本身缩放。
 */
export class CameraRig {
  public readonly controls: OrbitControls;
  private transition: CamTransition | null = null;
  private cleanupFns: Array<() => void> = [];
  private userManualOverride = false;

  constructor(
    private readonly camera: THREE.PerspectiveCamera,
    private readonly domElement: HTMLCanvasElement,
    initialPreset: CameraPresetConfig,
  ) {
    this.camera.position.set(
      initialPreset.position.x,
      initialPreset.position.y,
      initialPreset.position.z,
    );

    this.controls = new OrbitControls(this.camera, this.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = false;
    this.controls.rotateSpeed = 0.85;
    this.controls.zoomSpeed = 0.9;
    this.controls.minDistance = 0.95;
    this.controls.maxDistance = 5.2;
    this.controls.maxPolarAngle = Math.PI * 0.488;
    this.controls.minPolarAngle = 0.08;
    this.controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_ROTATE,
    };
    this.controls.target.set(
      initialPreset.target.x,
      initialPreset.target.y,
      initialPreset.target.z,
    );
    this.controls.update();

    this.bindGestureGuards();
  }

  private bindGestureGuards(): void {
    const prevent = (e: Event) => {
      e.preventDefault();
    };
    // iOS Safari 原生双指缩放网页事件拦截
    const events = ['gesturestart', 'gesturechange', 'gestureend', 'contextmenu'];
    for (const evt of events) {
      this.domElement.addEventListener(evt, prevent, { passive: false });
      this.cleanupFns.push(() => this.domElement.removeEventListener(evt, prevent));
    }
    // 当用户开始手动转视角时，立即取消预设平滑插值并标记手动接管，绝不抢镜头
    const onStart = () => {
      this.transition = null;
      this.userManualOverride = true;
    };
    this.controls.addEventListener('start', onStart);
    this.cleanupFns.push(() => this.controls.removeEventListener('start', onStart));
  }

  goToPreset(preset: CameraPresetConfig, durationMs = 360): void {
    this.userManualOverride = false;
    this.transition = {
      startTime: performance.now(),
      duration: durationMs,
      fromPos: this.camera.position.clone(),
      toPos: new THREE.Vector3(preset.position.x, preset.position.y, preset.position.z),
      fromTarget: this.controls.target.clone(),
      toTarget: new THREE.Vector3(preset.target.x, preset.target.y, preset.target.z),
    };
  }

  /** 仅在用户未手动接管镜头时，平滑上下平移观察点（保持当前水平旋转角与缩放距离） */
  softTrackTargetY(desiredY: number, lerpAlpha = 0.14): void {
    if (this.userManualOverride || this.transition) return;
    const dy = (desiredY - this.controls.target.y) * lerpAlpha;
    if (Math.abs(dy) < 0.0008) return;
    this.controls.target.y += dy;
    this.camera.position.y += dy;
  }

  /** 一键视角居中：平移相机与目标点到两人中心，不改变旋转习惯 */
  recenterOnPoint(target: { x: number; y: number; z: number }, durationMs = 320): void {
    this.userManualOverride = false;
    const toTarget = new THREE.Vector3(target.x, target.y, target.z);
    const shift = toTarget.clone().sub(this.controls.target);
    this.transition = {
      startTime: performance.now(),
      duration: durationMs,
      fromPos: this.camera.position.clone(),
      toPos: this.camera.position.clone().add(shift),
      fromTarget: this.controls.target.clone(),
      toTarget,
    };
  }

  update(now: number): void {
    if (this.transition) {
      const t = Math.min(1, (now - this.transition.startTime) / this.transition.duration);
      const ease = 1 - Math.pow(1 - t, 3);
      this.camera.position.lerpVectors(this.transition.fromPos, this.transition.toPos, ease);
      this.controls.target.lerpVectors(this.transition.fromTarget, this.transition.toTarget, ease);
      if (t >= 1) this.transition = null;
    }
    this.controls.update();
  }

  dispose(): void {
    for (const fn of this.cleanupFns) fn();
    this.cleanupFns = [];
    this.controls.dispose();
  }
}
