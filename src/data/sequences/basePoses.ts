import type { DefenseOptionSpec, DualKeyframe, TechniqueCategory, TechniqueEntry } from '../../engine/tacticalTypes';
import { createBasePose } from '../../model/kinematics';
import { armbarScenario } from '../../scenarios/armbar';
import { rncScenario, triangleScenario } from '../../scenarios/chokes';
import { insideHeelHookScenario } from '../../scenarios/leglocks';
import { mountPinScenario } from '../../scenarios/pinning';
import { americanaScenario, kimuraScenario } from '../../scenarios/upperLocks';
import { snapdownBodylockScenario } from '../../scenarios/wrestling';
import type { ActiveLimbsConfig, ForceArrowSpec, ScenarioConfig } from '../../model/types';
import { applyClosedGuardIK } from './sceneA_DoubleLegDefense';

const DEFAULT_EVAL_BODY = { attackerKg: 78, defenderKg: 72, flexibility: 'average' as const };
const CHOKE_NOTICE = '机制主要为双侧颈部血管受压（颈动脉窦为次要因素）。几秒内就可能失去意识，对方拍垫或没反应立刻松开。';

function fromExistingScenario(sc: ScenarioConfig): {
  keyframe: DualKeyframe;
  activeLimbs?: ActiveLimbsConfig;
  computeForceArrows?: (d: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[0], a: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[1]) => ForceArrowSpec[];
} {
  const vals = Object.fromEntries(sc.sliders.map((s) => [s.id, s.defaultValue]));
  const fulc = new Set(sc.fulcrums.filter((f) => f.defaultEnabled).map((f) => f.id));
  const mech = sc.evaluate(vals, fulc, sc.defaultGripId, DEFAULT_EVAL_BODY);
  const dual = sc.computeDualPose(vals, fulc, mech, DEFAULT_EVAL_BODY);
  return {
    keyframe: {
      defender: dual.defender,
      attacker: dual.attacker,
      postIK: sc.applyPostPoseIK
        ? (def, atk, _t, user, opp) => {
            sc.applyPostPoseIK!(
              def,
              atk,
              vals,
              fulc,
              { attackerKg: opp.weightKg, defenderKg: user.weightKg, flexibility: 'average' },
              null,
            );
          }
        : undefined,
    },
    activeLimbs: sc.activeLimbs,
    computeForceArrows: sc.computeForceArrows
      ? (def, atk) => sc.computeForceArrows!(def, atk, vals, fulc)
      : undefined,
  };
}

function makeDefaultOptions(
  goodLabel: string,
  midLabel: string,
  badLabel: string,
  goodNext?: string,
  badNext?: string,
): DefenseOptionSpec[] {
  return [
    {
      id: 'opt_safe',
      label: `① ${goodLabel}`,
      shortTag: '新手推荐 · 稳健',
      beginnerDifficulty: 1,
      baseRating: 'brilliant',
      baseWinDeltaPct: 22,
      baseCardioCostPct: 14,
      strengthRequirement: 4,
      timingWindowScore: 74,
      sweatSensitivity: 0.1,
      giGripBonusPct: 4,
      favorsWrestleUp: false,
      nextSceneId: goodNext,
      pros: ['守住核心框架与中线，先消除最直接的压制或关节威胁。'],
      cons: ['Phase 2 将补充该动作的完整逐帧动画分支，当前先供算分与思路对照。'],
      nextStepHint: '稳住防线后伺机转入基础防守或回站立。',
      branchSteps: [],
    },
    {
      id: 'opt_mid',
      label: `② ${midLabel}`,
      shortTag: '看体重与体能',
      beginnerDifficulty: 2,
      baseRating: 'solid',
      baseWinDeltaPct: 4,
      baseCardioCostPct: 24,
      strengthRequirement: 7,
      timingWindowScore: 48,
      sweatSensitivity: 0.2,
      giGripBonusPct: -2,
      favorsWrestleUp: true,
      pros: ['在体能充沛且体格不吃亏时能快速抢回主动。'],
      cons: ['消耗较大，慢半拍容易落回不利位置。'],
      nextStepHint: '执行前先确认剩余体能与双方体重差。',
      branchSteps: [],
    },
    {
      id: 'opt_bad',
      label: `③ ${badLabel}`,
      shortTag: '高危误区',
      beginnerDifficulty: 1,
      baseRating: 'blunder',
      baseWinDeltaPct: -26,
      baseCardioCostPct: 20,
      strengthRequirement: 6,
      timingWindowScore: 28,
      sweatSensitivity: -0.2,
      giGripBonusPct: -8,
      favorsWrestleUp: false,
      nextSceneId: badNext,
      pros: ['本能反应简单，但几乎不解决根本杠杆。'],
      cons: ['容易直接送背、送直臂或被锁死颈动脉。'],
      nextStepHint: '先养成「贴肘收下巴 + 面向对手」的肌肉记忆。',
      branchSteps: [],
    },
  ];
}

