import * as THREE from 'three';
import { getBodyEnvelopeFromProfile } from '../../body/Mannequin';
import type { FighterProfile, TechniqueEntry } from '../../engine/tacticalTypes';
import { solveLimbToAnchor, solveTwoBoneIK } from '../../model/ik';
import { createBasePose } from '../../model/kinematics';
import type { ForceArrowSpec } from '../../model/types';

function groundMannequin(m: { getMinGroundY: () => number; translateWorld: (x: number, y: number, z: number) => void }): void {
  const minY = m.getMinGroundY();
  if (Number.isFinite(minY)) m.translateWorld(0, 0.002 - minY, 0);
}

function vTuple(v: THREE.Vector3): { x: number; y: number; z: number } {
  return { x: v.x, y: v.y, z: v.z };
}

/** 侧控压制标准落地 IK（pelvisTurn=90: L=-Z 头侧，R=+Z 髋侧） */
function applySideControlIK(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
  _t: number,
  user: FighterProfile,
): void {
  const defEnv = getBodyEnvelopeFromProfile(user);
  const defLm = defender.getLandmarks();
  const atkLm = attacker.getLandmarks();

  solveTwoBoneIK(
    attacker,
    'legR',
    new THREE.Vector3(atkLm.hipR.x - 0.34, 0.06, defLm.hipR.z + 0.14),
    new THREE.Vector3(defLm.hipR.x - defEnv.pelvisHalfWidth - 0.06, 0.13, defLm.hipR.z),
    { maxFlexDeg: 118 },
  );
  solveTwoBoneIK(
    attacker,
    'legL',
    new THREE.Vector3(atkLm.hipL.x - 0.44, 0.06, defLm.chest.z - 0.34),
    new THREE.Vector3(atkLm.hipL.x - 0.24, 0.14, defLm.chest.z - 0.26),
    { maxFlexDeg: 96 },
  );
  groundMannequin(attacker);

  const atkG = attacker.getLandmarks();
  // 左臂枕头手压脸 Crossface（锚定 defender.neckLeft）
  solveLimbToAnchor(
    attacker,
    'armL',
    defender,
    'neckLeft',
    new THREE.Vector3(defLm.head.x - defEnv.headRadius - 0.18, 0.22, defLm.head.z - 0.16),
    new THREE.Vector3(0.06, -0.02, -0.04),
  );
  // 右臂控制远侧腋下（锚定 defender.leftRibs）
  solveLimbToAnchor(
    attacker,
    'armR',
    defender,
    'leftRibs',
    new THREE.Vector3(defLm.chest.x, defLm.chest.y + 0.26, defLm.chest.z + 0.28),
    new THREE.Vector3(0.04, 0.02, 0.08),
  );
  // 我方近侧右臂屈肘架在胸肩前方
  solveTwoBoneIK(
    defender,
    'armR',
    new THREE.Vector3(atkG.chest.x + 0.04, atkG.chest.y + 0.02, atkG.chest.z + 0.08),
    new THREE.Vector3(defLm.shoulderR.x - 0.26, defLm.shoulderR.y + 0.20, defLm.shoulderR.z + 0.20),
  );
}

/** 抓腕构筑美国锁阶段（左手锚定 rightWrist 钉地，右手从肘下穿过扣自己 leftWrist） */
function applyAmericanaSetupIK(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
): void {
  const defLm = defender.getLandmarks();
  const atkLm = attacker.getLandmarks();

  solveTwoBoneIK(
    attacker,
    'legR',
    new THREE.Vector3(atkLm.hipR.x - 0.34, 0.065, defLm.hipR.z + 0.14),
    new THREE.Vector3(atkLm.hipR.x - 0.14, 0.14, defLm.hipR.z),
    { maxFlexDeg: 118 },
  );
  solveTwoBoneIK(
    attacker,
    'legL',
    new THREE.Vector3(atkLm.hipL.x - 0.42, 0.065, defLm.chest.z - 0.32),
    new THREE.Vector3(atkLm.hipL.x - 0.22, 0.14, defLm.chest.z - 0.24),
    { maxFlexDeg: 96 },
  );
  groundMannequin(attacker);

  solveLimbToAnchor(
    attacker,
    'armL',
    defender,
    'rightWrist',
    new THREE.Vector3(defLm.elbowR.x - 0.20, Math.max(0.24, defLm.elbowR.y + 0.16), defLm.head.z - 0.20),
    new THREE.Vector3(0, 0.025, 0),
  );
  solveLimbToAnchor(
    attacker,
    'armR',
    attacker,
    'leftWrist',
    new THREE.Vector3(defLm.elbowR.x - 0.14, Math.max(0.08, defLm.elbowR.y - 0.10), defLm.elbowR.z + 0.24),
    new THREE.Vector3(0, -0.015, 0.02),
  );
}

