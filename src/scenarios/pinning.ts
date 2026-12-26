import { createBasePose, lerp } from '../model/kinematics';
import { evaluateControlMechanics } from '../model/mechanics';
import type { EscapeFrameResult, ScenarioConfig } from '../model/types';

export const sideControlPinScenario: ScenarioConfig = {
  id: 'side_control_pin',
  category: 'pinning',
  phaseBadge: '压',
  name: '侧控压制',
  shortLabel: '压·侧控压制',
  subtitle: '上位压制困人：上面压一个实体人偶 · 感受枕头手与封髋楔为何让人逃不掉',
  metricMode: 'pin',
  targetAnatomy: 'core_hip',
  defaultShowAttacker: true,
  transitions: [
    { targetId: 'double_leg', label: '返回抱腿摔' },
    { targetId: 'americana', label: '美式肩锁' },
    { targetId: 'kimura', label: '木村锁' },
    { targetId: 'mount_pin', label: '骑乘压制' },
  ],
  sliders: [
    {
      id: 'chestWeight',
      label: '胸肩下沉压重',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 82,
      unit: '%',
      leftHint: '撑起留缝',
      rightHint: '脚趾蹬地砸胸',
      description: '压重不是单纯躺着，而是双脚蹬垫把全身重力集中压进对方胸口肋骨。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'crossface',
      label: '枕头手扭头度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 78,
      unit: '%',
      leftHint: '头部正中',
      rightHint: '下巴拧离上位',
      description: '手臂枕住后颈并用肩部把对方脸扭向外侧：人一旦无法面向你，就几乎虾行逃不掉！',
      requiresFulcrum: 'crossface_wedge',
      disabledReason: '「枕头手压脸扭头」已移除，下位者可转回看你并起桥虾行。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'tightness',
      label: '封堵肘膝缝隙',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 80,
      unit: '%',
      leftHint: '空出大洞',
      rightHint: '贴死无隙',
      description: '收紧近侧膝盖贴髋、远侧腋下兜紧，不给对方插回自己右膝（恢复防守）。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'bridgeEscape',
      label: '下位架肘起桥挣扎',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 26,
      unit: '%',
      leftHint: '平躺放松',
      rightHint: '全力起桥虾行',
      description: '模拟下方选手用双手框架顶胸、起桥虾行把近侧膝盖塞回中间。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
  ],
  fulcrums: [
    {
      id: 'crossface_wedge',
      name: '枕头手压脸扭头',
      shortTag: '扭头 40',
      weight: 40,
      defaultEnabled: true,
      description: '最关键锁困楔：让下位者脊柱扭曲、脸朝外，移除后他立刻能转回起桥。',
    },
    {
      id: 'hip_knee_wedge',
      name: '近侧封髋膝楔',
      shortTag: '封髋 35',
      weight: 35,
      defaultEnabled: true,
      description: '上位右膝死死顶住对方右髋外侧，挡死膝盖插回通道。',
    },
    {
      id: 'far_underhook',
      name: '远侧腋下控制',
      shortTag: '远腋 25',
      weight: 25,
      defaultEnabled: true,
      description: '上位右臂兜住对方远侧腋下防止对方侧身逃向身后。',
    },
  ],
  grips: [
    {
      id: 'gable',
      name: 'S 扣 / 掌扣',
      gripFactor: 1.14,
      leverRatio: 1.0,
      escapeResist: 0.86,
      effectText: '枕头手与远侧腋下手掌扣紧掌扣，下位者很难顶开胸口制造空间。',
    },
    {
      id: 'kimura_grip',
      name: '四字木村握',
      gripFactor: 1.04,
      leverRatio: 0.94,
      escapeResist: 0.80,
      effectText: '控制近侧手腕兼顾威胁，方便直接切入木村锁或美式肩锁。',
    },
    {
      id: 'c_clamp',
      name: '单手搭肩',
      gripFactor: 0.72,
      leverRatio: 0.78,
      escapeResist: 0.44,
      effectText: '没有扣紧双臂形成夹角，下位者很容易起桥插回防守腿。',
    },
  ],
  defaultGripId: 'gable',
  defaultTightnessForSeal: 88,
  sealOverrides: { chestWeight: 88, crossface: 85, bridgeEscape: 20 },
  escapeSafetyNote: '侧控练习重点在于“制造缝隙+面向对方”，压制死时别硬用脖子扭挣。',
  escapeOpenDesc: '拔掉「枕头手」或「封髋膝楔」：受技者能转头面向你，起桥把右膝插回恢复防守！',
  escapeBlockedDesc: '三楔全闭且胸肩砸实：下位者脸被扭向外、髋被顶死，只能在原地小幅挺桥滚不动。',
  targetStructureLabel: '下位者颈胸旋转轴与近侧髋缝',
  targetStructureDesc: '当“枕头手扭头”与“封髋膝楔”同时封堵，下位者无法形成起桥虾行的连贯发力链。',
  cameras: {
    iso: { position: { x: -2.35, y: 1.85, z: 2.05 }, target: { x: -0.15, y: 0.25, z: -0.04 } },
    front: { position: { x: -0.18, y: 1.02, z: 2.55 }, target: { x: -0.15, y: 0.25, z: 0.0 } },
    side: { position: { x: -2.65, y: 0.88, z: -0.04 }, target: { x: -0.15, y: 0.24, z: -0.04 } },
    top: { position: { x: -0.15, y: 2.95, z: 0.20 }, target: { x: -0.15, y: 0.20, z: 0.0 } },
    closeup: { position: { x: -1.18, y: 1.05, z: 0.92 }, target: { x: -0.12, y: 0.28, z: -0.18 } },
  },
  evaluate(values, enabledFulcrums, gripId, body) {
    const grip = this.grips.find((g) => g.id === gripId) ?? this.grips[0];
    return evaluateControlMechanics({
      fulcrums: this.fulcrums,
      enabledFulcrums,
      keyFulcrumId: 'crossface_wedge',
      grip,
      body,
      driveA: values.chestWeight ?? 82,
      driveB: enabledFulcrums.has('crossface_wedge') ? (values.crossface ?? 78) : 0,
      tightness: values.tightness ?? 80,
      resist: values.bridgeEscape ?? 26,
      targetStructureLabel: this.targetStructureLabel,
      mode: 'pin',
      notes: {
        keyGap: '缺少“枕头手压脸扭头”，下位者可以转回脸面向你，迅速起桥虾行逃出！',
        otherGap: '封髋膝楔或远侧腋下有缺口，下位者有机会把膝盖塞回腰腹恢复防守。',
        looseGap: '肘膝缝隙封堵过松，对方可趁隙造空间插腿。',
        noThreat: '压重尚轻，先沉低重心并把肩膀压到下巴侧边。',
        forming: '三大压制楔全部锁死！下位者无法面向你、也插不进膝盖，可顺势转美式肩锁或骑乘。',
      },
    });
  },
  computeDualPose(values, enabledFulcrums) {
    const weight = (values.chestWeight ?? 82) / 100;
    const cf = (values.crossface ?? 78) / 100;
    const tight = (values.tightness ?? 80) / 100;
    const bridge = (values.bridgeEscape ?? 26) / 100;

    const hasCF = enabledFulcrums.has('crossface_wedge');
    const hasHipKnee = enabledFulcrums.has('hip_knee_wedge');
    const hasFar = enabledFulcrums.has('far_underhook');

    const neckTwist = hasCF ? lerp(6, 52, cf) : lerp(0, -18, bridge);
    const hipLift = bridge * (hasCF && hasHipKnee ? 0.03 : 0.14);

    const defender = {
      pose: createBasePose({
        pelvisTilt: 0,
        pelvisSide: bridge * (hasCF && hasHipKnee ? -3 : -24),
        spineFlex: 4,
        neckTurn: neckTwist,
        neckFlex: hasCF ? 8 : 14,
        shoulderFlexR: 48 + bridge * 16,
        shoulderAbductR: -22,
        elbowFlexR: 86,
        shoulderFlexL: 42,
        shoulderAbductL: 24,
        elbowFlexL: 82,
        hipFlexR: hasHipKnee ? 52 : 76 + bridge * 22,
        hipAbductR: -18,
        kneeFlexR: 86,
        hipFlexL: 58,
        hipAbductL: 16,
        kneeFlexL: 88,
      }),
      offset: { x: 0, y: hipLift, z: 0 },
      groundMode: 'mat' as const,
    };

    // 施技者（战术青绿）：沉肩胸贴胸死压在受技者右侧，左臂枕头手横扣颈侧、右臂兜远侧腋下
    const hoverY = lerp(0.46, 0.25, weight);
    const attacker = {
      pose: createBasePose({
        pelvisTilt: 180 - lerp(4, 10, weight),
        pelvisTurn: 90,
        spineFlex: 10,
        neckFlex: 8,
        shoulderFlexL: hasCF ? 62 : 24,
        shoulderAbductL: hasCF ? 18 : 66,
        shoulderTwistL: hasCF ? -64 : -10,
        elbowFlexL: hasCF ? 88 : 28,
        shoulderFlexR: hasFar ? 66 : 26,
        shoulderAbductR: hasFar ? -18 : -64,
        shoulderTwistR: hasFar ? 62 : 10,
        elbowFlexR: hasFar ? 84 : 30,
        hipFlexR: hasHipKnee ? lerp(64, 88, tight) : 28,
        hipAbductR: -24,
        kneeFlexR: hasHipKnee ? 102 : 48,
        hipFlexL: 34,
        hipAbductL: 32,
        kneeFlexL: 48,
      }),
      offset: { x: lerp(-0.56, -0.34, tight), y: hoverY, z: -0.06 },
      groundMode: 'manual' as const,
    };

    return { defender, attacker };
  },
  computePadLayout(defLm) {
    return [
      {
        id: 'crossface_wedge',
        label: '枕头手扭头',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.20, y: 0.09, z: 0.14 },
        position: { x: defLm.head.x - 0.14, y: defLm.head.y + 0.06, z: defLm.neck.z - 0.04 },
      },
      {
        id: 'hip_knee_wedge',
        label: '封髋膝楔',
        colorHex: 0x0284c7,
        labelBg: '#0369a1',
        size: { x: 0.14, y: 0.14, z: 0.18 },
        position: { x: defLm.hipR.x - 0.18, y: defLm.hipR.y + 0.08, z: defLm.hipR.z + 0.08 },
      },
      {
        id: 'far_underhook',
        label: '远侧腋控',
        colorHex: 0x4338ca,
        labelBg: '#312e81',
        size: { x: 0.14, y: 0.11, z: 0.18 },
        position: { x: defLm.shoulderL.x + 0.14, y: defLm.shoulderL.y + 0.08, z: defLm.chest.z },
      },
    ];
  },
  escapeArrowAnchor(defLm) {
    return { x: defLm.hipR.x - 0.04, y: defLm.hipR.y + 0.12, z: defLm.hipR.z + 0.22 };
  },
  computeEscapeFrame(t, baseValues, canEscape): EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      const wob = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return {
        sliderOverrides: {},
        poseOverlay: { pelvisSide: wob * 3.5, hipFlexR: 52 + Math.abs(wob) * 3 },
        escaped: false,
      };
    }
    return {
      sliderOverrides: {
        chestWeight: lerp(baseValues.chestWeight ?? 82, 24, ease),
        tightness: lerp(baseValues.tightness ?? 80, 22, ease),
        bridgeEscape: lerp(baseValues.bridgeEscape ?? 26, 95, ease),
      },
      poseOverlay: {
        pelvisSide: lerp(0, -34, ease),
        neckTurn: lerp(20, -24, ease),
        hipFlexR: lerp(54, 106, ease),
        kneeFlexR: lerp(86, 114, ease),
      },
      attackerOffsetDelta: { x: -0.28 * ease, y: 0.16 * ease },
      defenderOffsetDelta: { x: 0.14 * ease },
      escaped: true,
    };
  },
};

