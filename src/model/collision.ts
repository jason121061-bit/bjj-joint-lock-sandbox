import * as THREE from 'three';
import type { Mannequin } from '../body/Mannequin';
import { solveTwoBoneIK } from './ik';
import type { CollisionMode, LimbName } from './types';

export const DEBUG_CAPSULE_KEYS = ['torso', 'pelvis', 'thighR', 'thighL', 'shinR', 'shinL'] as const;
export type DebugCapsuleKey = (typeof DEBUG_CAPSULE_KEYS)[number];

export interface CapsulePrim {
  name: string;
  a: THREE.Vector3;
  b: THREE.Vector3;
  r: number;
}

export interface SegmentDistResult {
  dist: number;
  pointA: THREE.Vector3;
  pointB: THREE.Vector3;
  normalAB: THREE.Vector3;
}

export interface DebugOverlapReport {
  overlapCount: number;
  maxPenetration: number;
  overlappingDefender: Set<DebugCapsuleKey>;
  overlappingAttacker: Set<DebugCapsuleKey>;
  pairs: Array<{ defKey: DebugCapsuleKey; atkKey: DebugCapsuleKey; pen: number }>;
}

/** 精确三维线段-线段最近距离及法线 */
export function segmentSegmentDistance(
  p1: THREE.Vector3,
  q1: THREE.Vector3,
  p2: THREE.Vector3,
  q2: THREE.Vector3,
): SegmentDistResult {
  const d1 = q1.clone().sub(p1);
  const d2 = q2.clone().sub(p2);
  const r = p1.clone().sub(p2);
  const a = d1.dot(d1);
  const e = d2.dot(d2);
  const f = d2.dot(r);

  let s = 0;
  let t = 0;
  const EPS = 1e-8;

  if (a <= EPS && e <= EPS) {
    s = 0;
    t = 0;
  } else if (a <= EPS) {
    s = 0;
    t = Math.max(0, Math.min(1, f / e));
  } else {
    const c = d1.dot(r);
    if (e <= EPS) {
      t = 0;
      s = Math.max(0, Math.min(1, -c / a));
    } else {
      const b = d1.dot(d2);
      const denom = a * e - b * b;
      s = denom !== 0 ? Math.max(0, Math.min(1, (b * f - c * e) / denom)) : 0;
      t = (b * s + f) / e;
      if (t < 0) {
        t = 0;
        s = Math.max(0, Math.min(1, -c / a));
      } else if (t > 1) {
        t = 1;
        s = Math.max(0, Math.min(1, (b - c) / a));
      }
    }
  }

  const pointA = p1.clone().addScaledVector(d1, s);
  const pointB = p2.clone().addScaledVector(d2, t);
  const delta = pointB.clone().sub(pointA);
  const dist = delta.length();
  const normalAB = dist > 1e-6 ? delta.multiplyScalar(1 / dist) : new THREE.Vector3(0, 1, 0);
  return { dist, pointA, pointB, normalAB };
}

/**
 * 提取与视觉网格贴合的胶囊体集合（移除原先 0.88 缩水系数）：
 * - torso / pelvis 取胸骨/骨盆前后半厚 * 0.96，避免侧控/骑乘虚浮同时拦截真正穿透
 * - thigh / shin 取渲染半径 * 0.96，与 3D 腿部轮廓严丝合缝
 */
