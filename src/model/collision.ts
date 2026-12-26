import * as THREE from 'three';
import type { Mannequin } from '../body/Mannequin';
import { solveTwoBoneIK } from './ik';
import type { CollisionMode, LimbName } from './types';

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

export function extractBodyCapsules(m: Mannequin): Record<string, CapsulePrim> {
  const lm = m.getLandmarks();
  const e = m.getEnvelope();
  // 有效碰撞半径取椭圆截面的平均半轴（允许真实轻微皮肉贴合，阻止穿透）
  const torsoR = (e.chestHalfDepth * 0.92 + e.chestHalfWidth * 0.42) * 0.58;
  const pelvisR = e.pelvisHalfDepth * 0.92;
  return {
    torso: { name: 'torso', a: lm.pelvis.clone().lerp(lm.chest, 0.25), b: lm.neck.clone().lerp(lm.chest, 0.2), r: torsoR },
    pelvis: { name: 'pelvis', a: lm.hipR, b: lm.hipL, r: pelvisR },
    head: { name: 'head', a: lm.head, b: lm.head, r: e.headRadius * 0.94 },
    upperArmR: { name: 'upperArmR', a: lm.shoulderR, b: lm.elbowR, r: e.upperArmRadius * 0.88 },
    forearmR: { name: 'forearmR', a: lm.elbowR, b: lm.wristR, r: e.forearmRadius * 0.88 },
    upperArmL: { name: 'upperArmL', a: lm.shoulderL, b: lm.elbowL, r: e.upperArmRadius * 0.88 },
    forearmL: { name: 'forearmL', a: lm.elbowL, b: lm.wristL, r: e.forearmRadius * 0.88 },
    thighR: { name: 'thighR', a: lm.hipR, b: lm.kneeR, r: e.thighRadius * 0.88 },
    shinR: { name: 'shinR', a: lm.kneeR, b: lm.ankleR, r: e.shinRadius * 0.88 },
    thighL: { name: 'thighL', a: lm.hipL, b: lm.kneeL, r: e.thighRadius * 0.88 },
    shinL: { name: 'shinL', a: lm.kneeL, b: lm.ankleL, r: e.shinRadius * 0.88 },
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

/**
 * 大腿胶囊防穿模推出解算器：
 * 检测双方 thighR/thighL 与对手 torso/pelvis 胶囊是否穿透，若穿透则沿法线外推膝盖 Pole Vector
 * 并通过 Two-Bone IK 将大腿绕开对方骨盆/胸腔（必要时同步微调踝关节目标点以彻底脱离穿透）。
 */
export function resolveThighCapsulePushOut(
  defender: Mannequin,
  attacker: Mannequin,
  allowedThighOverlap = 0.008,
): void {
  const sides: Array<{ capKey: 'thighR' | 'thighL'; limb: LimbName; kneeKey: 'kneeR' | 'kneeL'; ankleKey: 'ankleR' | 'ankleL'; hipKey: 'hipR' | 'hipL' }> = [
    { capKey: 'thighR', limb: 'legR', kneeKey: 'kneeR', ankleKey: 'ankleR', hipKey: 'hipR' },
    { capKey: 'thighL', limb: 'legL', kneeKey: 'kneeL', ankleKey: 'ankleL', hipKey: 'hipL' },
  ];

  for (let iter = 0; iter < 3; iter++) {
    let anyPush = false;
    const actors: Array<[Mannequin, Mannequin]> = [
      [defender, attacker],
      [attacker, defender],
    ];

    for (const [owner, other] of actors) {
      for (const s of sides) {
        const oc = extractBodyCapsules(owner);
        const xc = extractBodyCapsules(other);
        const ownerLm = owner.getLandmarks();
        const otherLm = other.getLandmarks();
        const th = oc[s.capKey];

        const obstacles = [xc.pelvis, xc.torso];
        let worstObs: CapsulePrim | null = null;
        let worstPen = 0;
        let worstNormal = new THREE.Vector3(1, 0, 0);

        for (const obs of obstacles) {
          const res = segmentSegmentDistance(th.a, th.b, obs.a, obs.b);
          const pen = th.r + obs.r - res.dist - allowedThighOverlap;
          if (pen > worstPen) {
            worstPen = pen;
            worstObs = obs;
            // 法线从对方躯干/骨盆指向大腿外部
            worstNormal = res.normalAB.clone().negate();
            if (res.dist < 1e-3) {
              worstNormal.copy(ownerLm[s.hipKey]).sub(otherLm.pelvis);
              worstNormal.y = 0;
              if (worstNormal.lengthSq() < 1e-4) worstNormal.set(s.limb === 'legR' ? -1 : 1, 0, 0);
              worstNormal.normalize();
            }
          }
        }

        if (!worstObs || worstPen <= 0.004) continue;
        anyPush = true;

        const kneePos = ownerLm[s.kneeKey].clone();
        const anklePos = ownerLm[s.ankleKey].clone();
        const pushDir = worstNormal.clone();

        // 防止把膝盖往下压穿垫面
        if (kneePos.y < 0.16 && pushDir.y < 0) {
          pushDir.y = 0;
          if (pushDir.lengthSq() < 1e-4) {
            pushDir.copy(ownerLm[s.hipKey]).sub(otherLm.pelvis);
            pushDir.y = 0;
          }
        }
        if (pushDir.lengthSq() < 1e-5) {
          pushDir.set(s.limb === 'legR' ? -1 : 1, 0.25, 0);
        }
        pushDir.normalize();

        // 1. 先仅通过外推膝盖 Pole Vector 绕开对方骨盆/胸腔（保持脚踝尽可能贴合原位）
        const ankleRes = segmentSegmentDistance(anklePos, anklePos, worstObs.a, worstObs.b);
        const ankleClear = worstObs.r + owner.getEnvelope().shinRadius * 0.85;
        const anklePen = Math.max(0, ankleClear - ankleRes.dist);
        const ankleTarget = anklePos.clone();
        if (anklePen > 0.004) {
          ankleTarget.addScaledVector(pushDir, anklePen * 0.7);
          ankleTarget.y = Math.max(0.055, ankleTarget.y);
        }

        const newPole = kneePos.clone().addScaledVector(pushDir, worstPen * 3.0 + 0.22);
        solveTwoBoneIK(owner, s.limb, ankleTarget, newPole, { maxFlexDeg: 138 });

        // 2. 复测：若脚踝锁在另一侧把大腿强拉穿过骨盆，再适度外推脚踝目标至安全距
        const oc2 = extractBodyCapsules(owner);
        const xc2 = extractBodyCapsules(other);
        const obs2 = worstObs.name === 'pelvis' ? xc2.pelvis : xc2.torso;
        const recheck = segmentSegmentDistance(oc2[s.capKey].a, oc2[s.capKey].b, obs2.a, obs2.b);
        const remainPen = oc2[s.capKey].r + obs2.r - recheck.dist - allowedThighOverlap;
        if (remainPen > 0.006) {
          const adjAnkle = ankleTarget.clone().addScaledVector(pushDir, remainPen * 1.45);
          adjAnkle.y = Math.max(0.055, adjAnkle.y);
          const adjPole = newPole.clone().addScaledVector(pushDir, remainPen * 2.4 + 0.14);
          solveTwoBoneIK(owner, s.limb, adjAnkle, adjPole, { maxFlexDeg: 138 });
        }
      }
    }

    if (!anyPush) break;
  }
}

/**
 * 统一核心躯干/骨盆 + 大腿胶囊体防穿模推出解算器
 */
export function resolveCapsulePushOut(
  defender: Mannequin,
  attacker: Mannequin,
  mode: CollisionMode = 'joint_lock',
  allowedSkinOverlap = 0.012,
): void {
  resolveCoreTorsoCollisions(defender, attacker, mode, allowedSkinOverlap);
  resolveThighCapsulePushOut(defender, attacker, 0.008);
  defender.clampToMat(0.002);
  attacker.clampToMat(0.002);
}

/**
 * 双人胶囊体迭代分离求解器（沙盒模式完整版）：
 * 1. 核心躯干/骨盆/头部按场景主轴推出，确保双 125kg 大体重也不互穿
 * 2. 大腿胶囊防穿模推出（避免腿部直线穿过对方骨盆/胸腔）
 * 3. 肢体避让（骑乘受技者双臂 vs 施技者大腿）
 * 4. 全程保持 y >= 0.002 不穿地
 */
export function resolveDualCollisions(
  defender: Mannequin,
  attacker: Mannequin,
  mode: CollisionMode = 'joint_lock',
): void {
  const allowedSkinOverlap = 0.008;

  for (let iter = 0; iter < 5; iter++) {
    const dc = extractBodyCapsules(defender);
    const ac = extractBodyCapsules(attacker);

    const corePairs: Array<[CapsulePrim, CapsulePrim]> = [
      [dc.torso, ac.torso],
      [dc.head, ac.torso],
      [dc.torso, ac.head],
      [dc.torso, ac.pelvis],
      [dc.pelvis, ac.torso],
      [dc.head, ac.head],
    ];
    if (mode === 'standing' || mode === 'guard_choke') {
      corePairs.push([dc.pelvis, ac.pelvis]);
    }

    let pushX = 0;
    let pushY = 0;
    let pushZ = 0;
    let maxCorePen = 0;

    for (const [dCap, aCap] of corePairs) {
      const res = segmentSegmentDistance(dCap.a, dCap.b, aCap.a, aCap.b);
      const pen = dCap.r + aCap.r - res.dist - allowedSkinOverlap;
      if (pen > 0) {
        if (pen > maxCorePen) maxCorePen = pen;
        if (mode === 'top_pin') {
          pushY = Math.max(pushY, pen);
        } else if (mode === 'standing') {
          let nx = res.normalAB.x;
          let nz = res.normalAB.z;
          const hLen = Math.hypot(nx, nz);
          if (hLen < 0.05) {
            nx = 0;
            nz = 1;
          } else {
            nx /= hLen;
            nz /= hLen;
          }
          pushX += nx * pen * 0.65;
          pushZ += nz * pen * 0.65;
        } else if (mode === 'guard_choke') {
          let nx = res.normalAB.x;
          let nz = res.normalAB.z;
          const hLen = Math.hypot(nx, nz);
          if (hLen < 0.05) {
            nx = 0;
            nz = -1;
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
            pushX += -pen * 0.65;
          } else {
            pushX += (nx / hLen) * pen * 0.68;
            pushZ += (nz / hLen) * pen * 0.68;
          }
        }
      }
    }

    if (maxCorePen > 0.002) {
      attacker.translateWorld(pushX, pushY, pushZ);
    }

    if (mode === 'top_pin') {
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
          if (pen > 0.01) {
            wristTarget.x += sgn * (pen + 0.025);
            wristTarget.y = Math.max(0.05, wristTarget.y);
            nudged = true;
          }
        }
        if (nudged) {
          solveTwoBoneIK(
            defender,
            limbName,
            wristTarget,
            new THREE.Vector3(defLm.chest.x + sgn * 0.45, defLm.chest.y + 0.10, defLm.chest.z),
          );
        }
      }
    }

    defender.clampToMat(0.002);
    attacker.clampToMat(0.002);

    if (maxCorePen <= 0.003) break;
  }

  // 大腿胶囊防穿模推出（绕开对方骨盆与胸腔）
  resolveThighCapsulePushOut(defender, attacker, 0.008);
  if (mode !== 'top_pin') {
    const aMin = attacker.getMinGroundY();
    if (Number.isFinite(aMin) && aMin > 0.002) attacker.translateWorld(0, 0.002 - aMin, 0);
  }
  defender.clampToMat(0.002);
  attacker.clampToMat(0.002);
}

