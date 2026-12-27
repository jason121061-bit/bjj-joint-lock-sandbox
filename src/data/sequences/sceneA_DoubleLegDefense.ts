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

/** 站立下潜时前脚深入对手双脚连线后方、头耳贴 rightRibs、双手锚定 rightKneePit / leftKneePit */
function applyDoubleLegShotIK(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
  t: number,
  user: FighterProfile,
  opponent: FighterProfile,
): void {
  const defEnv = getBodyEnvelopeFromProfile(user);
  const oppEnv = getBodyEnvelopeFromProfile(opponent);
  const reachFactor = Math.max(0, Math.min(1, t));
  if (reachFactor <= 0.15) return;

  const defLm = defender.getLandmarks();
  const defMidFootX = (defLm.ankleR.x + defLm.ankleL.x) * 0.5;
  const defMidFootZ = (defLm.ankleR.z + defLm.ankleL.z) * 0.5;

  // 头耳贴合对方 rightRibs（平移至贴合但绝不穿胸）
  const defRibs = defender.getAnchorWorldPosition('rightRibs');
  const atkHead = attacker.getLandmarks().head;
  const targetHead = defRibs.clone().add(new THREE.Vector3(-(oppEnv.headRadius + 0.03), 0.02, 0.06));
  const dx = Math.max(-0.22, Math.min(0.22, targetHead.x - atkHead.x));
  const dz = Math.max(-0.26, Math.min(0.26, targetHead.z - atkHead.z));
  attacker.translateWorld(dx * reachFactor, 0, dz * reachFactor);

  const atkLm = attacker.getLandmarks();
  // 前导腿 legR（pelvisTurn=180 下在 +X）深入对手双脚连线中心线后方
  solveTwoBoneIK(
    attacker,
    'legR',
    new THREE.Vector3(defMidFootX + 0.02, 0.065, defMidFootZ - 0.14 * reachFactor),
    new THREE.Vector3(defMidFootX + 0.02, 0.16, defMidFootZ - 0.36),
    { maxFlexDeg: 126 },
  );
  // 后腿 legL 在外侧 -X 支撑蹬地
  solveTwoBoneIK(
    attacker,
    'legL',
    new THREE.Vector3(atkLm.hipL.x - 0.24, 0.065, atkLm.pelvis.z + 0.30),
    new THREE.Vector3(atkLm.hipL.x - 0.28, 0.42, atkLm.pelvis.z - 0.10),
    { maxFlexDeg: 118 },
  );
  groundMannequin(attacker);

  const atkG = attacker.getLandmarks();
  const w = Math.min(1, Math.max(0.25, reachFactor));
  solveLimbToAnchor(
    attacker,
    'armL',
    defender,
    'rightKneePit',
    new THREE.Vector3(defLm.kneeR.x - defEnv.thighRadius - 0.44, defLm.kneeR.y + 0.04, atkG.shoulderL.z),
    new THREE.Vector3(-defEnv.thighRadius * 0.20, -0.01, -0.02),
    { weight: w },
  );
  solveLimbToAnchor(
    attacker,
    'armR',
    defender,
    'leftKneePit',
    new THREE.Vector3(defLm.kneeL.x + defEnv.thighRadius + 0.44, defLm.kneeL.y + 0.04, atkG.shoulderR.z),
    new THREE.Vector3(defEnv.thighRadius * 0.20, -0.01, -0.02),
    { weight: w },
  );

  // 我方双手压住对手双肩形成防摔框架（R=-X -> atk.shoulderL, L=+X -> atk.shoulderR）
  solveTwoBoneIK(
    defender,
    'armR',
    new THREE.Vector3(atkG.shoulderL.x, atkG.shoulderL.y + 0.04, atkG.shoulderL.z),
    new THREE.Vector3(defLm.shoulderR.x - 0.42, defLm.shoulderR.y + 0.08, defLm.shoulderR.z + 0.12),
    { weight: w },
  );
  solveTwoBoneIK(
    defender,
    'armL',
    new THREE.Vector3(atkG.shoulderR.x, atkG.shoulderR.y + 0.04, atkG.shoulderR.z),
    new THREE.Vector3(defLm.shoulderL.x + 0.42, defLm.shoulderL.y + 0.08, defLm.shoulderL.z + 0.12),
    { weight: w },
  );
}