export function extractBodyCapsules(m: Mannequin): Record<string, CapsulePrim> {
  const lm = m.getLandmarks();
  const e = m.getEnvelope();
  return {
    torso: {
      name: 'torso',
      a: lm.pelvis.clone().lerp(lm.chest, 0.25),
      b: lm.neck.clone().lerp(lm.chest, 0.2),
      r: e.chestHalfDepth * 0.96,
    },
    pelvis: { name: 'pelvis', a: lm.hipR, b: lm.hipL, r: e.pelvisHalfDepth * 0.96 },
    head: { name: 'head', a: lm.head, b: lm.head, r: e.headRadius * 0.95 },
    upperArmR: { name: 'upperArmR', a: lm.shoulderR, b: lm.elbowR, r: e.upperArmRadius * 0.95 },
    forearmR: { name: 'forearmR', a: lm.elbowR, b: lm.wristR, r: e.forearmRadius * 0.95 },
    upperArmL: { name: 'upperArmL', a: lm.shoulderL, b: lm.elbowL, r: e.upperArmRadius * 0.95 },
    forearmL: { name: 'forearmL', a: lm.elbowL, b: lm.wristL, r: e.forearmRadius * 0.95 },
    thighR: { name: 'thighR', a: lm.hipR, b: lm.kneeR, r: e.thighRadius * 0.96 },
    shinR: { name: 'shinR', a: lm.kneeR, b: lm.ankleR, r: e.shinRadius * 0.96 },
    thighL: { name: 'thighL', a: lm.hipL, b: lm.kneeL, r: e.thighRadius * 0.96 },
    shinL: { name: 'shinL', a: lm.kneeL, b: lm.ankleL, r: e.shinRadius * 0.96 },
  };
}

/** 严格检测双人全部 36 组核心/下肢调试胶囊是否重叠（dist < r1 + r2 - eps） */
export function detectDebugCapsuleOverlaps(
  defender: Mannequin,
  attacker: Mannequin,
  eps = 0.001,
): DebugOverlapReport {
  const dc = extractBodyCapsules(defender);
  const ac = extractBodyCapsules(attacker);
  const overlappingDefender = new Set<DebugCapsuleKey>();
  const overlappingAttacker = new Set<DebugCapsuleKey>();
  const pairs: Array<{ defKey: DebugCapsuleKey; atkKey: DebugCapsuleKey; pen: number }> = [];
  let maxPenetration = 0;

  for (const dk of DEBUG_CAPSULE_KEYS) {
    const dCap = dc[dk];
    for (const ak of DEBUG_CAPSULE_KEYS) {
      const aCap = ac[ak];
      const res = segmentSegmentDistance(dCap.a, dCap.b, aCap.a, aCap.b);
      const pen = dCap.r + aCap.r - res.dist;
      if (pen > eps) {
        overlappingDefender.add(dk);
        overlappingAttacker.add(ak);
        pairs.push({ defKey: dk, atkKey: ak, pen });
        if (pen > maxPenetration) maxPenetration = pen;
      }
    }
  }

  return {
    overlapCount: pairs.length,
    maxPenetration,
    overlappingDefender,
    overlappingAttacker,
    pairs,
  };
}

/** 测量核心躯干-躯干 / 头-躯干的最大穿透深度（米），用于自动化验收硬断言 */
export function measureMaxTorsoPenetration(defender: Mannequin, attacker: Mannequin): number {
  const dc = extractBodyCapsules(defender);
  const ac = extractBodyCapsules(attacker);
  const pairs: Array<[CapsulePrim, CapsulePrim]> = [
    [ac.torso, dc.torso],
    [ac.torso, dc.head],
    [ac.head, dc.torso],
    [ac.pelvis, dc.torso],
    [ac.head, dc.head],
    [ac.torso, dc.pelvis],
    [ac.pelvis, dc.pelvis],
  ];
  let maxPen = 0;
  for (const [ca, cb] of pairs) {
    const res = segmentSegmentDistance(ca.a, ca.b, cb.a, cb.b);
    const pen = ca.r + cb.r - res.dist;
    if (pen > maxPen) maxPen = pen;
  }
  return Math.max(0, maxPen);
}

/** 综合测量躯干/骨盆互穿与大腿穿对方躯干/骨盆的最大穿透深度（米） */
export function measureMaxCapsulePenetration(
  defender: Mannequin,
  attacker: Mannequin,
): { torsoPen: number; thighTorsoPen: number } {
  const torsoPen = measureMaxTorsoPenetration(defender, attacker);
  const dc = extractBodyCapsules(defender);
  const ac = extractBodyCapsules(attacker);
  const thighPairs: Array<[CapsulePrim, CapsulePrim]> = [
    [dc.thighR, ac.torso],
    [dc.thighR, ac.pelvis],
    [dc.thighL, ac.torso],
    [dc.thighL, ac.pelvis],
    [ac.thighR, dc.torso],
    [ac.thighR, dc.pelvis],
    [ac.thighL, dc.torso],
    [ac.thighL, dc.pelvis],
  ];
  let thighTorsoPen = 0;
  for (const [th, obs] of thighPairs) {
    const res = segmentSegmentDistance(th.a, th.b, obs.a, obs.b);
    const pen = th.r + obs.r - res.dist;
    if (pen > thighTorsoPen) thighTorsoPen = pen;
  }
  return { torsoPen, thighTorsoPen: Math.max(0, thighTorsoPen) };
}

