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

function sumFulcrums(fulcrums: FulcrumDef[], enabled: ReadonlySet<string>): number {
  let total = 0;
  for (const f of fulcrums) {
    if (enabled.has(f.id)) total += f.weight;
  }
  return clamp(total, 0, 100);
}

export interface ArmbarEvalInput {
  values: Record<string, number>;
  enabledFulcrums: ReadonlySet<string>;
  fulcrums: FulcrumDef[];
  grip: GripDef;
  body: BodyParams;
}

/**
 * 纯函数力学计算引擎（十字固，严格遵守说明书第 6 节计算顺序）
 */
export function evaluateArmbarMechanics(input: ArmbarEvalInput): MechanicsOutput {
  const { values, enabledFulcrums, fulcrums, grip, body } = input;

  const straighten = clamp(values.straighten ?? 82, 0, 100);
  const thumbDeg = clamp(values.thumbDeg ?? 0, -90, 90);
  const bendResist = clamp(values.bendResist ?? 20, 0, 100);
  const hipPush = clamp(values.hipPush ?? 65, 0, 100);
  const tightness = clamp(values.tightness ?? 80, 0, 100);

  const fulcrumClosed = sumFulcrums(fulcrums, enabledFulcrums);
  const hasHip = enabledFulcrums.has('hip_wedge');
  const hasKnees = enabledFulcrums.has('knees_pinch');
  const hasLegChest = enabledFulcrums.has('leg_chest');

  const slackElim = clamp(tightness * 0.6 + fulcrumClosed * 0.4, 0, 100);

  const weightRatio = clamp(body.attackerKg / Math.max(40, body.defenderKg), 0.55, 1.65);
  const leverageMultiplier = Number(
    clamp(
      2.45 * grip.leverRatio * (0.45 + 0.55 * (hasHip ? 1 : 0.35)) * (0.72 + 0.28 * (slackElim / 100)),
      0.7,
      3.6,
    ).toFixed(1),
  );

  const thumbRad = (Math.abs(thumbDeg) * Math.PI) / 180;
  const thumbAlign = clamp(Math.cos(thumbRad * 0.92), 0.14, 1.0);
  const activeHipPush = hasHip ? hipPush / 100 : 0;
  const rawDrive = clamp((straighten / 100) * 0.72 + activeHipPush * 0.48, 0, 1.25);

  const weightFactor = 0.78 + 0.22 * weightRatio;
  const slackFactor = 0.24 + 0.86 * (slackElim / 100);

  let leakLoss = 0;
  if (!hasHip) leakLoss += 0.46;
  if (!hasKnees) leakLoss += 0.16;
  if (!hasLegChest) leakLoss += 0.18;
  leakLoss += (1 - thumbAlign) * (0.42 + (1 - grip.escapeResist) * 0.25);
  leakLoss = clamp(leakLoss, 0, 0.82);

  const elbowMuscleLeverage = clamp(1 - (straighten - 15) / 80, 0.08, 1.0);
  const defenderWeightFactor = clamp(body.defenderKg / Math.max(40, body.attackerKg), 0.65, 1.65);
  const defenderEffectiveResist = clamp(
    (bendResist / 100) * elbowMuscleLeverage * defenderWeightFactor * 0.46 * (1.2 - grip.escapeResist * 0.35),
    0,
    0.72,
  );

  const effectiveLoad = rawDrive * grip.gripFactor * weightFactor * slackFactor * thumbAlign;
  const jointStress = clamp(effectiveLoad * (1 - leakLoss) - defenderEffectiveResist * 0.65, 0, 1.0);

  const pain = clamp(Math.pow(jointStress, 0.74) * 10.6, 0, 10);
  const onset = FLEX_DAMAGE_ONSET[body.flexibility];
  const damageRaw =
    jointStress <= onset
      ? (jointStress / onset) * 2.2
      : 2.2 + Math.pow((jointStress - onset) / (1 - onset), 1.12) * 7.8;
  const damage = clamp(damageRaw, 0, 10);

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

export interface PainFirstJointInput {
  fulcrums: FulcrumDef[];
  enabledFulcrums: ReadonlySet<string>;
  keyFulcrumId: string;
  grip: GripDef;
  body: BodyParams;
  tightness: number; // 0..100
  primaryDrive: number; // 0..100
  secondaryDrive: number; // 0..100
  resist: number; // 0..100
  resistLeverage: number; // 0..1 (e.g. bends lower => higher)
  baseLever: number;
  targetStructureLabel: string;
  notes: {
    overLimit: string;
    keyGap: string;
    looseGap: string;
    otherGap: string;
    noThreat: string;
    forming: string;
  };
}

/**
 * 曲线类型 1：痛感先到关节锁通用纯函数（美式肩锁、木村锁、膝十字固）
 */
export function evaluatePainFirstJointLock(p: PainFirstJointInput): MechanicsOutput {
  const fulcrumClosed = sumFulcrums(p.fulcrums, p.enabledFulcrums);
  const hasKey = p.enabledFulcrums.has(p.keyFulcrumId);
  const tightness = clamp(p.tightness, 0, 100);
  const slackElim = clamp(tightness * 0.6 + fulcrumClosed * 0.4, 0, 100);

  const weightRatio = clamp(p.body.attackerKg / Math.max(40, p.body.defenderKg), 0.55, 1.65);
  const weightFactor = 0.78 + 0.22 * weightRatio;
  const slackFactor = 0.24 + 0.86 * (slackElim / 100);

  let leakLoss = 0;
  for (const f of p.fulcrums) {
    if (!p.enabledFulcrums.has(f.id)) {
      leakLoss += (f.weight / 100) * (f.id === p.keyFulcrumId ? 1.05 : 0.78);
    }
  }
  leakLoss = clamp(leakLoss, 0, 0.82);

  const defFactor = clamp(p.body.defenderKg / Math.max(40, p.body.attackerKg), 0.65, 1.65);
  const defenderEffectiveResist = clamp(
    (p.resist / 100) * clamp(p.resistLeverage, 0.12, 1.0) * defFactor * 0.44 * (1.2 - p.grip.escapeResist * 0.35),
    0,
    0.72,
  );

  const rawDrive = clamp((p.primaryDrive / 100) * 0.68 + (p.secondaryDrive / 100) * 0.48, 0, 1.25);
  const effectiveLoad = rawDrive * p.grip.gripFactor * weightFactor * slackFactor;
  const jointStress = clamp(effectiveLoad * (1 - leakLoss) - defenderEffectiveResist * 0.62, 0, 1.0);

  const leverageMultiplier = Number(
    clamp(
      p.baseLever * p.grip.leverRatio * (hasKey ? 1 : 0.58) * (0.7 + 0.3 * (slackElim / 100)),
      0.7,
      3.8,
    ).toFixed(1),
  );

  const pain = clamp(Math.pow(jointStress, 0.76) * 10.5, 0, 10);
  const onset = FLEX_DAMAGE_ONSET[p.body.flexibility];
  const damage = clamp(
    jointStress <= onset
      ? (jointStress / onset) * 2.1
      : 2.1 + Math.pow((jointStress - onset) / (1 - onset), 1.14) * 7.9,
    0,
    10,
  );

  const canEscape = !hasKey || fulcrumClosed < 95 || tightness < 55;
  const escapeReliefPct = canEscape
    ? Math.round(
        clamp(
          (100 - fulcrumClosed) * 0.82 + (!hasKey ? 28 : 0) + (tightness < 55 ? (55 - tightness) * 0.65 : 0),
          20,
          92,
        ),
      )
    : 0;

  let verdict: VerdictCode = 'no_threat';
  let detailNote = p.notes.noThreat;
  if (damage >= 7.2 || (pain >= 6.8 && damage >= 5.2 && !canEscape)) {
    verdict = 'over_limit';
    detailNote = p.notes.overLimit;
  } else if (canEscape && (p.primaryDrive >= 22 || p.secondaryDrive >= 25)) {
    verdict = 'gap_escapable';
    detailNote = !hasKey ? p.notes.keyGap : tightness < 55 ? p.notes.looseGap : p.notes.otherGap;
  } else if (jointStress < 0.24) {
    verdict = 'no_threat';
    detailNote = p.notes.noThreat;
  } else {
    verdict = 'forming';
    detailNote = p.notes.forming;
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
    targetStructureLabel: p.targetStructureLabel,
  };
}

/**
 * 曲线类型 2：静默撕裂曲线（内侧足跟勾 — 痛感偏晚，损伤已先行攀升）
 */
export function evaluateInsideHeelHookMechanics(input: ArmbarEvalInput): MechanicsOutput {
  const { values, enabledFulcrums, fulcrums, grip, body } = input;
  const kneeLock = clamp(values.kneeLock ?? 84, 0, 100);
  const heelTwist = clamp(values.heelTwist ?? 26, 0, 45);
  const rollEscape = clamp(values.rollEscape ?? 18, 0, 100);
  const tightness = clamp(values.tightness ?? 82, 0, 100);

  const fulcrumClosed = sumFulcrums(fulcrums, enabledFulcrums);
  const hasKneeLine = enabledFulcrums.has('knee_line');
  const hasHipBlock = enabledFulcrums.has('hip_block');
  const hasHeelCup = enabledFulcrums.has('heel_cup');

  const slackElim = clamp(tightness * 0.48 + kneeLock * 0.24 + fulcrumClosed * 0.28, 0, 100);
  const weightRatio = clamp(body.attackerKg / Math.max(40, body.defenderKg), 0.55, 1.65);

  let leakLoss = 0;
  if (!hasKneeLine) leakLoss += 0.44;
  if (!hasHipBlock) leakLoss += 0.26;
  if (!hasHeelCup) leakLoss += 0.34;
  leakLoss = clamp(leakLoss, 0, 0.86);

  const twistNorm = heelTwist / 45;
  const lockFactor = hasKneeLine ? 0.55 + 0.45 * (kneeLock / 100) : 0.22;
  const rollRelief = canRollHeelHook(hasKneeLine, hasHipBlock, kneeLock, tightness)
    ? (rollEscape / 100) * 0.62
    : (rollEscape / 100) * 0.08;

  const rawDrive = clamp(twistNorm * 1.18 * (0.45 + 0.55 * lockFactor), 0, 1.25);
  const effectiveLoad = rawDrive * grip.gripFactor * (0.8 + 0.2 * weightRatio) * (0.3 + 0.78 * (slackElim / 100));
  const jointStress = clamp(effectiveLoad * (1 - leakLoss) - rollRelief, 0, 1.0);

  // 内侧足跟勾关键特征：痛感爬升迟缓，膝部韧带结构损伤先突破阈值！
  const flexShift = body.flexibility === 'tight' ? 0.07 : body.flexibility === 'flexible' ? -0.07 : 0;
  const pain = clamp(Math.pow(jointStress, 1.38) * 6.4, 0, 10);
  const damage = clamp(Math.pow(clamp(jointStress + flexShift, 0, 1), 0.86) * 11.4, 0, 10);

  const canEscape = canRollHeelHook(hasKneeLine, hasHipBlock, kneeLock, tightness) || !hasHeelCup;
  const escapeReliefPct = canEscape
    ? Math.round(
        clamp(
          (!hasKneeLine ? 58 : 0) +
            (!hasHipBlock ? 32 : 0) +
            (!hasHeelCup ? 36 : 0) +
            (kneeLock < 55 ? (55 - kneeLock) * 0.65 : 0) +
            (tightness < 55 ? (55 - tightness) * 0.55 : 0),
          22,
          94,
        ),
      )
    : 0;

  let verdict: VerdictCode = 'no_threat';
  let detailNote = '先把膝线夹稳、足跟杯扣好，观察小腿相对大腿外旋时的痛感与损伤差。';

  if (damage >= 7.2) {
    verdict = 'over_limit';
    detailNote = '膝部 ACL/MCL 示意负荷已严重超限，内侧足跟勾绝不可发力硬拧，立刻拍垫松手。';
  } else if (damage >= 4.4 && pain < 4.5 && hasHeelCup && hasKneeLine) {
    verdict = 'silent_risk';
    detailNote = '痛感尚不强烈，但膝线封死后的扭转已让 ACL/MCL 进入高风险区，训练中必须提前拍垫！';
  } else if (canEscape && twistNorm >= 0.16) {
    verdict = 'gap_escapable';
    if (!hasKneeLine) detailNote = '缺少“膝线夹腿”，受技者可以抽回膝盖、顺扭转方向翻滚卸力。';
    else if (!hasHipBlock) detailNote = '髋部未封挡旋转，受技者顺势翻滚即可大幅卸掉小腿扭力。';
    else if (!hasHeelCup) detailNote = '足跟未杯扣到位，脚跟容易藏起脱钩。';
    else detailNote = '膝线夹持或紧密度偏低，仍有顺势翻滚逃脱窗口。';
  } else if (jointStress < 0.22) {
    verdict = 'no_threat';
    detailNote = '扭转角度或控制紧密度尚低，膝关节目前仍在余量范围内。';
  } else {
    verdict = 'forming';
    detailNote = '膝线与足跟控制成形；教学演示只需微调即可体会“不痛先伤”的风险。';
  }

  const leverageMultiplier = Number(
    clamp(2.9 * grip.leverRatio * (hasKneeLine ? 1.0 : 0.48) * (0.72 + 0.28 * (slackElim / 100)), 0.8, 3.9).toFixed(1),
  );

  return {
    pain: Number(pain.toFixed(1)),
    damage: Number(damage.toFixed(1)),
    slackElim: Math.round(slackElim),
    fulcrumClosed: Math.round(fulcrumClosed),
    jointStress,
    leverageMultiplier,
    defenderEffectiveResist: clamp(rollRelief, 0, 0.72),
    canEscape,
    escapeReliefPct,
    verdict,
    verdictText: VERDICT_TEXT[verdict],
    detailNote,
    targetStructureLabel: '右膝前交叉韧带 (ACL) / 内侧副韧带 (MCL)',
  };
}

function canRollHeelHook(
  hasKneeLine: boolean,
  hasHipBlock: boolean,
  kneeLock: number,
  tightness: number,
): boolean {
  return !hasKneeLine || !hasHipBlock || kneeLock < 55 || tightness < 55;
}

export interface ChokeEvalInput {
  fulcrums: FulcrumDef[];
  enabledFulcrums: ReadonlySet<string>;
  keyFulcrumId: string;
  grip: GripDef;
  body: BodyParams;
  depth: number; // 0..100
  squeeze: number; // 0..100
  assist: number; // 0..100 (后手压头 / 拉头)
  assistEnabled: boolean;
  resist: number; // 0..100 (收下巴 / 抬头)
  targetStructureLabel: string;
  notes: {
    overLimit: string;
    keyGap: string;
    looseGap: string;
    noThreat: string;
    forming: string;
  };
}

/**
 * 曲线类型 3：血管绞技（裸绞、三角绞）
 * pain 字段映射为「血流受阻 (0..10)」，damage 字段映射为「失神风险 (0..10)」
 */
export function evaluateChokeMechanics(c: ChokeEvalInput): MechanicsOutput {
  const fulcrumClosed = sumFulcrums(c.fulcrums, c.enabledFulcrums);
  const hasKey = c.enabledFulcrums.has(c.keyFulcrumId);
  const slackElim = clamp(c.squeeze * 0.6 + fulcrumClosed * 0.4, 0, 100);
  const weightRatio = clamp(c.body.attackerKg / Math.max(40, c.body.defenderKg), 0.6, 1.5);

  let leakLoss = 0;
  for (const f of c.fulcrums) {
    if (!c.enabledFulcrums.has(f.id)) leakLoss += (f.weight / 100) * 0.72;
  }
  leakLoss = clamp(leakLoss, 0, 0.78);

  const assistFactor = c.assistEnabled ? (c.assist / 100) * 0.30 : 0;
  const rawDrive = clamp((c.depth / 100) * 0.56 + (c.squeeze / 100) * 0.44 + assistFactor, 0, 1.25);

  // 收下巴/抬头抵抗在深度低时有效，一旦深度到位并夹紧就很难扛住
  const depthDefenseLoss = clamp(1 - (c.depth - 20) / 75, 0.14, 1.0);
  const defenderEffectiveResist = clamp(
    (c.resist / 100) * depthDefenseLoss * 0.46 * (1.15 - c.grip.escapeResist * 0.32),
    0,
    0.72,
  );

  const occlusionStress = clamp(
    rawDrive * c.grip.gripFactor * (0.88 + 0.12 * weightRatio) * (0.28 + 0.78 * (slackElim / 100)) * (1 - leakLoss) -
      defenderEffectiveResist * 0.58,
    0,
    1.0,
  );

  const occlusion = clamp(Math.pow(occlusionStress, 0.85) * 10.6, 0, 10);
  const blackoutRisk = clamp(
    occlusionStress < 0.35
      ? occlusionStress * 4.5
      : 1.58 + Math.pow((occlusionStress - 0.35) / 0.65, 1.08) * 8.42,
    0,
    10,
  );

  const canEscape = !hasKey || fulcrumClosed < 92 || c.squeeze < 50 || c.depth < 42;
  const escapeReliefPct = canEscape
    ? Math.round(
        clamp(
          (100 - fulcrumClosed) * 0.78 +
            (c.squeeze < 50 ? (50 - c.squeeze) * 0.65 : 0) +
            (c.depth < 42 ? (42 - c.depth) * 0.7 : 0),
          18,
          90,
        ),
      )
    : 0;

  let verdict: VerdictCode = 'no_threat';
  let detailNote = c.notes.noThreat;
  if (blackoutRisk >= 7.0 || (occlusion >= 7.6 && !canEscape)) {
    verdict = 'over_limit';
    detailNote = c.notes.overLimit;
  } else if (canEscape && (c.depth >= 28 || c.squeeze >= 28)) {
    verdict = 'gap_escapable';
    detailNote = !hasKey ? c.notes.keyGap : c.notes.looseGap;
  } else if (occlusionStress < 0.24) {
    verdict = 'no_threat';
    detailNote = c.notes.noThreat;
  } else {
    verdict = 'forming';
    detailNote = c.notes.forming;
  }

  return {
    pain: Number(occlusion.toFixed(1)),
    damage: Number(blackoutRisk.toFixed(1)),
    slackElim: Math.round(slackElim),
    fulcrumClosed: Math.round(fulcrumClosed),
    jointStress: occlusionStress,
    leverageMultiplier: Number(clamp(2.2 * c.grip.leverRatio * (0.75 + 0.25 * (slackElim / 100)), 0.8, 3.2).toFixed(1)),
    defenderEffectiveResist,
    canEscape,
    escapeReliefPct,
    verdict,
    verdictText: VERDICT_TEXT[verdict],
    detailNote,
    targetStructureLabel: c.targetStructureLabel,
  };
}

export interface ControlEvalInput {
  fulcrums: FulcrumDef[];
  enabledFulcrums: ReadonlySet<string>;
  keyFulcrumId: string;
  grip: GripDef;
  body: BodyParams;
  driveA: number; // 0..100
  driveB: number; // 0..100
  tightness: number; // 0..100
  resist: number; // 0..100
  targetStructureLabel: string;
  mode: 'wrestling' | 'pin';
  notes: {
    keyGap: string;
    otherGap: string;
    looseGap: string;
    noThreat: string;
    forming: string;
  };
}

/**
 * 摔跤破衡与上位压制困人纯函数计算（pain=破衡/压迫感，damage=摔倒把握/锁困稳度）
 */
export function evaluateControlMechanics(c: ControlEvalInput): MechanicsOutput {
  const fulcrumClosed = sumFulcrums(c.fulcrums, c.enabledFulcrums);
  const hasKey = c.enabledFulcrums.has(c.keyFulcrumId);
  const slackElim = clamp(c.tightness * 0.56 + fulcrumClosed * 0.44, 0, 100);
  const weightRatio = clamp(c.body.attackerKg / Math.max(40, c.body.defenderKg), 0.58, 1.65);

  let leakLoss = 0;
  for (const f of c.fulcrums) {
    if (!c.enabledFulcrums.has(f.id)) {
      leakLoss += (f.weight / 100) * (f.id === c.keyFulcrumId ? 1.0 : 0.72);
    }
  }
  leakLoss = clamp(leakLoss, 0, 0.8);

  const defFactor = clamp(c.body.defenderKg / Math.max(40, c.body.attackerKg), 0.65, 1.65);
  const resistReduction = clamp((c.resist / 100) * defFactor * 0.42 * (1.2 - c.grip.escapeResist * 0.34), 0, 0.62);

  const rawDrive = clamp((c.driveA / 100) * 0.54 + (c.driveB / 100) * 0.48, 0, 1.2);
  const controlLoad = clamp(
    rawDrive * c.grip.gripFactor * (0.76 + 0.24 * weightRatio) * (0.3 + 0.76 * (slackElim / 100)) * (1 - leakLoss) -
      resistReduction * (c.tightness > 72 && fulcrumClosed >= 95 ? 0.32 : 0.72),
    0,
    1.0,
  );

  // pain -> 破衡程度 / 压迫感；damage -> 摔倒把握 / 锁困稳度
  const primary = clamp(Math.pow(controlLoad, 0.88) * 9.8, 0, 10);
  const secondary = clamp(controlLoad * 9.5 + (fulcrumClosed >= 95 ? 0.5 : -0.6), 0, 10);

  const canEscape =
    !hasKey || fulcrumClosed < 92 || c.tightness < 55 || (c.resist >= 72 && c.tightness < 70);
  const escapeReliefPct = canEscape
    ? Math.round(
        clamp(
          (100 - fulcrumClosed) * 0.8 +
            (!hasKey ? 24 : 0) +
            (c.tightness < 55 ? (55 - c.tightness) * 0.6 : 0) +
            (c.resist >= 72 && c.tightness < 70 ? 18 : 0),
          18,
          92,
        ),
      )
    : 0;

  let verdict: VerdictCode = 'no_threat';
  let detailNote = c.notes.noThreat;
  if (canEscape && (c.driveA >= 20 || c.driveB >= 20)) {
    verdict = 'gap_escapable';
    detailNote = !hasKey ? c.notes.keyGap : c.tightness < 55 ? c.notes.looseGap : c.notes.otherGap;
  } else if (controlLoad < 0.26) {
    verdict = 'no_threat';
    detailNote = c.notes.noThreat;
  } else {
    verdict = 'forming';
    detailNote = c.notes.forming;
  }

  return {
    pain: Number(primary.toFixed(1)),
    damage: Number(secondary.toFixed(1)),
    slackElim: Math.round(slackElim),
    fulcrumClosed: Math.round(fulcrumClosed),
    jointStress: controlLoad * 0.82,
    leverageMultiplier: Number(
      clamp((c.mode === 'wrestling' ? 2.1 : 1.9) * c.grip.leverRatio * (0.7 + 0.3 * (slackElim / 100)), 0.8, 3.2).toFixed(1),
    ),
    defenderEffectiveResist: resistReduction,
    canEscape,
    escapeReliefPct,
    verdict,
    verdictText: VERDICT_TEXT[verdict],
    detailNote,
    targetStructureLabel: c.targetStructureLabel,
  };
}
