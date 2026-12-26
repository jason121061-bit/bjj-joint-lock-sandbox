import type {
  AdvancedPartId,
  AnatomyLayerState,
  BiArticularMuscleId,
  BodyParams,
  DualScenePose,
  EscapeProgress,
  FlexibilityLevel,
  JointAngles,
  MechanicsOutput,
  ScenarioConfig,
  Vec3Tuple,
} from '../model/types';
import { VERDICT_TEXT } from '../model/types';
import { getScenarioById } from '../scenarios';

export interface AdvJointSliderSpec {
  key: keyof JointAngles;
  label: string;
  min: number;
  max: number;
  greenMin: number;
  greenMax: number;
  unit: string;
}

export const ADV_PART_SLIDERS: Record<AdvancedPartId, { label: string; sliders: AdvJointSliderSpec[] }> = {
  elbow_forearm: {
    label: '右肘与前臂',
    sliders: [
      { key: 'elbowFlexR', label: '右肘屈曲角', min: -18, max: 165, greenMin: 0, greenMax: 150, unit: '°' },
      { key: 'forearmTwistR', label: '前臂旋前/旋后', min: -105, max: 105, greenMin: -80, greenMax: 80, unit: '°' },
    ],
  },
  shoulder: {
    label: '右肩',
    sliders: [
      { key: 'shoulderFlexR', label: '肩前屈/后伸', min: -35, max: 170, greenMin: 0, greenMax: 160, unit: '°' },
      { key: 'shoulderTwistR', label: '肩外旋(-)/内旋(+)', min: -115, max: 95, greenMin: -90, greenMax: 70, unit: '°' },
    ],
  },
  hip: {
    label: '右髋',
    sliders: [
      { key: 'hipFlexR', label: '右髋屈曲角', min: -25, max: 140, greenMin: 0, greenMax: 120, unit: '°' },
      { key: 'hipTwistR', label: '髋旋内/旋外', min: -65, max: 65, greenMin: -45, greenMax: 45, unit: '°' },
    ],
  },
  knee_shin: {
    label: '右膝与小腿',
    sliders: [
      { key: 'kneeFlexR', label: '右膝屈曲角', min: -18, max: 150, greenMin: 0, greenMax: 135, unit: '°' },
      { key: 'tibiaTwistR', label: '小腿相对大腿旋转', min: -35, max: 52, greenMin: -12, greenMax: 22, unit: '°' },
    ],
  },
  neck_spine: {
    label: '颈与脊柱',
    sliders: [
      { key: 'neckTurn', label: '颈部左右扭转', min: -78, max: 78, greenMin: -58, greenMax: 58, unit: '°' },
      { key: 'spineFlex', label: '脊柱前屈/后伸', min: -25, max: 62, greenMin: -10, greenMax: 45, unit: '°' },
    ],
  },
};

export interface AppState {
  scenarioId: string;
  showAttacker: boolean;
  sliderValues: Record<string, number>;
  enabledFulcrums: Set<string>;
  gripId: string;
  body: BodyParams;
  dualPose: DualScenePose;
  mechanics: MechanicsOutput;
  isEscaping: boolean;
  escapeProgress: EscapeProgress | null;
  escapeMessage: string;
  manualJointOffsets: Partial<Record<keyof JointAngles, number>>;
  selectedAdvPart: AdvancedPartId;
  anatomyLayers: AnatomyLayerState;
  focusedMuscle: BiArticularMuscleId | null;
}

type Listener = (state: AppState) => void;

function buildDefaultValues(sc: ScenarioConfig): Record<string, number> {
  const vals: Record<string, number> = {};
  for (const s of sc.sliders) vals[s.id] = s.defaultValue;
  return vals;
}

function buildDefaultFulcrums(sc: ScenarioConfig): Set<string> {
  const set = new Set<string>();
  for (const f of sc.fulcrums) if (f.defaultEnabled) set.add(f.id);
  return set;
}

function applyManualOffsets(
  pose: JointAngles,
  offsets: Partial<Record<keyof JointAngles, number>>,
): { pose: JointAngles; overRangeCount: number } {
  const out: JointAngles = { ...pose };
  for (const [k, delta] of Object.entries(offsets)) {
    const key = k as keyof JointAngles;
    if (typeof delta === 'number' && delta !== 0) {
      out[key] = (out[key] ?? 0) + delta;
    }
  }
  let overRangeCount = 0;
  for (const group of Object.values(ADV_PART_SLIDERS)) {
    for (const s of group.sliders) {
      const hasOffset = Math.abs(offsets[s.key] ?? 0) > 0.5;
      const cur = out[s.key] ?? 0;
      if (hasOffset && (cur < s.greenMin || cur > s.greenMax)) overRangeCount += 1;
    }
  }
  return { pose: out, overRangeCount };
}

