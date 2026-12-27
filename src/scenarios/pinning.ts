import * as THREE from 'three';
import { getBodyEnvelope } from '../body/Mannequin';
import { solveLimbIK } from '../model/ik';
import { createBasePose, lerp } from '../model/kinematics';
import { clamp, evaluateControlMechanics } from '../model/mechanics';
import type { EscapeFrameResult, ScenarioConfig } from '../model/types';

export const sideControlPinScenario: ScenarioConfig = {
  id: 'side_control_pin',
  category: 'pinning',
  phaseBadge: '压',
  name: '侧控压制',
  shortLabel: '压·侧控压制',
  subtitle: '上位压制困人：胸压胸接地 · 枕头手扭头 · 封髋膝楔（按双方体型动态贴合防穿模）',
  metricMode: 'pin',
  collisionMode: 'top_pin',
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
      description: '压重不是凌空平板支撑，而是双膝与脚趾扎实踩垫、胸口贴死对方胸口。',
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
      description: '手臂枕住后颈并用肩部把对方脸扭向外侧：无法面向你，就很难起桥虾行逃出！',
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
      description: '收紧近侧膝盖贴髋、远侧腋下兜紧，不给对方插回右膝。',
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
      description: '模拟下方选手用近侧框架顶胸、起桥虾行把右膝塞回中间。',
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
    iso: { position: { x: -2.35, y: 1.75, z: 2.05 }, target: { x: -0.18, y: 0.25, z: -0.05 } },
    front: { position: { x: -0.18, y: 0.98, z: 2.55 }, target: { x: -0.18, y: 0.24, z: -0.05 } },
    side: { position: { x: -2.70, y: 0.65, z: -0.05 }, target: { x: -0.18, y: 0.24, z: -0.05 } },
    top: { position: { x: -0.18, y: 2.95, z: 0.20 }, target: { x: -0.18, y: 0.20, z: -0.05 } },
    closeup: { position: { x: -1.18, y: 0.95, z: 0.92 }, target: { x: -0.12, y: 0.26, z: -0.15 } },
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
  computeDualPose(values, enabledFulcrums, _mech, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const weight = clamp((values.chestWeight ?? 82) / 100, 0, 1);
    const cf = clamp((values.crossface ?? 78) / 100, 0, 1);
    const tight = clamp((values.tightness ?? 80) / 100, 0, 1);
    const bridge = clamp((values.bridgeEscape ?? 26) / 100, 0, 1);

    const hasCF = enabledFulcrums.has('crossface_wedge');
    const hasHipKnee = enabledFulcrums.has('hip_knee_wedge');

    const neckTwist = hasCF ? lerp(10, 52, cf) : lerp(0, -18, bridge);
    const hipLift = bridge * (hasCF && hasHipKnee ? 0.025 : 0.11);

    const defender = {
      pose: createBasePose({
        pelvisTilt: 0,
        pelvisSide: bridge * (hasCF && hasHipKnee ? -3 : -20),
        spineFlex: 4,
        neckTurn: neckTwist,
        neckFlex: hasCF ? 8 : 14,
        shoulderFlexR: 46,
        shoulderAbductR: -28,
        elbowFlexR: 84,
        shoulderFlexL: 42,
        shoulderAbductL: 24,
        elbowFlexL: 82,
        hipFlexR: hasHipKnee ? 52 : 76 + bridge * 20,
        hipAbductR: -18,
        kneeFlexR: 88,
        hipFlexL: 58,
        hipAbductL: 16,
        kneeFlexL: 88,
      }),
      offset: { x: 0, y: hipLift, z: 0 },
      groundMode: 'mat' as const,
    };

    // 施技者严格对准受技者**胸廓中心**（绝不压偏到颈部），高度由双方实际胸厚包络精确算出！
    const defChestTopY = defEnv.chestHalfDepth * 2.0 + 0.02 + hipLift;
    const chestHoverGap = lerp(0.11, 0.0, weight);
    const atkPelvisY = defChestTopY + atkEnv.chestHalfDepth * 0.85 + chestHoverGap;
    const atkOffsetX = -(defEnv.chestHalfWidth + atkEnv.chestHalfDepth * lerp(0.65, 0.25, tight));

    const attacker = {
      pose: createBasePose({
        pelvisTilt: 180 - lerp(4, 14, weight), // 胸口低沉贴实胸口，骨盆斜落向垫面
        pelvisTurn: 90,
        spineFlex: -6,
        neckFlex: 12,
        shoulderFlexL: 56,
        shoulderAbductL: 20,
        elbowFlexL: 78,
        shoulderFlexR: 56,
        shoulderAbductR: -20,
        elbowFlexR: 78,
        hipFlexR: 62,
        hipAbductR: -20,
        kneeFlexR: 96,
        hipFlexL: 34,
        hipAbductL: 24,
        kneeFlexL: 58,
      }),
      offset: { x: atkOffsetX, y: atkPelvisY, z: -0.14 },
      groundMode: 'pin_contact' as const,
    };

    return { defender, attacker };
  },
  applyPostPoseIK(defender, attacker, values, enabledFulcrums, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const defLm = defender.getLandmarks();
    const atkLm = attacker.getLandmarks();
    const hasCF = enabledFulcrums.has('crossface_wedge');
    const hasHipKnee = enabledFulcrums.has('hip_knee_wedge');
    const hasFar = enabledFulcrums.has('far_underhook');
    const tight = clamp((values.tightness ?? 80) / 100, 0, 1);

    // 施技者右膝（封髋膝楔）和左脚尖**扎实踩在垫面上**，告别凌空平板支撑！
    const kneeTargetR = hasHipKnee
      ? new THREE.Vector3(defLm.hipR.x - defEnv.pelvisHalfWidth - 0.05, 0.075, defLm.hipR.z - 0.02)
      : new THREE.Vector3(atkLm.hipR.x - 0.34, 0.075, defLm.hipR.z + 0.16);
    solveLimbIK(
      attacker,
      'legR',
      new THREE.Vector3(kneeTargetR.x - 0.34, 0.06, kneeTargetR.z + 0.18),
      new THREE.Vector3(kneeTargetR.x, 0.12, kneeTargetR.z),
      118,
    );
    solveLimbIK(
      attacker,
      'legL',
      new THREE.Vector3(atkLm.hipL.x - 0.52, 0.06, defLm.chest.z - 0.36 - (1 - tight) * 0.10),
      new THREE.Vector3(atkLm.hipL.x - 0.32, 0.14, defLm.chest.z - 0.28),
      95,
    );

    // 左臂 Crossface 枕头手绕过下颌压向远侧颈肩
    const cfTarget = hasCF
      ? new THREE.Vector3(defLm.shoulderL.x + 0.04, 0.08, defLm.neck.z - 0.06)
      : new THREE.Vector3(atkLm.shoulderL.x + 0.10, 0.20, defLm.head.z - 0.24);
    solveLimbIK(
      attacker,
      'armL',
      cfTarget,
      new THREE.Vector3(defLm.head.x - defEnv.headRadius - 0.18, 0.24, defLm.head.z - 0.18),
    );

    // 右臂控制远侧腋下
    const farTarget = hasFar
      ? new THREE.Vector3(defLm.shoulderL.x + 0.06, defLm.shoulderL.y + 0.02, defLm.chest.z + 0.16)
      : new THREE.Vector3(atkLm.shoulderR.x - 0.12, 0.20, defLm.pelvis.z + 0.22);
    solveLimbIK(
      attacker,
      'armR',
      farTarget,
      new THREE.Vector3(defLm.chest.x, defLm.chest.y + 0.28, defLm.chest.z + 0.30),
    );

    // 受技者近侧右臂做真实框架顶在施技者胸肩前侧（远离施技者骨盆防穿模！）
    const atkLm2 = attacker.getLandmarks();
    solveLimbIK(
      defender,
      'armR',
      new THREE.Vector3(atkLm2.chest.x + 0.06, atkLm2.chest.y + 0.04, atkLm2.chest.z + 0.10),
      new THREE.Vector3(defLm.shoulderR.x - 0.28, defLm.shoulderR.y + 0.22, defLm.shoulderR.z + 0.24),
    );
    solveLimbIK(
      defender,
      'armL',
      new THREE.Vector3(atkLm2.shoulderL.x, atkLm2.shoulderL.y + 0.08, defLm.chest.z + 0.08),
      new THREE.Vector3(defLm.shoulderL.x + 0.28, defLm.shoulderL.y + 0.18, defLm.chest.z + 0.18),
    );
    attacker.clampToMat(0.002);
  },
  activeLimbs: { defender: ['head', 'armR'], attacker: ['torso', 'armL', 'armR'], intensity: 0.66 },
  computeForceArrows(defender, _attacker, values, enabledFulcrums) {
    const chest = defender.getLimbMidpointWorld('torso');
    const neckL = defender.getAnchorWorldPosition('neckLeft');
    const wt = clamp((values.chestWeight ?? 82) / 100, 0, 1);
    const cf = clamp((values.crossface ?? 78) / 100, 0, 1);
    const arrows = [
      { origin: { x: chest.x, y: chest.y + 0.08, z: chest.z }, dir: { x: 0, y: -1, z: 0 }, length: 0.22 + wt * 0.18, colorHex: 0x38bdf8 },
    ];
    if (enabledFulcrums.has('crossface_wedge')) {
      arrows.push({ origin: { x: neckL.x, y: neckL.y, z: neckL.z }, dir: { x: 0.85, y: -0.25, z: -0.45 }, length: 0.20 + cf * 0.18, colorHex: 0xf59e0b });
    }
    return arrows;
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
      attackerOffsetDelta: { x: -0.28 * ease, y: 0.14 * ease },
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
  subtitle: '骑乘从低到高：按双方体型动态贴合胸腹 · 双膝着地夹肋（消除黑缝与穿模）',
  metricMode: 'pin',
  collisionMode: 'top_pin',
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
      description: '低骑容易被起桥掀翻；一旦爬升到腋窝上方（高骑），下位者起桥大幅失效！',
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
      description: '膝盖贴紧双方体型外缘并沉下髋部重心，剥夺骨盆转动空间。',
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
      description: '把下位者的手肘撬离身体沿垫面上滑，既剥夺肘膝逃脱，又暴露十字固与肩锁。',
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
      description: '下位者挺髋起桥配合肘膝逃脱（体重差越大效果差异越显著）。',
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
  escapeOpenDesc: '去掉「宽手撑地基面」或处于低骑/轻对重：下位者一记起桥（Upa）即可掀翻！',
  escapeBlockedDesc: '高骑双膝夹腋、宽手撑基、勾腿全闭：下位者起桥无法传递到上面肩线。',
  targetStructureLabel: '下位者双髋起桥支点与腋窝空间',
  targetStructureDesc: '骑乘点越靠近腋窝，对方髋部起桥所能产生的顶翻力矩越小。',
  cameras: {
    iso: { position: { x: -2.35, y: 1.82, z: 2.15 }, target: { x: 0.0, y: 0.34, z: -0.05 } },
    front: { position: { x: 0.0, y: 0.88, z: 2.55 }, target: { x: 0.0, y: 0.34, z: -0.05 } },
    side: { position: { x: -2.65, y: 0.86, z: -0.04 }, target: { x: 0.0, y: 0.32, z: -0.05 } },
    top: { position: { x: 0.0, y: 3.05, z: 0.22 }, target: { x: 0.0, y: 0.26, z: 0.0 } },
    closeup: { position: { x: -1.15, y: 0.92, z: 1.05 }, target: { x: 0.0, y: 0.36, z: -0.10 } },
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
  computeDualPose(values, enabledFulcrums, _mech, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const h = clamp((values.mountHeight ?? 74) / 100, 0, 1);
    const upa = clamp((values.upaResist ?? 26) / 100, 0, 1);
    const hasPost = enabledFulcrums.has('wide_post');

    const defender = {
      pose: createBasePose({
        pelvisTilt: 0,
        pelvisSide: upa * (hasPost ? -4 : -22),
        spineFlex: 4,
        neckFlex: 10,
        shoulderFlexR: 34,
        shoulderAbductR: -24,
        elbowFlexR: 72,
        shoulderFlexL: 34,
        shoulderAbductL: 24,
        elbowFlexL: 72,
        hipFlexR: 54,
        hipAbductR: -14,
        kneeFlexR: 84,
        hipFlexL: 58,
        hipAbductL: 16,
        kneeFlexL: 86,
      }),
      offset: { x: 0, y: upa * (hasPost && h > 0.6 ? 0.02 : 0.14), z: 0 },
      groundMode: 'mat' as const,
    };

    // 精确按双方当前躯干厚度的包络面贴合骑乘高度，彻底消灭正面大黑缝与双 125kg 穿模！
    const defTorsoTopY = defEnv.chestHalfDepth * 2.0 + 0.01 + defender.offset.y;
    const seatY = defTorsoTopY + atkEnv.pelvisHalfDepth * 0.82;
    const rideZ = lerp(0.14, -0.22 * defEnv.lenScale, h);

    const attacker = {
      pose: createBasePose({
        pelvisTilt: 90 + lerp(16, 42, h),
        pelvisTurn: 180,
        spineFlex: lerp(14, 24, h),
        neckFlex: -12,
        shoulderFlexR: 62,
        shoulderAbductR: -32,
        elbowFlexR: 28,
        shoulderFlexL: 62,
        shoulderAbductL: 32,
        elbowFlexL: 28,
        hipFlexR: 74,
        hipAbductR: -44,
        kneeFlexR: 92,
        hipFlexL: 74,
        hipAbductL: 44,
        kneeFlexL: 92,
      }),
      offset: { x: 0, y: seatY, z: rideZ },
      groundMode: 'pin_contact' as const,
    };

    return { defender, attacker };
  },
  applyPostPoseIK(defender, attacker, values, enabledFulcrums, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const defLm = defender.getLandmarks();
    const atkLm = attacker.getLandmarks();
    const tight = clamp((values.tightness ?? 80) / 100, 0, 1);
    const armWalk = clamp((values.armWalk ?? 68) / 100, 0, 1);
    const hasKnee = enabledFulcrums.has('knee_clamp');
    const hasPost = enabledFulcrums.has('wide_post');
    const hasGrape = enabledFulcrums.has('grapevine');

    // 施技者双膝外扩严格大于受技者胸宽+双方半径，并真实贴落垫面 y=0.055！
    const kneeSpreadX = defEnv.chestHalfWidth + atkEnv.thighRadius + lerp(0.16, 0.02, hasKnee ? tight : 0.15);
    const footZ = defLm.pelvis.z + (hasGrape ? 0.28 : 0.10);
    const footX = hasGrape ? defEnv.pelvisHalfWidth + atkEnv.shinRadius + 0.08 : kneeSpreadX + 0.14;

    solveLimbIK(
      attacker,
      'legR',
      new THREE.Vector3(footX, 0.055, footZ),
      new THREE.Vector3(kneeSpreadX, 0.12, atkLm.pelvis.z - 0.18),
      118,
    );
    solveLimbIK(
      attacker,
      'legL',
      new THREE.Vector3(-footX, 0.055, footZ),
      new THREE.Vector3(-kneeSpreadX, 0.12, atkLm.pelvis.z - 0.18),
      118,
    );

    // 施技者宽手撑地基面（双手直接落到垫面 y=0.045，移除时收至胸前防撑基）
    const postX = defEnv.chestHalfWidth + 0.26;
    const postZ = defLm.head.z - 0.04;
    if (hasPost) {
      solveLimbIK(
        attacker,
        'armR',
        new THREE.Vector3(postX, 0.045, postZ),
        new THREE.Vector3(postX + 0.18, 0.36, atkLm.shoulderR.z + 0.06),
      );
      solveLimbIK(
        attacker,
        'armL',
        new THREE.Vector3(-postX, 0.045, postZ),
        new THREE.Vector3(-postX - 0.18, 0.36, atkLm.shoulderL.z + 0.06),
      );
    } else {
      solveLimbIK(
        attacker,
        'armR',
        new THREE.Vector3(defEnv.chestHalfWidth * 0.55, atkLm.chest.y - 0.14, defLm.chest.z - 0.12),
        new THREE.Vector3(postX, 0.42, atkLm.shoulderR.z),
      );
      solveLimbIK(
        attacker,
        'armL',
        new THREE.Vector3(-defEnv.chestHalfWidth * 0.55, atkLm.chest.y - 0.14, defLm.chest.z - 0.12),
        new THREE.Vector3(-postX, 0.42, atkLm.shoulderL.z),
      );
    }

    // 受技者双臂：低撬肘时收在胸内护肋，高撬肘时沿垫面上滑越过头顶肩外，严禁穿进大腿！
    const defHandZ = lerp(defLm.chest.z + 0.16, defLm.head.z - 0.16, armWalk);
    const defHandX = lerp(defEnv.chestHalfWidth * 0.58, defEnv.chestHalfWidth + 0.18, armWalk);
    const defHandY = lerp(defEnv.chestHalfDepth * 2.0 + 0.04, 0.06, armWalk);

    solveLimbIK(
      defender,
      'armR',
      new THREE.Vector3(-defHandX, defHandY, defHandZ),
      new THREE.Vector3(-defEnv.chestHalfWidth - 0.14, lerp(0.14, 0.08, armWalk), defLm.shoulderR.z - 0.06),
    );
    solveLimbIK(
      defender,
      'armL',
      new THREE.Vector3(defHandX, defHandY, defHandZ),
      new THREE.Vector3(defEnv.chestHalfWidth + 0.14, lerp(0.14, 0.08, armWalk), defLm.shoulderL.z - 0.06),
    );
    attacker.clampToMat(0.002);
  },
  activeLimbs: { defender: ['torso', 'armR', 'armL'], attacker: ['legR', 'legL', 'torso'], intensity: 0.68 },
  computeForceArrows(defender, _attacker, values, enabledFulcrums) {
    const chest = defender.getLimbMidpointWorld('torso');
    const h = clamp((values.mountHeight ?? 74) / 100, 0, 1);
    const armWalk = clamp((values.armWalk ?? 68) / 100, 0, 1);
    const arrows = [
      { origin: { x: chest.x, y: chest.y + 0.10, z: chest.z }, dir: { x: 0, y: -1, z: 0 }, length: 0.22 + h * 0.18, colorHex: 0x38bdf8 },
    ];
    if (enabledFulcrums.has('knee_clamp')) {
      arrows.push({ origin: { x: defender.getAnchorWorldPosition('rightRibs').x, y: chest.y, z: chest.z }, dir: { x: 0.9, y: 0.25, z: -0.35 }, length: 0.18 + armWalk * 0.16, colorHex: 0xf59e0b });
    }
    return arrows;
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
      attackerOffsetDelta: { x: -0.34 * ease, y: -0.04 * ease },
      escaped: true,
    };
  },
};
