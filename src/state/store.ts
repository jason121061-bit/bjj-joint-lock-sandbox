import type { DashboardMetrics, JointAngles, ScenarioConfig } from '../model/types';
import { getScenarioById } from '../scenarios';

export interface AppState {
  scenarioId: string;
  sliderValues: Record<string, number>;
  pose: JointAngles;
  metrics: DashboardMetrics;
}

type Listener = (state: AppState) => void;

function buildDefaultValues(scenario: ScenarioConfig): Record<string, number> {
  const vals: Record<string, number> = {};
  for (const s of scenario.sliders) {
    vals[s.id] = s.defaultValue;
  }
  return vals;
}

function buildStage1Metrics(): DashboardMetrics {
  return {
    pain: 0,
    damage: 0,
    slackElim: 0,
    fulcrumClosed: 0,
    verdict: 'no_threat',
    verdictText: '尚未形成威胁',
    note: '第一阶段为地基验收，暂不开启招式力学计算；数值为教学示意，非实测。',
  };
}

/**
 * 单一数据源 Store：
 * 所有滑杆、场景切换与按钮只改这里，同一份状态同时驱动 3D 人偶骨骼与常驻仪表。
 */
export class AppStore {
  private state: AppState;
  private listeners = new Set<Listener>();

  constructor(initialScenarioId = 'stage1-foundation') {
    const scenario = getScenarioById(initialScenarioId);
    const sliderValues = buildDefaultValues(scenario);
    this.state = {
      scenarioId: scenario.id,
      sliderValues,
      pose: scenario.computePose(sliderValues),
      metrics: buildStage1Metrics(),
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

  setSliderValue(id: string, value: number): void {
    const scenario = this.getScenario();
    const nextValues = { ...this.state.sliderValues, [id]: value };
    this.state = {
      ...this.state,
      sliderValues: nextValues,
      pose: scenario.computePose(nextValues),
    };
    this.emit();
  }

  resetPose(): void {
    const scenario = this.getScenario();
    const sliderValues = buildDefaultValues(scenario);
    this.state = {
      ...this.state,
      sliderValues,
      pose: scenario.computePose(sliderValues),
    };
    this.emit();
  }

  setScenario(id: string): void {
    const scenario = getScenarioById(id);
    const sliderValues = buildDefaultValues(scenario);
    this.state = {
      scenarioId: scenario.id,
      sliderValues,
      pose: scenario.computePose(sliderValues),
      metrics: buildStage1Metrics(),
    };
    this.emit();
  }

  private emit(): void {
    for (const fn of this.listeners) fn(this.state);
  }
}
