import * as THREE from 'three';
import { getBodyEnvelope } from '../body/Mannequin';
import { aimBoneSegment, solveLimbIK } from '../model/ik';
import { createBasePose, lerp } from '../model/kinematics';
import { clamp, evaluateChokeMechanics } from '../model/mechanics';
import type { EscapeFrameResult, ScenarioConfig } from '../model/types';

const CHOKE_WARNING = '机制主要为双侧颈部血管受压（颈动脉窦为次要因素）。几秒内就可能失去意识，对方拍垫或没反应立刻松开。';

export const rncScenario: ScenarioConfig = {
  id: 'rnc',
  category: 'submission',
  phaseBadge: '绞',
  name: '裸绞',
  shortLabel: '绞·裸绞',
  subtitle: '拿背血流绞：肘尖对准下巴正下方 · 夹合两侧颈部血管（绝无倒计时）',
  metricMode: 'choke',
  chokeSafetyNote: CHOKE_WARNING,
  targetAnatomy: 'neck_vascular',
  collisionMode: 'guard_choke',
  defaultShowAttacker: true,
  transitions: [
    { targetId: 'snapdown_bodylock', label: '返回拉头抱腰' },
    { targetId: 'kimura', label: '返回木村锁' },
  ],
  sliders: [
    {
      id: 'depth',
      label: '环颈深度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 64,
      unit: '%',
      leftHint: '卡在脸颊/下巴',
      rightHint: '肘尖正对喉下',
      description: '肘窝对准下巴正中下方才能让上臂和前臂同时压实左右颈部血管。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'tightness',
      label: '夹合紧度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 66,
      unit: '%',
      leftHint: '留有大缝',
      rightHint: '双肘收紧',
      description: '不是硬拉脖子，而是像剪刀一样把双肘往胸前收紧消除颈周缝隙。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'headPush',
      label: '后手压头',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 60,
      unit: '%',
      leftHint: '未推后脑',
      rightHint: '前推贴实',
      description: '辅助手滑到后脑向前轻推，闭合前后间隙。',
      requiresFulcrum: 'rear_hand_head',
      disabledReason: '「后手压头」支点已移除，对方可抬头向后仰脱出。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'chinTuck',
      label: '对方收下巴抓臂',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 26,
      unit: '%',
      leftHint: '颈部暴露',
      rightHint: '死收下巴',
      description: '下巴收紧贴胸能拖延环颈深度；一旦腕臂钻进下巴下方，防御力急剧下降。',
      formatValue: (v) => `${Math.round(v)}`,
    },
  ],
  fulcrums: [
    {
      id: 'rear_hand_head',
      name: '后手压头',
      shortTag: '压头 35',
      weight: 35,
      defaultEnabled: true,
      description: '核心支点之一：封住后脑防仰头逃跑。',
    },
    {
      id: 'chest_back',
      name: '胸贴背',
      shortTag: '贴背 30',
      weight: 30,
      defaultEnabled: true,
      description: '胸口顶实对方背脊消除纵向滑动空间。',
    },
    {
      id: 'back_hooks',
      name: '双脚钩腿',
      shortTag: '双钩 35',
      weight: 35,
      defaultEnabled: true,
      description: '控制髋部不让对方滑背贴垫逃脱。',
    },
  ],
  grips: [
    {
      id: 'gable',
      name: 'S 扣 / 掌扣',
      gripFactor: 1.15,
      leverRatio: 1.0,
      escapeResist: 0.88,
      effectText: '经典背后裸绞手掌叠扣肱二头肌并后手扶枕，夹合效率最高。',
    },
    {
      id: 'blade',
      name: '腕骨刀锋',
      gripFactor: 1.06,
      leverRatio: 0.96,
      escapeResist: 0.78,
      effectText: '前臂桡侧骨缘收紧（短臂裸绞 / RNC Variation），切入极快。',
    },
  ],
  defaultGripId: 'gable',
  defaultTightnessForSeal: 88,
  sealOverrides: { depth: 82, headPush: 76, chinTuck: 18 },
  escapeSafetyNote: '锁已经成型时不要硬挣，立刻拍垫；绞技演示不设倒计时。',
  escapeOpenDesc: '去掉「后手压头」或「双脚钩腿」：对方可收下巴、抓臂并背往垫面滑出。',
  escapeBlockedDesc: '三支点闭合：双侧颈部血管受压显著，现实训练中几秒内即可能失神，须立刻松开！',
  targetStructureLabel: '双侧颈部血管（颈动脉窦为次要因素）',
  targetStructureDesc: '高亮条显示颈柱左右两侧受压情况，不是压碎气管；几秒内就可能失去意识。',
  cameras: {
    iso: { position: { x: -2.05, y: 1.62, z: 2.02 }, target: { x: 0.0, y: 0.62, z: -0.05 } },
    front: { position: { x: 0.0, y: 0.96, z: 2.55 }, target: { x: 0.0, y: 0.65, z: -0.05 } },
    side: { position: { x: -2.42, y: 0.92, z: -0.05 }, target: { x: 0.0, y: 0.65, z: -0.05 } },
    top: { position: { x: 0.0, y: 2.95, z: 0.30 }, target: { x: 0.0, y: 0.56, z: -0.05 } },
    closeup: { position: { x: -0.96, y: 1.15, z: 0.92 }, target: { x: 0.0, y: 0.76, z: -0.02 } },
  },
  evaluate(values, enabledFulcrums, gripId, body) {
    const grip = this.grips.find((g) => g.id === gripId) ?? this.grips[0];
    return evaluateChokeMechanics({
      fulcrums: this.fulcrums,
      enabledFulcrums,
      keyFulcrumId: 'rear_hand_head',
      grip,
      body,
      depth: values.depth ?? 64,
      squeeze: values.tightness ?? 66,
      assist: values.headPush ?? 60,
      assistEnabled: enabledFulcrums.has('rear_hand_head'),
      resist: values.chinTuck ?? 26,
      targetStructureLabel: this.targetStructureLabel,
      notes: {
        overLimit: '双侧颈部血管严重受压，几秒内就可能失去意识，立刻拍垫并松手！',
        keyGap: '缺少“后手压头”，对方能抬头后仰、抓臂拉出空间。',
        looseGap: '双肘夹合或钩腿偏松，对方有机会背往地面滑逃。',
        noThreat: '环颈深度与夹合紧度尚浅，血管尚未明显受阻。',
        forming: '控制已成形，继续微收双肘即可成绞（真实训练中拍垫立即松开）。',
      },
    });
  },
  computeDualPose(_values, enabledFulcrums, _mech, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const hasHead = enabledFulcrums.has('rear_hand_head');
    const hasBack = enabledFulcrums.has('chest_back');
    const chestSep = defEnv.chestHalfDepth + atkEnv.chestHalfDepth + (hasBack ? 0.05 : 0.24);

    const defender = {
      pose: createBasePose({
        pelvisTilt: 88,
        spineFlex: 8 + (hasHead ? 10 : -4),
        neckFlex: 10,
        hipFlexR: 84,
        hipAbductR: -22,
        kneeFlexR: 72,
        hipFlexL: 84,
        hipAbductL: 22,
        kneeFlexL: 72,
      }),
      offset: { x: 0, y: 0, z: chestSep * 0.5 },
      groundMode: 'mat' as const,
    };

    const attacker = {
      pose: createBasePose({
        pelvisTilt: 88,
        spineFlex: hasBack ? 10 : -2,
        hipFlexR: 88,
        hipAbductR: -32,
        kneeFlexR: 82,
        hipFlexL: 88,
        hipAbductL: 32,
        kneeFlexL: 82,
      }),
      offset: { x: 0, y: 0, z: -chestSep * 0.5 },
      groundMode: 'mat' as const,
    };

    return { defender, attacker };
  },
  applyPostPoseIK(defender, attacker, values, enabledFulcrums, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const defLm = defender.getLandmarks();
    const atkLm = attacker.getLandmarks();
    const hasHead = enabledFulcrums.has('rear_hand_head');
    const hasHooks = enabledFulcrums.has('back_hooks');
    const depth = clamp((values.depth ?? 64) / 100, 0, 1);

    // 施技者右臂环绕受技者颈前（肘尖对准喉下），绝不垂直上举或穿肩
    solveLimbIK(
      attacker,
      'armR',
      new THREE.Vector3(defLm.neck.x + defEnv.headRadius * 0.95, defLm.neck.y + 0.04, defLm.neck.z + defEnv.headRadius * 0.42),
      new THREE.Vector3(defLm.neck.x - 0.16, defLm.neck.y - 0.04, defLm.neck.z + defEnv.headRadius + 0.24 - depth * 0.08),
    );
    // 施技者左臂后手扣枕骨压头
    const headTarget = hasHead
      ? new THREE.Vector3(defLm.head.x - 0.02, defLm.head.y + 0.04, defLm.head.z - defEnv.headRadius * 0.72)
      : new THREE.Vector3(atkLm.shoulderL.x + 0.18, atkLm.chest.y + 0.08, atkLm.chest.z + 0.12);
    solveLimbIK(
      attacker,
      'armL',
      headTarget,
      new THREE.Vector3(defLm.head.x + defEnv.headRadius + 0.26, defLm.head.y + 0.12, defLm.head.z - 0.04),
    );

    // 施技者双钩贴在受技者大腿内侧，最后确保坐姿臀部贴实垫面
    const hookX = hasHooks ? defEnv.pelvisHalfWidth + 0.06 : defEnv.pelvisHalfWidth + 0.24;
    solveLimbIK(
      attacker,
      'legR',
      new THREE.Vector3(-hookX, 0.14, defLm.kneeR.z - 0.12),
      new THREE.Vector3(-hookX - 0.14, 0.28, defLm.pelvis.z + 0.12),
    );
    solveLimbIK(
      attacker,
      'legL',
      new THREE.Vector3(hookX, 0.14, defLm.kneeL.z - 0.12),
      new THREE.Vector3(hookX + 0.14, 0.28, defLm.pelvis.z + 0.12),
    );

    // 受技者双手防御抓持胸前绞臂
    solveLimbIK(
      defender,
      'armR',
      new THREE.Vector3(defLm.neck.x - 0.04, defLm.neck.y - 0.06, defLm.neck.z + 0.16),
      new THREE.Vector3(defLm.shoulderR.x - 0.28, defLm.chest.y, defLm.chest.z + 0.20),
    );
    solveLimbIK(
      defender,
      'armL',
      new THREE.Vector3(defLm.neck.x + 0.08, defLm.neck.y - 0.06, defLm.neck.z + 0.16),
      new THREE.Vector3(defLm.shoulderL.x + 0.28, defLm.chest.y, defLm.chest.z + 0.20),
    );
    // 将坐姿施技者臀部重新落回垫面 y=0.002，绝不悬空！
    const atkMinY = attacker.getMinGroundY();
    if (Number.isFinite(atkMinY)) attacker.translateWorld(0, 0.002 - atkMinY, 0);
  },
  activeLimbs: { defender: ['head'], attacker: ['armR', 'armL', 'legR', 'legL'], intensity: 0.78 },
  computeForceArrows(defender, _attacker, values, enabledFulcrums) {
    const neckL = defender.getAnchorWorldPosition('neckLeft');
    const neckR = defender.getAnchorWorldPosition('neckRight');
    const sq = clamp((values.tightness ?? 66) / 100, 0, 1);
    const arrows = [
      { origin: { x: neckL.x, y: neckL.y, z: neckL.z }, dir: { x: -0.95, y: 0, z: -0.3 }, length: 0.18 + sq * 0.16, colorHex: 0xef4444 },
      { origin: { x: neckR.x, y: neckR.y, z: neckR.z }, dir: { x: 0.95, y: 0, z: -0.3 }, length: 0.18 + sq * 0.16, colorHex: 0xef4444 },
    ];
    if (enabledFulcrums.has('rear_hand_head')) {
      const h = defender.getLandmarks().head;
      arrows.push({ origin: { x: h.x, y: h.y, z: h.z - 0.10 }, dir: { x: 0, y: -0.1, z: 0.99 }, length: 0.24, colorHex: 0xf59e0b });
    }
    return arrows;
  },
  computePadLayout(defLm) {
    return [
      {
        id: 'rear_hand_head',
        label: '后手压头',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.18, y: 0.10, z: 0.12 },
        position: { x: defLm.head.x, y: defLm.head.y + 0.04, z: defLm.head.z - 0.18 },
      },
      {
        id: 'chest_back',
        label: '胸贴背',
        colorHex: 0x4338ca,
        labelBg: '#312e81',
        size: { x: 0.28, y: 0.18, z: 0.12 },
        position: { x: defLm.chest.x, y: defLm.chest.y + 0.04, z: defLm.chest.z - 0.20 },
      },
      {
        id: 'back_hooks',
        label: '双钩',
        colorHex: 0x0284c7,
        labelBg: '#0369a1',
        size: { x: 0.09, y: 0.12, z: 0.14 },
        position: { x: defLm.pelvis.x, y: defLm.pelvis.y + 0.02, z: defLm.pelvis.z + 0.18 },
        pairSpreadX: 0.24,
      },
    ];
  },
  escapeArrowAnchor(defLm) {
    return { x: defLm.neck.x + 0.22, y: defLm.neck.y + 0.10, z: defLm.neck.z + 0.08 };
  },
  computeEscapeFrame(t, baseValues, canEscape): EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      const wob = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return { sliderOverrides: {}, poseOverlay: { neckTurn: wob * 6 }, escaped: false };
    }
    return {
      sliderOverrides: {
        depth: lerp(baseValues.depth ?? 64, 18, ease),
        tightness: lerp(baseValues.tightness ?? 66, 22, ease),
        chinTuck: lerp(baseValues.chinTuck ?? 26, 92, ease),
      },
      poseOverlay: { pelvisTilt: lerp(88, 42, ease), neckFlex: lerp(8, 28, ease) },
      defenderOffsetDelta: { z: 0.28 * ease },
      escaped: true,
    };
  },
};