const BASE_CUSTOM_VISUALS: Record<
  string,
  {
    activeLimbs: ActiveLimbsConfig;
    computeForceArrows: NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>;
  }
> = {
  single_leg: {
    activeLimbs: { defender: ['legR', 'armR'], attacker: ['armR', 'armL', 'torso'], intensity: 0.65 },
    computeForceArrows: (d) => {
      const kp = d.getAnchorWorldPosition('rightKneePit');
      return [{ origin: { x: kp.x, y: kp.y, z: kp.z }, dir: { x: 0, y: 0.65, z: 0.76 }, length: 0.34, colorHex: 0x38bdf8 }];
    },
  },
  closed_guard: {
    activeLimbs: { defender: ['legR', 'legL', 'armL'], attacker: ['torso'], intensity: 0.65 },
    computeForceArrows: (_d, a) => {
      const b = a.getAnchorWorldPosition('lowerBackCenter');
      return [{ origin: { x: b.x, y: b.y, z: b.z }, dir: { x: 0, y: -0.15, z: -1 }, length: 0.34, colorHex: 0xf96342 }];
    },
  },
  butterfly_guard: {
    activeLimbs: { defender: ['legR', 'legL', 'armR'], attacker: ['torso'], intensity: 0.65 },
    computeForceArrows: (_d, a) => {
      const h = a.getAnchorWorldPosition('hipLeft');
      return [{ origin: { x: h.x, y: h.y, z: h.z }, dir: { x: 0.3, y: 0.92, z: -0.25 }, length: 0.34, colorHex: 0xf96342 }];
    },
  },
  half_guard: {
    activeLimbs: { defender: ['legR', 'armR'], attacker: ['torso'], intensity: 0.62 },
    computeForceArrows: (_d, a) => {
      const h = a.getAnchorWorldPosition('hipRight');
      return [{ origin: { x: h.x, y: h.y, z: h.z }, dir: { x: -0.92, y: 0.15, z: -0.35 }, length: 0.34, colorHex: 0xf96342 }];
    },
  },
  turtle: {
    activeLimbs: { defender: ['armR', 'armL', 'head'], attacker: ['armR', 'armL'], intensity: 0.62 },
    computeForceArrows: (d) => {
      const ribs = d.getAnchorWorldPosition('rightRibs');
      return [{ origin: { x: ribs.x, y: ribs.y + 0.08, z: ribs.z }, dir: { x: 0, y: -1, z: 0 }, length: 0.30, colorHex: 0x38bdf8 }];
    },
  },
  north_south: {
    activeLimbs: { defender: ['armR', 'armL'], attacker: ['torso', 'armR', 'armL'], intensity: 0.65 },
    computeForceArrows: (d) => {
      const c = d.getLimbMidpointWorld('torso');
      return [{ origin: { x: c.x, y: c.y + 0.08, z: c.z }, dir: { x: 0, y: -1, z: 0 }, length: 0.34, colorHex: 0x38bdf8 }];
    },
  },
  guillotine: {
    activeLimbs: { defender: ['head'], attacker: ['armR', 'armL'], intensity: 0.78 },
    computeForceArrows: (d) => {
      const nL = d.getAnchorWorldPosition('neckLeft');
      const nR = d.getAnchorWorldPosition('neckRight');
      return [
        { origin: { x: nL.x, y: nL.y, z: nL.z }, dir: { x: -0.95, y: 0.25, z: -0.15 }, length: 0.28, colorHex: 0xef4444 },
        { origin: { x: nR.x, y: nR.y, z: nR.z }, dir: { x: 0.95, y: 0.25, z: -0.15 }, length: 0.28, colorHex: 0xef4444 },
      ];
    },
  },
  north_south_choke: {
    activeLimbs: { defender: ['head'], attacker: ['torso', 'armR'], intensity: 0.76 },
    computeForceArrows: (d) => {
      const nR = d.getAnchorWorldPosition('neckRight');
      return [{ origin: { x: nR.x, y: nR.y, z: nR.z }, dir: { x: 0.92, y: -0.35, z: 0.15 }, length: 0.30, colorHex: 0xef4444 }];
    },
  },
  arm_triangle: {
    activeLimbs: { defender: ['head', 'armR'], attacker: ['armL', 'torso'], intensity: 0.78 },
    computeForceArrows: (d) => {
      const nL = d.getAnchorWorldPosition('neckLeft');
      const nR = d.getAnchorWorldPosition('neckRight');
      return [
        { origin: { x: nL.x, y: nL.y, z: nL.z }, dir: { x: -0.95, y: -0.1, z: -0.25 }, length: 0.28, colorHex: 0xef4444 },
        { origin: { x: nR.x, y: nR.y, z: nR.z }, dir: { x: 0.95, y: -0.1, z: -0.25 }, length: 0.28, colorHex: 0xef4444 },
      ];
    },
  },
};