interface LegMeta {
  capKey: 'thighR' | 'thighL' | 'shinR' | 'shinL';
  isThigh: boolean;
  limb: LimbName;
  hipKey: 'hipR' | 'hipL';
  kneeKey: 'kneeR' | 'kneeL';
  ankleKey: 'ankleR' | 'ankleL';
}

const LEG_CAPS: LegMeta[] = [
  { capKey: 'thighR', isThigh: true, limb: 'legR', hipKey: 'hipR', kneeKey: 'kneeR', ankleKey: 'ankleR' },
  { capKey: 'thighL', isThigh: true, limb: 'legL', hipKey: 'hipL', kneeKey: 'kneeL', ankleKey: 'ankleL' },
  { capKey: 'shinR', isThigh: false, limb: 'legR', hipKey: 'hipR', kneeKey: 'kneeR', ankleKey: 'ankleR' },
  { capKey: 'shinL', isThigh: false, limb: 'legL', hipKey: 'hipL', kneeKey: 'kneeL', ankleKey: 'ankleL' },
];

const OBS_KEYS: DebugCapsuleKey[] = ['torso', 'pelvis', 'thighR', 'thighL', 'shinR', 'shinL'];

function pushSingleLegOut(
  owner: Mannequin,
  other: Mannequin,
  meta: LegMeta,
  obs: CapsulePrim,
  pen: number,
  normalFromObsToLeg: THREE.Vector3,
  allowedOverlap: number,
): void {
  const ownerLm = owner.getLandmarks();
  const otherLm = other.getLandmarks();
  const kneePos = ownerLm[meta.kneeKey].clone();
  const anklePos = ownerLm[meta.ankleKey].clone();
  const pushDir = normalFromObsToLeg.clone();

  // 防止把接地膝盖或脚踝往下压穿垫面
  if ((kneePos.y < 0.16 || anklePos.y < 0.12) && pushDir.y < 0) {
    pushDir.y = 0;
  }
  // 仰卧防守者双腿绕腰时禁止被推向中线塌陷（始终向外侧推出）
  if (ownerLm.pelvis.y < 0.25 && otherLm.pelvis.y > 0.30) {
    if (meta.limb === 'legR' && pushDir.x > 0) {
      pushDir.x = -Math.max(0.55, Math.abs(pushDir.x));
    } else if (meta.limb === 'legL' && pushDir.x < 0) {
      pushDir.x = Math.max(0.55, Math.abs(pushDir.x));
    }
  }
  if (pushDir.lengthSq() < 1e-4) {
    pushDir.copy(ownerLm[meta.hipKey]).sub(otherLm.pelvis);
    pushDir.y = Math.max(0.18, pushDir.y);
  }
  if (pushDir.lengthSq() < 1e-5) {
    pushDir.set(meta.limb === 'legR' ? -1 : 1, 0.28, 0);
  }
  pushDir.normalize();

  if (meta.isThigh) {
    // 1. 先外推膝盖 Pole Vector，尽可能保持脚踝目标稳定
    const ankleRes = segmentSegmentDistance(anklePos, anklePos, obs.a, obs.b);
    const ankleClear = obs.r + owner.getEnvelope().shinRadius * 0.96;
    const anklePen = Math.max(0, ankleClear - ankleRes.dist - allowedOverlap);
    const ankleTarget = anklePos.clone();
    if (anklePen > 0.002) {
      ankleTarget.addScaledVector(pushDir, anklePen * 0.95 + 0.008);
      ankleTarget.y = Math.max(0.06, ankleTarget.y);
    }
    const newPole = kneePos.clone().addScaledVector(pushDir, pen * 3.0 + 0.22);
    solveTwoBoneIK(owner, meta.limb, ankleTarget, newPole, { maxFlexDeg: 140 });

    // 2. 复检：若仍穿透则同步外推脚踝目标脱离障碍
    const oc2 = extractBodyCapsules(owner);
    const xc2 = extractBodyCapsules(other);
    const obs2 = xc2[obs.name];
    const recheck = segmentSegmentDistance(oc2[meta.capKey].a, oc2[meta.capKey].b, obs2.a, obs2.b);
    const remainPen = oc2[meta.capKey].r + obs2.r - recheck.dist - allowedOverlap;
    if (remainPen > 0.0015) {
      const adjAnkle = ankleTarget.clone().addScaledVector(pushDir, remainPen * 1.35 + 0.01);
      adjAnkle.y = Math.max(0.06, adjAnkle.y);
      const adjPole = newPole.clone().addScaledVector(pushDir, remainPen * 2.4 + 0.12);
      solveTwoBoneIK(owner, meta.limb, adjAnkle, adjPole, { maxFlexDeg: 140 });
    }
  } else {
    // 小腿撞击障碍：主推脚踝脱离 + 适度外展膝盖 Pole Vector
    const ankleTarget = anklePos.clone().addScaledVector(pushDir, pen * 1.25 + 0.012);
    ankleTarget.y = Math.max(0.06, ankleTarget.y);
    const newPole = kneePos.clone().addScaledVector(pushDir, pen * 1.4 + 0.08);
    solveTwoBoneIK(owner, meta.limb, ankleTarget, newPole, { maxFlexDeg: 140 });
  }
}

