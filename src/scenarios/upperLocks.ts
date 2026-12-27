import * as THREE from 'three';
import { getBodyEnvelope } from '../body/Mannequin';
import { solveLimbToAnchor, solveTwoBoneIK } from '../model/ik';
import { createBasePose, lerp } from '../model/kinematics';
import { clamp, evaluatePainFirstJointLock } from '../model/mechanics';
import type { EscapeFrameResult, ScenarioConfig } from '../model/types';

export const americanaScenario: ScenarioConfig = {
  id: 'americana',
  category: 'submission',
  phaseBadge: '锁',
  name: '美式肩锁',
  shortLabel: '锁·美式肩锁',
  subtitle: '完整双人实体肩外旋锁：接地侧控压胸 + 钉腕垫面 + 臂下四字扣腕',
  metricMode: 'joint',
  collisionMode: 'top_pin',
  targetAnatomy: 'shoulder_ant',
  defaultShowAttacker: true,
  transitions: [
    { targetId: 'side_control_pin', label: '返回侧控' },
    { targetId: 'mount_pin', label: '返回骑乘' },
    { targetId: 'kimura', label: '木村锁' },
    { targetId: 'armbar', label: '十字固' },
  ],
  sliders: [
    {
      id: 'wristDrag',
      label: '手腕沿地面拖向髋',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 62,
      unit: '%',
      leftHint: '远离髋部',
      rightHint: '拖近腰侧',
      description: '保持前臂贴地往髋部拖，同时抬高肘部形成强烈的肩外旋杠杆。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'elbowLift',
      label: '抬肘高度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 56,
      unit: '%',
      leftHint: '肘部贴垫',
      rightHint: '肘部抬离垫',
      description: '只有手腕被钉死在垫面上时，抬高肘尖才能放大肩前囊旋拧应力。',
      requiresFulcrum: 'wrist_pin',
      disabledReason: '「手腕钉地」支点已移除，抬肘无法形成肩外旋杠杆。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'tightness',
      label: '胸压固定紧度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 78,
      unit: '%',
      leftHint: '有大空隙',
      rightHint: '压死肩胸',
      description: '胸压越紧，受技者越难靠起桥转肩让手肘贴回肋骨。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'beltResist',
      label: '对方抓腰带/贴肘抵抗',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 22,
      unit: '%',
      leftHint: '放松',
      rightHint: '全力缩肘',
      description: '对方试图把手肘收紧肋侧或用另一手帮抓腕解套。',
      formatValue: (v) => `${Math.round(v)}`,
    },
  ],
  fulcrums: [
    {
      id: 'wrist_pin',
      name: '手腕钉地',
      shortTag: '钉腕 35',
      weight: 35,
      defaultEnabled: true,
      description: '核心支点：把右手腕钉死在垫面，移除后抬肘只会跟着抬手毫无扭矩。',
    },
    {
      id: 'chest_pin',
      name: '胸压锁肩',
      shortTag: '胸压 35',
      weight: 35,
      defaultEnabled: true,
      description: '压住躯干防止起桥转身卸力。',
    },
    {
      id: 'fig4_under',
      name: '臂下四字扣',
      shortTag: '四字 30',
      weight: 30,
      defaultEnabled: true,
      description: '从对方上臂下方穿过扣住自己手腕，稳固提供抬肘发力轴。',
    },
  ],
  grips: [
    {
      id: 'kimura_grip',
      name: '四字木村握',
      gripFactor: 1.15,
      leverRatio: 1.0,
      escapeResist: 0.86,
      effectText: '双手互锁成四字钢架，把自身躯干力量直接导入对方肩关节。',
    },
    {
      id: 'c_clamp',
      name: '单手 C 型',
      gripFactor: 0.72,
      leverRatio: 0.82,
      escapeResist: 0.44,
      effectText: '单手按腕难以锁住外旋扭矩，容易被对手伸臂抽回。',
    },
  ],
  defaultGripId: 'kimura_grip',
  defaultTightnessForSeal: 86,
  sealOverrides: { beltResist: 18 },
  escapeSafetyNote: '锁已经成型时不要硬滚硬抽，先拍垫。',
  escapeOpenDesc: '去掉「手腕钉地」或「胸压锁肩」：受技者能起桥把肘收贴身体逃出。',
  escapeBlockedDesc: '钉腕、胸压、四字扣全闭：手肘无法缩回，肩部前囊受力随拖拉直线攀升。',
  targetStructureLabel: '右肩前关节囊 / 肩袖外旋受拉区',
  targetStructureDesc: '肩部过度外展叠加外旋时，前囊与胸大肌止点先产生明显痛感预警。',
  cameras: {
    iso: { position: { x: -0.95, y: 1.92, z: -1.78 }, target: { x: -0.30, y: 0.22, z: -0.36 } },
    front: { position: { x: -0.24, y: 1.05, z: -2.42 }, target: { x: -0.30, y: 0.24, z: -0.34 } },
    side: { position: { x: -2.65, y: 0.85, z: -0.32 }, target: { x: -0.30, y: 0.24, z: -0.32 } },
    top: { position: { x: -0.28, y: 2.75, z: -0.10 }, target: { x: -0.28, y: 0.22, z: -0.30 } },
    closeup: { position: { x: -0.52, y: 1.24, z: -1.24 }, target: { x: -0.40, y: 0.18, z: -0.44 } },
  },
  evaluate(values, enabledFulcrums, gripId, body) {
    const grip = this.grips.find((g) => g.id === gripId) ?? this.grips[0];
    const hasWrist = enabledFulcrums.has('wrist_pin');
    return evaluatePainFirstJointLock({
      fulcrums: this.fulcrums,
      enabledFulcrums,
      keyFulcrumId: 'wrist_pin',
      grip,
      body,
      tightness: values.tightness ?? 78,
      primaryDrive: values.wristDrag ?? 62,
      secondaryDrive: hasWrist ? (values.elbowLift ?? 56) : 0,
      resist: values.beltResist ?? 22,
      resistLeverage: 1 - (values.wristDrag ?? 62) / 115,
      baseLever: 2.5,
      targetStructureLabel: this.targetStructureLabel,
      notes: {
        overLimit: '右肩前关节囊已超耐受，请立刻拍垫松手！',
        keyGap: '缺少“手腕钉地”，抬肘时前臂跟着抬起，无法产生肩外旋力矩。',
        looseGap: '胸压偏松，对方有机会起桥转身把肘贴回肋骨。',
        otherGap: '四字扣或胸压缺口，对方可抓手腕顺势伸直手臂解套。',
        noThreat: '拖腕角度与抬肘高度较低，肩关节仍在安全活动度内。',
        forming: '三支点闭合！顺垫面缓慢将手腕拖近髋侧即可完成。',
      },
    });
  },
  computeDualPose(values, enabledFulcrums, _mech, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const drag = clamp((values.wristDrag ?? 62) / 100, 0, 1);
    const lift = clamp((values.elbowLift ?? 56) / 100, 0, 1);
    const hasWrist = enabledFulcrums.has('wrist_pin');
    const hasChest = enabledFulcrums.has('chest_pin');

    const defender = {
      pose: createBasePose({
        pelvisTilt: 0,
        spineFlex: 4,
        neckFlex: 8,
        shoulderFlexR: lerp(22, 42, hasWrist ? lift : 0.2),
        shoulderAbductR: lerp(-68, -94, drag),
        shoulderTwistR: hasWrist ? lerp(-16, -64, drag) : -10,
        elbowFlexR: 90,
        forearmTwistR: 20,
        shoulderFlexL: 34,
        shoulderAbductL: 24,
        elbowFlexL: 78,
        hipFlexR: 54,
        hipAbductR: -14,
        kneeFlexR: 84,
        hipFlexL: 58,
        hipAbductL: 16,
        kneeFlexL: 86,
      }),
      offset: { x: 0, y: 0, z: 0 },
      groundMode: 'mat' as const,
    };

    const defChestTopY = defEnv.chestHalfDepth * 2.0 + 0.02;
    const attacker = {
      pose: createBasePose({
        pelvisTilt: 162,
        pelvisTurn: 90,
        spineFlex: 14,
        hipFlexR: 62,
        hipAbductR: -20,
        kneeFlexR: 96,
        hipFlexL: 38,
        hipAbductL: 24,
        kneeFlexL: 62,
      }),
      offset: {
        x: hasChest ? -(defEnv.chestHalfWidth + atkEnv.chestHalfDepth + 0.30) : -(defEnv.chestHalfWidth + 0.68),
        y: defChestTopY + atkEnv.chestHalfDepth * (hasChest ? 0.72 : 1.25),
        z: lerp(-0.46, -0.60, drag),
      },
      groundMode: 'pin_contact' as const,
    };

    return { defender, attacker };
  },
  applyPostPoseIK(defender, attacker, _values, enabledFulcrums) {
    const defLm = defender.getLandmarks();
    const atkLm = attacker.getLandmarks();
    const hasWrist = enabledFulcrums.has('wrist_pin');
    const hasFig4 = enabledFulcrums.has('fig4_under');

    // 双膝/脚尖扎实压落垫面
    solveTwoBoneIK(
      attacker,
      'legR',
      new THREE.Vector3(atkLm.hipR.x - 0.36, 0.065, defLm.hipR.z + 0.14),
      new THREE.Vector3(atkLm.hipR.x - 0.14, 0.14, defLm.hipR.z),
      { maxFlexDeg: 118 },
    );
    solveTwoBoneIK(
      attacker,
      'legL',
      new THREE.Vector3(atkLm.hipL.x - 0.42, 0.065, defLm.chest.z - 0.34),
      new THREE.Vector3(atkLm.hipL.x - 0.22, 0.14, defLm.chest.z - 0.24),
      { maxFlexDeg: 96 },
    );
    const minY = attacker.getMinGroundY();
    if (Number.isFinite(minY)) attacker.translateWorld(0, 0.002 - minY, 0);

    const atkLmG = attacker.getLandmarks();
    // 头侧左手（pelvisTurn 90 下 L=-Z）严格锚定受技者 rightWrist
    if (hasWrist) {
      solveLimbToAnchor(
        attacker,
        'armL',
        defender,
        'rightWrist',
        new THREE.Vector3(defLm.elbowR.x - 0.20, Math.max(0.24, defLm.elbowR.y + 0.16), defLm.head.z - 0.22),
        new THREE.Vector3(0, 0.025, 0),
      );
    } else {
      solveTwoBoneIK(
        attacker,
        'armL',
        atkLmG.chest.clone().add(new THREE.Vector3(-0.10, -0.06, -0.18)),
        new THREE.Vector3(defLm.elbowR.x - 0.18, 0.22, defLm.head.z - 0.16),
      );
    }

    // 髋侧右手（R=+Z）从受技者右大臂下方穿过，严格锚定自己 leftWrist 形成四字扣
    if (hasFig4) {
      solveLimbToAnchor(
        attacker,
        'armR',
        attacker,
        'leftWrist',
        new THREE.Vector3(defLm.elbowR.x - 0.14, Math.max(0.08, defLm.elbowR.y - 0.10), defLm.elbowR.z + 0.24),
        new THREE.Vector3(0, -0.015, 0.02),
      );
    } else {
      solveTwoBoneIK(
        attacker,
        'armR',
        atkLmG.shoulderR.clone().add(new THREE.Vector3(0.16, -0.10, 0.14)),
        new THREE.Vector3(defLm.elbowR.x - 0.08, 0.08, defLm.elbowR.z + 0.16),
      );
    }
  },
  activeLimbs: { defender: ['armR'], attacker: ['armL', 'armR', 'torso'], intensity: 0.72 },
  computeForceArrows(defender, _attacker, values, enabledFulcrums) {
    const rw = defender.getAnchorWorldPosition('rightWrist');
    const elbow = defender.getLandmarks().elbowR;
    const drag = clamp((values.wristDrag ?? 62) / 100, 0, 1);
    const lift = clamp((values.elbowLift ?? 56) / 100, 0, 1);
    const arrows = [
      { origin: { x: rw.x, y: rw.y, z: rw.z }, dir: { x: 0, y: -0.28, z: 0.96 }, length: 0.22 + drag * 0.20, colorHex: 0xef4444 },
    ];
    if (enabledFulcrums.has('wrist_pin')) {
      arrows.push({ origin: { x: elbow.x, y: elbow.y, z: elbow.z }, dir: { x: -0.1, y: 0.96, z: -0.25 }, length: 0.18 + lift * 0.20, colorHex: 0xf59e0b });
    }
    return arrows;
  },
  computePadLayout(defLm) {
    return [
      {
        id: 'wrist_pin',
        label: '手腕钉地',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.14, y: 0.08, z: 0.14 },
        position: { x: defLm.wristR.x, y: Math.max(0.05, defLm.wristR.y + 0.06), z: defLm.wristR.z },
      },
      {
        id: 'chest_pin',
        label: '胸压锁肩',
        colorHex: 0x4338ca,
        labelBg: '#312e81',
        size: { x: 0.28, y: 0.09, z: 0.16 },
        position: { x: defLm.chest.x - 0.04, y: defLm.chest.y + 0.16, z: defLm.chest.z },
      },
      {
        id: 'fig4_under',
        label: '四字扣',
        colorHex: 0x0284c7,
        labelBg: '#0369a1',
        size: { x: 0.13, y: 0.09, z: 0.13 },
        position: { x: defLm.elbowR.x, y: defLm.elbowR.y - 0.05, z: defLm.elbowR.z },
      },
    ];
  },
  escapeArrowAnchor(defLm) {
    return { x: defLm.elbowR.x - 0.08, y: defLm.elbowR.y + 0.12, z: defLm.elbowR.z + 0.08 };
  },
  computeEscapeFrame(t, baseValues, canEscape): EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      const wob = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return { sliderOverrides: {}, poseOverlay: { pelvisSide: wob * 3 }, escaped: false };
    }
    return {
      sliderOverrides: {
        wristDrag: lerp(baseValues.wristDrag ?? 62, 14, ease),
        elbowLift: lerp(baseValues.elbowLift ?? 56, 10, ease),
        beltResist: lerp(baseValues.beltResist ?? 22, 92, ease),
      },
      poseOverlay: { shoulderAbductR: lerp(-90, -24, ease), shoulderTwistR: lerp(-72, 0, ease), pelvisSide: lerp(0, -26, ease) },
      escaped: true,
    };
  },
};

