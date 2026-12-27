import * as THREE from 'three';
import { ATTACKER_PALETTE, DEFENDER_PALETTE, Mannequin } from '../body/Mannequin';
import { buildPelvisQuaternion } from '../model/kinematics';
import type { JointAngles, MannequinPlacement } from '../model/types';
import type { BlendedMannequinFrame, BoneKey, EasingKind, FighterProfile } from './tacticalTypes';

const DEG = Math.PI / 180;

const ALL_BONE_KEYS: BoneKey[] = [
  'pelvis', 'spine', 'neck',
  'shoulderR', 'elbowR', 'forearmTwistR', 'wristR',
  'shoulderL', 'elbowL', 'forearmTwistL', 'wristL',
  'hipR', 'kneeR', 'tibiaTwistR', 'ankleR',
  'hipL', 'kneeL', 'tibiaTwistL', 'ankleL',
];

export function applyEasing(t: number, kind: EasingKind = 'easeInOutCubic'): number {
  const x = Math.max(0, Math.min(1, t));
  switch (kind) {
    case 'linear':
      return x;
    case 'easeOutQuad':
      return 1 - (1 - x) * (1 - x);
    case 'easeInOutCubic':
    default:
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
}

function eulerQuat(xDeg: number, yDeg: number, zDeg: number, order: THREE.EulerOrder): [number, number, number, number] {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(xDeg * DEG, yDeg * DEG, zDeg * DEG, order));
  return [q.x, q.y, q.z, q.w];
}

/** 严格按 Mannequin.ts 关节顺序转换 19 个骨骼局部四元数，骨盆采用无万向节死锁的四元数合成 */
export function jointAnglesToBoneQuaternions(p: JointAngles): Record<BoneKey, [number, number, number, number]> {
  const pq = buildPelvisQuaternion(p.pelvisTilt, p.pelvisTurn, p.pelvisSide);
  return {
    pelvis: [pq.x, pq.y, pq.z, pq.w],
    spine: eulerQuat(p.spineFlex, p.spineTurn ?? 0, 0, 'YXZ'),
    neck: eulerQuat(p.neckFlex, p.neckTurn ?? 0, 0, 'YXZ'),

    shoulderR: eulerQuat(-p.shoulderFlexR, p.shoulderTwistR, p.shoulderAbductR, 'XZY'),
    elbowR: eulerQuat(-p.elbowFlexR, 0, 0, 'XYZ'),
    forearmTwistR: eulerQuat(0, -p.forearmTwistR, 0, 'XYZ'),
    wristR: eulerQuat(-p.wristFlexR, 0, 0, 'XYZ'),

    shoulderL: eulerQuat(-p.shoulderFlexL, p.shoulderTwistL, p.shoulderAbductL, 'XZY'),
    elbowL: eulerQuat(-p.elbowFlexL, 0, 0, 'XYZ'),
    forearmTwistL: eulerQuat(0, p.forearmTwistL, 0, 'XYZ'),
    wristL: eulerQuat(-p.wristFlexL, 0, 0, 'XYZ'),

    hipR: eulerQuat(-p.hipFlexR, p.hipTwistR, p.hipAbductR, 'XZY'),
    kneeR: eulerQuat(p.kneeFlexR, 0, 0, 'XYZ'),
    tibiaTwistR: eulerQuat(0, -p.tibiaTwistR, 0, 'XYZ'),
    ankleR: eulerQuat(p.ankleFlexR, 0, 0, 'XYZ'),

    hipL: eulerQuat(-p.hipFlexL, p.hipTwistL, p.hipAbductL, 'XZY'),
    kneeL: eulerQuat(p.kneeFlexL, 0, 0, 'XYZ'),
    tibiaTwistL: eulerQuat(0, p.tibiaTwistL, 0, 'XYZ'),
    ankleL: eulerQuat(p.ankleFlexL, 0, 0, 'XYZ'),
  };
}