function addOffsetDelta(base: Vec3Tuple, delta?: Partial<Vec3Tuple>): Vec3Tuple {
  if (!delta) return base;
  return {
    x: base.x + (delta.x ?? 0),
    y: base.y + (delta.y ?? 0),
    z: base.z + (delta.z ?? 0),
  };
}

export class AppStore {
  private state: AppState;
  private listeners = new Set<Listener>();
  private escapeRafId = 0;

  constructor(initialScenarioId = 'double_leg') {
    const sc = getScenarioById(initialScenarioId);
    const sliderValues = buildDefaultValues(sc);
    const enabledFulcrums = buildDefaultFulcrums(sc);
    const body: BodyParams = { attackerKg: 70, defenderKg: 75, flexibility: 'average' };
    const gripId = sc.defaultGripId;
    const mechanics = sc.evaluate(sliderValues, enabledFulcrums, gripId, body);
    const dualPose = sc.computeDualPose(sliderValues, enabledFulcrums, mechanics, body);

    this.state = {
      scenarioId: sc.id,
      showAttacker: true,
      sliderValues,
      enabledFulcrums,
      gripId,
      body,
      dualPose,
      mechanics,
      isEscaping: false,
      escapeProgress: null,
      escapeMessage: '',
      manualJointOffsets: {},
      selectedAdvPart: 'elbow_forearm',
      anatomyLayers: {
        primaryTissue: true,
        biArticularMuscles: false,
        fasciaChains: false,
      },
      focusedMuscle: null,
    };
  }

  getState(): AppState {
    return this.state;
  }

  getScenario(): ScenarioConfig {
    return getScenarioById(this.state.scenarioId);
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => this.listeners.delete(listener);
  }

  private recompute(
    partial: Partial<AppState>,
    overlay?: {
      defenderPose?: Partial<JointAngles>;
      attackerPose?: Partial<JointAngles>;
      defenderOffsetDelta?: Partial<Vec3Tuple>;
      attackerOffsetDelta?: Partial<Vec3Tuple>;
    },
  ): void {
    const sc = getScenarioById(partial.scenarioId ?? this.state.scenarioId);
    const nextValues = partial.sliderValues ?? this.state.sliderValues;
    const nextFulcrums = partial.enabledFulcrums ?? this.state.enabledFulcrums;
    const nextGrip = partial.gripId ?? this.state.gripId;
    const nextBody = partial.body ?? this.state.body;
    const nextOffsets = partial.manualJointOffsets ?? this.state.manualJointOffsets;

    let mechanics = sc.evaluate(nextValues, nextFulcrums, nextGrip, nextBody);
    const baseDual = sc.computeDualPose(nextValues, nextFulcrums, mechanics, nextBody);

    const defCombined = overlay?.defenderPose
      ? { ...baseDual.defender.pose, ...overlay.defenderPose }
      : baseDual.defender.pose;
    const atkCombined = overlay?.attackerPose
      ? { ...baseDual.attacker.pose, ...overlay.attackerPose }
      : baseDual.attacker.pose;

    const { pose: finalDefPose, overRangeCount } = applyManualOffsets(defCombined, nextOffsets);

    if (overRangeCount > 0) {
      const bumpedStress = Math.min(1, mechanics.jointStress + overRangeCount * 0.14);
      const bumpedDmg = Math.min(10, Number((mechanics.damage + overRangeCount * 1.2).toFixed(1)));
      const nextVerdict = bumpedDmg >= 7.2 ? 'over_limit' : mechanics.verdict;
      mechanics = {
        ...mechanics,
        jointStress: bumpedStress,
        damage: bumpedDmg,
        verdict: nextVerdict,
        verdictText: VERDICT_TEXT[nextVerdict],
        detailNote: `进阶精调已进入红区（${overRangeCount} 处超出常见成年人参考范围，仅作教学示意）。`,
      };
    }

    const dualPose: DualScenePose = {
      defender: {
        ...baseDual.defender,
        pose: finalDefPose,
        offset: addOffsetDelta(baseDual.defender.offset, overlay?.defenderOffsetDelta),
      },
      attacker: {
        ...baseDual.attacker,
        pose: atkCombined,
        offset: addOffsetDelta(baseDual.attacker.offset, overlay?.attackerOffsetDelta),
      },
    };

    this.state = {
      ...this.state,
      ...partial,
      sliderValues: nextValues,
      enabledFulcrums: nextFulcrums,
      gripId: nextGrip,
      body: nextBody,
      manualJointOffsets: nextOffsets,
      mechanics,
      dualPose,
    };
    this.emit();
  }