export const mountPinScenario: ScenarioConfig = {
  id: 'mount_pin',
  category: 'pinning',
  phaseBadge: '压',
  name: '骑乘压制',
  shortLabel: '压·骑乘压制',
  subtitle: '骑乘从低到高：双膝夹肋封腋 + 宽手撑地基面 vs 起桥翻滚 (Upa) 逃脱',
  metricMode: 'pin',
  targetAnatomy: 'core_hip',
  defaultShowAttacker: true,
  transitions: [
    { targetId: 'side_control_pin', label: '返回侧控' },
    { targetId: 'armbar', label: '十字固' },
    { targetId: 'americana', label: '美式肩锁' },
    { targetId: 'triangle', label: '三角绞' },
  ],
  sliders: [
    {
      id: 'mountHeight',
      label: '骑乘上移高度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 74,
      unit: '%',
      leftHint: '低骑在髋',
      rightHint: '高骑进腋窝',
      description: '低骑容易被起桥掀翻；一旦爬升到腋窝上方（高骑），下位者起桥完全失灵！',
      formatValue: (v) => (v < 35 ? `低骑 ${Math.round(v)}%` : v < 72 ? `中骑 ${Math.round(v)}%` : `高骑 ${Math.round(v)}%`),
    },
    {
      id: 'tightness',
      label: '双膝夹肋与沉重心',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 80,
      unit: '%',
      leftHint: '双膝敞开',
      rightHint: '夹紧肋骨',
      description: '膝盖夹紧并沉下髋部重心，才能剥夺对方转动骨盆的空间。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'armWalk',
      label: '撬肘上移高度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 68,
      unit: '%',
      leftHint: '对方肘贴肋',
      rightHint: '手肘被撬过肩',
      description: '把下位者的手肘撬离身体，既剥夺肘膝逃脱，又直接暴露十字固与美式肩锁。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'upaResist',
      label: '下位起桥肘逃发力',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 26,
      unit: '%',
      leftHint: '平躺放松',
      rightHint: '全力起桥',
      description: '下位者挺髋起桥配合肘膝逃脱（Upa / Elbow-Knee Escape）。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
  ],
  fulcrums: [
    {
      id: 'knee_clamp',
      name: '双膝夹肋封腋',
      shortTag: '夹腋 40',
      weight: 40,
      defaultEnabled: true,
      description: '封住手臂回撤与侧身旋转空间。',
    },
    {
      id: 'wide_post',
      name: '宽手撑地基面',
      shortTag: '撑基 35',
      weight: 35,
      defaultEnabled: true,
      description: '双手宽撑垫面防被起桥（Upa）向侧面掀翻，移除后起桥立刻成功！',
    },
    {
      id: 'grapevine',
      name: '脚背勾腿压髋',
      shortTag: '勾腿 25',
      weight: 25,
      defaultEnabled: true,
      description: '脚背或小腿内收紧贴对方大腿外侧，防对方抬脚踩垫起桥。',
    },
  ],
  grips: [
    {
      id: 'gable',
      name: 'S 扣 / 掌扣',
      gripFactor: 1.12,
      leverRatio: 1.0,
      escapeResist: 0.85,
      effectText: '配合头胸贴近控制颈部与单臂，重心极稳。',
    },
    {
      id: 'two_on_one',
      name: '二控一',
      gripFactor: 1.06,
      leverRatio: 0.96,
      escapeResist: 0.80,
      effectText: '双手压制一侧手腕撬离肋部，随时切入美式肩锁或十字固。',
    },
    {
      id: 'c_clamp',
      name: '单手撑垫',
      gripFactor: 0.78,
      leverRatio: 0.82,
      escapeResist: 0.56,
      effectText: '另一侧手悬空时容易被对方抱臂起桥带翻。',
    },
  ],
  defaultGripId: 'gable',
  defaultTightnessForSeal: 88,
  sealOverrides: { mountHeight: 86, armWalk: 78, upaResist: 20 },
  escapeSafetyNote: '骑乘起桥逃脱需先封住同侧手腕再起桥，避免双手直伸给对方十字固。',
  escapeOpenDesc: '去掉「宽手撑地基面」或处于低骑：下位者一记挺髋起桥（Upa）即可把上面人掀翻！',
  escapeBlockedDesc: '高骑双膝夹腋、宽手撑基、勾腿全闭：下位者起桥无法传递到上面肩线。',
  targetStructureLabel: '下位者双髋起桥支点与腋窝空间',
  targetStructureDesc: '骑乘点越靠近腋窝，对方髋部起桥所能产生的顶翻力矩越小。',
  cameras: {
    iso: { position: { x: -2.35, y: 1.85, z: 2.15 }, target: { x: 0.0, y: 0.34, z: -0.05 } },
    front: { position: { x: 0.0, y: 1.12, z: 2.65 }, target: { x: 0.0, y: 0.34, z: -0.05 } },
    side: { position: { x: -2.65, y: 0.92, z: -0.04 }, target: { x: 0.0, y: 0.32, z: -0.05 } },
    top: { position: { x: 0.0, y: 3.05, z: 0.22 }, target: { x: 0.0, y: 0.26, z: 0.0 } },
    closeup: { position: { x: -1.15, y: 1.05, z: 0.95 }, target: { x: 0.0, y: 0.40, z: -0.15 } },
  },
  evaluate(values, enabledFulcrums, gripId, body) {
    const grip = this.grips.find((g) => g.id === gripId) ?? this.grips[0];
    return evaluateControlMechanics({
      fulcrums: this.fulcrums,
      enabledFulcrums,
      keyFulcrumId: 'wide_post',
      grip,
      body,
      driveA: values.mountHeight ?? 74,
      driveB: values.armWalk ?? 68,
      tightness: values.tightness ?? 80,
      resist: values.upaResist ?? 26,
      targetStructureLabel: this.targetStructureLabel,
      mode: 'pin',
      notes: {
        keyGap: '缺少“宽手撑地基面”，下位者可以向无支撑一侧起桥掀翻（Upa）。',
        otherGap: '双膝夹腋或勾腿缺失，对方容易用肘膝逃脱把腿抽回防守。',
        looseGap: '双膝夹肋偏松，低骑位置起桥非常有效。',
        noThreat: '骑乘控制尚未压紧，先稳住双手支撑并逐步向上爬骑。',
        forming: '高骑锁死完成！双臂已被孤立，可顺势进攻十字固、美式肩锁或三角绞。',
      },
    });
  },
  computeDualPose(values, enabledFulcrums) {
    const h = (values.mountHeight ?? 74) / 100;
    const tight = (values.tightness ?? 80) / 100;
    const armWalk = (values.armWalk ?? 68) / 100;
    const upa = (values.upaResist ?? 26) / 100;
    const hasKnee = enabledFulcrums.has('knee_clamp');
    const hasPost = enabledFulcrums.has('wide_post');
    const hasGrape = enabledFulcrums.has('grapevine');

    const defender = {
      pose: createBasePose({
        pelvisTilt: 0,
        pelvisSide: upa * (hasPost ? -4 : -22),
        spineFlex: 4,
        neckFlex: 10,
        shoulderFlexR: lerp(28, 128, armWalk),
        shoulderAbductR: -lerp(14, 48, armWalk),
        elbowFlexR: lerp(88, 42, armWalk),
        shoulderFlexL: lerp(28, 92, armWalk),
        shoulderAbductL: lerp(14, 34, armWalk),
        elbowFlexL: 78,
        hipFlexR: 54,
        hipAbductR: -14,
        kneeFlexR: 84,
        hipFlexL: 58,
        hipAbductL: 16,
        kneeFlexL: 86,
      }),
      offset: { x: 0, y: upa * (hasPost && h > 0.6 ? 0.03 : 0.16), z: 0 },
      groundMode: 'mat' as const,
    };

    const rideZ = lerp(0.18, -0.22, h);
    const attacker = {
      pose: createBasePose({
        pelvisTilt: 90 + lerp(18, 48, h), // 低骑直背，高骑前趴贴胸
        pelvisTurn: 180,
        spineFlex: lerp(16, 26, h),
        shoulderFlexR: hasPost ? 72 : 24,
        shoulderAbductR: hasPost ? -48 : -10,
        elbowFlexR: hasPost ? 18 : 78,
        shoulderFlexL: hasPost ? 72 : 24,
        shoulderAbductL: hasPost ? 48 : 10,
        elbowFlexL: hasPost ? 18 : 78,
        hipFlexR: lerp(70, 96, hasKnee ? tight : 0.2),
        hipAbductR: hasKnee ? -lerp(44, 30, tight) : -54,
        kneeFlexR: hasGrape ? 104 : 72,
        hipFlexL: lerp(70, 96, hasKnee ? tight : 0.2),
        hipAbductL: hasKnee ? lerp(44, 30, tight) : 54,
        kneeFlexL: hasGrape ? 104 : 72,
      }),
      offset: { x: 0, y: lerp(0.28, 0.34, h), z: rideZ },
      groundMode: 'manual' as const,
    };

    return { defender, attacker };
  },
  computePadLayout(defLm) {
    return [
      {
        id: 'knee_clamp',
        label: '夹腋',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.09, y: 0.14, z: 0.18 },
        position: { x: defLm.chest.x, y: defLm.chest.y + 0.12, z: defLm.chest.z - 0.06 },
        pairSpreadX: 0.24,
      },
      {
        id: 'wide_post',
        label: '撑基',
        colorHex: 0x0284c7,
        labelBg: '#0369a1',
        size: { x: 0.12, y: 0.07, z: 0.14 },
        position: { x: defLm.head.x, y: 0.08, z: defLm.head.z - 0.04 },
        pairSpreadX: 0.42,
      },
      {
        id: 'grapevine',
        label: '勾腿压髋',
        colorHex: 0x4338ca,
        labelBg: '#312e81',
        size: { x: 0.32, y: 0.08, z: 0.11 },
        position: { x: defLm.pelvis.x, y: defLm.pelvis.y + 0.12, z: defLm.pelvis.z + 0.28 },
      },
    ];
  },
  escapeArrowAnchor(defLm) {
    return { x: defLm.pelvis.x - 0.28, y: defLm.pelvis.y + 0.18, z: defLm.pelvis.z };
  },
  computeEscapeFrame(t, baseValues, canEscape): EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      const wob = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return {
        sliderOverrides: {},
        poseOverlay: { pelvisSide: wob * 4 },
        escaped: false,
      };
    }
    return {
      sliderOverrides: {
        mountHeight: lerp(baseValues.mountHeight ?? 74, 18, ease),
        tightness: lerp(baseValues.tightness ?? 80, 22, ease),
        upaResist: lerp(baseValues.upaResist ?? 26, 95, ease),
      },
      poseOverlay: { pelvisSide: lerp(0, -48, ease), pelvisTurn: lerp(0, -14, ease) },
      attackerOffsetDelta: { x: -0.34 * ease, y: -0.06 * ease },
      escaped: true,
    };
  },
};