/**
 * 完整下肢胶囊防穿模推出解算器：
 * 检测双方 thighR/thighL/shinR/shinL 与对手 torso/pelvis/thighR/thighL/shinR/shinL 的全部穿透，
 * 优先移动抬高/自由的缠绕腿（保持支撑膝稳贴垫面），确保 dist >= r1 + r2。
 */
export function resolveLegCapsulesPushOut(
  defender: Mannequin,
  attacker: Mannequin,
  allowedOverlap = 0.0,
  margin = 0.003,
): void {
  const effectiveAllowed = allowedOverlap - margin;

  for (let iter = 0; iter < 5; iter++) {
    let anyPush = false;

    for (const dMeta of LEG_CAPS) {
      for (const aKey of OBS_KEYS) {
        const dc = extractBodyCapsules(defender);
        const ac = extractBodyCapsules(attacker);
        const dCap = dc[dMeta.capKey];
        const aCap = ac[aKey];
        const res = segmentSegmentDistance(dCap.a, dCap.b, aCap.a, aCap.b);
        const pen = dCap.r + aCap.r - res.dist - effectiveAllowed;
        if (pen <= 0.0015) continue;

        anyPush = true;
        const aMeta = LEG_CAPS.find((m) => m.capKey === aKey);
        const dLm = defender.getLandmarks();
        const aLm = attacker.getLandmarks();

        // 若对手是躯干/骨盆，仅推腿；若双腿互穿，优先推抬起/自由一侧（保持支撑膝稳贴垫面）
        let pushDefender = true;
        if (aMeta) {
          const dFreeY = dLm[dMeta.ankleKey].y;
          const aFreeY = aLm[aMeta.ankleKey].y;
          if (aFreeY > dFreeY + 0.03) {
            pushDefender = false;
          } else if (dFreeY > aFreeY + 0.03) {
            pushDefender = true;
          } else {
            // 高度相近时，仰卧受技者（pelvis.y < 0.25）先动腿以保护上位跪撑膝
            pushDefender = dLm.pelvis.y < 0.25 || aLm.pelvis.y >= 0.25;
          }
        }

        if (pushDefender) {
          const normal = res.normalAB.clone().negate(); // 从 attacker 指向 defender 腿
          pushSingleLegOut(defender, attacker, dMeta, aCap, pen, normal, effectiveAllowed);
        } else if (aMeta) {
          const normal = res.normalAB.clone(); // 从 defender 指向 attacker 腿
          pushSingleLegOut(attacker, defender, aMeta, dCap, pen, normal, effectiveAllowed);
        }
      }
    }

    // 额外检测 attacker 腿撞击 defender 躯干/骨盆
    for (const aMeta of LEG_CAPS) {
      for (const dKey of ['torso', 'pelvis'] as const) {
        const dc = extractBodyCapsules(defender);
        const ac = extractBodyCapsules(attacker);
        const aCap = ac[aMeta.capKey];
        const dCap = dc[dKey];
        const res = segmentSegmentDistance(dCap.a, dCap.b, aCap.a, aCap.b);
        const pen = dCap.r + aCap.r - res.dist - effectiveAllowed;
        if (pen <= 0.0015) continue;
        anyPush = true;
        const normal = res.normalAB.clone(); // 从 defender 躯干/骨盆指向 attacker 腿
        pushSingleLegOut(attacker, defender, aMeta, dCap, pen, normal, effectiveAllowed);
      }
    }

    if (!anyPush) break;
  }
}