  /** 计算进阶单关节滑块相对当前基线姿势的偏移角，不触发重绘广播 */
  computeManualOffsetDelta(key: keyof JointAngles, targetDeg: number): number {
    const sc = this.getScenario();
    const mechBase = sc.evaluate(this.state.sliderValues, this.state.enabledFulcrums, this.state.gripId, this.state.body);
    const basePose = sc.computeDualPose(this.state.sliderValues, this.state.enabledFulcrums, mechBase, this.state.body).defender.pose;
    const baseVal = basePose[key] ?? 0;
    return targetDeg - baseVal;
  }

  /** 静默计算实时滑块/体重/精调状态并写入 this.state（不触发 listeners 广播，由单一 rAF 消费） */
  applyLiveMutationSilent(patch: {
    sliderValues?: Record<string, number>;
    body?: BodyParams;
    manualJointOffsets?: Partial<Record<keyof JointAngles, number>>;
  }): AppState {
    this.cancelEscape();
    const sc = this.getScenario();
    const nextValues = patch.sliderValues ? { ...patch.sliderValues } : this.state.sliderValues;
    const nextBody = patch.body ? { ...patch.body } : this.state.body;
    const nextOffsets = patch.manualJointOffsets ? { ...patch.manualJointOffsets } : this.state.manualJointOffsets;

    let mechanics = sc.evaluate(nextValues, this.state.enabledFulcrums, this.state.gripId, nextBody);
    const baseDual = sc.computeDualPose(nextValues, this.state.enabledFulcrums, mechanics, nextBody);
    const { pose: finalDefPose, overRangeCount } = applyManualOffsets(baseDual.defender.pose, nextOffsets);

    if (overRangeCount > 0) {
      const bumpedStress = Math.min(1, mechanics.jointStress + overRangeCount * 0.14);
      const bumpedDmg = Math.min(10, Number((mechanics.damage + overRangeCount * 1.2).toFixed(1)));
      const nextVerdict = bumpedDmg >= 7.2 ? 'over_limit' : mechanics.verdict;
      mechanics = {
        ...mechanics,
        jointStress: bumpedStress,
        damage: bumpedDmg,
        verdict: nextVerdict,
        verdictText: VERDICT_TEXT[nextVerdict],
        detailNote: `进阶精调已进入红区（${overRangeCount} 处超出常见成年人参考范围，仅作教学示意）。`,
      };
    }

    this.state = {
      ...this.state,
      sliderValues: nextValues,
      body: nextBody,
      manualJointOffsets: nextOffsets,
      escapeProgress: null,
      escapeMessage: '',
      mechanics,
      dualPose: {
        defender: { ...baseDual.defender, pose: finalDefPose },
        attacker: baseDual.attacker,
      },
    };
    return this.state;
  }

  cancelEscape(): void {
    if (this.escapeRafId) {
      cancelAnimationFrame(this.escapeRafId);
      this.escapeRafId = 0;
    }
    if (this.state.isEscaping || this.state.escapeProgress) {
      this.state = { ...this.state, isEscaping: false, escapeProgress: null };
    }
  }

  setSliderValue(id: string, value: number): void {
    this.cancelEscape();
    this.recompute({
      sliderValues: { ...this.state.sliderValues, [id]: value },
      escapeProgress: null,
      escapeMessage: '',
    });
  }

  toggleFulcrum(id: string): void {
    this.cancelEscape();
    const next = new Set(this.state.enabledFulcrums);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.recompute({ enabledFulcrums: next, escapeProgress: null, escapeMessage: '' });
  }

  toggleShowAttacker(): void {
    this.recompute({ showAttacker: !this.state.showAttacker });
  }

  sealAllFulcrums(): void {
    this.cancelEscape();
    const sc = this.getScenario();
    const nextFulcrums = new Set(sc.fulcrums.map((f) => f.id));
    const nextValues = {
      ...this.state.sliderValues,
      ...(sc.sealOverrides ?? {}),
      tightness: Math.max(this.state.sliderValues.tightness ?? 0, sc.defaultTightnessForSeal),
    };
    this.recompute({
      enabledFulcrums: nextFulcrums,
      sliderValues: nextValues,
      escapeProgress: null,
      escapeMessage: '已一键塞满全部支点并收紧核心参数，现在可再点「模拟逃脱」对比。',
    });
  }

  setGrip(gripId: string): void {
    this.cancelEscape();
    this.recompute({ gripId, escapeProgress: null, escapeMessage: '' });
  }

  setAttackerKg(attackerKg: number): void {
    this.cancelEscape();
    this.recompute({ body: { ...this.state.body, attackerKg }, escapeProgress: null });
  }

  setDefenderKg(defenderKg: number): void {
    this.cancelEscape();
    this.recompute({ body: { ...this.state.body, defenderKg }, escapeProgress: null });
  }

