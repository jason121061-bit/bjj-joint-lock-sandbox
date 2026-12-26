import type { ScenarioConfig } from '../model/types';
import { armbarScenario } from './armbar';

/**
 * 严格遵守说明书：先把「单一动作（十字固）+ 实体 3D 结构」做好，
 * 验收通过后再逐阶段新增 insideHeelHook.ts 等配置，不一次硬塞八个场景。
 */
export const SCENARIOS: ScenarioConfig[] = [armbarScenario];

export function getScenarioById(id: string): ScenarioConfig {
  return SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];
}