/** 支撑函数：保持上位侧控者双膝与脚背扎实着地 */
function groundSideControlAttackerLegs(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
): void {
  const defLm = defender.getLandmarks();
  const atkLm = attacker.getLandmarks();
  solveTwoBoneIK(
    attacker,
    'legR',
    new THREE.Vector3(atkLm.hipR.x - 0.34, 0.065, defLm.hipR.z + 0.16),
    new THREE.Vector3(atkLm.hipR.x - 0.14, 0.16, defLm.hipR.z),
    { maxFlexDeg: 118 },
  );
  solveTwoBoneIK(
    attacker,
    'legL',
    new THREE.Vector3(atkLm.hipL.x - 0.40, 0.065, defLm.chest.z - 0.26),
    new THREE.Vector3(atkLm.hipL.x - 0.20, 0.16, defLm.chest.z - 0.16),
    { maxFlexDeg: 98 },
  );
  groundMannequin(attacker);
}

/** 分支 1 Step 5：先建立颈部与髋部肘腕框架（Frame），随 t 平滑融合且绝不提前弹入膝盾 */
function applyShrimpFrameIK(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
  t: number,
): void {
  groundSideControlAttackerLegs(defender, attacker);
  const defLm = defender.getLandmarks();
  const w = Math.min(1, Math.max(0.15, t));

  // 远侧左手架向对手颈侧防压脸（Neck Frame）
  solveLimbToAnchor(
    defender,
    'armL',
    attacker,
    'neckRight',
    new THREE.Vector3(defLm.chest.x - 0.08, defLm.chest.y + 0.28, defLm.head.z - 0.14),
    new THREE.Vector3(0.03, 0.02, 0.02),
    { weight: w },
  );
  // 近侧右肘贴肋、右手腕架向对手髋侧（Hip Frame）
  solveLimbToAnchor(
    defender,
    'armR',
    attacker,
    'hipRight',
    new THREE.Vector3(defLm.shoulderR.x + 0.04, defLm.pelvis.y + 0.24, defLm.pelvis.z + 0.16),
    new THREE.Vector3(0.04, 0.03, 0.02),
    { weight: w },
  );
}

/** 分支 1 Step 6：维持颈/髋框架并随 t 平滑切入右膝盾（Knee Shield）完成回防 */
function applyShrimpKneeShieldIK(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
  t: number,
  user: FighterProfile,
  opponent: FighterProfile,
): void {
  groundSideControlAttackerLegs(defender, attacker);
  const defEnv = getBodyEnvelopeFromProfile(user);
  const oppEnv = getBodyEnvelopeFromProfile(opponent);
  const defLm = defender.getLandmarks();
  const atkHipR = attacker.getAnchorWorldPosition('hipRight');
  const w = Math.min(1, Math.max(0.15, t));

  // 维持 Step 5 颈部与髋部框架
  solveLimbToAnchor(
    defender,
    'armL',
    attacker,
    'neckRight',
    new THREE.Vector3(defLm.chest.x - 0.08, defLm.chest.y + 0.28, defLm.head.z - 0.14),
    new THREE.Vector3(0.03, 0.02, 0.02),
    { weight: 1 },
  );
  solveLimbToAnchor(
    defender,
    'armR',
    attacker,
    'hipRight',
    new THREE.Vector3(defLm.shoulderR.x + 0.04, defLm.pelvis.y + 0.24, defLm.pelvis.z + 0.16),
    new THREE.Vector3(0.04, 0.03, 0.02),
    { weight: 1 },
  );

  // 膝盾沿双方胸腹空隙平滑切入，绝不瞬移或穿地
  solveTwoBoneIK(
    defender,
    'legR',
    new THREE.Vector3(defLm.pelvis.x - 0.08, 0.16, defLm.pelvis.z + 0.24),
    new THREE.Vector3(
      atkHipR.x + oppEnv.pelvisHalfWidth + defEnv.thighRadius + 0.14,
      0.44,
      atkHipR.z - 0.06,
    ),
    { maxFlexDeg: 126, weight: w },
  );
}