/** 落地决策点：我方刚倒地，对手跪在我方双腿前准备压髋过腿 */
function applyLandedFrameIK(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
  _t: number,
  user: FighterProfile,
): void {
  const defEnv = getBodyEnvelopeFromProfile(user);
  const atkLm = attacker.getLandmarks();

  // 对手双膝跪稳垫面（pelvisTurn=180: R=+X, L=-X）
  solveTwoBoneIK(
    attacker,
    'legR',
    new THREE.Vector3(atkLm.hipR.x + 0.06, 0.065, atkLm.pelvis.z + 0.22),
    new THREE.Vector3(atkLm.hipR.x + 0.10, 0.14, atkLm.pelvis.z - 0.20),
    { maxFlexDeg: 120 },
  );
  solveTwoBoneIK(
    attacker,
    'legL',
    new THREE.Vector3(atkLm.hipL.x - 0.06, 0.065, atkLm.pelvis.z + 0.22),
    new THREE.Vector3(atkLm.hipL.x - 0.10, 0.14, atkLm.pelvis.z - 0.20),
    { maxFlexDeg: 120 },
  );
  groundMannequin(attacker);

  const atkG = attacker.getLandmarks();
  // 对手双手锚定我方 hipLeft / hipRight
  solveLimbToAnchor(
    attacker,
    'armR',
    defender,
    'hipLeft',
    new THREE.Vector3(atkG.shoulderR.x + 0.26, atkG.chest.y, atkG.shoulderR.z - 0.04),
    new THREE.Vector3(defEnv.thighRadius * 0.15, 0.06, 0.04),
  );
  solveLimbToAnchor(
    attacker,
    'armL',
    defender,
    'hipRight',
    new THREE.Vector3(atkG.shoulderL.x - 0.26, atkG.chest.y, atkG.shoulderL.z - 0.04),
    new THREE.Vector3(-defEnv.thighRadius * 0.15, 0.06, 0.04),
  );
}

/** 分支 1：封闭防守双大腿外展 >45° 绕过对手腰外侧，双脚踝在 lowerBackCenter 后方交叉扣紧 */
export function applyClosedGuardIK(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
  t: number,
  user: FighterProfile,
  opponent: FighterProfile,
): void {
  const defEnv = getBodyEnvelopeFromProfile(user);
  const oppEnv = getBodyEnvelopeFromProfile(opponent);
  const defLm = defender.getLandmarks();
  const atkLm0 = attacker.getLandmarks();

  // 将对手骨盆压至真实跪坐高度（按身高自适应），双膝稳落垫面
  const targetPelvisY = oppEnv.thighLen * 0.94;
  attacker.translateWorld(0, targetPelvisY - atkLm0.pelvis.y, 0);
  const atkLmPre = attacker.getLandmarks();
  const kneeX = oppEnv.pelvisHalfWidth * 0.68;

  solveTwoBoneIK(
    attacker,
    'legR',
    new THREE.Vector3(kneeX, 0.068, atkLmPre.pelvis.z + oppEnv.shinLen * 0.78),
    new THREE.Vector3(kneeX + 0.02, 0.08, atkLmPre.pelvis.z - oppEnv.thighLen * 0.28),
    { maxFlexDeg: 130 },
  );
  solveTwoBoneIK(
    attacker,
    'legL',
    new THREE.Vector3(-kneeX, 0.068, atkLmPre.pelvis.z + oppEnv.shinLen * 0.78),
    new THREE.Vector3(-(kneeX + 0.02), 0.08, atkLmPre.pelvis.z - oppEnv.thighLen * 0.28),
    { maxFlexDeg: 130 },
  );
  groundMannequin(attacker);

  const atkLm = attacker.getLandmarks();
  const backDir = new THREE.Vector3(0, 0, -1).applyQuaternion(atkLm.pelvisQuat).normalize();
  const waistCenter = new THREE.Vector3(atkLm.pelvis.x, Math.max(0.32, atkLm.pelvis.y - 0.08), atkLm.pelvis.z);
  const midZ = (defLm.pelvis.z + atkLm.pelvis.z) * 0.5 - 0.04;
  const wideX = oppEnv.pelvisHalfWidth + defEnv.thighRadius + 1.05;
  const poleY = Math.max(0.42, atkLm.pelvis.y + 0.04);
  const w = Math.min(1, Math.max(0.25, t));

  const postDist = oppEnv.pelvisHalfDepth + defEnv.shinRadius + 0.07;
  const ankTargetR = waistCenter.clone().addScaledVector(backDir, postDist).add(new THREE.Vector3(0.03, -0.02, 0));
  const ankTargetL = waistCenter.clone().addScaledVector(backDir, postDist + 0.04).add(new THREE.Vector3(-0.03, 0.03, 0));

  // 极端体型差（如 165/60 vs 195/115）钳位踝目标距离，确保双膝始终保持弯曲并从腰外侧绕过
  const maxWrapDist = (defEnv.thighLen + defEnv.shinLen) * 0.88;
  const clampToWaistLateral = (hip: THREE.Vector3, target: THREE.Vector3, sideSign: number) => {
    if (hip.distanceTo(target) > maxWrapDist) {
      target.set(
        atkLm.pelvis.x + sideSign * oppEnv.pelvisHalfWidth * 0.35,
        waistCenter.y,
        atkLm.pelvis.z + oppEnv.pelvisHalfDepth * 0.45,
      );
      const dir = target.clone().sub(hip);
      if (dir.length() > maxWrapDist) {
        target.copy(hip).addScaledVector(dir.normalize(), maxWrapDist);
      }
    }
  };
  clampToWaistLateral(defLm.hipR, ankTargetR, -1);
  clampToWaistLateral(defLm.hipL, ankTargetL, 1);

  // 双膝 Pole Vector 极度外展微抬，确保大腿从腰两侧外缘绕过、膝距大于对手骨盆宽
  solveTwoBoneIK(
    defender,
    'legR',
    ankTargetR,
    new THREE.Vector3(-wideX, poleY, midZ),
    { maxFlexDeg: 138, weight: w },
  );
  solveTwoBoneIK(
    defender,
    'legL',
    ankTargetL,
    new THREE.Vector3(wideX, poleY, midZ),
    { maxFlexDeg: 138, weight: w },
  );

  // 左手扣对手 neckRight 下拉破姿，右手抓对手 leftWrist 防撑起
  solveLimbToAnchor(
    defender,
    'armL',
    attacker,
    'neckRight',
    new THREE.Vector3(defLm.shoulderL.x + 0.34, defLm.chest.y + 0.24, defLm.chest.z + 0.14),
    new THREE.Vector3(0, 0.04, 0.04),
    { weight: w },
  );
  solveLimbToAnchor(
    defender,
    'armR',
    attacker,
    'leftWrist',
    new THREE.Vector3(defLm.shoulderR.x - 0.34, defLm.chest.y + 0.14, defLm.chest.z + 0.12),
    undefined,
    { weight: w },
  );
}