/** 向后兼容包装（仅大腿推出时也可调用完整下肢解算） */
export function resolveThighCapsulePushOut(
  defender: Mannequin,
  attacker: Mannequin,
  allowedThighOverlap = 0.0,
): void {
  resolveLegCapsulesPushOut(defender, attacker, allowedThighOverlap, 0.003);
}

function stepCoreTorsoSeparation(
  defender: Mannequin,
  attacker: Mannequin,
  mode: CollisionMode,
  allowedSkinOverlap: number,
  margin = 0.002,
): number {
  const dc = extractBodyCapsules(defender);
  const ac = extractBodyCapsules(attacker);

  const corePairs: Array<[CapsulePrim, CapsulePrim]> = [
    [dc.torso, ac.torso],
    [dc.head, ac.torso],
    [dc.torso, ac.head],
    [dc.torso, ac.pelvis],
    [dc.pelvis, ac.torso],
    [dc.head, ac.head],
    [dc.pelvis, ac.pelvis],
  ];

  let pushX = 0;
  let pushY = 0;
  let pushZ = 0;
  let maxCorePen = 0;

  for (const [dCap, aCap] of corePairs) {
    const res = segmentSegmentDistance(dCap.a, dCap.b, aCap.a, aCap.b);
    const pen = dCap.r + aCap.r - res.dist - allowedSkinOverlap + margin;
    if (pen > 0) {
      if (pen > maxCorePen) maxCorePen = pen;
      if (mode === 'top_pin') {
        pushY = Math.max(pushY, pen);
      } else if (mode === 'standing' || mode === 'guard_choke') {
        let nx = res.normalAB.x;
        let nz = res.normalAB.z;
        const hLen = Math.hypot(nx, nz);
        if (hLen < 0.05) {
          nx = 0;
          nz = mode === 'standing' ? 1 : -1;
        } else {
          nx /= hLen;
          nz /= hLen;
        }
        pushX += nx * pen * 0.72;
        pushZ += nz * pen * 0.72;
      } else {
        const nx = res.normalAB.x;
        const nz = res.normalAB.z;
        const hLen = Math.hypot(nx, nz);
        if (hLen < 0.05) {
          pushX += -pen * 0.68;
        } else {
          pushX += (nx / hLen) * pen * 0.72;
          pushZ += (nz / hLen) * pen * 0.72;
        }
      }
    }
  }

  if (maxCorePen > 0.001) {
    attacker.translateWorld(pushX, pushY, pushZ);
  }
  return maxCorePen;
}

/**
 * 动画帧专用核心躯干/骨盆防穿模求解器（postIK 前预分离躯干，避免贴身压制互相弹飞）。
 */
export function resolveCoreTorsoCollisions(
  defender: Mannequin,
  attacker: Mannequin,
  mode: CollisionMode = 'joint_lock',
  allowedSkinOverlap = 0.0,
): void {
  for (let iter = 0; iter < 5; iter++) {
    const maxCorePen = stepCoreTorsoSeparation(defender, attacker, mode, allowedSkinOverlap, 0.002);
    defender.clampToMat(0.002);
    attacker.clampToMat(0.002);
    if (maxCorePen <= 0.0015) break;
  }
}

