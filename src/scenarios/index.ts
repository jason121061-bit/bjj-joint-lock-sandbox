import type { ScenarioConfig } from '../model/types';
import { armbarScenario } from './armbar';
import { rncScenario, triangleScenario } from './chokes';
import { insideHeelHookScenario, kneebarScenario } from './leglocks';
import { mountPinScenario, sideControlPinScenario } from './pinning';
import { americanaScenario, kimuraScenario } from './upperLocks';
import { doubleLegScenario, snapdownBodylockScenario } from './wrestling';

/**
 * 完整无道服（No-Gi）递进路线：
 * 1. 站立摔跤（下潜抱腿摔、拉头抱腰摔）
 * 2. 上位压制困人（侧控压制、骑乘压制）
 * 3. 核心关节锁与绞技（十字固、内侧足跟勾、美式肩锁、木村锁、膝十字固、裸绞、三角绞）
 */
export const SCENARIOS: ScenarioConfig[] = [
  doubleLegScenario,
  snapdownBodylockScenario,
  sideControlPinScenario,
  mountPinScenario,
  armbarScenario,
  insideHeelHookScenario,
  americanaScenario,
  kimuraScenario,
  kneebarScenario,
  rncScenario,
  triangleScenario,
];

export function getScenarioById(id: string): ScenarioConfig {
  return SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];
}
