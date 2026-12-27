import * as THREE from 'three';
import type { Mannequin } from '../body/Mannequin';
import {
  DEBUG_CAPSULE_KEYS,
  detectDebugCapsuleOverlaps,
  extractBodyCapsules,
  type DebugCapsuleKey,
  type DebugOverlapReport,
} from '../model/collision';

const UP_Y = new THREE.Vector3(0, 1, 0);
const COLOR_DEFENDER_CLEAR = 0x22d3ee; // 青蓝（无穿透）
const COLOR_ATTACKER_CLEAR = 0x34d399; // 翡翠绿（无穿透）
const COLOR_OVERLAP = 0xff2d2d;        // 亮红（发生穿透/重叠）

interface CapsuleRig {
  group: THREE.Group;
  cyl: THREE.Mesh;
  capA: THREE.Mesh;
  capB: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
}

function emptyReport(): DebugOverlapReport {
  return {
    overlapCount: 0,
    maxPenetration: 0,
    overlappingDefender: new Set<DebugCapsuleKey>(),
    overlappingAttacker: new Set<DebugCapsuleKey>(),
    pairs: [],
  };
}

/**
 * 胶囊防穿模线框调试叠加层：
 * 可视化双人胸腔（torso）、骨盆（pelvis）、左右大腿（thighR/L）、左右小腿（shinR/L）的精确碰撞胶囊，
 * 任意胶囊发生跨角色重叠（dist < r1 + r2）即实时染红高亮。
 */
export class CapsuleDebugOverlay {
  public readonly group = new THREE.Group();
  private readonly cylGeo = new THREE.CylinderGeometry(1, 1, 1, 12, 1, true);
  private readonly sphGeo = new THREE.SphereGeometry(1, 10, 6);
  private readonly defenderRigs: Record<DebugCapsuleKey, CapsuleRig>;
  private readonly attackerRigs: Record<DebugCapsuleKey, CapsuleRig>;
  private readonly tmpMid = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();

  constructor() {
    this.group.visible = false;
    this.group.name = 'capsule_debug_overlay';

    const makeRig = (clearColor: number): CapsuleRig => {
      const mat = new THREE.MeshBasicMaterial({
        color: clearColor,
        wireframe: true,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      });
      const g = new THREE.Group();
      const cyl = new THREE.Mesh(this.cylGeo, mat);
      const capA = new THREE.Mesh(this.sphGeo, mat);
      const capB = new THREE.Mesh(this.sphGeo, mat);
      cyl.frustumCulled = false;
      capA.frustumCulled = false;
      capB.frustumCulled = false;
      g.add(cyl, capA, capB);
      this.group.add(g);
      return { group: g, cyl, capA, capB, mat };
    };

    const dRigs = {} as Record<DebugCapsuleKey, CapsuleRig>;
    const aRigs = {} as Record<DebugCapsuleKey, CapsuleRig>;
    for (const key of DEBUG_CAPSULE_KEYS) {
      dRigs[key] = makeRig(COLOR_DEFENDER_CLEAR);
      aRigs[key] = makeRig(COLOR_ATTACKER_CLEAR);
    }
    this.defenderRigs = dRigs;
    this.attackerRigs = aRigs;
  }

  private placeRig(
    rig: CapsuleRig,
    a: THREE.Vector3,
    b: THREE.Vector3,
    r: number,
    isOverlap: boolean,
    clearColor: number,
  ): void {
    this.tmpMid.copy(a).add(b).multiplyScalar(0.5);
    this.tmpDir.copy(b).sub(a);
    const len = this.tmpDir.length();

    rig.group.position.copy(this.tmpMid);
    if (len > 1e-4) {
      this.tmpDir.multiplyScalar(1 / len);
      rig.group.quaternion.setFromUnitVectors(UP_Y, this.tmpDir);
      rig.cyl.visible = true;
      rig.cyl.scale.set(r, len, r);
      rig.capA.position.set(0, -len * 0.5, 0);
      rig.capB.position.set(0, len * 0.5, 0);
    } else {
      rig.group.quaternion.identity();
      rig.cyl.visible = false;
      rig.capA.position.set(0, 0, 0);
      rig.capB.position.set(0, 0, 0);
    }
    rig.capA.scale.setScalar(r);
    rig.capB.scale.setScalar(r);

    rig.mat.color.setHex(isOverlap ? COLOR_OVERLAP : clearColor);
    rig.mat.opacity = isOverlap ? 0.92 : 0.42;
  }

  update(defender: Mannequin, attacker: Mannequin, showAttacker: boolean): DebugOverlapReport {
    if (!showAttacker) {
      if (this.group.visible) {
        const dc = extractBodyCapsules(defender);
        for (const key of DEBUG_CAPSULE_KEYS) {
          this.placeRig(this.defenderRigs[key], dc[key].a, dc[key].b, dc[key].r, false, COLOR_DEFENDER_CLEAR);
          this.attackerRigs[key].group.visible = false;
        }
      }
      return emptyReport();
    }

    const report = detectDebugCapsuleOverlaps(defender, attacker);
    if (!this.group.visible) return report;

    const dc = extractBodyCapsules(defender);
    const ac = extractBodyCapsules(attacker);

    for (const key of DEBUG_CAPSULE_KEYS) {
      const dHit = report.overlappingDefender.has(key);
      const aHit = report.overlappingAttacker.has(key);
      this.defenderRigs[key].group.visible = true;
      this.attackerRigs[key].group.visible = true;
      this.placeRig(this.defenderRigs[key], dc[key].a, dc[key].b, dc[key].r, dHit, COLOR_DEFENDER_CLEAR);
      this.placeRig(this.attackerRigs[key], ac[key].a, ac[key].b, ac[key].r, aHit, COLOR_ATTACKER_CLEAR);
    }
    return report;
  }
}
