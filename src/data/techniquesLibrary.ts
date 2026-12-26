import type { TechniqueEntry } from '../engine/tacticalTypes';
import { BASE_POSE_ENTRIES } from './sequences/basePoses';
import { sceneADoubleLegDefense } from './sequences/sceneA_DoubleLegDefense';
import { sceneBSideControlAmericana } from './sequences/sceneB_SideControlAmericana';

/**
 * 全部 20 项标准动作库统一索引（按四大分类顺序组织）：
 * 1. 站立与被下潜 (3): 单腿摔、双腿摔[完整推演A]、抱腰摔
 * 2. 下位防守 (4): 封闭防守、蝴蝶防守、半防守与膝盾、龟防
 * 3. 压制与逃脱 (4): 侧控与压脸[完整推演B]、骑乘、南北位、拿背
 * 4. 降服与基础解脱 (9): 美国锁、木村锁、十字固、裸绞、断头台、南北绞、三角绞、肩固绞、直脚踝锁/基础缠腿
 */
const byId = new Map<string, TechniqueEntry>([
  [sceneADoubleLegDefense.id, sceneADoubleLegDefense],
  [sceneBSideControlAmericana.id, sceneBSideControlAmericana],
  ...BASE_POSE_ENTRIES.map((e): [string, TechniqueEntry] => [e.id, e]),
]);

const ORDERED_IDS = [
  // 1. 站立与被下潜
  'single_leg',
  'double_leg',
  'body_lock',
  // 2. 下位防守
  'closed_guard',
  'butterfly_guard',
  'half_guard',
  'turtle',
  // 3. 压制与逃脱
  'side_control',
  'mount',
  'north_south',
  'back_control',
  // 4. 降服与基础解脱
  'americana',
  'kimura',
  'armbar',
  'rnc',
  'guillotine',
  'north_south_choke',
  'triangle',
  'arm_triangle',
  'ashi_garami',
];

export const TECHNIQUES_LIBRARY: TechniqueEntry[] = ORDERED_IDS.map((id) => {
  const found = byId.get(id);
  if (!found) throw new Error(`动作库缺失 ID: ${id}`);
  return found;
});

export function getTechniqueById(id: string): TechniqueEntry {
  return byId.get(id) ?? sceneADoubleLegDefense;
}