function makeBaseEntry(params: {
  id: string;
  category: TechniqueCategory;
  name: string;
  enName: string;
  beginnerFriendly: boolean;
  summary: string;
  commentary: string;
  baseWinRatePct: number;
  collisionMode: TechniqueEntry['introSteps'][0]['collisionMode'];
  cameraTargetY: number;
  defaultCamera: TechniqueEntry['defaultCamera'];
  keyframe: DualKeyframe;
  activeLimbs?: ActiveLimbsConfig;
  computeForceArrows?: TechniqueEntry['introSteps'][0]['computeForceArrows'];
  options: DefenseOptionSpec[];
  isChoke?: boolean;
  linkedFullSceneId?: string;
}): TechniqueEntry {
  const fallback = BASE_CUSTOM_VISUALS[params.id];
  return {
    id: params.id,
    category: params.category,
    name: params.name,
    enName: params.enName,
    beginnerFriendly: params.beginnerFriendly,
    tier: 'base_pose_ready',
    summary: params.summary,
    baseWinRatePct: params.baseWinRatePct,
    isChoke: params.isChoke,
    chokeSafetyNote: params.isChoke ? CHOKE_NOTICE : undefined,
    linkedFullSceneId: params.linkedFullSceneId,
    defaultCamera: params.defaultCamera,
    introSteps: [
      {
        id: `${params.id}_base`,
        stepNumber: 1,
        title: `${params.name} · 基础位姿`,
        commentary: params.commentary,
        durationSec: 0.8,
        collisionMode: params.collisionMode,
        cameraTargetY: params.cameraTargetY,
        activeLimbs: params.activeLimbs ?? fallback?.activeLimbs,
        computeForceArrows: params.computeForceArrows ?? fallback?.computeForceArrows,
        keyframe: params.keyframe,
      },
    ],
    decisionPrompt: `当前处于「${params.name}」基础位姿（Phase 2 待补充多帧过渡动画），下方仍可实时模拟体格与体能算分：`,
    defenseOptions: params.options,
  };
}