/** 分支 2（蛮力直臂）：手臂向外拉直硬挣 -> 双手锚定 rightWrist */
function applyBruteStraightenIK(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
): void {
  const defLm = defender.getLandmarks();
  const atkLm = attacker.getLandmarks();

  solveTwoBoneIK(
    attacker,
    'legR',
    new THREE.Vector3(atkLm.hipR.x - 0.34, 0.06, defLm.hipR.z + 0.14),
    new THREE.Vector3(atkLm.hipR.x - 0.14, 0.14, defLm.hipR.z),
    { maxFlexDeg: 118 },
  );
  solveTwoBoneIK(
    attacker,
    'legL',
    new THREE.Vector3(atkLm.hipL.x - 0.42, 0.06, defLm.chest.z - 0.30),
    new THREE.Vector3(atkLm.hipL.x - 0.22, 0.14, defLm.chest.z - 0.20),
    { maxFlexDeg: 96 },
  );
  groundMannequin(attacker);

  solveLimbToAnchor(
    attacker,
    'armL',
    defender,
    'rightWrist',
    new THREE.Vector3(defLm.elbowR.x - 0.20, 0.24, defLm.head.z - 0.14),
    new THREE.Vector3(-0.02, 0.02, 0.0),
  );
  solveLimbToAnchor(
    attacker,
    'armR',
    defender,
    'rightWrist',
    new THREE.Vector3(defLm.elbowR.x - 0.20, 0.20, defLm.elbowR.z + 0.18),
    new THREE.Vector3(0.02, 0.02, 0.04),
  );
}

/** 分支 3（昏招）：背向翻身直接送背给对手拿双钩 + 锁颈（锚定 neckLeft / leftRibs） */
function applyBackExposeIK(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
): void {
  const defLm = defender.getLandmarks();
  const atkLm = attacker.getLandmarks();

  groundMannequin(defender);
  solveTwoBoneIK(
    attacker,
    'legR',
    new THREE.Vector3(atkLm.hipR.x + 0.08, 0.08, defLm.hipR.z + 0.04),
    new THREE.Vector3(atkLm.hipR.x + 0.16, 0.22, defLm.hipR.z - 0.18),
    { maxFlexDeg: 120 },
  );
  solveTwoBoneIK(
    attacker,
    'legL',
    new THREE.Vector3(atkLm.hipL.x - 0.08, 0.08, defLm.hipL.z + 0.04),
    new THREE.Vector3(atkLm.hipL.x - 0.16, 0.22, defLm.hipL.z - 0.18),
    { maxFlexDeg: 120 },
  );
  groundMannequin(attacker);

  const atkG = attacker.getLandmarks();
  solveLimbToAnchor(
    attacker,
    'armR',
    defender,
    'neckLeft',
    new THREE.Vector3(atkG.shoulderR.x + 0.24, atkG.chest.y + 0.06, atkG.chest.z),
    new THREE.Vector3(0.04, 0.02, 0.04),
  );
  solveLimbToAnchor(
    attacker,
    'armL',
    defender,
    'leftRibs',
    new THREE.Vector3(atkG.shoulderL.x - 0.24, atkG.chest.y + 0.04, atkG.chest.z),
    new THREE.Vector3(0.02, 0.08, 0.02),
  );
}

const pinArrows = (d: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[0]): ForceArrowSpec[] => {
  const chest = d.getLimbMidpointWorld('torso');
  const neckL = d.getAnchorWorldPosition('neckLeft');
  return [
    { origin: vTuple(chest), dir: { x: 0, y: -1, z: 0 }, length: 0.36, colorHex: 0x38bdf8 },
    { origin: vTuple(neckL), dir: { x: 0.85, y: -0.25, z: -0.45 }, length: 0.32, colorHex: 0xf59e0b },
  ];
};