  setFlexibility(flexibility: FlexibilityLevel): void {
    this.cancelEscape();
    this.recompute({ body: { ...this.state.body, flexibility }, escapeProgress: null });
  }

  setAdvancedPart(part: AdvancedPartId): void {
    this.state = { ...this.state, selectedAdvPart: part };
    this.emit();
  }

  setManualJointOffset(key: keyof JointAngles, targetDeg: number): void {
    this.cancelEscape();
    const sc = this.getScenario();
    const mechBase = sc.evaluate(this.state.sliderValues, this.state.enabledFulcrums, this.state.gripId, this.state.body);
    const basePose = sc.computeDualPose(this.state.sliderValues, this.state.enabledFulcrums, mechBase, this.state.body).defender.pose;
    const baseVal = basePose[key] ?? 0;
    const nextOffsets = { ...this.state.manualJointOffsets, [key]: targetDeg - baseVal };
    this.recompute({ manualJointOffsets: nextOffsets });
  }

  resetManualJointOffsets(): void {
    this.recompute({ manualJointOffsets: {} });
  }

  toggleAnatomyLayer(layer: keyof AnatomyLayerState): void {
    const nextLayers = {
      ...this.state.anatomyLayers,
      [layer]: !this.state.anatomyLayers[layer],
    };
    const focusedMuscle = layer === 'biArticularMuscles' && !nextLayers.biArticularMuscles ? null : this.state.focusedMuscle;
    this.state = { ...this.state, anatomyLayers: nextLayers, focusedMuscle };
    this.emit();
  }

  focusMuscle(id: BiArticularMuscleId | null): void {
    const nextLayers = id
      ? { ...this.state.anatomyLayers, biArticularMuscles: true }
      : this.state.anatomyLayers;
    this.state = { ...this.state, anatomyLayers: nextLayers, focusedMuscle: id };
    this.emit();
  }

  resetPose(): void {
    this.cancelEscape();
    const sc = this.getScenario();
    this.recompute({
      sliderValues: buildDefaultValues(sc),
      enabledFulcrums: buildDefaultFulcrums(sc),
      gripId: sc.defaultGripId,
      body: { ...this.state.body, flexibility: 'average' },
      manualJointOffsets: {},
      escapeProgress: null,
      escapeMessage: '',
    });
  }

  setScenario(id: string): void {
    this.cancelEscape();
    const sc = getScenarioById(id);
    // 保留用户当前的「双人实体 / 仅看支点」选择，不强行隐藏施技者！
    this.recompute({
      scenarioId: sc.id,
      sliderValues: buildDefaultValues(sc),
      enabledFulcrums: buildDefaultFulcrums(sc),
      gripId: sc.defaultGripId,
      manualJointOffsets: {},
      escapeProgress: null,
      escapeMessage: '',
    });
  }

  playEscapeDemo(): void {
    this.cancelEscape();
    const sc = this.getScenario();
    const canEscape = this.state.mechanics.canEscape;
    const baseValues = { ...this.state.sliderValues };
    const startTime = performance.now();
    const durationMs = 2400;

    this.state = {
      ...this.state,
      isEscaping: true,
      escapeProgress: { t: 0, canEscape },
      escapeMessage: canEscape
        ? '正在模拟：有缺口，受技者正在发动逃脱/防摔动作…'
        : '正在模拟：支点已封死，受技者只能在原地小幅挣扎…',
    };
    this.emit();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const frame = sc.computeEscapeFrame(t, baseValues, canEscape);
      this.recompute(
        {
          sliderValues: { ...this.state.sliderValues, ...frame.sliderOverrides },
          escapeProgress: { t, canEscape },
        },
        {
          defenderPose: frame.poseOverlay,
          attackerPose: frame.attackerPoseOverlay,
          defenderOffsetDelta: frame.defenderOffsetDelta,
          attackerOffsetDelta: frame.attackerOffsetDelta,
        },
      );
      if (t < 1) {
        this.escapeRafId = requestAnimationFrame(step);
      } else {
        this.escapeRafId = 0;
        this.state = {
          ...this.state,
          isEscaping: false,
          escapeProgress: canEscape ? { t: 1, canEscape: true } : null,
          escapeMessage: canEscape
            ? '逃脱/防摔成功：核心负荷与位置优势已显著下降。'
            : '逃脱失败：三大支点/楔位闭合锁死，无法挣开，数值未降。',
        };
        if (!canEscape) {
          this.recompute({ escapeMessage: this.state.escapeMessage });
        } else {
          this.emit();
        }
      }
    };

    this.escapeRafId = requestAnimationFrame(step);
  }

  private emit(): void {
    for (const fn of this.listeners) fn(this.state);
  }
}