/**
 * 动画帧专用核心躯干/骨盆防穿模求解器：
 * 仅分离 torso/head/pelvis 胶囊体（允许 allowedSkinOverlap 贴身压制接触，不动手臂以免与 postIK 打架）。
 */
export function resolveCoreTorsoCollisions(
  defender: Mannequin,
  attacker: Mannequin,
  mode: CollisionMode = 'joint_lock',
  allowedSkinOverlap = 0.016,
): void {
  for (let iter = 0; iter < 5; iter++) {
    const dc = extractBodyCapsules(defender);
    const ac = extractBodyCapsules(attacker);

    const corePairs: Array<[CapsulePrim, CapsulePrim]> = [
      [dc.torso, ac.torso],
      [dc.head, ac.torso],
      [dc.torso, ac.head],
      [dc.torso, ac.pelvis],
      [dc.pelvis, ac.torso],
      [dc.head, ac.head],
    ];
    if (mode === 'standing' || mode === 'guard_choke') {
      corePairs.push([dc.pelvis, ac.pelvis]);
    }

    let pushX = 0;
    let pushY = 0;
    let pushZ = 0;
    let maxCorePen = 0;

    for (const [dCap, aCap] of corePairs) {
      const res = segmentSegmentDistance(dCap.a, dCap.b, aCap.a, aCap.b);
      const pen = dCap.r + aCap.r - res.dist - allowedSkinOverlap;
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
          pushX += nx * pen * 0.7;
          pushZ += nz * pen * 0.7;
        } else {
          const nx = res.normalAB.x;
          const nz = res.normalAB.z;
          const hLen = Math.hypot(nx, nz);
          if (hLen < 0.05) {
            pushX += -pen * 0.65;
          } else {
            pushX += (nx / hLen) * pen * 0.68;
            pushZ += (nz / hLen) * pen * 0.68;
          }
        }
      }
    }

    if (maxCorePen > 0.002) {
      attacker.translateWorld(pushX, pushY, pushZ);
    }

    defender.clampToMat(0.002);
    attacker.clampToMat(0.002);

    if (maxCorePen <= 0.003) break;
  }
}