const americanaSetupArrows = (d: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[0]): ForceArrowSpec[] => {
  const rw = d.getAnchorWorldPosition('rightWrist');
  return [
    { origin: vTuple(rw), dir: { x: 0, y: -0.35, z: 0.94 }, length: 0.36, colorHex: 0xef4444 },
    { origin: vTuple(d.getLimbMidpointWorld('armR')), dir: { x: 0, y: 0.92, z: -0.38 }, length: 0.28, colorHex: 0xf59e0b },
  ];
};

const shrimpArrows = (
  d: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[0],
  a: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[1],
): ForceArrowSpec[] => {
  const rw = d.getAnchorWorldPosition('rightWrist');
  const aHip = a.getAnchorWorldPosition('hipRight');
  return [
    { origin: vTuple(rw), dir: { x: 0.85, y: 0.32, z: 0.42 }, length: 0.32, colorHex: 0xf96342 },
    { origin: vTuple(aHip), dir: { x: -0.92, y: 0.15, z: -0.35 }, length: 0.36, colorHex: 0xf96342 },
  ];
};

const backRiskArrows = (d: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[0]): ForceArrowSpec[] => {
  const neck = d.getAnchorWorldPosition('neckLeft');
  return [
    { origin: vTuple(neck), dir: { x: -0.25, y: -0.45, z: 0.85 }, length: 0.36, colorHex: 0xef4444 },
  ];
};