/**
 * 三角绞彻底重做（真实 BJJ 4 字三角锁生物力学）：
 * 1. 左小腿水平横切紧贴受技者后颈（锁颈腿）
 * 2. 右膝窝精准扣压在左脚踝上（锁踝腿，闭合标准三角形）
 * 3. 严格「一手在内（受技者右臂横跨胸前顶颈动脉）、一手在外（左臂在施技者左腿外侧撑髋/垫面）」
 * 4. 施技者双手绕膝外侧拉后脑，零穿大腿/胸口
 * 5. 两段式逃脱：t ∈ [0, 0.42] 先解开双腿外展张开；t ∈ [0.35, 1.0] 受技者抬头沿 +Z 后撤，绝不脚穿腹！
 */
export const triangleScenario: ScenarioConfig = {
  id: 'triangle',
  category: 'submission',
  phaseBadge: '绞',
  name: '三角绞',
  shortLabel: '绞·三角绞',
  subtitle: '标准四字三角锁：小腿横锁后颈 + 膝窝扣脚踝 + 一手在内一手在外（两段式防穿模逃脱）',
  metricMode: 'choke',
  chokeSafetyNote: CHOKE_WARNING,
  targetAnatomy: 'neck_vascular',
  collisionMode: 'guard_choke',
  defaultShowAttacker: true,
  transitions: [
    { targetId: 'mount_pin', label: '返回骑乘' },
    { targetId: 'armbar', label: '十字固' },
  ],
  sliders: [
    {
      id: 'angleLock',
      label: '锁腿切角与扣踝',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 64,
      unit: '%',
      leftHint: '正面直对',
      rightHint: '切角扣死腿弯',
      description: '向一侧切角并让右腿弯真实扣住左脚踝（不是脚背），左小腿横切紧贴后颈。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'tightness',
      label: '双膝夹紧',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 66,
      unit: '%',
      leftHint: '膝盖张开',
      rightHint: '夹紧压颈',
      description: '收紧双膝挤压受技者内侧右肩顶死右侧颈动脉。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'pullHead',
      label: '双手拉头',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 58,
      unit: '%',
      leftHint: '放开头部',
      rightHint: '下拽破姿',
      description: '双臂从膝盖外侧绕回扣住后脑下拽，阻止对方抬头立直脊柱。',
      requiresFulcrum: 'pull_crown',
      disabledReason: '「双手拉头」支点已移除，对方可抬头立起姿势泄力。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'postureUp',
      label: '对方抬头立姿',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 24,
      unit: '%',
      leftHint: '被拉低头',
      rightHint: '挺胸抬头',
      description: '经典三角绞逃脱第一要领：外侧手顶髋、抬头立直脊柱。',
      formatValue: (v) => `${Math.round(v)}`,
    },
  ],
  fulcrums: [
    {
      id: 'figure4_legs',
      name: '腿弯扣踝',
      shortTag: '扣踝 40',
      weight: 40,
      defaultEnabled: true,
      description: '核心支点：左小腿横锁后颈，右膝弯扣住左脚踝闭合四字三角形。',
    },
    {
      id: 'shoulder_choke',
      name: '对方右肩挤颈',
      shortTag: '挤肩 35',
      weight: 35,
      defaultEnabled: true,
      description: '被困右臂横拉过胸前，其自身右肩峰顶住另一侧颈部血管。',
    },
    {
      id: 'pull_crown',
      name: '双手拉头',
      shortTag: '拉头 25',
      weight: 25,
      defaultEnabled: true,
      description: '从腿外侧绕回压住后枕破坏姿势。',
    },
  ],
  grips: [
    {
      id: 'gable',
      name: 'S 扣 / 掌扣',
      gripFactor: 1.12,
      leverRatio: 1.0,
      escapeResist: 0.85,
      effectText: '双手扣拉后枕破姿稳定，配合四字腿锁快速闭合。',
    },
    {
      id: 'c_clamp',
      name: '单手拉头',
      gripFactor: 0.82,
      leverRatio: 0.88,
      escapeResist: 0.56,
      effectText: '单手拉头力量有限，对方更容易抬头挣脱。',
    },
  ],
  defaultGripId: 'gable',
  defaultTightnessForSeal: 88,
  sealOverrides: { angleLock: 82, pullHead: 76, postureUp: 18 },
  escapeSafetyNote: '锁已经成型时不要硬挣，立刻拍垫；绞技演示不设倒计时。',
  escapeOpenDesc: '去掉「腿弯扣踝」或「双手拉头」：演示会先解开双腿外展，再抬头后撤抽身（零脚穿腹）。',
  escapeBlockedDesc: '四字腿锁闭合、一手在内挤颈：双侧颈动脉受压升高，拍垫即松！',
  targetStructureLabel: '双侧颈部血管（颈动脉窦为次要因素）',
  targetStructureDesc: '一侧由施技者左大腿压迫，另一侧由受技者被困的右肩峰挤压闭合。',
  cameras: {
    iso: { position: { x: -2.25, y: 1.68, z: 2.15 }, target: { x: 0.0, y: 0.50, z: 0.02 } },
    front: { position: { x: 0.0, y: 0.96, z: 2.65 }, target: { x: 0.0, y: 0.52, z: 0.02 } },
    side: { position: { x: -2.65, y: 0.82, z: 0.02 }, target: { x: 0.0, y: 0.50, z: 0.02 } },
    top: { position: { x: 0.0, y: 2.85, z: 0.18 }, target: { x: 0.0, y: 0.48, z: 0.02 } },
    closeup: { position: { x: -1.12, y: 1.05, z: 0.92 }, target: { x: 0.0, y: 0.62, z: 0.0 } },
  },
  evaluate(values, enabledFulcrums, gripId, body) {
    const grip = this.grips.find((g) => g.id === gripId) ?? this.grips[0];
    return evaluateChokeMechanics({
      fulcrums: this.fulcrums,
      enabledFulcrums,
      keyFulcrumId: 'figure4_legs',
      grip,
      body,
      depth: values.angleLock ?? 64,
      squeeze: values.tightness ?? 66,
      assist: values.pullHead ?? 58,
      assistEnabled: enabledFulcrums.has('pull_crown'),
      resist: values.postureUp ?? 24,
      targetStructureLabel: this.targetStructureLabel,
      notes: {
        overLimit: '双侧颈部血管严重受压，几秒内就可能失去意识，立刻拍垫并松开！',
        keyGap: '缺少“腿弯扣踝”，三角形未闭合，对方抽头或堆压即可逃脱。',
        looseGap: '双膝夹紧或拉头不足，对方可以抬头立姿解除压迫。',
        noThreat: '切角与夹膝尚未成形，仍留有呼吸与血流空间。',
        forming: '四字三角形闭合且右肩挤颈，切角微夹即可成绞（拍垫立刻松腿）。',
      },
    });
  },
  computeDualPose(values, enabledFulcrums, _mech, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const angle = clamp((values.angleLock ?? 64) / 100, 0, 1);
    const pull = clamp((values.pullHead ?? 58) / 100, 0, 1);
    const up = clamp((values.postureUp ?? 24) / 100, 0, 1);
    const hasPull = enabledFulcrums.has('pull_crown');

    const bend = lerp(34, 62, hasPull ? pull * (1 - up * 0.50) : 0.25);
    // 真实三角绞间距：受技者被拉低破姿（neck 下降到 ~0.62–0.70m），仰卧施技者抬髋贴近受技者胸腹，
    // 使右膝窝能真实扣死横锁后颈的左脚踝！
    const baseDist = defEnv.chestHalfDepth + atkEnv.pelvisHalfDepth + 0.14;

    const defender = {
      pose: createBasePose({
        pelvisTilt: 100 + bend,
        pelvisTurn: 180,
        spineFlex: lerp(18, 34, hasPull ? pull * (1 - up * 0.5) : 0.3),
        neckFlex: 18,
        hipFlexR: 92,
        hipAbductR: -24,
        kneeFlexR: 118,
        hipFlexL: 92,
        hipAbductL: 24,
        kneeFlexL: 118,
      }),
      offset: { x: 0, y: 0, z: baseDist * 0.58 },
      groundMode: 'mat' as const,
    };

    const attacker = {
      pose: createBasePose({
        pelvisTilt: -26,
        pelvisTurn: angle * 22,
        spineFlex: 26,
        neckFlex: 18,
        hipFlexR: 102,
        hipAbductR: -18,
        kneeFlexR: 96,
        hipFlexL: 102,
        hipAbductL: 18,
        kneeFlexL: 96,
      }),
      offset: { x: 0, y: 0, z: -baseDist * 0.42 },
      groundMode: 'mat' as const,
    };

    return { defender, attacker };
  },
  applyPostPoseIK(defender, attacker, values, enabledFulcrums, body, escapeProgress) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const hasPull = enabledFulcrums.has('pull_crown');
    const hasFig4 = enabledFulcrums.has('figure4_legs');
    const hasShoulderChoke = enabledFulcrums.has('shoulder_choke');

    const escT = escapeProgress?.canEscape ? clamp(escapeProgress.t, 0, 1) : 0;
    // 两段式解耦逃脱：先解扣张腿 (0 -> 0.42)，再抬头后撤 (0.35 -> 1.0)！
    // 若「腿弯扣踝」本身已移除且处于逃脱流程，初始即略微松开防小腿切腹。
    const unhook = hasFig4 ? clamp(escT / 0.42, 0, 1) : Math.max(0.45, clamp(escT / 0.42, 0, 1));
    const pullback = clamp((escT - 0.35) / 0.65, 0, 1);

    if (pullback > 0) {
      defender.translateWorld(0, 0, pullback * 0.44);
    }

    const defLm = defender.getLandmarks();
    const atkLm = attacker.getLandmarks();

    // === 1. 受技者严格「一手在内、一手在外」（注意受技者面向 -Z：右肩在 +X，左肩在 -X！） ===
    // 被困手（右臂，灰，+X 侧）：横跨胸前拉向施技者左髋方向，使自身右肩峰挤死右侧颈动脉
    const insideWrist = hasShoulderChoke
      ? new THREE.Vector3(defLm.chest.x - 0.14, defLm.chest.y - 0.06, defLm.chest.z - 0.10)
      : new THREE.Vector3(defLm.chest.x + 0.04, defLm.chest.y - 0.10, defLm.chest.z - 0.08);
    solveLimbIK(
      defender,
      'armR',
      insideWrist,
      new THREE.Vector3(defLm.chest.x + 0.12, defLm.chest.y - 0.28, defLm.chest.z - 0.14),
    );
    // 外侧手（左臂，蓝，-X 侧）：明确放到施技者右髋外侧（-X）撑垫/推髋，绝不横跨胸口穿模！
    solveLimbIK(
      defender,
      'armL',
      new THREE.Vector3(atkLm.pelvis.x - atkEnv.pelvisHalfWidth - 0.24, Math.max(0.08, defLm.pelvis.y * 0.35), atkLm.pelvis.z + 0.08),
      new THREE.Vector3(defLm.shoulderL.x - 0.38, defLm.shoulderL.y + 0.04, defLm.shoulderL.z - 0.06),
    );

    // === 2. 施技者标准四字三角腿锁 ===
    // 左腿（锁颈腿）：小腿水平横切紧贴受技者后颈（+X 右肩绕颈后到 -X 左肩外），左脚踝压至右膝窝 reachable 高度！
    const lockedAnkleL = new THREE.Vector3(
      defLm.neck.x - defEnv.headRadius - 0.09,
      defLm.neck.y - 0.02,
      defLm.neck.z - defEnv.headRadius * 0.85,
    );
    const openAnkleL = new THREE.Vector3(
      atkLm.pelvis.x + atkEnv.pelvisHalfWidth + 0.44,
      0.22,
      defLm.pelvis.z - 0.14,
    );
    const ankleLTarget = lockedAnkleL.clone().lerp(openAnkleL, unhook);
    const poleL = new THREE.Vector3(defLm.neck.x + defEnv.headRadius + 0.22, defLm.neck.y + 0.20, defLm.neck.z + 0.08)
      .lerp(new THREE.Vector3(atkLm.hipL.x + 0.42, 0.48, atkLm.hipL.z), unhook);
    solveLimbIK(attacker, 'legL', ankleLTarget, poleL, 134);

    // 右腿（扣踝腿）：figure4_legs 开启且未解扣时，先让右膝窝精确对准左脚踝位置再屈膝 118° 死锁！
    const atkLmMid = attacker.getLandmarks();
    if (hasFig4 && unhook < 0.99) {
      const kneeLockPos = atkLmMid.ankleL.clone().add(new THREE.Vector3(-0.01, -0.01, 0.04));
      const openKneePos = new THREE.Vector3(atkLm.pelvis.x - atkEnv.pelvisHalfWidth - 0.34, 0.34, defLm.pelvis.z - 0.22);
      const curKneeTarget = kneeLockPos.lerp(openKneePos, unhook);
      const curBend = lerp(118, 62, unhook);
      aimBoneSegment(
        attacker,
        'legR',
        curKneeTarget,
        curBend,
        new THREE.Vector3(curKneeTarget.x - 0.22, curKneeTarget.y + 0.28, curKneeTarget.z + 0.30),
      );
    } else {
      solveLimbIK(
        attacker,
        'legR',
        new THREE.Vector3(atkLm.pelvis.x - atkEnv.pelvisHalfWidth - 0.46, 0.20, defLm.pelvis.z - 0.16),
        new THREE.Vector3(atkLm.hipR.x - 0.42, 0.46, atkLm.hipR.z),
        118,
      );
    }

    // === 3. 施技者双手绕膝盖**外侧**扣后脑拉头，严禁穿大腿/胸口 ===
    const pullAmt = clamp((values.pullHead ?? 58) / 100, 0, 1);
    const armTargetR = hasPull && unhook < 0.6
      ? new THREE.Vector3(defLm.head.x - 0.09, defLm.head.y + 0.06, defLm.head.z - defEnv.headRadius * 0.55)
      : new THREE.Vector3(atkLm.shoulderR.x - 0.22, 0.14, atkLm.chest.z);
    const armTargetL = hasPull && unhook < 0.6
      ? new THREE.Vector3(defLm.head.x + 0.09, defLm.head.y + 0.06, defLm.head.z - defEnv.headRadius * 0.55)
      : new THREE.Vector3(atkLm.shoulderL.x + 0.22, 0.14, atkLm.chest.z);

    solveLimbIK(
      attacker,
      'armR',
      armTargetR,
      new THREE.Vector3(defLm.shoulderL.x - defEnv.chestHalfWidth - 0.38, defLm.head.y + 0.22 + pullAmt * 0.06, atkLm.chest.z),
    );
    solveLimbIK(
      attacker,
      'armL',
      armTargetL,
      new THREE.Vector3(defLm.shoulderR.x + defEnv.chestHalfWidth + 0.38, defLm.head.y + 0.22 + pullAmt * 0.06, atkLm.chest.z),
    );

    defender.clampToMat(0.002);
    const atkMinY = attacker.getMinGroundY();
    if (Number.isFinite(atkMinY)) attacker.translateWorld(0, 0.002 - atkMinY, 0);
  },
  activeLimbs: { defender: ['head', 'armR'], attacker: ['legR', 'legL', 'armR', 'armL'], intensity: 0.80 },
  computeForceArrows(defender, _attacker, values, enabledFulcrums) {
    const neckL = defender.getAnchorWorldPosition('neckLeft');
    const neckR = defender.getAnchorWorldPosition('neckRight');
    const head = defender.getLandmarks().head;
    const pull = clamp((values.pullHead ?? 58) / 100, 0, 1);
    const tight = clamp((values.tightness ?? 66) / 100, 0, 1);
    const arrows = [
      { origin: { x: neckL.x, y: neckL.y, z: neckL.z }, dir: { x: -0.96, y: 0.1, z: -0.25 }, length: 0.18 + tight * 0.16, colorHex: 0xef4444 },
      { origin: { x: neckR.x, y: neckR.y, z: neckR.z }, dir: { x: 0.96, y: 0.1, z: -0.25 }, length: 0.18 + tight * 0.16, colorHex: 0xef4444 },
    ];
    if (enabledFulcrums.has('pull_crown')) {
      arrows.push({ origin: { x: head.x, y: head.y + 0.08, z: head.z }, dir: { x: 0, y: -0.90, z: -0.44 }, length: 0.20 + pull * 0.20, colorHex: 0xf59e0b });
    }
    return arrows;
  },
  computePadLayout(defLm) {
    return [
      {
        id: 'figure4_legs',
        label: '腿弯扣踝',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.26, y: 0.09, z: 0.14 },
        position: { x: defLm.neck.x, y: defLm.neck.y + 0.06, z: defLm.neck.z - 0.14 },
      },
      {
        id: 'shoulder_choke',
        label: '右肩挤颈',
        colorHex: 0x0284c7,
        labelBg: '#0369a1',
        size: { x: 0.14, y: 0.12, z: 0.14 },
        position: { x: defLm.shoulderR.x, y: defLm.shoulderR.y + 0.06, z: defLm.shoulderR.z - 0.06 },
      },
      {
        id: 'pull_crown',
        label: '双手拉头',
        colorHex: 0x4338ca,
        labelBg: '#312e81',
        size: { x: 0.18, y: 0.09, z: 0.12 },
        position: { x: defLm.head.x, y: defLm.head.y + 0.14, z: defLm.head.z - 0.02 },
      },
    ];
  },
  escapeArrowAnchor(defLm) {
    return { x: defLm.head.x + 0.22, y: defLm.head.y + 0.10, z: defLm.head.z };
  },
  computeEscapeFrame(t, baseValues, canEscape): EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      const wob = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return { sliderOverrides: {}, poseOverlay: { pelvisTilt: 118 + wob * 3 }, escaped: false };
    }
    return {
      sliderOverrides: {
        angleLock: lerp(baseValues.angleLock ?? 64, 14, ease),
        pullHead: lerp(baseValues.pullHead ?? 58, 8, ease),
        postureUp: lerp(baseValues.postureUp ?? 24, 96, ease),
      },
      poseOverlay: { pelvisTilt: lerp(124, 86, clamp((t - 0.35) / 0.65, 0, 1)), spineFlex: lerp(18, -4, ease) },
      escaped: true,
    };
  },
};
