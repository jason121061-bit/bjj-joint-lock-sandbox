import { createBasePose, lerp } from '../model/kinematics';
import { evaluateChokeMechanics } from '../model/mechanics';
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
    iso: { position: { x: -2.05, y: 1.65, z: 2.02 }, target: { x: 0.0, y: 0.62, z: -0.05 } },
    front: { position: { x: 0.0, y: 0.96, z: 2.48 }, target: { x: 0.0, y: 0.65, z: -0.05 } },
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
  computeDualPose(values, enabledFulcrums) {
    const depth = (values.depth ?? 64) / 100;
    const tight = (values.tightness ?? 66) / 100;
    const chin = (values.chinTuck ?? 26) / 100;
    const hasHead = enabledFulcrums.has('rear_hand_head');
    const hasBack = enabledFulcrums.has('chest_back');
    const hasHooks = enabledFulcrums.has('back_hooks');

    // 受技者坐姿面对 +Z，双手上举护住颈前抓臂
    const defender = {
      pose: createBasePose({
        pelvisTilt: 88,
        spineFlex: 8 + (hasHead ? 10 : -4),
        neckFlex: chin * 26,
        shoulderFlexR: 68,
        shoulderAbductR: -18,
        shoulderTwistR: 52,
        elbowFlexR: 112,
        shoulderFlexL: 68,
        shoulderAbductL: 18,
        shoulderTwistL: -52,
        elbowFlexL: 112,
        hipFlexR: 84,
        hipAbductR: -22,
        kneeFlexR: 72,
        hipFlexL: 84,
        hipAbductL: 22,
        kneeFlexL: 72,
      }),
      offset: { x: 0, y: 0, z: 0.14 },
      groundMode: 'mat' as const,
    };

    // 施技者（战术青绿）坐贴在受技者正后方，右臂水平横环喉下、左手水平扣在后脑！
    const attacker = {
      pose: createBasePose({
        pelvisTilt: 88,
        spineFlex: hasBack ? 10 : -4,
        shoulderFlexR: lerp(64, 86, depth),
        shoulderAbductR: 10,
        shoulderTwistR: lerp(56, 86, depth),
        elbowFlexR: lerp(76, 120, tight),
        shoulderFlexL: hasHead ? 98 : 44,
        shoulderAbductL: 16,
        shoulderTwistL: hasHead ? -76 : -18,
        elbowFlexL: hasHead ? 104 : 50,
        hipFlexR: hasHooks ? 96 : 62,
        hipAbductR: hasHooks ? -28 : -44,
        kneeFlexR: hasHooks ? 82 : 48,
        hipFlexL: hasHooks ? 96 : 62,
        hipAbductL: hasHooks ? 28 : 44,
        kneeFlexL: hasHooks ? 82 : 48,
      }),
      offset: { x: 0, y: 0, z: hasBack ? -0.18 : -0.44 },
      groundMode: 'mat' as const,
    };

    return { defender, attacker };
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
        depth: lerp(baseValues.depth ?? 78, 18, ease),
        tightness: lerp(baseValues.tightness ?? 82, 22, ease),
        chinTuck: lerp(baseValues.chinTuck ?? 22, 92, ease),
      },
      poseOverlay: { pelvisTilt: lerp(88, 42, ease), neckFlex: lerp(8, 28, ease) },
      defenderOffsetDelta: { z: 0.24 * ease },
      escaped: true,
    };
  },
};

