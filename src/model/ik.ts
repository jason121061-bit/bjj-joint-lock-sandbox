import * as THREE from 'three';
import type { Mannequin } from '../body/Mannequin';
import type { AnchorName, LimbName } from './types';

const DEG = Math.PI / 180;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export interface TwoBoneIKOptions {
  weight?: number;     // 0..1，默认 1（<1 时与当前 FK 四元数球面插值）
  minFlexDeg?: number; // 默认 4
  maxFlexDeg?: number; // 默认 142
}

export interface TwoBoneIKResult {
  midWorld: THREE.Vector3;
  endWorld: THREE.Vector3;
  reachedError: number;
}

/**
 * 标准解析 Two-Bone IK 求解器（支持 Pole Vector 极向量与权重融合）：
 * - Arms: 弯肘方向为局部 +Z（mid.rotation.x = -bendRad）
 * - Legs: 弯膝方向为局部 -Z，髌骨严格朝向 poleWorld 投影方向（mid.rotation.x = +bendRad）
 */
export function solveTwoBoneIK(
  mannequin: Mannequin,
  limb: LimbName,
  targetWorld: THREE.Vector3,
  poleWorld: THREE.Vector3,
  options: TwoBoneIKOptions = {},
): TwoBoneIKResult {
  const weight = clamp(options.weight ?? 1, 0, 1);
  const minFlexDeg = options.minFlexDeg ?? 4;
  const maxFlexDeg = options.maxFlexDeg ?? 142;

  mannequin.root.updateMatrixWorld(true);
  const chain = mannequin.getLimbChain(limb);

  if (weight <= 0.001) {
    const midWorld = chain.mid.getWorldPosition(new THREE.Vector3());
    const endWorld = chain.end.getWorldPosition(new THREE.Vector3());
    return { midWorld, endWorld, reachedError: endWorld.distanceTo(targetWorld) };
  }

  const A = chain.upper.getWorldPosition(new THREE.Vector3());
  const parentQ = chain.parent.getWorldQuaternion(new THREE.Quaternion());
  const L1 = chain.L1;
  const L2 = chain.L2;

  const toTarget = targetWorld.clone().sub(A);
  const rawDist = toTarget.length();
  const dir = rawDist > 1e-4 ? toTarget.clone().multiplyScalar(1 / rawDist) : new THREE.Vector3(0, -1, 0);

  const minDist = Math.abs(L1 - L2) + 0.030;
  const maxDist = (L1 + L2) * 0.992;
  const dist = clamp(rawDist, minDist, maxDist);

  // 余弦定理求肩/髋偏离角 alpha 与肘/膝屈曲角 bendRad
  const cosAlpha = clamp((L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist), -1, 1);
  const sinAlpha = Math.sqrt(Math.max(0, 1 - cosAlpha * cosAlpha));
  const cosInner = clamp((L1 * L1 + L2 * L2 - dist * dist) / (2 * L1 * L2), -1, 1);
  const bendRad = clamp(Math.PI - Math.acos(cosInner), minFlexDeg * DEG, maxFlexDeg * DEG);

  // 将极向量投影到垂直于 dir 的平面，强制约束肘/膝弯曲朝向
  const toPole = poleWorld.clone().sub(A);
  const bendNormal = toPole.clone().addScaledVector(dir, -toPole.dot(dir));
  if (bendNormal.lengthSq() < 1e-4) {
    bendNormal.set(0, 1, 0).addScaledVector(dir, -dir.y);
    if (bendNormal.lengthSq() < 1e-4) bendNormal.set(1, 0, 0).addScaledVector(dir, -dir.x);
  }
  bendNormal.normalize();

  const desiredMid = A.clone()
    .addScaledVector(dir, L1 * cosAlpha)
    .addScaledVector(bendNormal, L1 * sinAlpha);
  const adjTarget = A.clone().addScaledVector(dir, dist);

  const uDir = desiredMid.clone().sub(A).normalize();
  const lDir = adjTarget.clone().sub(desiredMid).normalize();

  // 骨骼局部 -Y 指向远端 => yAxis = -uDir
  const yAxis = uDir.clone().negate();
  let zAxis: THREE.Vector3;

  if (chain.isLeg) {
    // 膝盖髌骨朝向 bendNormal（小腿向局部 -Z 弯曲）
    zAxis = bendNormal.clone().addScaledVector(uDir, -bendNormal.dot(uDir));
  } else {
    // 手臂弯折向局部 +Z，故 zAxis 指向前臂在垂直面上的投影
    zAxis = lDir.clone().addScaledVector(uDir, -lDir.dot(uDir));
    if (zAxis.lengthSq() < 1e-4) zAxis = bendNormal.clone().negate();
  }
  if (zAxis.lengthSq() < 1e-4) zAxis.set(0, 0, 1).addScaledVector(yAxis, -yAxis.z);
  zAxis.normalize();

  const xAxis = new THREE.Vector3().crossVectors(yAxis, zAxis);
  if (xAxis.lengthSq() < 1e-4) xAxis.set(1, 0, 0);
  xAxis.normalize();
  zAxis.crossVectors(xAxis, yAxis).normalize();

  const upperWorldQ = new THREE.Quaternion().setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis),
  );
  const targetUpperQ = parentQ.clone().invert().multiply(upperWorldQ);
  const targetMidQ = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(chain.isLeg ? bendRad : -bendRad, 0, 0, 'XYZ'),
  );

  if (weight >= 0.999) {
    chain.upper.quaternion.copy(targetUpperQ);
    chain.mid.quaternion.copy(targetMidQ);
  } else {
    chain.upper.quaternion.slerp(targetUpperQ, weight);
    chain.mid.quaternion.slerp(targetMidQ, weight);
  }

  mannequin.root.updateMatrixWorld(true);
  const midWorld = chain.mid.getWorldPosition(new THREE.Vector3());
  const endWorld = chain.end.getWorldPosition(new THREE.Vector3());
  return {
    midWorld,
    endWorld,
    reachedError: endWorld.distanceTo(targetWorld),
  };
}