export const kimuraScenario: ScenarioConfig = {
  id: 'kimura',
  category: 'submission',
  phaseBadge: '锁',
  name: '木村锁',
  shortLabel: '锁·木村锁',
  subtitle: '完整双人实体肩内旋锁：上位锁肩 + 四字木村握扣腕 + 推向后背',
  metricMode: 'joint',
  collisionMode: 'top_pin',
  targetAnatomy: 'shoulder_post',
  defaultShowAttacker: true,
  transitions: [
    { targetId: 'side_control_pin', label: '返回侧控' },
    { targetId: 'armbar', label: '十字固' },
    { targetId: 'rnc', label: '拿背裸绞' },
  ],
  sliders: [
    {
      id: 'behindBack',
      label: '手腕往背后送',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 62,
      unit: '%',
      leftHint: '贴近腹侧',
      rightHint: '送至背脊后',
      description: '维持肘部弯曲 90° 并把手腕推向后枕/肩胛方向，驱动肩关节极限内旋。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'elbowFlare',
      label: '手肘离身距离',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 56,
      unit: '%',
      leftHint: '贴紧肋骨',
      rightHint: '外展抬高',
      description: '把肘尖拉离身体，让肩袖无法借肋骨支撑。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'tightness',
      label: '肩部固定紧度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 78,
      unit: '%',
      leftHint: '肩可跟转',
      rightHint: '钉死肩线',
      description: '压稳肩胛防止受技者整个人侧滚泄力。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'beltResist',
      label: '对方抓裤腰/伸臂抵抗',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 22,
      unit: '%',
      leftHint: '放松',
      rightHint: '死抓裤腰',
      description: '经典木村防法：抓自己裤腰/大腿或全力伸直手臂。',
      formatValue: (v) => `${Math.round(v)}`,
    },
  ],
  fulcrums: [
    {
      id: 'fig4_lock',
      name: '四字握锁腕肘',
      shortTag: '四字 40',
      weight: 40,
      defaultEnabled: true,
      description: '核心支点：牢牢锁住腕部，移除后手臂立刻伸直脱逃。',
    },
    {
      id: 'shoulder_pin',
      name: '肩部固定',
      shortTag: '锁肩 35',
      weight: 35,
      defaultEnabled: true,
      description: '压死肩胛与上胸，阻断受技者顺势翻滚。',
    },
    {
      id: 'leg_torso',
      name: '腿控躯干',
      shortTag: '控身 25',
      weight: 25,
      defaultEnabled: true,
      description: '双腿夹腰或压背防对方拉远距离。',
    },
  ],
  grips: [
    {
      id: 'kimura_grip',
      name: '四字木村握',
      gripFactor: 1.16,
      leverRatio: 1.0,
      escapeResist: 0.88,
      effectText: '正宗四字木村把位：抓腕 + 反手兜肘锁腕，旋转力矩极强。',
    },
    {
      id: 'two_on_one',
      name: '二控一',
      gripFactor: 0.90,
      leverRatio: 0.88,
      escapeResist: 0.65,
      effectText: '过渡控腕不错，但缺乏四字杠杆闭合，容易被伸直甩开。',
    },
  ],
  defaultGripId: 'kimura_grip',
  defaultTightnessForSeal: 86,
  sealOverrides: { beltResist: 18 },
  escapeSafetyNote: '锁已经成型时不要硬滚硬抽，先拍垫。',
  escapeOpenDesc: '去掉「四字握」或「肩部固定」：受技者能伸直手臂或顺势滚身解套。',
  escapeBlockedDesc: '四字握、锁肩、控身闭合：肘弯 90° 被锁死在背后，内旋应力直线攀升。',
  targetStructureLabel: '右肩后关节囊 / 内旋肌腱受拉区',
  targetStructureDesc: '肩关节向后内旋超过常人约 70° 后，后关节囊与喙突周边负荷快速上升。',
  cameras: {
    iso: { position: { x: 0.38, y: 1.88, z: 1.98 }, target: { x: -0.26, y: 0.28, z: -0.22 } },
    front: { position: { x: -0.26, y: 1.08, z: 2.48 }, target: { x: -0.26, y: 0.28, z: -0.20 } },
    side: { position: { x: -2.75, y: 0.88, z: -0.18 }, target: { x: -0.28, y: 0.26, z: -0.18 } },
    top: { position: { x: -0.26, y: 2.95, z: 0.12 }, target: { x: -0.26, y: 0.24, z: -0.18 } },
    closeup: { position: { x: -0.18, y: 1.22, z: 1.06 }, target: { x: -0.34, y: 0.26, z: -0.22 } },
  },
  evaluate(values, enabledFulcrums, gripId, body) {
    const grip = this.grips.find((g) => g.id === gripId) ?? this.grips[0];
    return evaluatePainFirstJointLock({
      fulcrums: this.fulcrums,
      enabledFulcrums,
      keyFulcrumId: 'fig4_lock',
      grip,
      body,
      tightness: values.tightness ?? 78,
      primaryDrive: values.behindBack ?? 62,
      secondaryDrive: values.elbowFlare ?? 56,
      resist: values.beltResist ?? 22,
      resistLeverage: 1 - (values.behindBack ?? 62) / 115,
      baseLever: 2.6,
      targetStructureLabel: this.targetStructureLabel,
      notes: {
        overLimit: '右肩后囊与肩袖示意负荷超限，训练中请立刻拍垫松手！',
        keyGap: '缺少“四字握锁腕肘”，对方能迅速抓裤腰或伸直手臂逃出。',
        looseGap: '肩部固定偏松，对方可顺着旋转方向滚身泄力。',
        otherGap: '肩部或躯干未封住，受技者有起身翻滚余地。',
        noThreat: '内旋幅度与离身高度不高，肩部处于安全区。',
        forming: '三支点闭合！顺势将手腕缓慢推向后背脊即可完成，亦可转进十字固/拿背。',
      },
    });
  },
  computeDualPose(values, enabledFulcrums, _mech, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const back = clamp((values.behindBack ?? 62) / 100, 0, 1);
    const flare = clamp((values.elbowFlare ?? 56) / 100, 0, 1);
    const hasSh = enabledFulcrums.has('shoulder_pin');

    const defender = {
      pose: createBasePose({
        pelvisTilt: 0,
        // 采用无万向节四元数：正 pelvisSide 轻滚向左髋，略微抬起右肩留出背后旋转空间不穿垫
        pelvisSide: hasSh ? 18 : 6,
        spineFlex: 6,
        neckFlex: 10,
        shoulderFlexR: 26,
        shoulderAbductR: lerp(-46, -80, flare),
        shoulderTwistR: lerp(10, 72, back),
        elbowFlexR: 90,
        forearmTwistR: -24,
        shoulderFlexL: 34,
        shoulderAbductL: 22,
        elbowFlexL: 78,
        hipFlexR: 54,
        hipAbductR: -14,
        kneeFlexR: 84,
        hipFlexL: 58,
        hipAbductL: 16,
        kneeFlexL: 86,
      }),
      offset: { x: 0, y: 0, z: 0 },
      groundMode: 'mat' as const,
    };

    const defChestTopY = defEnv.chestHalfDepth * 2.0 + 0.02;
    const attacker = {
      pose: createBasePose({
        pelvisTilt: 158,
        pelvisTurn: 102,
        spineFlex: -6,
        hipFlexR: 62,
        hipAbductR: -20,
        kneeFlexR: 94,
        hipFlexL: 52,
        hipAbductL: 24,
        kneeFlexL: 84,
      }),
      offset: {
        x: hasSh ? -(defEnv.chestHalfWidth + atkEnv.chestHalfDepth + 0.34) : -(defEnv.chestHalfWidth + 0.72),
        y: defChestTopY + atkEnv.chestHalfDepth * (hasSh ? 0.85 : 1.3),
        z: -0.36,
      },
      groundMode: 'pin_contact' as const,
    };

    return { defender, attacker };
  },
  applyPostPoseIK(defender, attacker, _values, enabledFulcrums) {
    const defLm = defender.getLandmarks();
    const atkLm = attacker.getLandmarks();
    const hasFig4 = enabledFulcrums.has('fig4_lock');
    const hasLegTorso = enabledFulcrums.has('leg_torso');

    // 双膝/脚着地，腿控躯干靠近受技者肩头/腰侧
    solveTwoBoneIK(
      attacker,
      'legR',
      new THREE.Vector3(atkLm.hipR.x - 0.36, 0.065, defLm.hipR.z + 0.10),
      new THREE.Vector3(atkLm.hipR.x - 0.16, 0.14, defLm.hipR.z - 0.04),
      { maxFlexDeg: 118 },
    );
    solveTwoBoneIK(
      attacker,
      'legL',
      hasLegTorso
        ? new THREE.Vector3(atkLm.hipL.x - 0.34, 0.065, defLm.head.z - 0.18)
        : new THREE.Vector3(atkLm.hipL.x - 0.56, 0.065, defLm.head.z - 0.30),
      new THREE.Vector3(atkLm.hipL.x - 0.18, 0.16, defLm.head.z - 0.10),
      { maxFlexDeg: 108 },
    );
    const minY = attacker.getMinGroundY();
    if (Number.isFinite(minY)) attacker.translateWorld(0, 0.002 - minY, 0);

    const atkLmG = attacker.getLandmarks();
    // 严格木村四字扣：髋侧右手锚定受技者 rightWrist，头侧左手从大臂下方穿过锚定自己 rightWrist
    if (hasFig4) {
      solveLimbToAnchor(
        attacker,
        'armR',
        defender,
        'rightWrist',
        new THREE.Vector3(defLm.wristR.x - 0.24, Math.max(0.24, defLm.wristR.y + 0.18), defLm.wristR.z + 0.18),
        new THREE.Vector3(-0.01, 0.025, 0),
      );
      solveLimbToAnchor(
        attacker,
        'armL',
        attacker,
        'rightWrist',
        new THREE.Vector3(defLm.elbowR.x - 0.16, Math.max(0.08, defLm.elbowR.y - 0.08), defLm.elbowR.z - 0.22),
        new THREE.Vector3(0, -0.015, -0.02),
      );
    } else {
      solveTwoBoneIK(
        attacker,
        'armR',
        atkLmG.chest.clone().add(new THREE.Vector3(0.12, -0.10, 0.12)),
        new THREE.Vector3(atkLmG.shoulderR.x + 0.24, atkLmG.chest.y, atkLmG.shoulderR.z),
      );
      solveTwoBoneIK(
        attacker,
        'armL',
        atkLmG.chest.clone().add(new THREE.Vector3(-0.12, -0.10, -0.12)),
        new THREE.Vector3(atkLmG.shoulderL.x - 0.24, atkLmG.chest.y, atkLmG.shoulderL.z),
      );
    }
  },
  activeLimbs: { defender: ['armR'], attacker: ['armR', 'armL', 'torso'], intensity: 0.76 },
  computeForceArrows(defender, _attacker, values, enabledFulcrums) {
    const rw = defender.getAnchorWorldPosition('rightWrist');
    const back = clamp((values.behindBack ?? 62) / 100, 0, 1);
    const flare = clamp((values.elbowFlare ?? 56) / 100, 0, 1);
    const arrows = [
      { origin: { x: rw.x, y: rw.y, z: rw.z }, dir: { x: 0.22, y: 0.35 - back * 0.5, z: -0.90 }, length: 0.22 + back * 0.24, colorHex: 0xef4444 },
    ];
    if (enabledFulcrums.has('fig4_lock')) {
      const el = defender.getLandmarks().elbowR;
      arrows.push({ origin: { x: el.x, y: el.y, z: el.z }, dir: { x: -0.82, y: 0.55, z: -0.1 }, length: 0.18 + flare * 0.18, colorHex: 0xf59e0b });
    }
    return arrows;
  },
  computePadLayout(defLm) {
    return [
      {
        id: 'fig4_lock',
        label: '四字握锁腕',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.16, y: 0.09, z: 0.13 },
        position: { x: defLm.wristR.x - 0.06, y: defLm.wristR.y + 0.08, z: defLm.wristR.z },
      },
      {
        id: 'shoulder_pin',
        label: '肩部固定',
        colorHex: 0x4338ca,
        labelBg: '#312e81',
        size: { x: 0.18, y: 0.10, z: 0.16 },
        position: { x: defLm.shoulderR.x - 0.06, y: defLm.shoulderR.y + 0.14, z: defLm.shoulderR.z },
      },
      {
        id: 'leg_torso',
        label: '腿控躯干',
        colorHex: 0x0284c7,
        labelBg: '#0369a1',
        size: { x: 0.30, y: 0.09, z: 0.12 },
        position: { x: defLm.pelvis.x, y: defLm.pelvis.y + 0.18, z: defLm.pelvis.z },
      },
    ];
  },
  escapeArrowAnchor(defLm) {
    return { x: defLm.elbowR.x - 0.08, y: defLm.elbowR.y + 0.12, z: defLm.elbowR.z };
  },
  computeEscapeFrame(t, baseValues, canEscape): EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      const wob = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return { sliderOverrides: {}, poseOverlay: { pelvisSide: wob * 3.5 }, escaped: false };
    }
    return {
      sliderOverrides: {
        behindBack: lerp(baseValues.behindBack ?? 62, 12, ease),
        elbowFlare: lerp(baseValues.elbowFlare ?? 56, 14, ease),
        beltResist: lerp(baseValues.beltResist ?? 22, 94, ease),
      },
      poseOverlay: { shoulderTwistR: lerp(72, 0, ease), elbowFlexR: lerp(92, 18, ease), pelvisSide: lerp(0, -36, ease) },
      escaped: true,
    };
  },
};
