import type { JointAngles } from './types';

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** 拇指朝向白话文案 */
export function describeThumbAngle(deg: number): string {
  if (Math.abs(deg) <= 14) return '朝天（正中）';
  if (deg < -14) return '朝内偏（旋前）';
  return '朝外偏（旋后）';
}

/**
 * 通用基准姿态工厂（默认仰卧平躺零位）：
 * 站立时传 pelvisTilt: 90；俯卧时传 pelvisTilt: 180；仰卧时为 0。
 */
export function createBasePose(overrides?: Partial<JointAngles>): JointAngles {
  const base: JointAngles = {
    pelvisTilt: 0,
    pelvisTurn: 0,
    pelvisSide: 0,
    spineFlex: 0,
    spineTurn: 0,
    neckFlex: 0,
    neckTurn: 0,

    shoulderFlexR: 0,
    shoulderAbductR: 0,
    shoulderTwistR: 0,
    elbowFlexR: 12,
    forearmTwistR: 0,
    wristFlexR: 0,

    shoulderFlexL: 0,
    shoulderAbductL: 0,
    shoulderTwistL: 0,
    elbowFlexL: 12,
    forearmTwistL: 0,
    wristFlexL: 0,

    hipFlexR: 0,
    hipAbductR: 0,
    hipTwistR: 0,
    kneeFlexR: 0,
    tibiaTwistR: 0,
    ankleFlexR: 0,

    hipFlexL: 0,
    hipAbductL: 0,
    hipTwistL: 0,
    kneeFlexL: 0,
    tibiaTwistL: 0,
    ankleFlexL: 0,
  };
  return overrides ? { ...base, ...overrides } : base;
}

/**
 * 十字固受技者姿态映射（纯函数）
 */
export function mapArmbarSlidersToPose(
  values: Record<string, number>,
  enabledFulcrums: ReadonlySet<string>,
): JointAngles {
  const straighten = clamp(values.straighten ?? 74, 0, 100);
  const thumbDeg = clamp(values.thumbDeg ?? 0, -90, 90);
  const bendResist = clamp(values.bendResist ?? 20, 0, 100);
  const hipPush = clamp(values.hipPush ?? 68, 0, 100);
  const tightness = clamp(values.tightness ?? 82, 0, 100);

  const hasHip = enabledFulcrums.has('hip_wedge');
  const hasLegChest = enabledFulcrums.has('leg_chest');

  const baseElbow = lerp(88, -10, straighten / 100);
  const resistFactor = clamp(1 - (straighten - 15) / 80, 0.06, 1.0);
  const resistBend = (bendResist / 100) * 34 * resistFactor;
  const elbowFlexR = clamp(baseElbow + resistBend, -12, 118);

  const hipLift = hasHip ? (hipPush / 100) * 14 : -14;
  const spineFlex = hasLegChest ? lerp(6, 0, tightness / 100) : lerp(18, 8, tightness / 100);
  const pelvisSide = (thumbDeg / 90) * (hasHip && hasLegChest ? 4 : 18);

  return createBasePose({
    pelvisTilt: 0,
    pelvisSide,
    spineFlex,
    neckFlex: 12,
    shoulderFlexR: clamp(92 + hipLift * 0.5, 76, 106),
    shoulderAbductR: -8,
    shoulderTwistR: (thumbDeg / 90) * 10,
    elbowFlexR,
    forearmTwistR: thumbDeg,
    wristFlexR: straighten > 50 ? lerp(0, -14, (straighten - 50) / 50) : 0,
    shoulderFlexL: 32,
    shoulderAbductL: 26,
    shoulderTwistL: -18,
    elbowFlexL: 82,
    forearmTwistL: -25,
    hipFlexR: 54,
    hipAbductR: -14,
    hipTwistR: -8,
    kneeFlexR: 78,
    ankleFlexR: 8,
    hipFlexL: 58,
    hipAbductL: 16,
    hipTwistL: 8,
    kneeFlexL: 84,
    ankleFlexL: 8,
  });
}
