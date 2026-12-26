import type {
  CostLevel,
  DefenseOptionSpec,
  EvaluatedDefenseOption,
  FighterProfile,
  MatchEnvironment,
  MoveRating,
  StrategyRecommendation,
  TechniqueEntry,
  TechniqueEvaluationResult,
  TimingStatus,
} from './tacticalTypes';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function getRatingBadge(rating: MoveRating): string {
  switch (rating) {
    case 'brilliant':
      return '🔥 妙手 / 最优解';
    case 'solid':
      return '✅ 稳健过渡';
    case 'blunder':
      return '⚠️ 昏招 / 高危失误';
  }
}

function getTimingLabel(status: TimingStatus): string {
  switch (status) {
    case 'ample':
      return '窗口充裕';
    case 'tight':
      return '窗口极短，慢半拍会被压扁';
    case 'near_impossible':
      return '初阶极难来得及';
  }
}

function buildStrategyAdvice(
  user: FighterProfile,
  opponent: FighterProfile,
  env: MatchEnvironment,
  option?: DefenseOptionSpec,
): { recommendation: StrategyRecommendation; headline: string; rationale: string } {
  const weightDiff = user.weightKg - opponent.weightKg;
  const heightDiff = user.heightCm - opponent.heightCm;
  const reachDiff = user.wingspanCm - opponent.wingspanCm;

  if (user.currentStaminaPct < 30) {
    return {
      recommendation: 'stay_guard',
      headline: '建议：先留地面喘气恢复，切忌盲目硬起身',
      rationale: `当前剩余体能仅 ${Math.round(user.currentStaminaPct)}%，此时强行爆发起身或扫腿极易动作变形被抓背/压扁；优先用骨骼框架与封闭/膝盾半防守稳住呼吸。`,
    };
  }

  if (env.ruleSet === 'nogi' && weightDiff >= -4 && user.cardio >= 6 && user.currentStaminaPct >= 55) {
    const extra = option
      ? option.favorsWrestleUp
        ? '（与当前选择思路一致）'
        : '（当前动作偏向保命，有机会再转起身）'
      : '';
    return {
      recommendation: 'wrestle_up',
      headline: `建议：造空间后立刻起身回站立 (Wrestle-up)${extra}`,
      rationale: `体重差 ${weightDiff >= 0 ? '+' : ''}${weightDiff}kg 且体能充沛（${Math.round(user.currentStaminaPct)}%），无道服对方缺少衣领锚点拖住你，抢到框架与空间就优先站起夺回主动权。`,
    };
  }

  if (weightDiff <= -12 || heightDiff <= -10) {
    return {
      recommendation: 'stay_guard',
      headline: '建议：留在下位打封闭防守/膝盾半防守，先消重力',
      rationale: `对手比你重 ${Math.abs(weightDiff)}kg（身高差 ${Math.abs(heightDiff)}cm），硬拼抱摔起身吃亏；用腿部杠杆顶住对方肩髋、保持侧身帧框拖耗对手体能更安全。`,
    };
  }

  if (env.ruleSet === 'gi' && reachDiff >= 4) {
    return {
      recommendation: 'stay_guard',
      headline: '建议：利用道服与长臂展留地面打控制防守',
      rationale: `有道服且臂展优势 +${reachDiff}cm，远端抓袖/抓领能有效锁死对方推进并威胁破姿反击。`,
    };
  }

  return {
    recommendation: option?.favorsWrestleUp ? 'wrestle_up' : 'stay_guard',
    headline: option?.favorsWrestleUp
      ? '建议：抢到空间后可尝试顺势起身 (Wrestle-up)'
      : '建议：先稳住下位基础防守再伺机反击',
    rationale: `双方体格差距可控（体重差 ${weightDiff >= 0 ? '+' : ''}${weightDiff}kg），优先保证不送背、不送直臂，再结合对手汗水打滑与重心偏斜做选择。`,
  };
}