/**
 * 最终几何步收敛防穿模解算器（每帧唯一终局步骤，确保之后无任何位移/接地操作覆盖推出结果）：
 * 每轮迭代依次执行：核心躯干/骨盆/头分离 → 全部大腿/小腿互穿及穿躯干推出 → 垫面钳位 → 复测收敛。
 */
export function resolveFinalCapsulePushOut(
  defender: Mannequin,
  attacker: Mannequin,
  mode: CollisionMode = 'joint_lock',
): void {
  for (let iter = 0; iter < 6; iter++) {
    const maxCorePen = stepCoreTorsoSeparation(defender, attacker, mode, 0.0, 0.003);
    resolveLegCapsulesPushOut(defender, attacker, 0.0, 0.003);
    defender.clampToMat(0.002);
    attacker.clampToMat(0.002);

    if ((mode === 'joint_lock' || mode === 'guard_choke') && iter < 4) {
      const aMin = attacker.getMinGroundY();
      if (Number.isFinite(aMin) && aMin > 0.055) {
        attacker.translateWorld(0, -Math.min(0.04, aMin - 0.002), 0);
        defender.clampToMat(0.002);
        attacker.clampToMat(0.002);
      }
    }

    const report = detectDebugCapsuleOverlaps(defender, attacker, 0.001);
    if (maxCorePen <= 0.0015 && report.overlapCount === 0) break;
  }
}

/** 统一核心躯干/骨盆 + 全部下肢胶囊体防穿模推出解算器 */
export function resolveCapsulePushOut(
  defender: Mannequin,
  attacker: Mannequin,
  mode: CollisionMode = 'joint_lock',
  _allowedSkinOverlap = 0.0,
): void {
  resolveFinalCapsulePushOut(defender, attacker, mode);
}

/**
 * 双人胶囊体迭代分离求解器（沙盒模式完整版）：
 * 1. 先贴合垫面（避免推完再平移破坏零穿模）
 * 2. 骑乘受技者双臂避让施技者大腿/骨盆
 * 3. 调用 resolveFinalCapsulePushOut 作为真正最后一步收尾
 */
export function resolveDualCollisions(
  defender: Mannequin,
  attacker: Mannequin,
  mode: CollisionMode = 'joint_lock',
): void {
  if (mode !== 'top_pin') {
    const aMin = attacker.getMinGroundY();
    if (Number.isFinite(aMin) && aMin > 0.002) {
      attacker.translateWorld(0, 0.002 - aMin, 0);
    }
  }
  defender.clampToMat(0.002);
  attacker.clampToMat(0.002);

  if (mode === 'top_pin') {
    for (let iter = 0; iter < 3; iter++) {
      stepCoreTorsoSeparation(defender, attacker, mode, 0.0, 0.002);
      const defLm = defender.getLandmarks();
      const dC2 = extractBodyCapsules(defender);
      const aC2 = extractBodyCapsules(attacker);

      for (const side of ['R', 'L'] as const) {
        const armName = side === 'R' ? 'forearmR' : 'forearmL';
        const limbName = side === 'R' ? 'armR' : 'armL';
        const wristTarget = (side === 'R' ? defLm.wristR : defLm.wristL).clone();
        const sgn = side === 'R' ? -1 : 1;
        let nudged = false;

        for (const obstacle of [aC2.thighR, aC2.thighL, aC2.pelvis]) {
          const res = segmentSegmentDistance(dC2[armName].a, dC2[armName].b, obstacle.a, obstacle.b);
          const pen = dC2[armName].r + obstacle.r - res.dist;
          if (pen > 0.008) {
            wristTarget.x += sgn * (pen + 0.025);
            wristTarget.y = Math.max(0.055, wristTarget.y);
            nudged = true;
          }
        }
        if (nudged) {
          solveTwoBoneIK(
            defender,
            limbName,
            wristTarget,
            new THREE.Vector3(defLm.chest.x + sgn * 0.45, defLm.chest.y + 0.1, defLm.chest.z),
          );
        }
      }
      defender.clampToMat(0.002);
      attacker.clampToMat(0.002);
    }
  }

  resolveFinalCapsulePushOut(defender, attacker, mode);
}
