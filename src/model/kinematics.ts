import type { JointAngles } from './types';

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * 第一阶段纯函数运动学映射：
 * 将 3 根柔术白话测试滑杆（躺姿↔坐姿、右肘弯曲、右前臂转拇指）
 * 严格限制在成人常见安全活动范围内，避免骨折、穿模、飞天。
 */
export function mapStage1SlidersToPose(values: Record<string, number>): JointAngles {
  const sitPct = clamp(values.sitUp ?? 0, 0, 100) / 100;
  const elbowFlexR = clamp(values.elbowFlexR ?? 35, 0, 135);
  const forearmTwistR = clamp(values.forearmTwistR ?? 0, -80, 80);

  // 躺姿(0%)时：pelvisTilt = 0（仰卧平躺，前胸朝上 +Y，脚朝 +Z，头朝 -Z）
  // 坐姿(100%)时：pelvisTilt = 82（上身挺起略前倾），同时自然屈髋屈膝踩垫
  const pelvisTilt = lerp(0, 82, sitPct);
  const spineFlex = lerp(4, 10, sitPct);
  const neckFlex = lerp(12, 8, sitPct);

  // 右臂抬离身体外侧一点，方便用户一眼观察雾灰右臂、肘球铰与拇指旋转
  const shoulderFlexR = lerp(24, 38, sitPct);
  const shoulderAbductR = lerp(-24, -18, sitPct);
  const shoulderTwistR = lerp(18, 0, sitPct);

  // 左臂自然轻放左侧作色彩和空间参照（天青蓝）
  const shoulderFlexL = lerp(10, 20, sitPct);
  const shoulderAbductL = lerp(20, 16, sitPct);
  const shoulderTwistL = lerp(-12, 0, sitPct);
  const elbowFlexL = lerp(26, 36, sitPct);

  // 双腿在躺姿时略屈膝放松，坐姿时屈髋屈膝双脚平稳踩地
  const hipFlex = lerp(28, 72, sitPct);
  const kneeFlex = lerp(42, 82, sitPct);
  const ankleFlex = lerp(0, -10, sitPct);

  return {
    pelvisTilt,
    pelvisTurn: 0,
    pelvisSide: 0,
    spineFlex,
    neckFlex,

    shoulderFlexR,
    shoulderAbductR,
    shoulderTwistR,
    elbowFlexR,
    forearmTwistR,
    wristFlexR: 0,

    shoulderFlexL,
    shoulderAbductL,
    shoulderTwistL,
    elbowFlexL,
    forearmTwistL: 0,
    wristFlexL: 0,

    hipFlexR: hipFlex,
    hipAbductR: -10,
    hipTwistR: -8,
    kneeFlexR: kneeFlex,
    tibiaTwistR: 0,
    ankleFlexR: ankleFlex,

    hipFlexL: hipFlex,
    hipAbductL: 10,
    hipTwistL: 8,
    kneeFlexL: kneeFlex,
    tibiaTwistL: 0,
    ankleFlexL: ankleFlex,
  };
}

/** 拇指朝向白话文案 */
export function describeThumbAngle(deg: number): string {
  if (Math.abs(deg) <= 12) return '朝天（中立）';
  if (deg < -12) return '朝内（旋前）';
  return '朝外（旋后）';
}