/** 将施技者/受技者某条肢体的末端直接锚定到另一方具名 Anchor 上 */
export function solveLimbToAnchor(
  actor: Mannequin,
  limb: LimbName,
  targetMannequin: Mannequin,
  anchorName: AnchorName,
  poleWorld: THREE.Vector3,
  offsetWorld?: THREE.Vector3,
  options?: TwoBoneIKOptions,
): TwoBoneIKResult {
  const targetPos = targetMannequin.getAnchorWorldPosition(anchorName, new THREE.Vector3(), true);
  if (offsetWorld) targetPos.add(offsetWorld);
  return solveTwoBoneIK(actor, limb, targetPos, poleWorld, options);
}

/** 向后兼容包装函数（供原有 11 个沙盒场景调用） */
export function solveLimbIK(
  mannequin: Mannequin,
  limb: LimbName,
  targetWorld: THREE.Vector3,
  poleWorld: THREE.Vector3,
  maxFlexDeg = 142,
): void {
  solveTwoBoneIK(mannequin, limb, targetWorld, poleWorld, { maxFlexDeg });
}

/**
 * 将大腿/上臂精准指向某个世界节点（如三角绞中把右膝窝直接扣到左脚踝上），
 * 再按给定屈曲角弯曲小腿/前臂。
 */
export function aimBoneSegment(
  mannequin: Mannequin,
  limb: LimbName,
  midTargetWorld: THREE.Vector3,
  lowerFlexDeg: number,
  poleWorld: THREE.Vector3,
): void {
  mannequin.root.updateMatrixWorld(true);
  const chain = mannequin.getLimbChain(limb);
  const A = chain.upper.getWorldPosition(new THREE.Vector3());
  const parentQ = chain.parent.getWorldQuaternion(new THREE.Quaternion());

  const uDir = midTargetWorld.clone().sub(A);
  if (uDir.lengthSq() < 1e-6) return;
  uDir.normalize();

  const yAxis = uDir.clone().negate();
  const toPole = poleWorld.clone().sub(A);
  const zAxis = toPole.clone().addScaledVector(uDir, -toPole.dot(uDir));
  if (zAxis.lengthSq() < 1e-6) zAxis.set(0, 1, 0);
  zAxis.normalize();

  const xAxis = new THREE.Vector3().crossVectors(yAxis, zAxis).normalize();
  zAxis.crossVectors(xAxis, yAxis).normalize();

  const upperWorldQ = new THREE.Quaternion().setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis),
  );
  chain.upper.quaternion.copy(parentQ.clone().invert().multiply(upperWorldQ));
  const bendRad = clamp(lowerFlexDeg, 0, 145) * DEG;
  chain.mid.rotation.set(chain.isLeg ? bendRad : -bendRad, 0, 0);
  mannequin.root.updateMatrixWorld(true);
}