export const triangleScenario: ScenarioConfig = {
  id: 'triangle',
  category: 'submission',
  phaseBadge: '绞',
  name: '三角绞',
  shortLabel: '绞·三角绞',
  subtitle: '双腿扣踝血管绞：对方自己的肩压一侧颈血管 + 拉头切角',
  metricMode: 'choke',
  chokeSafetyNote: CHOKE_WARNING,
  targetAnatomy: 'neck_vascular',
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
      description: '往一侧切角并让腿弯扣住脚踝（不是脚背），才会让大腿压实对侧颈动脉。',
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
      rightHint: '拼命夹死',
      description: '收紧双膝挤压对方肩膀顶进颈部另一侧。',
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
      description: '控制后脑往下拽防止对方抬头立直脊柱逃脱。',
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
      description: '经典的三角绞逃脱第一要领：抬头立起脊柱并向前堆压。',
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
      description: '核心支点：小腿压颈，腿弯锁踝闭合三角形。',
    },
    {
      id: 'shoulder_choke',
      name: '对方右肩挤颈',
      shortTag: '挤肩 35',
      weight: 35,
      defaultEnabled: true,
      description: '要把对方被困手臂横拉过胸前，其自身肩峰才能压住另一侧血管。',
    },
    {
      id: 'pull_crown',
      name: '双手拉头',
      shortTag: '拉头 25',
      weight: 25,
      defaultEnabled: true,
      description: '破坏对方颈胸挺直姿势，阻止站起堆压。',
    },
  ],
  grips: [
    {
      id: 'gable',
      name: 'S 扣 / 掌扣',
      gripFactor: 1.12,
      leverRatio: 1.0,
      escapeResist: 0.85,
      effectText: '双手扣拉后枕破姿稳定，配合腿锁快速闭合。',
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
  escapeOpenDesc: '去掉「双手拉头」或「腿弯扣踝」：对方能抬头立直脊柱并挣脱三角空间。',
  escapeBlockedDesc: '双腿扣踝且对方肩部压住另一侧颈部：血管受压升高，拍垫即松！',
  targetStructureLabel: '双侧颈部血管（颈动脉窦为次要因素）',
  targetStructureDesc: '一侧由施技者大腿压迫，另一侧由受技者自己的右肩挤压闭合。',
  cameras: {
    iso: { position: { x: -2.25, y: 1.72, z: 2.15 }, target: { x: 0.0, y: 0.56, z: -0.05 } },
    front: { position: { x: 0.0, y: 1.02, z: 2.65 }, target: { x: 0.0, y: 0.58, z: 0.0 } },
    side: { position: { x: -2.65, y: 0.88, z: -0.05 }, target: { x: 0.0, y: 0.56, z: -0.05 } },
    top: { position: { x: 0.0, y: 2.95, z: 0.25 }, target: { x: 0.0, y: 0.45, z: 0.0 } },
    closeup: { position: { x: -1.08, y: 1.08, z: 1.02 }, target: { x: 0.0, y: 0.68, z: -0.05 } },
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
        forming: '三角形闭合且肩峰顶颈，切角微夹即可成绞（拍垫立刻松腿）。',
      },
    });
  },
  computeDualPose(values, enabledFulcrums) {
    const angle = (values.angleLock ?? 64) / 100;
    const pull = (values.pullHead ?? 58) / 100;
    const up = (values.postureUp ?? 24) / 100;
    const hasPull = enabledFulcrums.has('pull_crown');
    const hasFig4 = enabledFulcrums.has('figure4_legs');

    const bend = lerp(12, 46, hasPull ? pull * (1 - up * 0.5) : 0.2);
    const defender = {
      pose: createBasePose({
        pelvisTilt: 90 + bend,
        pelvisTurn: 180,
        spineFlex: 22,
        neckFlex: 18,
        shoulderFlexR: 78,
        shoulderAbductR: 18,
        elbowFlexR: 48,
        shoulderFlexL: 42,
        shoulderAbductL: 28,
        elbowFlexL: 82,
        hipFlexR: 78,
        hipAbductR: -18,
        kneeFlexR: 96,
        hipFlexL: 78,
        hipAbductL: 18,
        kneeFlexL: 96,
      }),
      offset: { x: 0, y: 0, z: 0.28 },
      groundMode: 'mat' as const,
    };

    const attacker = {
      pose: createBasePose({
        pelvisTilt: 0,
        pelvisTurn: angle * 24,
        spineFlex: 16,
        shoulderFlexR: hasPull ? 104 : 42,
        shoulderTwistR: hasPull ? 48 : 0,
        elbowFlexR: hasPull ? 56 : 72,
        shoulderFlexL: hasPull ? 104 : 42,
        shoulderTwistL: hasPull ? -48 : 0,
        elbowFlexL: hasPull ? 56 : 72,
        hipFlexR: hasFig4 ? 108 : 72,
        hipAbductR: -14,
        kneeFlexR: hasFig4 ? 96 : 62,
        hipFlexL: hasFig4 ? 102 : 68,
        hipAbductL: 18,
        kneeFlexL: hasFig4 ? 92 : 58,
      }),
      offset: { x: 0, y: 0, z: -0.26 },
      groundMode: 'mat' as const,
    };

    return { defender, attacker };
  },
  computePadLayout(defLm) {
    return [
      {
        id: 'figure4_legs',
        label: '腿弯扣踝',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.26, y: 0.09, z: 0.14 },
        position: { x: defLm.neck.x, y: defLm.neck.y + 0.06, z: defLm.neck.z - 0.12 },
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
        angleLock: lerp(baseValues.angleLock ?? 78, 16, ease),
        pullHead: lerp(baseValues.pullHead ?? 70, 8, ease),
        postureUp: lerp(baseValues.postureUp ?? 22, 95, ease),
      },
      poseOverlay: { pelvisTilt: lerp(128, 86, ease), spineFlex: lerp(22, -4, ease) },
      escaped: true,
    };
  },
};
