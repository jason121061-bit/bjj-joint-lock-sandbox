import * as THREE from 'three';
import type { AnatomyLayerState, BiArticularMuscleId, TargetAnatomyKind } from '../model/types';
import type { MannequinLandmarks } from './Mannequin';

export interface BiArticularMuscleInfo {
  id: BiArticularMuscleId;
  name: string;
  joints: string;
  originInsertion: string;
  note: string;
}

export const BI_ARTICULAR_MUSCLES: BiArticularMuscleInfo[] = [
  {
    id: 'biceps_r',
    name: '肱二头肌',
    joints: '跨肩 + 肘',
    originInsertion: '肩胛骨盂上结节/喙突 → 桡骨粗隆',
    note: '同时控制屈肘与前臂旋后；十字固压直并旋内时会被提前拉紧。',
  },
  {
    id: 'rectus_femoris_r',
    name: '股直肌',
    joints: '跨髋 + 膝',
    originInsertion: '髂前下棘 → 髌骨及胫骨粗隆',
    note: '髋伸展叠加屈膝时预先绷紧；站姿下潜或骑乘沉髋时影响伸膝发力。',
  },
  {
    id: 'hamstrings_r',
    name: '腘绳肌',
    joints: '跨髋 + 膝',
    originInsertion: '坐骨结节 → 胫骨上端内/外后侧',
    note: '屈髋同时伸膝（如膝十字固）会迅速拉长并限制骨盆活动余量。',
  },
  {
    id: 'gastrocnemius_r',
    name: '腓肠肌',
    joints: '跨膝 + 踝',
    originInsertion: '股骨内外侧髁后方 → 跟骨结节（跟腱）',
    note: '膝伸直时绷紧踝背屈，是腿锁与摔跤蹬地爆发的关键跨双关节肌。',
  },
];

const UP = new THREE.Vector3(0, 1, 0);

function alignCapsuleBetween(
  mesh: THREE.Mesh,
  a: THREE.Vector3,
  b: THREE.Vector3,
  radiusScale = 1,
): void {
  const dir = b.clone().sub(a);
  const len = dir.length();
  if (len < 0.005) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;
  mesh.position.copy(a).lerp(b, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, dir.normalize());
  mesh.scale.set(radiusScale, Math.max(0.15, len / 0.2), radiusScale);
}

/**
 * 第 5 阶段增强解剖层（全部 100% 不透明实体材质，绝不半透明糊成一团）：
 * 1. 目标韧带 / 颈部血管（黄 → 橙 → 红受力高亮）
 * 2. 跨双关节肌肉（肱二头肌 / 股直肌 / 腘绳肌 / 腓肠肌）
 * 3. 筋膜链示意图（明确标为理论模型，使用青琥珀分段链条区别于真实韧带）
 */
export class AnatomyOverlay {
  public readonly group = new THREE.Group();

  private readonly primaryGroup = new THREE.Group();
  private readonly bandA: THREE.Mesh;
  private readonly bandB: THREE.Mesh;
  private readonly primaryMat: THREE.MeshStandardMaterial;

  private readonly muscleGroup = new THREE.Group();
  private readonly muscleMeshes: Record<BiArticularMuscleId, THREE.Mesh>;
  private readonly muscleMat: THREE.MeshStandardMaterial;
  private readonly muscleActiveMat: THREE.MeshStandardMaterial;

  private readonly fasciaGroup = new THREE.Group();
  private readonly fasciaSegs: THREE.Mesh[] = [];

  private readonly cLow = new THREE.Color(0xfde047);
  private readonly cMid = new THREE.Color(0xf97316);
  private readonly cHigh = new THREE.Color(0xdc2626);
  private readonly curColor = new THREE.Color();

