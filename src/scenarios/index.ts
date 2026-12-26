import type { ScenarioConfig } from '../model/types';
import { stage1Foundation } from './stage1Foundation';

export const SCENARIOS: ScenarioConfig[] = [stage1Foundation];

export function getScenarioById(id: string): ScenarioConfig {
  return SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];
}