/** 场景 B：侧控压脸接美国锁 — 完整 5 步交互式推演 + 3 选 1 防守分支 */
export const sceneBSideControlAmericana: TechniqueEntry = {
  id: 'side_control',
  category: 'pin_escape',
  name: '侧控与压脸（接美国锁推演）',
  enName: 'Side Control / Crossface',
  beginnerFriendly: true,
  tier: 'full_interactive',
  summary: '完整 5 步推演：胸压侧控 → 枕头手压脸转头 → 抓腕构筑美国锁 → 三选一逃脱决策动画与复盘。',
  baseWinRatePct: 28,
  defaultCamera: { position: { x: -2.65, y: 1.78, z: 2.48 }, target: { x: -0.16, y: 0.34, z: -0.18 } },
  introSteps: [
    {
      id: 'sc_step_1_pin',
      stepNumber: 1,
      title: '标准侧控胸压',
      commentary: '对手双膝接地把胸口沉压在你胸部上方。先记住：别把背贴死平躺，保持微侧身随时留出虾行空间。',
      durationSec: 0.8,
      collisionMode: 'top_pin',
      cameraTargetY: 0.28,
      activeLimbs: { defender: ['armR'], attacker: ['torso', 'armL', 'armR'], intensity: 0.55 },
      computeForceArrows: pinArrows,
      keyframe: {
        defender: {
          pose: createBasePose({
            pelvisTilt: 0, spineFlex: 4, neckFlex: 8,
            shoulderFlexR: 46, shoulderAbductR: -26, elbowFlexR: 86,
            shoulderFlexL: 42, shoulderAbductL: 24, elbowFlexL: 82,
            hipFlexR: 54, hipAbductR: -18, kneeFlexR: 88,
            hipFlexL: 58, hipAbductL: 16, kneeFlexL: 88,
          }),
          offset: { x: 0, y: 0, z: 0 },
          groundMode: 'mat',
        },
        attacker: {
          pose: createBasePose({
            pelvisTilt: 168, pelvisTurn: 90, spineFlex: -6, neckFlex: 12,
            hipFlexR: 62, hipAbductR: -20, kneeFlexR: 96,
            hipFlexL: 34, hipAbductL: 24, kneeFlexL: 58,
          }),
          offset: { x: -0.34, y: 0.44, z: -0.14 },
          groundMode: 'pin_contact',
        },
        postIK: applySideControlIK,
      },
    },
    {
      id: 'sc_step_2_crossface',
      stepNumber: 2,
      title: '枕头手压脸转头 (Crossface)',
      commentary: '对手用肩臂强压你的下颌把脸扭向远侧！一旦头被扭离对方，脊柱很难发力，起桥效率暴跌。',
      durationSec: 1.4,
      easing: 'easeInOutCubic',
      collisionMode: 'top_pin',
      cameraTargetY: 0.26,
      activeLimbs: { defender: ['head'], attacker: ['armL', 'torso'], intensity: 0.72 },
      computeForceArrows: pinArrows,
      keyframe: {
        defender: {
          pose: createBasePose({
            pelvisTilt: 0, spineFlex: 2, neckFlex: 8, neckTurn: 48,
            shoulderFlexR: 38, shoulderAbductR: -32, elbowFlexR: 88,
            shoulderFlexL: 42, shoulderAbductL: 24, elbowFlexL: 82,
            hipFlexR: 52, hipAbductR: -18, kneeFlexR: 88,
            hipFlexL: 58, hipAbductL: 16, kneeFlexL: 88,
          }),
          offset: { x: 0, y: 0, z: 0 },
          groundMode: 'mat',
        },
        attacker: {
          pose: createBasePose({
            pelvisTilt: 166, pelvisTurn: 90, spineFlex: -6, neckFlex: 14,
            hipFlexR: 62, hipAbductR: -20, kneeFlexR: 96,
            hipFlexL: 36, hipAbductL: 24, kneeFlexL: 60,
          }),
          offset: { x: -0.34, y: 0.42, z: -0.22 },
          groundMode: 'pin_contact',
        },
        postIK: applySideControlIK,
      },
    },
    {
      id: 'sc_step_3_americana_grab',
      stepNumber: 3,
      title: '抓腕钉地构筑美国锁',
      commentary: '注意！对手已抓住你的右手腕往垫面压去，并准备从你肘下穿过扣成四字。肘部离身越远越危险。',
      durationSec: 1.4,
      easing: 'easeInOutCubic',
      collisionMode: 'top_pin',
      cameraTargetY: 0.26,
      activeLimbs: { defender: ['armR'], attacker: ['armL', 'armR'], intensity: 0.80 },
      computeForceArrows: americanaSetupArrows,
      keyframe: {
        defender: {
          pose: createBasePose({
            pelvisTilt: 0, spineFlex: 4, neckFlex: 8, neckTurn: 36,
            shoulderFlexR: 16, shoulderAbductR: -78, shoulderTwistR: -32, elbowFlexR: 92,
            shoulderFlexL: 34, shoulderAbductL: 24, elbowFlexL: 78,
            hipFlexR: 54, hipAbductR: -16, kneeFlexR: 86,
            hipFlexL: 58, hipAbductL: 16, kneeFlexL: 86,
          }),
          offset: { x: 0, y: 0, z: 0 },
          groundMode: 'mat',
        },
        attacker: {
          pose: createBasePose({
            pelvisTilt: 170, pelvisTurn: 90, spineFlex: -6,
            hipFlexR: 62, hipAbductR: -20, kneeFlexR: 96,
            hipFlexL: 38, hipAbductL: 24, kneeFlexL: 62,
          }),
          offset: { x: -0.62, y: 0.46, z: -0.36 },
          groundMode: 'pin_contact',
        },
        postIK: applyAmericanaSetupIK,
      },
    },
    {
      id: 'sc_step_4_decision',
      stepNumber: 4,
      title: '手腕即将被钉死 — 决策点',
      commentary: '趁右手腕还没被完全钉平到垫面，你必须立刻做出选择：保住肘部框架、硬挣、还是翻身逃跑？',
      durationSec: 0.65,
      collisionMode: 'top_pin',
      pauseForDecision: true,
      cameraTargetY: 0.26,
      activeLimbs: { defender: ['armR', 'armL'], attacker: ['armL', 'armR'], intensity: 0.72 },
      computeForceArrows: americanaSetupArrows,
      keyframe: {
        defender: {
          pose: createBasePose({
            pelvisTilt: 0, spineFlex: 4, neckFlex: 8, neckTurn: 30,
            shoulderFlexR: 18, shoulderAbductR: -72, shoulderTwistR: -26, elbowFlexR: 92,
            shoulderFlexL: 36, shoulderAbductL: 22, elbowFlexL: 82,
            hipFlexR: 54, hipAbductR: -16, kneeFlexR: 86,
            hipFlexL: 58, hipAbductL: 16, kneeFlexL: 86,
          }),
          offset: { x: 0, y: 0, z: 0 },
          groundMode: 'mat',
        },
        attacker: {
          pose: createBasePose({
            pelvisTilt: 170, pelvisTurn: 90, spineFlex: -6,
            hipFlexR: 62, hipAbductR: -20, kneeFlexR: 96,
            hipFlexL: 38, hipAbductL: 24, kneeFlexL: 62,
          }),
          offset: { x: -0.60, y: 0.46, z: -0.36 },
          groundMode: 'pin_contact',
        },
        postIK: applyAmericanaSetupIK,
      },
    },
  ],
  decisionPrompt: '对手正把你右手腕往垫面压，即将扣死四字美国锁，你怎么解？',
  defenseOptions: [
    {
      id: 'shrimp_half_guard',
      label: '① 侧身贴肘 + 扣腕护手 + 桥顶虾行回半防',
      shortTag: '最优解 · 黄金防守原则',
      beginnerDifficulty: 1,
      baseRating: 'brilliant',
      baseWinDeltaPct: 28,
      baseCardioCostPct: 16,
      strengthRequirement: 5,
      timingWindowScore: 76,
      sweatSensitivity: 0.20,
      giGripBonusPct: -3,
      favorsWrestleUp: false,
      nextSceneId: 'half_guard',
      pros: [
        '左手扣紧右手腕形成双腕防线，手肘紧贴肋骨让肩锁失去杠杆。',
        '面向对手侧身桥顶虾行，顺势塞入膝盾恢复半防守（Half Guard），新手必练。',
      ],
      cons: [
        '若对手体重远重于你，需要连续两次小桥顶+虾行才能抽回腿部空间。',
      ],
      nextStepHint: '成功塞进膝盾后，优先稳住呼吸，再选择留地面半防还是造空间 Wrestle-up。',
      branchSteps: [
        {
          id: 'sc_b1_tuck',
          stepNumber: 5,
          title: '建立颈/髋框架 + 侧身虾行撤臀',
          commentary: '先转髋面向对手，左前臂架住对手颈侧防压脸、右肘贴肋架住髋部，同时臀部后撤拉开空间。',
          durationSec: 1.0,
          collisionMode: 'top_pin',
          cameraTargetY: 0.28,
          activeLimbs: { defender: ['armR', 'armL', 'torso'], attacker: ['torso'], intensity: 0.70 },
          computeForceArrows: shrimpArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: 0, pelvisSide: -32, spineFlex: 12, neckTurn: -14,
                shoulderFlexR: 48, shoulderAbductR: -18, elbowFlexR: 112,
                shoulderFlexL: 62, shoulderAbductL: 16, elbowFlexL: 92,
                hipFlexR: 72, hipAbductR: -18, kneeFlexR: 100,
                hipFlexL: 62, hipAbductL: 16, kneeFlexL: 94,
              }),
              offset: { x: 0.16, y: 0, z: 0.06 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 166, pelvisTurn: 90, spineFlex: -4,
                hipFlexR: 62, hipAbductR: -20, kneeFlexR: 96,
                hipFlexL: 42, hipAbductL: 24, kneeFlexL: 68,
              }),
              offset: { x: -0.62, y: 0.46, z: -0.26 },
              groundMode: 'pin_contact',
            },
            postIK: applyShrimpFrameIK,
          },
        },
        {
          id: 'sc_b1_shield',
          stepNumber: 6,
          title: '膝盖切入 Knee Shield 完成回防',
          commentary: '维持肘腕框架，把近侧右膝顺着拉开的胸腹空隙切入建立膝盾，成功解除压扁与美国锁威胁！',
          durationSec: 1.2,
          collisionMode: 'top_pin',
          cameraTargetY: 0.30,
          activeLimbs: { defender: ['legR', 'armR', 'armL'], attacker: ['torso'], intensity: 0.76 },
          computeForceArrows: shrimpArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: 0, pelvisSide: -48, spineFlex: 16, neckTurn: -22,
                shoulderFlexR: 54, shoulderAbductR: -16, elbowFlexR: 110,
                shoulderFlexL: 64, shoulderAbductL: 18, elbowFlexL: 88,
                hipFlexR: 92, hipAbductR: -16, kneeFlexR: 112,
                hipFlexL: 64, hipAbductL: 14, kneeFlexL: 92,
              }),
              offset: { x: 0.28, y: 0, z: 0.10 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 154, pelvisTurn: 90, spineFlex: 4,
                hipFlexR: 68, hipAbductR: -20, kneeFlexR: 96,
                hipFlexL: 48, hipAbductL: 24, kneeFlexL: 74,
              }),
              offset: { x: -0.58, y: 0.46, z: -0.22 },
              groundMode: 'pin_contact',
            },
            postIK: applyShrimpKneeShieldIK,
          },
        },
      ],
    },
    {
      id: 'brute_straighten_arm',
      label: '② 纯靠蛮力向外拉直手臂硬挣',
      shortTag: '高消耗 · 极易反被十字固',
      beginnerDifficulty: 2,
      baseRating: 'blunder',
      baseWinDeltaPct: -14,
      baseCardioCostPct: 36,
      strengthRequirement: 9,
      timingWindowScore: 38,
      sweatSensitivity: 0.65,
      giGripBonusPct: -10,
      favorsWrestleUp: false,
      nextSceneId: 'armbar',
      pros: [
        '高汗水 No-Gi 且力量绝对占优时，偶尔能硬生生滑出对方单手控制。',
      ],
      cons: [
        '有氧体能消耗极高，一旦没挣开立刻力竭。',
        '手臂被拉直离开身体保护线后，对手只要跨腿压头就能直接转进十字固！',
      ],
      nextStepHint: '严禁用肩袖硬抗全身力量；即使手腕打滑，也要第一时间屈肘贴回肋侧。',
      branchSteps: [
        {
          id: 'sc_b2_strain',
          stepNumber: 5,
          title: '强行把右臂向外推直',
          commentary: '警告：你在用小肌群对抗对手的全身重量，体能急剧燃烧，肩肘关节彻底暴露。',
          durationSec: 1.0,
          collisionMode: 'top_pin',
          cameraTargetY: 0.28,
          activeLimbs: { defender: ['armR'], attacker: ['armL', 'armR'], intensity: 0.85 },
          computeForceArrows: americanaSetupArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: 0, spineFlex: 2, neckTurn: 28,
                shoulderFlexR: 48, shoulderAbductR: -86, shoulderTwistR: -8, elbowFlexR: 16,
                shoulderFlexL: 34, shoulderAbductL: 24, elbowFlexL: 78,
                hipFlexR: 54, hipAbductR: -18, kneeFlexR: 84,
                hipFlexL: 58, hipAbductL: 16, kneeFlexL: 86,
              }),
              offset: { x: 0, y: 0, z: 0 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 168, pelvisTurn: 90, spineFlex: -4,
                hipFlexR: 62, hipAbductR: -20, kneeFlexR: 96,
                hipFlexL: 38, hipAbductL: 24, kneeFlexL: 62,
              }),
              offset: { x: -0.58, y: 0.46, z: -0.34 },
              groundMode: 'pin_contact',
            },
            postIK: applyBruteStraightenIK,
          },
        },
        {
          id: 'sc_b2_armbar_risk',
          stepNumber: 6,
          title: '直臂暴露面临十字固转换',
          commentary: '若没滑脱，对手顺着你伸直的手臂就能收肘转进十字固，比原先更危险。',
          durationSec: 1.2,
          collisionMode: 'top_pin',
          cameraTargetY: 0.30,
          activeLimbs: { defender: ['armR'], attacker: ['armL', 'armR'], intensity: 0.92 },
          computeForceArrows: americanaSetupArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: 0, spineFlex: 4, neckTurn: 18,
                shoulderFlexR: 82, shoulderAbductR: -42, elbowFlexR: 8,
                shoulderFlexL: 36, shoulderAbductL: 26, elbowFlexL: 80,
                hipFlexR: 54, hipAbductR: -18, kneeFlexR: 84,
                hipFlexL: 58, hipAbductL: 16, kneeFlexL: 86,
              }),
              offset: { x: 0, y: 0, z: 0 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 164, pelvisTurn: 90, spineFlex: -2,
                hipFlexR: 68, hipAbductR: -20, kneeFlexR: 94,
                hipFlexL: 44, hipAbductL: 24, kneeFlexL: 68,
              }),
              offset: { x: -0.54, y: 0.46, z: -0.36 },
              groundMode: 'pin_contact',
            },
            postIK: applyBruteStraightenIK,
          },
        },
      ],
    },
    {
      id: 'panic_turn_away',
      label: '③ 慌乱往反方向翻身背对对手',
      shortTag: '高危昏招 · 直接送背',
      beginnerDifficulty: 1,
      baseRating: 'blunder',
      baseWinDeltaPct: -32,
      baseCardioCostPct: 18,
      strengthRequirement: 4,
      timingWindowScore: 25,
      sweatSensitivity: -0.3,
      giGripBonusPct: -12,
      favorsWrestleUp: false,
      nextSceneId: 'back_control',
      pros: [
        '暂时躲开了眼前的美国锁与肩部疼痛压力。',
      ],
      cons: [
        '在无道服实战里最忌讳把整个后背让出去！对手立刻插双钩拿下背位威胁裸绞。',
        '从侧控落入拿背（Back Control）是胜率暴跌最快的失误之一。',
      ],
      nextStepHint: '牢记铁律：压制下优先「转向对手」造框架，绝对不要慌乱背转躲压。',
      branchSteps: [
        {
          id: 'sc_b3_turn',
          stepNumber: 5,
          title: '慌乱背向翻滚',
          commentary: '警告：你在向远离对手的一侧翻身，颈部与背部完全暴露在对手视野内！',
          durationSec: 1.0,
          collisionMode: 'guard_choke',
          cameraTargetY: 0.36,
          activeLimbs: { defender: ['torso'], attacker: ['armR', 'armL'], intensity: 0.78 },
          computeForceArrows: backRiskArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: 0, pelvisSide: 108, spineFlex: 18,
                shoulderFlexR: 42, elbowFlexR: 92,
                shoulderFlexL: 42, elbowFlexL: 92,
                hipFlexR: 72, kneeFlexR: 98,
                hipFlexL: 72, kneeFlexL: 98,
              }),
              offset: { x: 0.14, y: 0, z: 0.06 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 112, pelvisTurn: 142, spineFlex: 18,
                hipFlexR: 82, kneeFlexR: 102,
                hipFlexL: 78, kneeFlexL: 96,
              }),
              offset: { x: -0.18, y: 0, z: -0.22 },
              groundMode: 'mat',
            },
            postIK: applyBackExposeIK,
          },
        },
        {
          id: 'sc_b3_back_lost',
          stepNumber: 6,
          title: '送背被插入双钩与锁颈',
          commentary: '昏招结果：对手顺势绕到背后插钩并环颈准备裸绞，逃脱难度翻倍！',
          durationSec: 1.2,
          collisionMode: 'guard_choke',
          cameraTargetY: 0.42,
          activeLimbs: { defender: ['head', 'torso'], attacker: ['armR', 'legR', 'legL'], intensity: 0.90 },
          computeForceArrows: backRiskArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: 132, pelvisTurn: 0, spineFlex: 22, neckFlex: 14,
                shoulderFlexR: 46, elbowFlexR: 96,
                shoulderFlexL: 46, elbowFlexL: 96,
                hipFlexR: 88, kneeFlexR: 112,
                hipFlexL: 88, kneeFlexL: 112,
              }),
              offset: { x: 0.0, y: 0, z: 0.16 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 108, pelvisTurn: 0, spineFlex: 18,
                hipFlexR: 84, hipAbductR: -24, kneeFlexR: 96,
                hipFlexL: 84, hipAbductL: 24, kneeFlexL: 96,
              }),
              offset: { x: 0.0, y: 0, z: -0.24 },
              groundMode: 'mat',
            },
            postIK: applyBackExposeIK,
          },
        },
      ],
    },
  ],
};