/** 分支 2：蝴蝶防守坐起双脚背内勾对手大腿内侧反拉 */
function applyButterflySweepIK(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
  _t: number,
  user: FighterProfile,
): void {
  const defEnv = getBodyEnvelopeFromProfile(user);
  const defLm = defender.getLandmarks();

  groundMannequin(defender);
  groundMannequin(attacker);

  const atkG = attacker.getLandmarks();
  const defG = defender.getLandmarks();
  solveTwoBoneIK(
    defender,
    'legR',
    new THREE.Vector3(atkG.hipL.x + 0.04, 0.16, atkG.pelvis.z - 0.06),
    new THREE.Vector3(defG.hipR.x - defEnv.thighRadius - 0.16, 0.34, defG.pelvis.z + 0.18),
    { maxFlexDeg: 126 },
  );
  solveTwoBoneIK(
    defender,
    'legL',
    new THREE.Vector3(atkG.hipR.x - 0.04, 0.16, atkG.pelvis.z - 0.06),
    new THREE.Vector3(defG.hipL.x + defEnv.thighRadius + 0.16, 0.34, defG.pelvis.z + 0.18),
    { maxFlexDeg: 126 },
  );
  solveLimbToAnchor(
    defender,
    'armR',
    attacker,
    'leftRibs',
    new THREE.Vector3(defLm.shoulderR.x - 0.24, defLm.chest.y, defLm.chest.z + 0.12),
    new THREE.Vector3(-0.02, 0.04, 0.02),
  );
  solveLimbToAnchor(
    defender,
    'armL',
    attacker,
    'rightWrist',
    new THREE.Vector3(defLm.shoulderL.x + 0.26, defLm.chest.y + 0.06, defLm.chest.z + 0.14),
    new THREE.Vector3(0, 0.02, 0),
  );
}

