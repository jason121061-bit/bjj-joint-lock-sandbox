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
 * 十字固姿态映射（纯函数）：
 * - straighten 0 → 肘弯约 90°；100 → 略超伸（-10°）
 * - bendResist 依据当前伸直度产生实际回弯（手臂越接近伸直，二头肌回弯越无力！）
 * - hipPush 在髋支点在位时把右肩/右肘略微向上顶起
 */
export function mapArmbarSlidersToPose(
  values: Record<string, number>,
  enabledFulcrums: ReadonlySet<string>,
): JointAngles {
  const straighten = clamp(values.straighten ?? 82, 0, 100);
  const thumbDeg = clamp(values.thumbDeg ?? 0, -90, 90);
  const bendResist = clamp(values.bendResist ?? 20, 0, 100);
  const hipPush = clamp(values.hipPush ?? 65, 0, 100);
  const tightness = clamp(values.tightness ?? 80, 0, 100);

  const hasHip = enabledFulcrums.has('hip_wedge');
  const hasLegChest = enabledFulcrums.has('leg_chest');

  // 目标屈肘角：压腕伸直度 0 => 88°；100 => -10°（略超伸）
  const baseElbow = lerp(88, -10, straighten / 100);
  // 肘越弯对方回拉越有效；接近伸直进入肌肉死角
  const resistFactor = clamp(1 - (straighten - 15) / 80, 0.06, 1.0);
  const resistBend = (bendResist / 100) * 34 * resistFactor;
  const elbowFlexR = clamp(baseElbow + resistBend, -12, 118);

  // 失去髋支点时，右肩略向垫面沉落泄力；有髋支点并顶推时肩肘被向上托举
  const hipLift = hasHip ? (hipPush / 100) * 14 : -14;

  // 若无压胸支点且紧密度低，受技者上身微微抬起有翻滚空间
  const spineFlex = hasLegChest ? lerp(6, 0, tightness / 100) : lerp(18, 8, tightness / 100);
  // 拇指朝向偏得很远时，肩和骨盆跟着略微顺势扭转（直观展示“搭便车”倾向）
  const pelvisSide = (thumbDeg / 90) * (hasHip && hasLegChest ? 4 : 18);

  // 右臂仰卧垂直指向天花板偏头胸方向，最方便清晰看到肘超伸、支点垫块和拇指！
  const shoulderFlexR = clamp(92 + hipLift * 0.5, 76, 106);
  const shoulderAbductR = -8;
  // 左臂自然护胸（防抱手示意），与右侧主靶彻底分开
  const shoulderFlexL = 32;
  const shoulderAbductL = 26;
  const elbowFlexL = 82;

  return {
    pelvisTilt: 0, // 仰卧平躺垫面（暖白前胸朝天，深石板灰后背贴垫）
    pelvisTurn: 0,
    pelvisSide,
    spineFlex,
    neckFlex: 12,

    shoulderFlexR,
    shoulderAbductR,
    shoulderTwistR: (thumbDeg / 90) * 10,
    elbowFlexR,
    forearmTwistR: thumbDeg,
    wristFlexR: straighten > 50 ? lerp(0, -14, (straighten - 50) / 50) : 0,

    shoulderFlexL,
    shoulderAbductL,
    shoulderTwistL: -18,
    elbowFlexL,
    forearmTwistL: -25,
    wristFlexL: 0,

    // 双腿自然屈膝踩垫，清楚拉开下肢轮廓不遮挡上半身
    hipFlexR: 54,
    hipAbductR: -14,
    hipTwistR: -8,
    kneeFlexR: 78,
    tibiaTwistR: 0,
    ankleFlexR: 8,

    hipFlexL: 58,
    hipAbductL: 16,
    hipTwistL: 8,
    kneeFlexL: 84,
    tibiaTwistL: 0,
    ankleFlexL: 8,
  };
}
