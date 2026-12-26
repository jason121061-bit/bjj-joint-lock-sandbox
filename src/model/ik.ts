import * as THREE from 'three';
import type { Mannequin } from '../body/Mannequin';
import type { LimbName } from './types';

const DEG = Math.PI / 180;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/**
 * 解析双骨逆运动学求解器（IK）：
 * - Arms: 弯肘方向为局部 +Z（mid.rotation.x = -bendRad）
 * - Legs: 弯膝方向为局部 -Z，髌骨朝向极向量 poleWorld（mid.rotation.x = +bendRad）
 * 直接反算 upper.quaternion 与 mid.rotation.x，让手掌/脚踝/膝窝真实贴合目标世界坐标点。
 */
export function solveLimbIK(
  mannequin: Mannequin,
  limb: LimbName,
  targetWorld: THREE.Vector3,
  poleWorld: THREE.Vector3,
  maxFlexDeg = 142,
): void {
  mannequin.root.updateMatrixWorld(true);
  const chain = mannequin.getLimbChain(limb);
  const A = chain.upper.getWorldPosition(new THREE.Vector3());
  const parentQ = chain.parent.getWorldQuaternion(new THREE.Quaternion());
  const L1 = chain.L1;
  const L2 = chain.L2;

  const toTarget = targetWorld.clone().sub(A);
  const rawDist = toTarget.length();
  const dir = rawDist > 1e-5 ? toTarget.clone().multiplyScalar(1 / rawDist) : new THREE.Vector3(0, -1, 0);

  const minDist = Math.abs(L1 - L2) + 0.032;
  const maxDist = (L1 + L2) * 0.992;
  const dist = clamp(rawDist, minDist, maxDist);

  // 余弦定理求肩/髋偏离角 alpha 与肘/膝屈曲角 bendRad
  const cosAlpha = clamp((L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist), -1, 1);
  const sinAlpha = Math.sqrt(Math.max(0, 1 - cosAlpha * cosAlpha));
  const cosInner = clamp((L1 * L1 + L2 * L2 - dist * dist) / (2 * L1 * L2), -1, 1);
  const maxRad = maxFlexDeg * DEG;
  const bendRad = clamp(Math.PI - Math.acos(cosInner), 0.05, maxRad);

  // 将极向量投影到垂直于 dir 的平面
  const toPole = poleWorld.clone().sub(A);
  const bendNormal = toPole.clone().addScaledVector(dir, -toPole.dot(dir));
  if (bendNormal.lengthSq() < 1e-6) {
    bendNormal.set(0, 1, 0).addScaledVector(dir, -dir.y);
    if (bendNormal.lengthSq() < 1e-6) bendNormal.set(1, 0, 0).addScaledVector(dir, -dir.x);
  }
  bendNormal.normalize();

  const midWorld = A.clone()
    .addScaledVector(dir, L1 * cosAlpha)
    .addScaledVector(bendNormal, L1 * sinAlpha);
  const adjTarget = A.clone().addScaledVector(dir, dist);

  const uDir = midWorld.clone().sub(A).normalize();
  const lDir = adjTarget.clone().sub(midWorld).normalize();

  // 骨骼局部 -Y 指向远端 => yAxis = -uDir
  const yAxis = uDir.clone().negate();
  let zAxis: THREE.Vector3;

  if (chain.isLeg) {
    // 膝盖髌骨朝向 bendNormal（小腿向局部 -Z 弯曲）
    zAxis = bendNormal.clone().addScaledVector(uDir, -bendNormal.dot(uDir));
  } else {
    // 手臂弯折向局部 +Z，故 zAxis 指向前臂在垂直面上的投影
    zAxis = lDir.clone().addScaledVector(uDir, -lDir.dot(uDir));
    if (zAxis.lengthSq() < 1e-6) zAxis = bendNormal.clone().negate();
  }
  if (zAxis.lengthSq() < 1e-6) zAxis.set(0, 0, 1).addScaledVector(yAxis, -yAxis.z);
  zAxis.normalize();

  const xAxis = new THREE.Vector3().crossVectors(yAxis, zAxis);
  if (xAxis.lengthSq() < 1e-6) xAxis.set(1, 0, 0);
  xAxis.normalize();
  zAxis.crossVectors(xAxis, yAxis).normalize();

  const upperWorldQ = new THREE.Quaternion().setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis),
  );
  chain.upper.quaternion.copy(parentQ.clone().invert().multiply(upperWorldQ));
  chain.mid.rotation.set(chain.isLeg ? bendRad : -bendRad, 0, 0);
  mannequin.root.updateMatrixWorld(true);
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