  constructor() {
    this.primaryMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0x3b2a00,
      emissiveIntensity: 0.28,
      roughness: 0.34,
      metalness: 0.08,
      transparent: false,
      opacity: 1,
    });
    this.bandA = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.115, 8, 12), this.primaryMat);
    this.bandB = new THREE.Mesh(new THREE.CapsuleGeometry(0.015, 0.105, 8, 12), this.primaryMat);
    this.bandA.castShadow = true;
    this.bandB.castShadow = true;
    this.primaryGroup.add(this.bandA, this.bandB);
    this.group.add(this.primaryGroup);

    // 跨双关节肌肉（基准长度 0.20m，运行时按两端实时缩放对齐）
    this.muscleMat = new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      roughness: 0.42,
      metalness: 0.04,
      transparent: false,
      opacity: 1,
    });
    this.muscleActiveMat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0x9f1239,
      emissiveIntensity: 0.35,
      roughness: 0.34,
      metalness: 0.06,
      transparent: false,
      opacity: 1,
    });
    const mGeo = new THREE.CapsuleGeometry(0.022, 0.156, 8, 14);
    this.muscleMeshes = {
      biceps_r: new THREE.Mesh(mGeo, this.muscleMat),
      rectus_femoris_r: new THREE.Mesh(mGeo, this.muscleMat),
      hamstrings_r: new THREE.Mesh(mGeo, this.muscleMat),
      gastrocnemius_r: new THREE.Mesh(mGeo, this.muscleMat),
    };
    for (const m of Object.values(this.muscleMeshes)) {
      m.castShadow = true;
      this.muscleGroup.add(m);
    }
    this.group.add(this.muscleGroup);

    // 筋膜链（理论模型，琥珀金分段虚链与解剖韧带视觉区分）
    const fasciaMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.42,
      metalness: 0.12,
      transparent: false,
      opacity: 1,
    });
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.20, 10), fasciaMat);
      seg.castShadow = true;
      this.fasciaSegs.push(seg);
      this.fasciaGroup.add(seg);
    }
    this.group.add(this.fasciaGroup);
  }

  update(
    lm: MannequinLandmarks,
    stress: number,
    targetKind: TargetAnatomyKind,
    layers: AnatomyLayerState,
    focusedMuscle: BiArticularMuscleId | null,
  ): void {
    const s = Math.max(0, Math.min(1, stress));

    // 1. 目标受力韧带 / 颈部血管
    if (!layers.primaryTissue || s < 0.08) {
      this.primaryGroup.visible = false;
    } else {
      this.primaryGroup.visible = true;
      if (s < 0.52) {
        this.curColor.copy(this.cLow).lerp(this.cMid, s / 0.52);
      } else {
        this.curColor.copy(this.cMid).lerp(this.cHigh, (s - 0.52) / 0.48);
      }
      this.primaryMat.color.copy(this.curColor);
      this.primaryMat.emissive.copy(this.curColor);
      this.primaryMat.emissiveIntensity = 0.20 + s * 0.45;
      this.placePrimaryBands(lm, s, targetKind);
    }

    // 2. 跨双关节肌肉
    this.muscleGroup.visible = layers.biArticularMuscles;
    if (layers.biArticularMuscles) {
      for (const id of Object.keys(this.muscleMeshes) as BiArticularMuscleId[]) {
        this.muscleMeshes[id].material = focusedMuscle === id ? this.muscleActiveMat : this.muscleMat;
      }
      // 肱二头肌：肩前侧 → 肘窝前桡侧
      const bicepA = lm.shoulderR.clone().add(new THREE.Vector3(0.015, 0.015, 0.062).applyQuaternion(lm.shoulderRQuat));
      const bicepB = lm.elbowR.clone().add(new THREE.Vector3(0.018, -0.025, 0.056).applyQuaternion(lm.elbowRQuat));
      alignCapsuleBetween(this.muscleMeshes.biceps_r, bicepA, bicepB, focusedMuscle === 'biceps_r' ? 1.28 : 1.0);

      // 股直肌：右髋前侧 → 右膝前方
      const rfA = lm.hipR.clone().add(new THREE.Vector3(0, 0.03, 0.072).applyQuaternion(lm.pelvisQuat));
      const rfB = lm.kneeR.clone().add(new THREE.Vector3(0, 0.01, 0.074).applyQuaternion(lm.kneeRQuat));
      alignCapsuleBetween(this.muscleMeshes.rectus_femoris_r, rfA, rfB, focusedMuscle === 'rectus_femoris_r' ? 1.28 : 1.0);

      // 腘绳肌：右坐骨后侧 → 右膝后侧
      const hamA = lm.hipR.clone().add(new THREE.Vector3(0, -0.02, -0.078).applyQuaternion(lm.pelvisQuat));
      const hamB = lm.kneeR.clone().add(new THREE.Vector3(0, -0.02, -0.074).applyQuaternion(lm.kneeRQuat));
      alignCapsuleBetween(this.muscleMeshes.hamstrings_r, hamA, hamB, focusedMuscle === 'hamstrings_r' ? 1.28 : 1.0);

      // 腓肠肌：右膝后方 → 右跟骨
      const gcA = lm.kneeR.clone().add(new THREE.Vector3(0, -0.02, -0.076).applyQuaternion(lm.kneeRQuat));
      const gcB = lm.heelR.clone();
      alignCapsuleBetween(this.muscleMeshes.gastrocnemius_r, gcA, gcB, focusedMuscle === 'gastrocnemius_r' ? 1.28 : 1.0);
    }

    // 3. 筋膜链示意图（后表链：头后 → 脊柱 → 骨盆 → 右膝后 → 右脚跟）
    this.fasciaGroup.visible = layers.fasciaChains;
    if (layers.fasciaChains) {
      const backShift = (v: THREE.Vector3, q: THREE.Quaternion, d: number) =>
        v.clone().add(new THREE.Vector3(0, 0, -d).applyQuaternion(q));
      const pts = [
        backShift(lm.head, lm.neckQuat, 0.11),
        backShift(lm.chest, lm.spineQuat, 0.145),
        backShift(lm.pelvis, lm.pelvisQuat, 0.135),
        backShift(lm.kneeR, lm.kneeRQuat, 0.088),
        lm.heelR.clone(),
      ];
      for (let i = 0; i < 4; i++) {
        alignCapsuleBetween(this.fasciaSegs[i], pts[i], pts[i + 1], 0.9);
      }
    }
  }

  private placePrimaryBands(lm: MannequinLandmarks, s: number, kind: TargetAnatomyKind): void {
    const thick = 1 + s * 0.28;
    const alignDir = (mesh: THREE.Mesh, dir: THREE.Vector3) => {
      const d = dir.lengthSq() > 0.001 ? dir.clone().normalize() : UP;
      mesh.quaternion.setFromUnitVectors(UP, d);
    };

    if (kind === 'elbow_ucl') {
      const dir = lm.forearmDirR.clone().lerp(lm.upperArmDirR.clone().negate(), 0.5);
      alignDir(this.bandA, dir);
      alignDir(this.bandB, dir);
      this.bandA.position.copy(lm.elbowR).add(new THREE.Vector3(0.064, 0.004, 0.010).applyQuaternion(lm.elbowRQuat));
      this.bandB.position.copy(lm.elbowR).add(new THREE.Vector3(0.010, 0.006, 0.062).applyQuaternion(lm.elbowRQuat));
      this.bandA.scale.set(thick, 1, thick);
      this.bandB.scale.set(thick, 1, thick);
      return;
    }

    if (kind === 'knee_acl_mcl') {
      const dir = lm.shinDirR.clone().lerp(lm.thighDirR.clone().negate(), 0.5);
      alignDir(this.bandA, dir);
      alignDir(this.bandB, dir);
      // 内侧副韧带 (MCL) + 前交叉投影带 (ACL)
      this.bandA.position.copy(lm.kneeR).add(new THREE.Vector3(0.072, 0, 0.008).applyQuaternion(lm.kneeRQuat));
      this.bandB.position.copy(lm.kneeR).add(new THREE.Vector3(0.012, 0, 0.074).applyQuaternion(lm.kneeRQuat));
      this.bandA.scale.set(thick, 1.05, thick);
      this.bandB.scale.set(thick, 0.95, thick);
      return;
    }

    if (kind === 'knee_post') {
      const dir = lm.shinDirR.clone().lerp(lm.thighDirR.clone().negate(), 0.5);
      alignDir(this.bandA, dir);
      alignDir(this.bandB, dir);
      this.bandA.position.copy(lm.kneeR).add(new THREE.Vector3(0.036, 0, -0.072).applyQuaternion(lm.kneeRQuat));
      this.bandB.position.copy(lm.kneeR).add(new THREE.Vector3(-0.036, 0, -0.072).applyQuaternion(lm.kneeRQuat));
      this.bandA.scale.set(thick, 1.05, thick);
      this.bandB.scale.set(thick, 1.05, thick);
      return;
    }

    if (kind === 'shoulder_ant' || kind === 'shoulder_post') {
      const zSign = kind === 'shoulder_ant' ? 1 : -1;
      const dir = lm.upperArmDirR;
      alignDir(this.bandA, dir);
      alignDir(this.bandB, new THREE.Vector3(1, 0, 0).applyQuaternion(lm.spineQuat));
      this.bandA.position.copy(lm.shoulderR).add(new THREE.Vector3(-0.018, 0.01, zSign * 0.074).applyQuaternion(lm.spineQuat));
      this.bandB.position.copy(lm.shoulderR).add(new THREE.Vector3(-0.04, 0.046, zSign * 0.056).applyQuaternion(lm.spineQuat));
      this.bandA.scale.set(thick, 0.95, thick);
      this.bandB.scale.set(thick, 0.9, thick);
      return;
    }

    if (kind === 'neck_vascular') {
      // 双侧颈动脉血管高亮（分别位于颈柱左右两侧）
      const neckDir = lm.head.clone().sub(lm.neck);
      alignDir(this.bandA, neckDir);
      alignDir(this.bandB, neckDir);
      this.bandA.position.copy(lm.neck).add(new THREE.Vector3(0.068, 0.062, 0.024).applyQuaternion(lm.neckQuat));
      this.bandB.position.copy(lm.neck).add(new THREE.Vector3(-0.068, 0.062, 0.024).applyQuaternion(lm.neckQuat));
      this.bandA.scale.set(thick * 0.92, 0.85, thick * 0.92);
      this.bandB.scale.set(thick * 0.92, 0.85, thick * 0.92);
      return;
    }

    // core_hip（摔跤破衡 / 压制困人：骨盆重心与前腰核心负荷条）
    const hipDir = lm.chest.clone().sub(lm.pelvis);
    alignDir(this.bandA, hipDir);
    alignDir(this.bandB, hipDir);
    this.bandA.position.copy(lm.pelvis).add(new THREE.Vector3(0.095, 0.08, 0.11).applyQuaternion(lm.pelvisQuat));
    this.bandB.position.copy(lm.pelvis).add(new THREE.Vector3(-0.095, 0.08, 0.11).applyQuaternion(lm.pelvisQuat));
    this.bandA.scale.set(thick * 0.9, 1.0, thick * 0.9);
    this.bandB.scale.set(thick * 0.9, 1.0, thick * 0.9);
  }

  getFocusTargetForAnatomy(kind: TargetAnatomyKind, lm: MannequinLandmarks): THREE.Vector3 {
    switch (kind) {
      case 'elbow_ucl':
        return lm.elbowR.clone().lerp(lm.wristR, 0.30);
      case 'knee_acl_mcl':
      case 'knee_post':
        return lm.kneeR.clone().lerp(lm.ankleR, 0.25);
      case 'shoulder_ant':
      case 'shoulder_post':
        return lm.shoulderR.clone().lerp(lm.elbowR, 0.22);
      case 'neck_vascular':
        return lm.neck.clone().lerp(lm.head, 0.35);
      case 'core_hip':
        return lm.pelvis.clone().lerp(lm.chest, 0.45);
    }
  }

  getFocusTargetForMuscle(id: BiArticularMuscleId, lm: MannequinLandmarks): THREE.Vector3 {
    switch (id) {
      case 'biceps_r':
        return lm.shoulderR.clone().lerp(lm.elbowR, 0.5);
      case 'rectus_femoris_r':
      case 'hamstrings_r':
        return lm.hipR.clone().lerp(lm.kneeR, 0.5);
      case 'gastrocnemius_r':
        return lm.kneeR.clone().lerp(lm.heelR, 0.5);
    }
  }
}
