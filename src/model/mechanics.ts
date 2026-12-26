import type {
  BodyParams,
  FlexibilityLevel,
  FulcrumDef,
  GripDef,
  MechanicsOutput,
  VerdictCode,
} from './types';
import { VERDICT_TEXT } from './types';

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

const FLEX_DAMAGE_ONSET: Record<FlexibilityLevel, number> = {
  tight: 0.44,
  average: 0.56,
  flexible: 0.68,
};

export interface ArmbarEvalInput {
  values: Record<string, number>;
  enabledFulcrums: ReadonlySet<string>;
  fulcrums: FulcrumDef[];
  grip: GripDef;
  body: BodyParams;
}

/**
 * 纯函数力学计算引擎（十字固，严格遵守说明书第 6 节计算顺序）：
 * 1. 支点闭合 % = 已塞入支点权重相加（髋45 + 双膝25 + 腿压30）
 * 2. 余量消除 % = 紧密度 × 0.6 + 支点闭合 × 0.4
 * 3. 关节受力 = 施力 × 握法系数 × 体重差系数 × 余量系数，扣掉对方抵抗和泄力
 * 4. 疼痛与损伤从同一个「受力」出发走两条曲线（十字固为痛感先到类型）
 * 5. 只返回 5 种规定的一句话判定之一
 */