/**
 * 象棋式三选一评估 & 体格/体能/汗水/无道服动态算分纯函数
 * 诚实原则：所有数字仅作教学推演示意，非真实生理或比赛实测概率。
 */
export function evaluateTechniqueOptions(
  entry: TechniqueEntry,
  user: FighterProfile,
  opponent: FighterProfile,
  env: MatchEnvironment,
): TechniqueEvaluationResult {
  const weightDiff = user.weightKg - opponent.weightKg;
  const reachDiff = user.wingspanCm - opponent.wingspanCm;
  const strengthDiff = user.strength - opponent.strength;
  const sweatVal = env.sweatLevel === 'low' ? 0 : env.sweatLevel === 'medium' ? 0.5 : 1.0;

  // 计算决策点初始逃脱/胜率基线
  const skillBaselineAdj =
    (user.skillStage === 'intermediate' ? 5 : 0) - (opponent.skillStage === 'intermediate' ? 4 : 0);
  const fatigueBaselineAdj =
    user.currentStaminaPct < 30 ? -7 : user.currentStaminaPct < 55 ? -3 : 0;
  const baselineWinRate = clamp(
    Math.round(
      entry.baseWinRatePct +
        clamp(weightDiff * 0.25, -10, 10) +
        clamp(strengthDiff * 1.4, -8, 8) +
        skillBaselineAdj +
        fatigueBaselineAdj,
    ),
    10,
    78,
  );

  const overallStrategy = buildStrategyAdvice(user, opponent, env);

  const options: EvaluatedDefenseOption[] = entry.defenseOptions.map((spec) => {
    const isExplosive = spec.baseCardioCostPct >= 22 || spec.strengthRequirement >= 7;

    // 1. 体格与力量修正
    const bodyMod = clamp(weightDiff * 0.35 + strengthDiff * 2.1 + reachDiff * 0.14, -18, 16);

    // 2. 技术阶段修正（初阶白带做高难度动作明显吃亏）
    const skillMod =
      user.skillStage === 'beginner'
        ? spec.beginnerDifficulty === 3
          ? -16
          : spec.beginnerDifficulty === 2
            ? -6
            : 2
        : spec.beginnerDifficulty === 3
          ? 7
          : 4;

    // 3. 当前剩余体力（currentStaminaPct）实时联动修正
    let staminaMod = 0;
    if (user.currentStaminaPct < 30) {
      staminaMod = isExplosive ? -16 : -6;
    } else if (user.currentStaminaPct < 55) {
      staminaMod = isExplosive ? -6 : -2;
    } else if (user.currentStaminaPct >= 70 && opponent.currentStaminaPct < 35) {
      staminaMod = 7;
    }

    // 4. 规则（No-Gi/Gi）与汗水打滑修正
    let envMod = 0;
    let sweatRuleNote = '';
    if (env.ruleSet === 'nogi') {
      envMod = sweatVal * spec.sweatSensitivity * 12;
      if (env.sweatLevel === 'high') {
        sweatRuleNote =
          spec.sweatSensitivity > 0.2
            ? 'No-Gi 高汗水：摩擦力骤降，抓腕/锁扣相对更容易滑脱抽手（但自己也不易抓稳反控）。'
            : spec.sweatSensitivity < -0.2
              ? 'No-Gi 高汗水：摩擦控制变滑，此招更难稳住锚点与夹腿，容错率下降。'
              : 'No-Gi 高汗水：双手抓握易打滑，优先用肘膝框架与贴骨控制。';
      } else if (env.sweatLevel === 'low') {
        sweatRuleNote = 'No-Gi 低汗水：摩擦阻力充足，控制手腕与颈部更牢固。';
      } else {
        sweatRuleNote = 'No-Gi 中等汗水：标准训练实战阻力，兼顾抓握滑脱与贴合控制。';
      }
    } else {
      envMod = spec.giGripBonusPct + sweatVal * spec.sweatSensitivity * 4;
      sweatRuleNote =
        spec.giGripBonusPct >= 0
          ? `Gi 有道服：可借助衣领/袖口建立锚点（修正 ${spec.giGripBonusPct >= 0 ? '+' : ''}${spec.giGripBonusPct}%），受汗水打滑影响显著降低。`
          : `Gi 有道服：对手也能抓紧你的衣领/裤脚封堵移动（修正 ${spec.giGripBonusPct}%），更难靠纯滑脱挣开。`;
    }

    // 5. 体能消耗估算（结合体重劣势、有氧抗消耗能力 cardio 与低体力放大）
    const cardioCostPct = clamp(
      Math.round(
        spec.baseCardioCostPct *
          (1 + Math.max(0, -weightDiff) / 48) *
          (1.38 - user.cardio * 0.062) *
          (user.currentStaminaPct < 35 ? 1.25 : 1.0),
      ),
      4,
      65,
    );
    const cardioCostLevel: CostLevel =
      cardioCostPct <= 14 ? 'low' : cardioCostPct <= 24 ? 'medium' : 'high';

    // 6. 爆发/力量门槛与体能见底预警
    const fatigueStrengthPenalty = user.currentStaminaPct < 30 ? 2.4 : user.currentStaminaPct < 55 ? 1.0 : 0;
    const effectiveStrength = user.strength - fatigueStrengthPenalty;
    const requiredStrength = spec.strengthRequirement + Math.max(0, -weightDiff / 14);
    let strengthWarning: string | null = null;
    if (user.currentStaminaPct < 30 && spec.baseCardioCostPct >= 20) {
      strengthWarning = `体能预警：当前仅剩 ${Math.round(user.currentStaminaPct)}% 体力，强做本招预计再耗 ${cardioCostPct}%，极易脱力被压扁。`;
    } else if (cardioCostPct >= user.currentStaminaPct * 0.7) {
      strengthWarning = `体能见底预警：预计消耗 ${cardioCostPct}% 体力，超过当前剩余体能的 70%。`;
    } else if (effectiveStrength < requiredStrength - 0.5) {
      strengthWarning = `力量门槛不足：按当前体重差约需力量 ${Math.min(10, requiredStrength).toFixed(1)}/10，你当前有效力量约 ${Math.max(1, effectiveStrength).toFixed(1)}/10，硬推易被压制。`;
    }

    // 7. 时机窗口判定
    const timingScore =
      spec.timingWindowScore +
      (user.skillStage === 'beginner' ? -spec.beginnerDifficulty * 10 : 8) +
      clamp(weightDiff * 0.35, -16, 12) +
      (user.currentStaminaPct < 30 ? -15 : 0);
    const timingStatus: TimingStatus =
      timingScore >= 60 ? 'ample' : timingScore >= 34 ? 'tight' : 'near_impossible';

    // 8. 最终胜率变化与动态象棋评级重评
    const rawDelta = spec.baseWinDeltaPct + bodyMod * 0.55 + skillMod + staminaMod + envMod;
    const winDeltaPct = Math.round(clamp(rawDelta, -48, 42));
    const winRateAfter = clamp(baselineWinRate + winDeltaPct, 4, 92);
    const actualDelta = winRateAfter - baselineWinRate;

    let rating: MoveRating;
    if (actualDelta >= 14 && winRateAfter >= 45 && timingStatus !== 'near_impossible') {
      rating = 'brilliant';
    } else if (actualDelta >= -3 && winRateAfter >= 28) {
      rating = 'solid';
    } else {
      rating = 'blunder';
    }

    return {
      spec,
      rating,
      ratingBadge: getRatingBadge(rating),
      winRateBefore: baselineWinRate,
      winRateAfter,
      winDeltaPct: actualDelta,
      cardioCostLevel,
      cardioCostPct,
      strengthWarning,
      timingStatus,
      timingLabel: getTimingLabel(timingStatus),
      sweatRuleNote,
      strategyAdvice: buildStrategyAdvice(user, opponent, env, spec),
    };
  });

  return {
    baselineWinRate,
    options,
    overallStrategy,
  };
}
