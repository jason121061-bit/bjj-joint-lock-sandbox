import * as THREE from 'three';
import type { Mannequin } from '../body/Mannequin';
import { solveLimbIK } from './ik';
import type { CollisionMode } from './types';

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
  // 有效碰撞半径取椭圆截面的平均半轴（略收 8% 允许真实皮肉贴合，阻止穿透）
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

/**
 * 双人胶囊体迭代分离求解器：
 * 1. 核心躯干/头部按场景主轴推出，确保双 125kg 大体重也绝不互穿
 * 2. 肢体避让（骑乘受技者双臂 vs 施技者大腿、侧控右臂 vs 骨盆等）
 * 3. 全程保持 y >= 0.002 不穿地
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
      [dc.head, ac.head],
    ];
    if (mode === 'standing') {
      corePairs.push([dc.pelvis, ac.torso], [dc.pelvis, ac.pelvis]);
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
          // 压制场景沿 +Y 托起贴合在受技者胸腹表面，不横向推偏
          pushY = Math.max(pushY, pen);
        } else if (mode === 'standing') {
          // 站立摔跤沿水平 XZ 推开，不把人顶飞离垫面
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
          // 裸绞/三角绞：仅沿水平 XZ 分离躯干，防止坐姿/仰卧施技者被推飞离垫面！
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
          // 关节锁沿最小分离法线温和推离，且限制垂直浮空幅度
          let nx = res.normalAB.x;
          let ny = res.normalAB.y * 0.25;
          let nz = res.normalAB.z;
          const l = Math.hypot(nx, ny, nz) || 1;
          pushX += (nx / l) * pen * 0.65;
          pushY += Math.max(0, (ny / l) * pen * 0.20);
          pushZ += (nz / l) * pen * 0.65;
        }
      }
    }

    if (maxCorePen > 0.002) {
      attacker.translateWorld(pushX, pushY, pushZ);
    }

    // 非核心接触避让：顶视骑乘下受技者手臂防穿施技者大腿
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
          solveLimbIK(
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
}

/**
 * 动画帧专用核心躯干防穿模求解器：
 * 仅分离 torso/head/pelvis 胶囊体（允许 allowedSkinOverlap 贴身压制接触，不反弹、不动手臂以免与 postIK 打架）。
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
      [dc.head, ac.head],
    ];
    if (mode === 'standing') {
      corePairs.push([dc.pelvis, ac.torso], [dc.pelvis, ac.pelvis]);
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
          let nx = res.normalAB.x;
          let ny = res.normalAB.y * 0.22;
          let nz = res.normalAB.z;
          const l = Math.hypot(nx, ny, nz) || 1;
          pushX += (nx / l) * pen * 0.65;
          pushY += Math.max(0, (ny / l) * pen * 0.18);
          pushZ += (nz / l) * pen * 0.65;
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