function lerpNum(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpJointAngles(a: JointAngles, b: JointAngles, t: number): JointAngles {
  return {
    pelvisTilt: lerpNum(a.pelvisTilt, b.pelvisTilt, t),
    pelvisTurn: lerpNum(a.pelvisTurn, b.pelvisTurn, t),
    pelvisSide: lerpNum(a.pelvisSide, b.pelvisSide, t),
    spineFlex: lerpNum(a.spineFlex, b.spineFlex, t),
    spineTurn: lerpNum(a.spineTurn ?? 0, b.spineTurn ?? 0, t),
    neckFlex: lerpNum(a.neckFlex, b.neckFlex, t),
    neckTurn: lerpNum(a.neckTurn ?? 0, b.neckTurn ?? 0, t),

    shoulderFlexR: lerpNum(a.shoulderFlexR, b.shoulderFlexR, t),
    shoulderAbductR: lerpNum(a.shoulderAbductR, b.shoulderAbductR, t),
    shoulderTwistR: lerpNum(a.shoulderTwistR, b.shoulderTwistR, t),
    elbowFlexR: lerpNum(a.elbowFlexR, b.elbowFlexR, t),
    forearmTwistR: lerpNum(a.forearmTwistR, b.forearmTwistR, t),
    wristFlexR: lerpNum(a.wristFlexR, b.wristFlexR, t),

    shoulderFlexL: lerpNum(a.shoulderFlexL, b.shoulderFlexL, t),
    shoulderAbductL: lerpNum(a.shoulderAbductL, b.shoulderAbductL, t),
    shoulderTwistL: lerpNum(a.shoulderTwistL, b.shoulderTwistL, t),
    elbowFlexL: lerpNum(a.elbowFlexL, b.elbowFlexL, t),
    forearmTwistL: lerpNum(a.forearmTwistL, b.forearmTwistL, t),
    wristFlexL: lerpNum(a.wristFlexL, b.wristFlexL, t),

    hipFlexR: lerpNum(a.hipFlexR, b.hipFlexR, t),
    hipAbductR: lerpNum(a.hipAbductR, b.hipAbductR, t),
    hipTwistR: lerpNum(a.hipTwistR, b.hipTwistR, t),
    kneeFlexR: lerpNum(a.kneeFlexR, b.kneeFlexR, t),
    tibiaTwistR: lerpNum(a.tibiaTwistR, b.tibiaTwistR, t),
    ankleFlexR: lerpNum(a.ankleFlexR, b.ankleFlexR, t),

    hipFlexL: lerpNum(a.hipFlexL, b.hipFlexL, t),
    hipAbductL: lerpNum(a.hipAbductL, b.hipAbductL, t),
    hipTwistL: lerpNum(a.hipTwistL, b.hipTwistL, t),
    kneeFlexL: lerpNum(a.kneeFlexL, b.kneeFlexL, t),
    tibiaTwistL: lerpNum(a.tibiaTwistL, b.tibiaTwistL, t),
    ankleFlexL: lerpNum(a.ankleFlexL, b.ankleFlexL, t),
  };
}

let cachedDefenderRig: Mannequin | null = null;
let cachedAttackerRig: Mannequin | null = null;
const pelvisYCache = new WeakMap<MannequinPlacement, Map<string, number>>();
const quatCache = new WeakMap<JointAngles, Record<BoneKey, [number, number, number, number]>>();

function getCachedQuats(pose: JointAngles): Record<BoneKey, [number, number, number, number]> {
  let q = quatCache.get(pose);
  if (!q) {
    q = jointAnglesToBoneQuaternions(pose);
    quatCache.set(pose, q);
  }
  return q;
}

function getMeasureRig(role: 'defender' | 'attacker'): Mannequin {
  if (role === 'defender') {
    if (!cachedDefenderRig) cachedDefenderRig = new Mannequin(DEFENDER_PALETTE);
    return cachedDefenderRig;
  }
  if (!cachedAttackerRig) cachedAttackerRig = new Mannequin(ATTACKER_PALETTE);
  return cachedAttackerRig;
}

/** 测量并缓存指定体型下某关键帧接地后的真实世界骨盆高度，避免站→倒过渡跳帧 */
export function resolveGroundedPelvisY(
  placement: MannequinPlacement,
  profile: Pick<FighterProfile, 'heightCm' | 'weightKg' | 'wingspanCm'>,
  role: 'defender' | 'attacker',
): number {
  const key = `${role}_${Math.round(profile.heightCm)}_${Math.round(profile.weightKg)}_${Math.round(profile.wingspanCm)}`;
  let byProfile = pelvisYCache.get(placement);
  if (!byProfile) {
    byProfile = new Map();
    pelvisYCache.set(placement, byProfile);
  }
  const hit = byProfile.get(key);
  if (hit !== undefined) return hit;

  const rig = getMeasureRig(role);
  rig.setBodyProfile(profile);
  rig.applyPlacement(placement);
  const worldPelvisY = rig.getLandmarks().pelvis.y;
  byProfile.set(key, worldPelvisY);
  return worldPelvisY;
}

/**
 * 关键帧平滑插值器：
 * - 位置：世界坐标 Vector3 Lerp（含预解算接地骨盆 Y）
 * - 旋转：全部 19 个骨骼局部四元数最短弧 Slerp
 */
export function blendMannequinPlacements(
  from: MannequinPlacement,
  to: MannequinPlacement,
  rawT: number,
  easing: EasingKind,
  profile: Pick<FighterProfile, 'heightCm' | 'weightKg' | 'wingspanCm'>,
  role: 'defender' | 'attacker',
): BlendedMannequinFrame {
  const t = applyEasing(rawT, easing);
  const yA = resolveGroundedPelvisY(from, profile, role);
  const yB = resolveGroundedPelvisY(to, profile, role);

  const qMapA = getCachedQuats(from.pose);
  const qMapB = getCachedQuats(to.pose);
  const outQ = {} as Record<BoneKey, [number, number, number, number]>;
  const qa = new THREE.Quaternion();
  const qb = new THREE.Quaternion();

  for (const key of ALL_BONE_KEYS) {
    const a = qMapA[key];
    const b = qMapB[key];
    qa.set(a[0], a[1], a[2], a[3]).normalize();
    qb.set(b[0], b[1], b[2], b[3]).normalize();
    if (qa.dot(qb) < 0) {
      qb.set(-qb.x, -qb.y, -qb.z, -qb.w);
    }
    qa.slerp(qb, t).normalize();
    outQ[key] = [qa.x, qa.y, qa.z, qa.w];
  }

  return {
    position: {
      x: lerpNum(from.offset.x, to.offset.x, t),
      y: lerpNum(yA, yB, t),
      z: lerpNum(from.offset.z, to.offset.z, t),
    },
    groundMode: t < 0.5 ? from.groundMode : to.groundMode,
    quaternions: outQ,
    rawPoseFallback: lerpJointAngles(from.pose, to.pose, t),
  };
}