/** 分支 3（昏招）：仰躺伸直双臂乱推对手胸口 -> 被压扁并暴露右直臂 */
function applyStraightArmBlunderIK(
  defender: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[0],
  attacker: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['keyframe']['postIK']>>[1],
  _t: number,
  user: FighterProfile,
): void {
  const defEnv = getBodyEnvelopeFromProfile(user);
  const atkLm = attacker.getLandmarks();
  const defLm = defender.getLandmarks();

  solveTwoBoneIK(
    attacker,
    'legR',
    new THREE.Vector3(atkLm.hipR.x + 0.06, 0.06, atkLm.pelvis.z + 0.20),
    new THREE.Vector3(atkLm.hipR.x + 0.10, 0.14, atkLm.pelvis.z - 0.22),
    { maxFlexDeg: 120 },
  );
  solveTwoBoneIK(
    attacker,
    'legL',
    new THREE.Vector3(atkLm.hipL.x - 0.10, 0.06, defLm.chest.z + 0.10),
    new THREE.Vector3(atkLm.hipL.x - 0.16, 0.16, defLm.chest.z - 0.08),
    { maxFlexDeg: 118 },
  );
  groundMannequin(attacker);

  const atkG = attacker.getLandmarks();
  solveTwoBoneIK(
    defender,
    'armR',
    new THREE.Vector3(atkG.chest.x - 0.06, atkG.chest.y, atkG.chest.z + 0.04),
    new THREE.Vector3(defLm.shoulderR.x - 0.18, defLm.chest.y + 0.12, defLm.chest.z),
    { maxFlexDeg: 35 },
  );
  solveTwoBoneIK(
    defender,
    'armL',
    new THREE.Vector3(atkG.chest.x + 0.10, atkG.chest.y, atkG.chest.z + 0.04),
    new THREE.Vector3(defLm.shoulderL.x + 0.22, defLm.chest.y + 0.12, defLm.chest.z),
    { maxFlexDeg: 40 },
  );
  const defG = defender.getLandmarks();
  // 对手双手锚定我方 rightWrist 孤立直臂
  solveLimbToAnchor(
    attacker,
    'armL',
    defender,
    'rightWrist',
    new THREE.Vector3(atkG.shoulderL.x - 0.22, atkG.chest.y + 0.10, atkG.chest.z),
    new THREE.Vector3(-0.02, 0, -0.02),
  );
  solveTwoBoneIK(
    attacker,
    'armR',
    defG.elbowR.clone().add(new THREE.Vector3(0.02, 0.02, 0)),
    new THREE.Vector3(atkG.shoulderR.x + defEnv.chestHalfWidth * 0.6, atkG.chest.y + 0.08, atkG.chest.z),
  );
}

const shotArrows = (d: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[0]): ForceArrowSpec[] => {
  const rk = d.getAnchorWorldPosition('rightKneePit');
  const lk = d.getAnchorWorldPosition('leftKneePit');
  const ribs = d.getAnchorWorldPosition('rightRibs');
  return [
    { origin: vTuple(rk), dir: { x: 0, y: 0.08, z: 1 }, length: 0.36, colorHex: 0x38bdf8 },
    { origin: vTuple(lk), dir: { x: 0, y: 0.08, z: 1 }, length: 0.36, colorHex: 0x38bdf8 },
    { origin: vTuple(ribs), dir: { x: 0.65, y: -0.1, z: -0.75 }, length: 0.34, colorHex: 0xf59e0b },
  ];
};

const closedGuardArrows = (
  _d: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[0],
  a: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[1],
): ForceArrowSpec[] => {
  const back = a.getAnchorWorldPosition('lowerBackCenter');
  const neck = a.getAnchorWorldPosition('neckRight');
  return [
    { origin: vTuple(back), dir: { x: 0, y: -0.15, z: -1 }, length: 0.38, colorHex: 0xf96342 },
    { origin: vTuple(neck), dir: { x: 0, y: -0.82, z: -0.57 }, length: 0.36, colorHex: 0xf96342 },
  ];
};

const butterflyArrows = (
  _d: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[0],
  a: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[1],
): ForceArrowSpec[] => {
  const hipL = a.getAnchorWorldPosition('hipLeft');
  const ribs = a.getAnchorWorldPosition('leftRibs');
  return [
    { origin: vTuple(hipL), dir: { x: 0.35, y: 0.90, z: -0.25 }, length: 0.38, colorHex: 0xf96342 },
    { origin: vTuple(ribs), dir: { x: 0.72, y: 0.55, z: -0.4 }, length: 0.34, colorHex: 0xf59e0b },
  ];
};

const blunderArrows = (
  d: Parameters<NonNullable<TechniqueEntry['introSteps'][0]['computeForceArrows']>>[0],
): ForceArrowSpec[] => {
  const rw = d.getAnchorWorldPosition('rightWrist');
  return [
    { origin: vTuple(rw), dir: { x: -0.18, y: -0.92, z: -0.32 }, length: 0.38, colorHex: 0xef4444 },
  ];
};

