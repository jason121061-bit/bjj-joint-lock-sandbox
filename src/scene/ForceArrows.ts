import * as THREE from 'three';
import type { ForceArrowSpec } from '../model/types';

const UP = new THREE.Vector3(0, 1, 0);
const POOL_SIZE = 8;

interface ArrowItem {
  root: THREE.Group;
  shaft: THREE.Mesh;
  cone: THREE.Mesh;
  dot: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
}

/**
 * 3D 受力方向箭头渲染池：
 * - 零运行时 GC 分配，最多同时复用 8 根高对比立体箭头（锚点球 + 箭杆 + 锥头）
 * - 无悬浮大段文字，避免遮挡肢体接触关系
 */
export class ForceArrows {
  public readonly group = new THREE.Group();
  private readonly items: ArrowItem[] = [];
  private readonly tmpDir = new THREE.Vector3();

  constructor() {
    const shaftGeo = new THREE.CylinderGeometry(0.013, 0.013, 1, 14);
    const coneGeo = new THREE.ConeGeometry(0.036, 0.095, 16);
    const dotGeo = new THREE.SphereGeometry(0.022, 12, 10);

    for (let i = 0; i < POOL_SIZE; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.42,
        roughness: 0.35,
        metalness: 0.08,
        transparent: false,
        opacity: 1,
      });
      const root = new THREE.Group();
      root.visible = false;

      const dot = new THREE.Mesh(dotGeo, mat);
      const shaft = new THREE.Mesh(shaftGeo, mat);
      const cone = new THREE.Mesh(coneGeo, mat);
      dot.castShadow = false;
      shaft.castShadow = false;
      cone.castShadow = false;

      root.add(dot, shaft, cone);
      this.group.add(root);
      this.items.push({ root, shaft, cone, dot, mat });
    }
  }

  update(specs: ReadonlyArray<ForceArrowSpec>): void {
    const count = Math.min(POOL_SIZE, specs.length);
    for (let i = 0; i < POOL_SIZE; i++) {
      const item = this.items[i];
      if (i >= count) {
        item.root.visible = false;
        continue;
      }

      const spec = specs[i];
      this.tmpDir.set(spec.dir.x, spec.dir.y, spec.dir.z);
      const dLen = this.tmpDir.length();
      const totalLen = Math.max(0.14, spec.length ?? 0.34);
      if (dLen < 1e-4 || !Number.isFinite(spec.origin.x) || !Number.isFinite(spec.origin.y) || !Number.isFinite(spec.origin.z)) {
        item.root.visible = false;
        continue;
      }
      this.tmpDir.multiplyScalar(1 / dLen);

      const coneLen = 0.095;
      const shaftLen = Math.max(0.05, totalLen - coneLen);
      const colorHex = spec.colorHex ?? 0xf59e0b;

      item.mat.color.setHex(colorHex);
      item.mat.emissive.setHex(colorHex);
      item.shaft.scale.set(1, shaftLen, 1);
      item.shaft.position.set(0, shaftLen * 0.5, 0);
      item.cone.position.set(0, shaftLen + coneLen * 0.5, 0);
      item.dot.position.set(0, 0, 0);

      item.root.position.set(spec.origin.x, spec.origin.y, spec.origin.z);
      item.root.quaternion.setFromUnitVectors(UP, this.tmpDir);
      item.root.visible = true;
    }
  }

  clear(): void {
    for (const item of this.items) item.root.visible = false;
  }
}