/** 全部 18 个 Phase 2 扩展入口动作（统一 Schema、干净双人基础位姿、不穿模不报错） */
export const BASE_POSE_ENTRIES: TechniqueEntry[] = [
  // === 1. 站立与被下潜（除 double_leg 外 2 个） ===
  makeBaseEntry({
    id: 'single_leg',
    category: 'takedown_defense',
    name: '单腿摔',
    enName: 'Single Leg Takedown',
    beginnerFriendly: true,
    summary: '对手抱起我方右腿控制高度，防守核心是重压肩头、贴脸下压并后跳抽腿。',
    commentary: '单腿摔关键在头耳紧贴胸侧防断头台；我方应先压稳对方头部再考虑转髋抽腿（Whizzer）。',
    baseWinRatePct: 38,
    collisionMode: 'standing',
    cameraTargetY: 0.72,
    defaultCamera: { position: { x: -2.45, y: 1.52, z: 2.35 }, target: { x: -0.08, y: 0.72, z: 0 } },
    keyframe: {
      defender: {
        pose: createBasePose({
          pelvisTilt: 90, spineFlex: 12,
          shoulderFlexR: 54, elbowFlexR: 62, shoulderFlexL: 48, elbowFlexL: 64,
          hipFlexR: 72, hipAbductR: -14, kneeFlexR: 42,
          hipFlexL: 16, hipAbductL: 14, kneeFlexL: 24,
        }),
        offset: { x: 0, y: 0, z: -0.26 },
        groundMode: 'mat',
      },
      attacker: {
        pose: createBasePose({
          pelvisTilt: 118, pelvisTurn: 180, spineFlex: 12, neckFlex: -10,
          shoulderFlexR: 64, elbowFlexR: 86, shoulderFlexL: 64, elbowFlexL: 86,
          hipFlexR: 48, kneeFlexR: 64, hipFlexL: 34, kneeFlexL: 48,
        }),
        offset: { x: -0.24, y: 0, z: 0.34 },
        groundMode: 'mat',
      },
    },
    options: makeDefaultOptions('抢 Whizzer 内扣 + 下压头顶抽腿', '顺势跳入封闭防守', '单脚原地僵站往后仰', 'turtle', 'double_leg'),
  }),
  makeBaseEntry({
    id: 'body_lock',
    category: 'takedown_defense',
    name: '抱腰摔',
    enName: 'Body Lock Takedown',
    beginnerFriendly: true,
    summary: '站立抱缠（Clinch）拉头控腰，先抢腋下钩与低重心防被别腿带倒。',
    commentary: '胸髋贴紧时靠头位置与腋下钩决胜负；重磅对手贴死腰部时切勿直挺腰背硬扛。',
    baseWinRatePct: 40,
    collisionMode: 'standing',
    cameraTargetY: 0.84,
    defaultCamera: { position: { x: -2.42, y: 1.65, z: 2.15 }, target: { x: 0, y: 0.86, z: 0 } },
    ...fromExistingScenario(snapdownBodylockScenario),
    options: makeDefaultOptions('抢腋下钩并后撤沉髋', '贴髋尝试反别腿互摔', '双脚并拢直背硬拉', undefined, 'back_control'),
  }),

  // === 2. 下位防守（4 个） ===
  makeBaseEntry({
    id: 'closed_guard',
    category: 'bottom_guard',
    name: '封闭防守',
    enName: 'Closed Guard',
    beginnerFriendly: true,
    summary: '新手下位最可靠的避风港：双脚交叉锁住对方后腰，不断拉头破姿破坏对方起身。',
    commentary: '封闭防守不只是夹着腰：腿要不停往胸口拉对方骨盆，手控头腕不让对方双手顶肋站起。',
    baseWinRatePct: 54,
    collisionMode: 'guard_choke',
    cameraTargetY: 0.36,
    defaultCamera: { position: { x: -2.2, y: 1.5, z: 2.15 }, target: { x: 0, y: 0.36, z: 0 } },
    keyframe: {
      defender: {
        pose: createBasePose({
          pelvisTilt: -2, spineFlex: 18, neckFlex: 18,
          shoulderFlexR: 52, elbowFlexR: 68, shoulderFlexL: 64, elbowFlexL: 62,
          hipFlexR: 88, hipAbductR: -56, kneeFlexR: 88,
          hipFlexL: 88, hipAbductL: 56, kneeFlexL: 88,
        }),
        offset: { x: 0, y: 0, z: -0.12 },
        groundMode: 'mat',
      },
      attacker: {
        pose: createBasePose({
          pelvisTilt: 112, pelvisTurn: 180, spineFlex: 18,
          shoulderFlexR: 48, elbowFlexR: 56, shoulderFlexL: 48, elbowFlexL: 56,
          hipFlexR: 96, hipAbductR: -18, kneeFlexR: 114, ankleFlexR: -68,
          hipFlexL: 96, hipAbductL: 18, kneeFlexL: 114, ankleFlexL: -68,
        }),
        offset: { x: 0, y: 0, z: 0.16 },
        groundMode: 'mat',
      },
      postIK: applyClosedGuardIK,
    },
    options: makeDefaultOptions('双膝内收控头腕破重心', '开脚威胁三角/花扫', '双脚松开仰躺休息', 'triangle', 'side_control'),
  }),
  makeBaseEntry({
    id: 'butterfly_guard',
    category: 'bottom_guard',
    name: '蝴蝶防守',
    enName: 'Butterfly Guard',
    beginnerFriendly: false,
    summary: '坐姿双脚背内勾对方大腿内侧，无道服高机动防守与反拉扫腿体系。',
    commentary: '核心在于保持头低于对方胸肩或抢到腋下钩，绝不能背贴平躺变成无钩靶子。',
    baseWinRatePct: 48,
    collisionMode: 'guard_choke',
    cameraTargetY: 0.44,
    defaultCamera: { position: { x: -2.25, y: 1.48, z: 2.15 }, target: { x: 0, y: 0.42, z: 0 } },
    keyframe: {
      defender: {
        pose: createBasePose({
          pelvisTilt: 68, spineFlex: 16,
          shoulderFlexR: 54, elbowFlexR: 68, shoulderFlexL: 54, elbowFlexL: 68,
          hipFlexR: 84, hipAbductR: -28, kneeFlexR: 110,
          hipFlexL: 84, hipAbductL: 28, kneeFlexL: 110,
        }),
        offset: { x: 0, y: 0, z: -0.26 },
        groundMode: 'mat',
      },
      attacker: {
        pose: createBasePose({
          pelvisTilt: 108, pelvisTurn: 180, spineFlex: 14,
          hipFlexR: 88, hipAbductR: -22, kneeFlexR: 108,
          hipFlexL: 88, hipAbductL: 22, kneeFlexL: 108,
        }),
        offset: { x: 0, y: 0, z: 0.26 },
        groundMode: 'mat',
      },
    },
    options: makeDefaultOptions('双肘护头抢腋下钩控腕', '后仰抬钩强行掀扫', '向后倒躺丢失双钩', 'ashi_garami', 'side_control'),
  }),
  makeBaseEntry({
    id: 'half_guard',
    category: 'bottom_guard',
    name: '半防守与膝盾',
    enName: 'Half Guard / Knee Shield',
    beginnerFriendly: true,
    summary: '被压制后最常用的过渡恢复位：侧身用膝盾顶住胸腹阻断对手贴近压脸。',
    commentary: '只要不平躺且膝盾立在双方之间，对手就很难给出有效交叉压脸（Crossface）。',
    baseWinRatePct: 44,
    collisionMode: 'top_pin',
    cameraTargetY: 0.34,
    defaultCamera: { position: { x: -2.25, y: 1.52, z: 2.1 }, target: { x: -0.04, y: 0.32, z: 0 } },
    keyframe: {
      defender: {
        pose: createBasePose({
          pelvisTilt: 0, pelvisSide: -46, spineFlex: 14,
          shoulderFlexR: 52, elbowFlexR: 86, shoulderFlexL: 58, elbowFlexL: 88,
          hipFlexR: 90, hipAbductR: -16, kneeFlexR: 112,
          hipFlexL: 62, hipAbductL: 18, kneeFlexL: 92,
        }),
        offset: { x: 0.24, y: 0, z: 0.08 },
        groundMode: 'mat',
      },
      attacker: {
        pose: createBasePose({
          pelvisTilt: 152, pelvisTurn: 102, spineFlex: 6,
          hipFlexR: 70, hipAbductR: -18, kneeFlexR: 98,
          hipFlexL: 52, hipAbductL: 22, kneeFlexL: 78,
        }),
        offset: { x: -0.56, y: 0.44, z: -0.18 },
        groundMode: 'pin_contact',
      },
    },
    options: makeDefaultOptions('立稳膝盾 + 手帧防压脸并找腋钩', '猛力钻头抱单腿起身', '放平双肩撤掉膝盾', 'single_leg', 'side_control'),
  }),
  makeBaseEntry({
    id: 'turtle',
    category: 'bottom_guard',
    name: '龟防',
    enName: 'Turtle Position',
    beginnerFriendly: true,
    summary: '伏跪蜷缩保护颈肋，是避免压制计分的应急位，但不能长期停滞防止被插双钩拿背。',
    commentary: '龟防铁律：双肘夹紧膝盖内侧封堵钩腿通道，下巴紧贴锁骨随时准备坐回防守。',
    baseWinRatePct: 32,
    collisionMode: 'guard_choke',
    cameraTargetY: 0.44,
    defaultCamera: { position: { x: -2.2, y: 1.48, z: 2.05 }, target: { x: 0, y: 0.42, z: 0 } },
    keyframe: {
      defender: {
        pose: createBasePose({
          pelvisTilt: 168, spineFlex: 26, neckFlex: 18,
          shoulderFlexR: 54, elbowFlexR: 118, shoulderFlexL: 54, elbowFlexL: 118,
          hipFlexR: 108, kneeFlexR: 122, hipFlexL: 108, kneeFlexL: 122,
        }),
        offset: { x: 0, y: 0, z: 0.14 },
        groundMode: 'mat',
      },
      attacker: {
        pose: createBasePose({
          pelvisTilt: 128, pelvisTurn: 0, spineFlex: 16,
          shoulderFlexR: 54, elbowFlexR: 62, shoulderFlexL: 54, elbowFlexL: 62,
          hipFlexR: 88, kneeFlexR: 106, hipFlexL: 88, kneeFlexL: 106,
        }),
        offset: { x: 0, y: 0, z: -0.34 },
        groundMode: 'mat',
      },
    },
    options: makeDefaultOptions('夹肘护颈 + 顺势坐臀回半防/封闭', '直接抬头往外猛起身', '肘膝张开原地僵蹲', 'half_guard', 'back_control'),
  }),

  // === 3. 压制与逃脱（除 side_control 外 3 个） ===
  makeBaseEntry({
    id: 'mount',
    category: 'pin_escape',
    name: '骑乘',
    enName: 'Mount Position',
    beginnerFriendly: true,
    summary: '对手跨坐胸腹形成最大重力压制，逃脱首要原则是双肘贴肋保护颈臂、切忌直臂乱推。',
    commentary: '高骑进腋窝后起桥失效；应先在低骑封腕起桥（Upa）或虾行肘膝逃脱（Elbow-Knee）。',
    baseWinRatePct: 24,
    collisionMode: 'top_pin',
    cameraTargetY: 0.34,
    defaultCamera: { position: { x: -2.4, y: 1.72, z: 2.08 }, target: { x: 0, y: 0.32, z: -0.05 } },
    ...fromExistingScenario(mountPinScenario),
    options: makeDefaultOptions('屈肘贴肋 + 侧身虾行插膝回半防', '封住同侧手腕和脚再起桥翻身', '伸直双臂顶胸口乱推', 'half_guard', 'armbar'),
  }),
  makeBaseEntry({
    id: 'north_south',
    category: 'pin_escape',
    name: '南北位',
    enName: 'North-South Position',
    beginnerFriendly: false,
    summary: '对手头对脚跨胸压住肩线，重点防对手切转南北绞或顺势拿臂木村。',
    commentary: '双肘收窄护肋、手架髋骨阻止对方胸口下沉，同时创造侧转恢复腿部空间。',
    baseWinRatePct: 28,
    collisionMode: 'top_pin',
    cameraTargetY: 0.28,
    defaultCamera: { position: { x: -2.35, y: 1.62, z: 1.98 }, target: { x: 0, y: 0.28, z: -0.18 } },
    keyframe: {
      defender: {
        pose: createBasePose({
          pelvisTilt: 0, spineFlex: 4, neckFlex: 12,
          shoulderFlexR: 48, elbowFlexR: 92, shoulderFlexL: 48, elbowFlexL: 92,
          hipFlexR: 62, kneeFlexR: 96, hipFlexL: 62, kneeFlexL: 96,
        }),
        offset: { x: 0, y: 0, z: 0 },
        groundMode: 'mat',
      },
      attacker: {
        pose: createBasePose({
          pelvisTilt: 168, pelvisTurn: 0, spineFlex: -6,
          shoulderFlexR: 48, elbowFlexR: 64, shoulderFlexL: 48, elbowFlexL: 64,
          hipFlexR: 54, hipAbductR: -20, kneeFlexR: 88,
          hipFlexL: 54, hipAbductL: 20, kneeFlexL: 88,
        }),
        offset: { x: 0, y: 0.44, z: -0.42 },
        groundMode: 'pin_contact',
      },
    },
    options: makeDefaultOptions('双肘贴肋架髋 + 侧转找回侧控/半防', '猛起桥硬掀翻对手', '把手伸过头顶抱对手大腿', 'side_control', 'north_south_choke'),
  }),
  makeBaseEntry({
    id: 'back_control',
    category: 'pin_escape',
    name: '拿背',
    enName: 'Back Control',
    beginnerFriendly: true,
    summary: '全场最危险的落后位置：双手先保颈防裸绞（Two-on-one），再设法把肩背贴回垫面。',
    commentary: '在双钩与安全带控制下，优先收紧下巴并用双手抓死绞臂（非抓脚钩），避免被瞬间锁死。',
    baseWinRatePct: 18,
    collisionMode: 'guard_choke',
    cameraTargetY: 0.56,
    defaultCamera: { position: { x: -2.05, y: 1.56, z: 2.02 }, target: { x: 0, y: 0.62, z: -0.05 } },
    ...fromExistingScenario(rncScenario),
    options: makeDefaultOptions('死收下巴 + 双手控绞臂并滑背贴垫', '尝试扒开对手下半身脚钩', '挺胸抬头往后硬顶', undefined, 'rnc'),
  }),

  // === 4. 降服与基础解脱（9 个） ===
  makeBaseEntry({
    id: 'americana',
    category: 'submission_escape',
    name: '美国锁',
    enName: 'Americana / Keylock',
    beginnerFriendly: true,
    summary: '肩外旋锁：已包含完整 5 步推演场景，可一键跳转至「侧控与压脸（接美国锁推演）」。',
    commentary: '手腕被钉死在垫面时抬肘才会产生强扭矩；解脱核心是收肘贴肋并双手互扣保护。',
    baseWinRatePct: 26,
    collisionMode: 'top_pin',
    cameraTargetY: 0.28,
    defaultCamera: { position: { x: -0.95, y: 1.92, z: -1.78 }, target: { x: -0.30, y: 0.22, z: -0.36 } },
    ...fromExistingScenario(americanaScenario),
    linkedFullSceneId: 'side_control',
    options: makeDefaultOptions('双手互扣护腕 + 屈肘贴肋虾行', '借汗水尝试向外微拉手腕', '背向翻身躲避疼痛', 'half_guard', 'back_control'),
  }),
  makeBaseEntry({
    id: 'kimura',
    category: 'submission_escape',
    name: '木村锁',
    enName: 'Kimura',
    beginnerFriendly: true,
    summary: '肩内旋锁：双手四字锁腕推向后背，初阶必会「抓裤腰/贴腰线」争取时间。',
    commentary: '一旦肘弯 90° 被拉离肋骨并扭向背后就必须立刻拍垫；防守先靠抓大腿/腰带稳住肘部。',
    baseWinRatePct: 26,
    collisionMode: 'top_pin',
    cameraTargetY: 0.30,
    defaultCamera: { position: { x: 0.38, y: 1.88, z: 1.98 }, target: { x: -0.26, y: 0.28, z: -0.22 } },
    ...fromExistingScenario(kimuraScenario),
    options: makeDefaultOptions('双手抓大腿/裤腰锁定肩角防拉背', '顺势前滚抢反制位', '放松手臂让手腕脱离身体', undefined, 'armbar'),
  }),
  makeBaseEntry({
    id: 'armbar',
    category: 'submission_escape',
    name: '十字固',
    enName: 'Armbar',
    beginnerFriendly: true,
    summary: '肘关节超伸锁：髋顶肘后形成杠杆支点，防御关键是屈肘抱手、转拇指偏离发力面。',
    commentary: '痛感通常先到但绝不硬扛：未成型前迅速屈肘抱手（S扣）并把肘尖抽离对方髋部。',
    baseWinRatePct: 22,
    collisionMode: 'joint_lock',
    cameraTargetY: 0.38,
    defaultCamera: { position: { x: 1.75, y: 1.82, z: 2.1 }, target: { x: -0.22, y: 0.36, z: -0.34 } },
    ...fromExistingScenario(armbarScenario),
    options: makeDefaultOptions('双手紧抱 + 转拇指并顺势往头侧翻堆压', '纯靠肱二头肌硬扛拉回', '慌乱往后硬抽直臂', 'side_control', undefined),
  }),
  makeBaseEntry({
    id: 'rnc',
    category: 'submission_escape',
    name: '裸绞',
    enName: 'Rear Naked Choke',
    beginnerFriendly: true,
    isChoke: true,
    summary: '背后血流绞：肘尖对准喉下挤压双侧颈动脉，绝无倒计时，拍垫即松！',
    commentary: '机制主要是双侧颈部血管受压。防守永远先「双手拉死绞臂手腕」并把下巴埋紧锁骨。',
    baseWinRatePct: 16,
    collisionMode: 'guard_choke',
    cameraTargetY: 0.62,
    defaultCamera: { position: { x: -2.05, y: 1.62, z: 2.02 }, target: { x: 0, y: 0.62, z: -0.05 } },
    ...fromExistingScenario(rncScenario),
    options: makeDefaultOptions('二控一扯下绞臂 + 下巴埋胸滑背贴垫', '快速拧头试图钻开肘窝', '用单手硬掰对方二头肌', undefined, undefined),
  }),
  makeBaseEntry({
    id: 'guillotine',
    category: 'submission_escape',
    name: '断头台',
    enName: 'Guillotine Choke',
    beginnerFriendly: true,
    isChoke: true,
    summary: '正面环颈高频绞技（常见于下潜低头时），防断头台第一步是立刻抬头过肩并控手。',
    commentary: '被抱头时立刻往对方环颈手臂相反一侧跳腿过腿（Von Flue 思路），绝不原地低头猛挣。',
    baseWinRatePct: 28,
    collisionMode: 'standing',
    cameraTargetY: 0.68,
    defaultCamera: { position: { x: -2.35, y: 1.56, z: 2.15 }, target: { x: 0, y: 0.66, z: 0 } },
    keyframe: {
      defender: {
        pose: createBasePose({
          pelvisTilt: 114, spineFlex: 22, neckFlex: 18,
          shoulderFlexR: 58, elbowFlexR: 74, shoulderFlexL: 58, elbowFlexL: 74,
          hipFlexR: 54, kneeFlexR: 84, hipFlexL: 58, kneeFlexL: 86,
        }),
        offset: { x: 0, y: 0, z: -0.36 },
        groundMode: 'mat',
      },
      attacker: {
        pose: createBasePose({
          pelvisTilt: 98, pelvisTurn: 180, spineFlex: 14,
          shoulderFlexR: 68, elbowFlexR: 98, shoulderFlexL: 58, elbowFlexL: 88,
          hipFlexR: 38, kneeFlexR: 54, hipFlexL: 34, kneeFlexL: 48,
        }),
        offset: { x: 0.08, y: 0, z: 0.36 },
        groundMode: 'mat',
      },
    },
    options: makeDefaultOptions('双手控绞臂手腕 + 跳到无头侧压肩', '抬头挺腰尝试硬抽脖子', '慌乱顺势跪趴低头冲撞', 'side_control', undefined),
  }),
  makeBaseEntry({
    id: 'north_south_choke',
    category: 'submission_escape',
    name: '南北绞',
    enName: 'North-South Choke',
    beginnerFriendly: false,
    isChoke: true,
    summary: '无道服高隐蔽血流绞，利用侧肋与环颈前臂挤压双侧颈血管，应提前防对方滑低肩位。',
    commentary: '一旦对方胸口越压越低且喉部陷入二头肌下，立刻转向对手并推高对方的腋下/肋侧空间。',
    baseWinRatePct: 24,
    collisionMode: 'top_pin',
    cameraTargetY: 0.28,
    defaultCamera: { position: { x: -2.25, y: 1.56, z: 1.95 }, target: { x: 0, y: 0.26, z: -0.18 } },
    keyframe: {
      defender: {
        pose: createBasePose({
          pelvisTilt: 0, spineFlex: 2, neckTurn: -22,
          shoulderFlexR: 52, elbowFlexR: 84, shoulderFlexL: 48, elbowFlexL: 88,
          hipFlexR: 56, kneeFlexR: 92, hipFlexL: 56, kneeFlexL: 92,
        }),
        offset: { x: 0, y: 0, z: 0 },
        groundMode: 'mat',
      },
      attacker: {
        pose: createBasePose({
          pelvisTilt: 172, pelvisTurn: 0, spineFlex: -4,
          shoulderFlexR: 62, elbowFlexR: 92, shoulderFlexL: 44, elbowFlexL: 72,
          hipFlexR: 48, hipAbductR: -22, kneeFlexR: 82, hipFlexL: 48, hipAbductL: 22, kneeFlexL: 82,
        }),
        offset: { x: -0.06, y: 0.42, z: -0.44 },
        groundMode: 'pin_contact',
      },
    },
    options: makeDefaultOptions('双肘护颌 + 推肋转向对手造气道空间', '左右猛扭脖子挣扎', '伸直双臂抱对手后背拉近', 'side_control', undefined),
  }),
  makeBaseEntry({
    id: 'triangle',
    category: 'submission_escape',
    name: '三角绞',
    enName: 'Triangle Choke',
    beginnerFriendly: true,
    isChoke: true,
    summary: '标准四字腿锁 + 一手在内一手在外，核心逃脱是立刻抬头挺直脊柱并防对方拉头切角。',
    commentary: '在「腿弯扣踝」还没锁死前，外侧手顶髋、抬头挺胸并顺势堆压是最经典解脱顺序。',
    baseWinRatePct: 26,
    collisionMode: 'guard_choke',
    cameraTargetY: 0.48,
    defaultCamera: { position: { x: -2.25, y: 1.68, z: 2.15 }, target: { x: 0, y: 0.50, z: 0.02 } },
    ...fromExistingScenario(triangleScenario),
    options: makeDefaultOptions('外侧手顶髋 + 抬头挺背堆压破扣踝', '抱紧对方双腿向后拖步拉距', '顺势往被困手臂一侧低头栽倒', 'side_control', undefined),
  }),
  makeBaseEntry({
    id: 'arm_triangle',
    category: 'submission_escape',
    name: '肩固绞',
    enName: 'Arm-Triangle Choke',
    beginnerFriendly: true,
    isChoke: true,
    summary: '利用自己被压在脸颊一侧的手臂与对手二头肌夹闭双侧颈血管，防御先「接电话动作」。',
    commentary: '被困手臂抬起贴耳做出「接电话（Answer the Phone）」动作，并保持面朝对手侧身减轻挤压。',
    baseWinRatePct: 28,
    collisionMode: 'top_pin',
    cameraTargetY: 0.30,
    defaultCamera: { position: { x: -2.3, y: 1.62, z: 2.02 }, target: { x: -0.1, y: 0.28, z: -0.14 } },
    keyframe: {
      defender: {
        pose: createBasePose({
          pelvisTilt: 0, spineFlex: 4, neckTurn: 28,
          shoulderFlexR: 72, shoulderAbductR: -18, elbowFlexR: 112,
          shoulderFlexL: 42, elbowFlexL: 86,
          hipFlexR: 54, kneeFlexR: 88, hipFlexL: 58, kneeFlexL: 88,
        }),
        offset: { x: 0, y: 0, z: 0 },
        groundMode: 'mat',
      },
      attacker: {
        pose: createBasePose({
          pelvisTilt: 168, pelvisTurn: 90, spineFlex: -6,
          shoulderFlexL: 64, elbowFlexL: 92, shoulderFlexR: 54, elbowFlexR: 82,
          hipFlexR: 58, hipAbductR: -22, kneeFlexR: 92, hipFlexL: 38, hipAbductL: 24, kneeFlexL: 64,
        }),
        offset: { x: -0.34, y: 0.42, z: -0.22 },
        groundMode: 'pin_contact',
      },
    },
    options: makeDefaultOptions('被困手「接电话」贴耳 + 面向对手收空间', '试图往反方向起桥滚身', '放开手肘向下伸直手臂', 'half_guard', undefined),
  }),
  makeBaseEntry({
    id: 'ashi_garami',
    category: 'submission_escape',
    name: '直脚踝锁 / 基础缠腿',
    enName: 'Ashi Garami / Straight Ankle Lock',
    beginnerFriendly: false,
    summary: '无道服基础下肢缠斗位：先守住「踩脚底/藏脚跟」，一旦膝线被锁死切勿硬滚硬抽。',
    commentary: '提示：足跟勾方向与主伤韧带在各教材表述略有差异；面对缠腿优先推掉外脚踩踏、藏起脚跟并尽快拍垫。',
    baseWinRatePct: 30,
    collisionMode: 'joint_lock',
    cameraTargetY: 0.34,
    defaultCamera: { position: { x: 1.85, y: 1.62, z: 2.18 }, target: { x: -0.22, y: 0.34, z: 0.44 } },
    ...fromExistingScenario(insideHeelHookScenario),
    options: makeDefaultOptions('把脚掌踩实垫面「穿靴子」+ 推掉对手外脚清膝线', '顺对手扭转方向早期轻滚卸力', '膝线被锁死后猛力反向抽腿', undefined, undefined),
  }),
];