/** 场景 A：被双腿下潜摔倒 — 完整 5 步交互式推演 + 3 选 1 防守分支 */
export const sceneADoubleLegDefense: TechniqueEntry = {
  id: 'double_leg',
  category: 'takedown_defense',
  name: '双腿摔（被下潜推演）',
  enName: 'Double Leg Takedown',
  beginnerFriendly: true,
  tier: 'full_interactive',
  summary: '完整 5 步推演：站立对峙 → 对手降步抱腿 → 倒地落位 → 触发三选一防守决策动画与复盘。',
  baseWinRatePct: 35,
  defaultCamera: { position: { x: -2.75, y: 1.72, z: 2.75 }, target: { x: -0.05, y: 0.72, z: 0.05 } },
  introSteps: [
    {
      id: 'dl_step_1_stance',
      stepNumber: 1,
      title: '站立对峙',
      commentary: '双方保持低重心站姿与手部框架。记住：防抱腿第一道防线是头手，其次才是髋部后撤。',
      durationSec: 0.8,
      collisionMode: 'standing',
      cameraTargetY: 0.86,
      activeLimbs: { defender: ['armR', 'armL'], attacker: ['legR', 'armR', 'armL'], intensity: 0.35 },
      keyframe: {
        defender: {
          pose: createBasePose({
            pelvisTilt: 94, spineFlex: 10, neckFlex: -6,
            shoulderFlexR: 48, shoulderAbductR: -24, elbowFlexR: 86,
            shoulderFlexL: 48, shoulderAbductL: 24, elbowFlexL: 86,
            hipFlexR: 26, hipAbductR: -14, kneeFlexR: 32,
            hipFlexL: 22, hipAbductL: 16, kneeFlexL: 28,
          }),
          offset: { x: 0, y: 0, z: -0.44 },
          groundMode: 'mat',
        },
        attacker: {
          pose: createBasePose({
            pelvisTilt: 96, pelvisTurn: 180, spineFlex: 14, neckFlex: -8,
            shoulderFlexR: 52, shoulderAbductR: -24, elbowFlexR: 84,
            shoulderFlexL: 52, shoulderAbductL: 24, elbowFlexL: 84,
            hipFlexR: 30, hipAbductR: -14, kneeFlexR: 38,
            hipFlexL: 24, hipAbductL: 16, kneeFlexL: 32,
          }),
          offset: { x: 0, y: 0, z: 0.44 },
          groundMode: 'mat',
        },
      },
    },
    {
      id: 'dl_step_2_shoot',
      stepNumber: 2,
      title: '对手降步下潜抱腿',
      commentary: '对手降重心前膝跪垫、头贴我方右侧肋腰，双手从大腿外侧绕到膝弯后方开始破坏重心。',
      durationSec: 1.5,
      easing: 'easeInOutCubic',
      collisionMode: 'standing',
      cameraTargetY: 0.72,
      activeLimbs: { defender: ['legR', 'legL'], attacker: ['armR', 'armL', 'torso'], intensity: 0.72 },
      computeForceArrows: shotArrows,
      keyframe: {
        defender: {
          pose: createBasePose({
            pelvisTilt: 84, spineFlex: 16, neckFlex: 10,
            shoulderFlexR: 52, shoulderAbductR: -22, elbowFlexR: 60,
            shoulderFlexL: 52, shoulderAbductL: 22, elbowFlexL: 60,
            hipFlexR: 36, hipAbductR: -18, kneeFlexR: 46,
            hipFlexL: 42, hipAbductL: 18, kneeFlexL: 50,
          }),
          offset: { x: 0, y: 0, z: -0.26 },
          groundMode: 'mat',
        },
        attacker: {
          pose: createBasePose({
            pelvisTilt: 142, pelvisTurn: 180, spineFlex: 10, neckFlex: -20,
            shoulderFlexR: 56, shoulderAbductR: -24, elbowFlexR: 72,
            shoulderFlexL: 56, shoulderAbductL: 24, elbowFlexL: 72,
            hipFlexR: 106, hipAbductR: -16, kneeFlexR: 124, ankleFlexR: -28,
            hipFlexL: 86, hipAbductL: 22, kneeFlexL: 96, ankleFlexL: -24,
          }),
          offset: { x: -0.26, y: 0, z: 0.30 },
          groundMode: 'mat',
        },
        postIK: applyDoubleLegShotIK,
      },
    },
    {
      id: 'dl_step_3_takedown',
      stepNumber: 3,
      title: '倒地落位（主动收下巴保护）',
      commentary: '被摔倒的瞬间千万别伸直手掌撑地或发呆！收下巴圆背滚动卸力，双腿立即弯膝准备迎接压迫。',
      durationSec: 1.4,
      easing: 'easeOutQuad',
      collisionMode: 'guard_choke',
      cameraTargetY: 0.38,
      activeLimbs: { defender: ['legR', 'legL', 'head'], attacker: ['armR', 'armL'], intensity: 0.58 },
      keyframe: {
        defender: {
          pose: createBasePose({
            pelvisTilt: 12, spineFlex: 18, neckFlex: 22,
            shoulderFlexR: 42, shoulderAbductR: -20, elbowFlexR: 88,
            shoulderFlexL: 42, shoulderAbductL: 20, elbowFlexL: 88,
            hipFlexR: 72, hipAbductR: -24, kneeFlexR: 92,
            hipFlexL: 72, hipAbductL: 24, kneeFlexL: 92,
          }),
          offset: { x: 0, y: 0, z: -0.28 },
          groundMode: 'mat',
        },
        attacker: {
          pose: createBasePose({
            pelvisTilt: 112, pelvisTurn: 180, spineFlex: 18, neckFlex: 6,
            shoulderFlexR: 54, shoulderAbductR: -24, elbowFlexR: 62,
            shoulderFlexL: 54, shoulderAbductL: 24, elbowFlexL: 62,
            hipFlexR: 88, hipAbductR: -18, kneeFlexR: 108,
            hipFlexL: 88, hipAbductL: 18, kneeFlexL: 108,
          }),
          offset: { x: 0, y: 0, z: 0.30 },
          groundMode: 'mat',
        },
        postIK: applyLandedFrameIK,
      },
    },
    {
      id: 'dl_step_4_decision',
      stepNumber: 4,
      title: '黄金 1 秒决策点',
      commentary: '你已落入下位，对手正准备控髋过腿！此时请选择你的第一步应对，观察动画结果与象棋式胜率变化。',
      durationSec: 0.65,
      easing: 'easeInOutCubic',
      collisionMode: 'guard_choke',
      pauseForDecision: true,
      cameraTargetY: 0.34,
      activeLimbs: { defender: ['legR', 'legL', 'armR', 'armL'], attacker: ['armR', 'armL'], intensity: 0.55 },
      keyframe: {
        defender: {
          pose: createBasePose({
            pelvisTilt: 10, spineFlex: 16, neckFlex: 18,
            shoulderFlexR: 38, shoulderAbductR: -22, elbowFlexR: 94,
            shoulderFlexL: 38, shoulderAbductL: 22, elbowFlexL: 94,
            hipFlexR: 82, hipAbductR: -28, kneeFlexR: 88,
            hipFlexL: 82, hipAbductL: 28, kneeFlexL: 88,
          }),
          offset: { x: 0, y: 0, z: -0.26 },
          groundMode: 'mat',
        },
        attacker: {
          pose: createBasePose({
            pelvisTilt: 104, pelvisTurn: 180, spineFlex: 16, neckFlex: 8,
            shoulderFlexR: 52, shoulderAbductR: -22, elbowFlexR: 58,
            shoulderFlexL: 52, shoulderAbductL: 22, elbowFlexL: 58,
            hipFlexR: 92, hipAbductR: -18, kneeFlexR: 112,
            hipFlexL: 92, hipAbductL: 18, kneeFlexL: 112,
          }),
          offset: { x: 0, y: 0, z: 0.24 },
          groundMode: 'mat',
        },
        postIK: applyLandedFrameIK,
      },
    },
  ],
  decisionPrompt: '刚被双腿摔放倒、对手还没稳住压胸过腿，你立刻怎么选？',
  defenseOptions: [
    {
      id: 'closed_guard_posture',
      label: '① 顺势封闭防守 + 控头破重心',
      shortTag: '新手推荐 · 低消耗保命',
      beginnerDifficulty: 1,
      baseRating: 'brilliant',
      baseWinDeltaPct: 26,
      baseCardioCostPct: 12,
      strengthRequirement: 4,
      timingWindowScore: 78,
      sweatSensitivity: -0.15,
      giGripBonusPct: 6,
      favorsWrestleUp: false,
      nextSceneId: 'closed_guard',
      pros: [
        '双脚交叉扣在对手后腰，立刻阻断对手直接压胸过腿。',
        '新手最容易掌握，体能消耗低，还能拉头破重心争取喘息时间。',
      ],
      cons: [
        '如果对手身材高大且死撑挺背，需要继续移动髋部造角度进攻。',
      ],
      nextStepHint: '稳住封闭防守后，可顺势控袖/控头威胁三角绞、十字固或拉起翻身。',
      branchSteps: [
        {
          id: 'dl_b1_wrap',
          stepNumber: 5,
          title: '抬髋收腿缠腰',
          commentary: '先用肘收紧护肋，双腿从对手外侧主动抬高包住对方骨盆与后腰，不给对手站直压腿的空间。',
          durationSec: 1.0,
          collisionMode: 'guard_choke',
          cameraTargetY: 0.34,
          activeLimbs: { defender: ['legR', 'legL', 'armL'], attacker: ['torso'], intensity: 0.65 },
          computeForceArrows: closedGuardArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: -2, spineFlex: 18, neckFlex: 18,
                hipFlexR: 88, hipAbductR: -56, kneeFlexR: 88,
                hipFlexL: 88, hipAbductL: 56, kneeFlexL: 88,
              }),
              offset: { x: 0, y: 0, z: -0.12 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 102, pelvisTurn: 180, spineFlex: 14, neckFlex: 10,
                hipFlexR: 92, hipAbductR: -18, kneeFlexR: 110, ankleFlexR: -68,
                hipFlexL: 92, hipAbductL: 18, kneeFlexL: 110, ankleFlexL: -68,
              }),
              offset: { x: 0, y: 0, z: 0.16 },
              groundMode: 'mat',
            },
            postIK: applyClosedGuardIK,
          },
        },
        {
          id: 'dl_b1_lock',
          stepNumber: 6,
          title: '扣踝封闭 + 控头破姿',
          commentary: '双脚踝在对手后腰交叉锁紧，同时左手拉颈破低对方重心、右手控腕，局势成功稳住！',
          durationSec: 1.1,
          collisionMode: 'guard_choke',
          cameraTargetY: 0.36,
          activeLimbs: { defender: ['legR', 'legL', 'armL', 'armR'], attacker: ['head', 'torso'], intensity: 0.78 },
          computeForceArrows: closedGuardArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: -2, spineFlex: 18, neckFlex: 20,
                hipFlexR: 88, hipAbductR: -56, kneeFlexR: 88,
                hipFlexL: 88, hipAbductL: 56, kneeFlexL: 88,
              }),
              offset: { x: 0, y: 0, z: -0.12 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 112, pelvisTurn: 180, spineFlex: 18, neckFlex: 14,
                hipFlexR: 96, hipAbductR: -18, kneeFlexR: 114, ankleFlexR: -68,
                hipFlexL: 96, hipAbductL: 18, kneeFlexL: 114, ankleFlexL: -68,
              }),
              offset: { x: 0, y: 0, z: 0.16 },
              groundMode: 'mat',
            },
            postIK: applyClosedGuardIK,
          },
        },
      ],
    },
    {
      id: 'rushed_butterfly',
      label: '② 仓促坐起做蝴蝶钩反拉扫腿',
      shortTag: '看体重与时机 · 进阶向',
      beginnerDifficulty: 3,
      baseRating: 'solid',
      baseWinDeltaPct: 6,
      baseCardioCostPct: 28,
      strengthRequirement: 7,
      timingWindowScore: 44,
      sweatSensitivity: -0.25,
      giGripBonusPct: 5,
      favorsWrestleUp: true,
      nextSceneId: 'butterfly_guard',
      pros: [
        '如果时机与体格占优，能直接把对手掀翻拿下上位，甚至顺势起身。',
      ],
      cons: [
        '新手落地仓促坐起容易失去后背支撑，一旦被对手推胸压平或抱颈，很快被压扁过腿。',
        '对核心、爆发力与双脚内勾手感要求很高，体能消耗明显高于封闭防守。',
      ],
      nextStepHint: '若成功建立蝴蝶钩，可继续练习腋下钩反扫（Sweep）或造空间 Wrestle-up。',
      branchSteps: [
        {
          id: 'dl_b2_sit',
          stepNumber: 5,
          title: '急坐起身塞入蝴蝶钩',
          commentary: '迅速收腹坐起，尝试将双脚背内勾到对手大腿内侧，但此时对手重心仍压得很高。',
          durationSec: 1.0,
          collisionMode: 'guard_choke',
          cameraTargetY: 0.42,
          activeLimbs: { defender: ['legR', 'legL', 'armR'], attacker: ['torso'], intensity: 0.62 },
          computeForceArrows: butterflyArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: 68, spineFlex: 18, neckFlex: 10,
                hipFlexR: 84, hipAbductR: -28, kneeFlexR: 112,
                hipFlexL: 84, hipAbductL: 28, kneeFlexL: 112,
              }),
              offset: { x: 0, y: 0, z: -0.22 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 114, pelvisTurn: 180, spineFlex: 16, neckFlex: 8,
                hipFlexR: 86, hipAbductR: -22, kneeFlexR: 108,
                hipFlexL: 86, hipAbductL: 22, kneeFlexL: 108,
              }),
              offset: { x: 0, y: 0, z: 0.24 },
              groundMode: 'mat',
            },
            postIK: applyButterflySweepIK,
          },
        },
        {
          id: 'dl_b2_elevate',
          stepNumber: 6,
          title: '抢腋下钩尝试侧倾抬起',
          commentary: '体格接近且动作熟练时可拉偏重心；若新手慢半拍或体能不足，极易被对手反压进半防守。',
          durationSec: 1.2,
          collisionMode: 'guard_choke',
          cameraTargetY: 0.40,
          activeLimbs: { defender: ['legR', 'armR', 'armL'], attacker: ['torso'], intensity: 0.72 },
          computeForceArrows: butterflyArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: 52, pelvisSide: 22, spineFlex: 20,
                hipFlexR: 92, hipAbductR: -24, kneeFlexR: 98,
                hipFlexL: 82, hipAbductL: 24, kneeFlexL: 106,
              }),
              offset: { x: 0, y: 0, z: -0.20 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 118, pelvisTurn: 180, pelvisSide: -16, spineFlex: 20,
                hipFlexR: 84, hipAbductR: -24, kneeFlexR: 106,
                hipFlexL: 84, hipAbductL: 24, kneeFlexL: 106,
              }),
              offset: { x: 0.06, y: 0, z: 0.22 },
              groundMode: 'mat',
            },
            postIK: applyButterflySweepIK,
          },
        },
      ],
    },
    {
      id: 'straight_arm_push',
      label: '③ 仰躺伸直双臂乱推胸口',
      shortTag: '新手高频误区',
      beginnerDifficulty: 1,
      baseRating: 'blunder',
      baseWinDeltaPct: -24,
      baseCardioCostPct: 24,
      strengthRequirement: 8,
      timingWindowScore: 30,
      sweatSensitivity: 0.25,
      giGripBonusPct: -8,
      favorsWrestleUp: false,
      nextSceneId: 'armbar',
      pros: [
        '纯属本能反应，短时间能推开几厘米视线空间。',
      ],
      cons: [
        '双臂彻底离开肋骨框架变成杠杆长臂，对手压住重心顺势就能切过去拿十字固！',
        '双腿松开不缠腰，极易被瞬间切进侧控或骑乘。',
      ],
      nextStepHint: '若已犯错伸直手腕，必须立刻屈肘收回贴肋并侧身找回腿部防守。',
      branchSteps: [
        {
          id: 'dl_b3_push',
          stepNumber: 5,
          title: '本能伸直手臂僵推',
          commentary: '警告：肘关节远离躯干且完全伸直，防守框架消失，对方全身重量正顺势下压。',
          durationSec: 1.0,
          collisionMode: 'guard_choke',
          cameraTargetY: 0.34,
          activeLimbs: { defender: ['armR', 'armL'], attacker: ['armL', 'armR'], intensity: 0.72 },
          computeForceArrows: blunderArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: 4, spineFlex: 4, neckFlex: 12,
                shoulderFlexR: 92, elbowFlexR: 12,
                shoulderFlexL: 92, elbowFlexL: 12,
                hipFlexR: 48, hipAbductR: -20, kneeFlexR: 72,
                hipFlexL: 48, hipAbductL: 20, kneeFlexL: 72,
              }),
              offset: { x: 0, y: 0, z: -0.26 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 120, pelvisTurn: 180, spineFlex: 20,
                hipFlexR: 88, hipAbductR: -18, kneeFlexR: 108,
                hipFlexL: 88, hipAbductL: 18, kneeFlexL: 108,
              }),
              offset: { x: 0, y: 0, z: 0.24 },
              groundMode: 'mat',
            },
            postIK: applyStraightArmBlunderIK,
          },
        },
        {
          id: 'dl_b3_exposed',
          stepNumber: 6,
          title: '直臂被孤立面临十字固与过腿',
          commentary: '昏招结果：对手扣住你伸直的右腕并准备跨腿过髋，同时威胁侧控与十字固！',
          durationSec: 1.2,
          collisionMode: 'guard_choke',
          cameraTargetY: 0.34,
          activeLimbs: { defender: ['armR'], attacker: ['armL', 'armR'], intensity: 0.90 },
          computeForceArrows: blunderArrows,
          keyframe: {
            defender: {
              pose: createBasePose({
                pelvisTilt: 0, spineFlex: 2, neckFlex: 10,
                shoulderFlexR: 96, elbowFlexR: 6,
                shoulderFlexL: 88, elbowFlexL: 18,
                hipFlexR: 42, hipAbductR: -18, kneeFlexR: 68,
                hipFlexL: 42, hipAbductL: 18, kneeFlexL: 68,
              }),
              offset: { x: 0, y: 0, z: -0.24 },
              groundMode: 'mat',
            },
            attacker: {
              pose: createBasePose({
                pelvisTilt: 126, pelvisTurn: 168, spineFlex: 18,
                hipFlexR: 86, hipAbductR: -20, kneeFlexR: 104,
                hipFlexL: 92, hipAbductL: 24, kneeFlexL: 112,
              }),
              offset: { x: -0.06, y: 0, z: 0.14 },
              groundMode: 'mat',
            },
            postIK: applyStraightArmBlunderIK,
          },
        },
      ],
    },
  ],
};