export function evaluateArmbarMechanics(input: ArmbarEvalInput): MechanicsOutput {
  const { values, enabledFulcrums, fulcrums, grip, body } = input;

  const straighten = clamp(values.straighten ?? 82, 0, 100);
  const thumbDeg = clamp(values.thumbDeg ?? 0, -90, 90);
  const bendResist = clamp(values.bendResist ?? 20, 0, 100);
  const hipPush = clamp(values.hipPush ?? 65, 0, 100);
  const tightness = clamp(values.tightness ?? 80, 0, 100);

  // 1. 支点闭合 %
  let fulcrumClosed = 0;
  for (const f of fulcrums) {
    if (enabledFulcrums.has(f.id)) fulcrumClosed += f.weight;
  }
  fulcrumClosed = clamp(fulcrumClosed, 0, 100);

  const hasHip = enabledFulcrums.has('hip_wedge');
  const hasKnees = enabledFulcrums.has('knees_pinch');
  const hasLegChest = enabledFulcrums.has('leg_chest');

  // 2. 余量消除 %
  const slackElim = clamp(tightness * 0.6 + fulcrumClosed * 0.4, 0, 100);

  // 体重差系数 & 杠杆倍率（施力点离肘越远越省力，解释以小博大）
  const weightRatio = clamp(body.attackerKg / Math.max(40, body.defenderKg), 0.55, 1.65);
  const leverageMultiplier = Number(
    clamp(
      (2.45 * grip.leverRatio) * (0.45 + 0.55 * (hasHip ? 1 : 0.35)) * (0.72 + 0.28 * (slackElim / 100)),
      0.7,
      3.6,
    ).toFixed(1),
  );

  // 拇指朝向偏离折损：0° 朝天传力 100%，偏到 ±90° 时肘关节侧闪大幅泄力
  const thumbRad = (Math.abs(thumbDeg) * Math.PI) / 180;
  const thumbAlign = clamp(Math.cos(thumbRad * 0.92), 0.14, 1.0);

  // 髋顶推只有“髋顶肘后”支点在位时才生效
  const activeHipPush = hasHip ? hipPush / 100 : 0;

  // 施力项：压腕伸直度为主 + 髋部顶推为辅
  const rawDrive = clamp((straighten / 100) * 0.72 + activeHipPush * 0.48, 0, 1.25);

  // 体重与余量放大项
  const weightFactor = 0.78 + 0.22 * weightRatio;
  const slackFactor = 0.24 + 0.86 * (slackElim / 100);

  // 缺口泄力（缺髋支点损失最大）
  let leakLoss = 0;
  if (!hasHip) leakLoss += 0.46;
  if (!hasKnees) leakLoss += 0.16;
  if (!hasLegChest) leakLoss += 0.18;
  // 拇指偏离与单手握法叠加额外泄力
  leakLoss += (1 - thumbAlign) * (0.42 + (1 - grip.escapeResist) * 0.25);
  leakLoss = clamp(leakLoss, 0, 0.82);

  // 对方屈肘抵抗：肘越弯（straighten 低）肱二头肌力量越强；一旦接近伸直（>80）抗力大幅衰减！
  const elbowMuscleLeverage = clamp(1 - (straighten - 15) / 80, 0.08, 1.0);
  const defenderWeightFactor = clamp(body.defenderKg / Math.max(40, body.attackerKg), 0.65, 1.65);
  const defenderEffectiveResist = clamp(
    (bendResist / 100) * elbowMuscleLeverage * defenderWeightFactor * 0.46 * (1.2 - grip.escapeResist * 0.35),
    0,
    0.72,
  );

  // 3. 净关节受力（0..1）
  const effectiveLoad = rawDrive * grip.gripFactor * weightFactor * slackFactor * thumbAlign;
  const jointStress = clamp(effectiveLoad * (1 - leakLoss) - defenderEffectiveResist * 0.65, 0, 1.0);

  // 4. 痛感先行曲线（十字固：痛感先爬升提醒拍垫，柔韧度决定损伤起始点）
  const pain = clamp(Math.pow(jointStress, 0.74) * 10.6, 0, 10);
  const onset = FLEX_DAMAGE_ONSET[body.flexibility];
  const damageRaw = jointStress <= onset
    ? (jointStress / onset) * 2.2
    : 2.2 + Math.pow((jointStress - onset) / (1 - onset), 1.12) * 7.8;
  const damage = clamp(damageRaw, 0, 10);

  // 是否可逃 & 泄力百分比
  const canEscape = !hasHip || fulcrumClosed < 95 || tightness < 55 || Math.abs(thumbDeg) >= 52;
  let escapeReliefPct = 0;
  if (canEscape) {
    escapeReliefPct = Math.round(
      clamp(
        (!hasHip ? 62 : 0) +
          (!hasKnees ? 22 : 0) +
          (!hasLegChest ? 24 : 0) +
          (tightness < 55 ? (55 - tightness) * 0.7 : 0) +
          (Math.abs(thumbDeg) >= 52 ? 26 : 0),
        18,
        92,
      ),
    );
  }

  // 5. 五种固定判定文案（严格按优先级）
  let verdict: VerdictCode = 'no_threat';
  let detailNote = '先把压腕伸直度与支点调到位，感受受力变化。';

  if (damage >= 7.2) {
    verdict = 'over_limit';
    detailNote = '肘部前囊与尺侧副韧带已超耐受，训练中应立刻拍垫、松手。';
  } else if (pain >= 6.8 && damage >= 5.2 && !canEscape) {
    verdict = 'over_limit';
    detailNote = '支点闭合且痛感强烈，继续加压将伤及肘部韧带，应立刻收力。';
  } else if (canEscape && (straighten >= 25 || hipPush >= 25)) {
    verdict = 'gap_escapable';
    if (!hasHip) {
      detailNote = '缺少“髋顶肘后”核心支点，肘尖无支撑，可转拇指翻身抽手逃脱。';
    } else if (Math.abs(thumbDeg) >= 52) {
      detailNote = '拇指偏离朝天角度过大，受力打不到肘窝正中，容易被顺势翻滚卸力。';
    } else if (tightness < 55) {
      detailNote = '控制紧密度偏低、余量过大，对方有机会屈肘抱手或翻身。';
    } else {
      detailNote = '支点未完全闭合（膝夹或压胸缺失），对方仍有逃脱空间。';
    }
  } else if (jointStress < 0.24) {
    verdict = 'no_threat';
    detailNote =
      straighten < 45 && bendResist > 40
        ? '肘部仍较弯、肱二头肌处于强势区，对方可以屈肘抱手顶住。'
        : '当前压腕或髋顶推力度较小，肘关节仍处于安全活动余量内。';
  } else {
    verdict = 'forming';
    detailNote = '三支点已就位、逃脱被封堵；继续微收余量或轻顶髋部即可完成。';
  }

  return {
    pain: Number(pain.toFixed(1)),
    damage: Number(damage.toFixed(1)),
    slackElim: Math.round(slackElim),
    fulcrumClosed: Math.round(fulcrumClosed),
    jointStress,
    leverageMultiplier,
    defenderEffectiveResist,
    canEscape,
    escapeReliefPct,
    verdict,
    verdictText: VERDICT_TEXT[verdict],
    detailNote,
    targetStructureLabel: '右肘尺侧副韧带 (UCL) / 前关节囊',
  };
}
