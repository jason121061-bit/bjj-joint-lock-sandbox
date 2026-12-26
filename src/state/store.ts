import type {
  BodyParams,
  FlexibilityLevel,
  JointAngles,
  MechanicsOutput,
  ScenarioConfig,
} from '../model/types';
import { getScenarioById } from '../scenarios';

export interface AppState {
  scenarioId: string;
  sliderValues: Record<string, number>;
  enabledFulcrums: Set<string>;
  gripId: string;
  body: BodyParams;
  pose: JointAngles;
  mechanics: MechanicsOutput;
  isEscaping: boolean;
  escapeMessage: string;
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

export class AppStore {
  private state: AppState;
  private listeners = new Set<Listener>();
  private escapeRafId = 0;

  constructor(initialScenarioId = 'armbar') {
    const sc = getScenarioById(initialScenarioId);
    const sliderValues = buildDefaultValues(sc);
    const enabledFulcrums = buildDefaultFulcrums(sc);
    const body: BodyParams = { attackerKg: 70, defenderKg: 75, flexibility: 'average' };
    const gripId = sc.defaultGripId;
    const mechanics = sc.evaluate(sliderValues, enabledFulcrums, gripId, body);
    const pose = sc.computePose(sliderValues, enabledFulcrums, mechanics);

    this.state = {
      scenarioId: sc.id,
      sliderValues,
      enabledFulcrums,
      gripId,
      body,
      pose,
      mechanics,
      isEscaping: false,
      escapeMessage: '',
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

  private recompute(partial: Partial<AppState>, poseOverlay?: Partial<JointAngles>): void {
    const sc = this.getScenario();
    const nextValues = partial.sliderValues ?? this.state.sliderValues;
    const nextFulcrums = partial.enabledFulcrums ?? this.state.enabledFulcrums;
    const nextGrip = partial.gripId ?? this.state.gripId;
    const nextBody = partial.body ?? this.state.body;

    const mechanics = sc.evaluate(nextValues, nextFulcrums, nextGrip, nextBody);
    const basePose = sc.computePose(nextValues, nextFulcrums, mechanics);
    const pose = poseOverlay ? { ...basePose, ...poseOverlay } : basePose;

    this.state = {
      ...this.state,
      ...partial,
      sliderValues: nextValues,
      enabledFulcrums: nextFulcrums,
      gripId: nextGrip,
      body: nextBody,
      mechanics,
      pose,
    };
    this.emit();
  }

  cancelEscape(): void {
    if (this.escapeRafId) {
      cancelAnimationFrame(this.escapeRafId);
      this.escapeRafId = 0;
    }
    if (this.state.isEscaping) {
      this.state = { ...this.state, isEscaping: false };
    }
  }

  setSliderValue(id: string, value: number): void {
    this.cancelEscape();
    this.recompute({
      sliderValues: { ...this.state.sliderValues, [id]: value },
      escapeMessage: '',
    });
  }

  toggleFulcrum(id: string): void {
    this.cancelEscape();
    const next = new Set(this.state.enabledFulcrums);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    this.recompute({ enabledFulcrums: next, escapeMessage: '' });
  }

  sealAllFulcrums(): void {
    this.cancelEscape();
    const sc = this.getScenario();
    const nextFulcrums = new Set(sc.fulcrums.map((f) => f.id));
    const nextValues = {
      ...this.state.sliderValues,
      tightness: Math.max(this.state.sliderValues.tightness ?? 0, sc.defaultTightnessForSeal),
      thumbDeg: 0,
    };
    this.recompute({
      enabledFulcrums: nextFulcrums,
      sliderValues: nextValues,
      escapeMessage: '已一键塞满全部支点并归正拇指朝天，现在可再点「模拟逃脱」对比。',
    });
  }

  setGrip(gripId: string): void {
    this.cancelEscape();
    this.recompute({ gripId, escapeMessage: '' });
  }

  setAttackerKg(attackerKg: number): void {
    this.cancelEscape();
    this.recompute({ body: { ...this.state.body, attackerKg } });
  }

  setDefenderKg(defenderKg: number): void {
    this.cancelEscape();
    this.recompute({ body: { ...this.state.body, defenderKg } });
  }

  setFlexibility(flexibility: FlexibilityLevel): void {
    this.cancelEscape();
    this.recompute({ body: { ...this.state.body, flexibility } });
  }

  resetPose(): void {
    this.cancelEscape();
    const sc = this.getScenario();
    this.recompute({
      sliderValues: buildDefaultValues(sc),
      enabledFulcrums: buildDefaultFulcrums(sc),
      gripId: sc.defaultGripId,
      body: { ...this.state.body, flexibility: 'average' },
      escapeMessage: '',
    });
  }

  setScenario(id: string): void {
    this.cancelEscape();
    const sc = getScenarioById(id);
    this.state = {
      ...this.state,
      scenarioId: sc.id,
      escapeMessage: '',
    };
    this.recompute({
      sliderValues: buildDefaultValues(sc),
      enabledFulcrums: buildDefaultFulcrums(sc),
      gripId: sc.defaultGripId,
    });
  }

  /** 2.4 秒真实状态驱动逃脱演示动画 */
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
      escapeMessage: canEscape ? '正在模拟：有缺口，受技者正在转拇指翻身逃脱…' : '正在模拟：支点已封死，受技者只能在原地微幅挣扎…',
    };
    this.emit();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const frame = sc.computeEscapeFrame(t, baseValues, canEscape);
      this.recompute(
        { sliderValues: { ...this.state.sliderValues, ...frame.sliderOverrides } },
        frame.poseOverlay,
      );
      if (t < 1) {
        this.escapeRafId = requestAnimationFrame(step);
      } else {
        this.escapeRafId = 0;
        this.state = {
          ...this.state,
          isEscaping: false,
          escapeMessage: canEscape
            ? '逃脱成功：受技者转拇指侧翻抽肘，肘关节受力已明显下降。'
            : '逃脱失败：三支点闭合锁死，受技者滚不动也抽不出手，数字未降。',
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
