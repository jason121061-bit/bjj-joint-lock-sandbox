import * as THREE from 'three';
import { getBodyEnvelope } from '../body/Mannequin';
import { solveLimbIK, solveLimbToAnchor, solveTwoBoneIK } from '../model/ik';
import { createBasePose, lerp } from '../model/kinematics';
import { clamp, evaluateInsideHeelHookMechanics, evaluatePainFirstJointLock } from '../model/mechanics';
import type { EscapeFrameResult, ScenarioConfig } from '../model/types';

export const insideHeelHookScenario: ScenarioConfig = {
  id: 'inside_heel_hook',
  category: 'submission',
  phaseBadge: '锁',
  name: '内侧足跟勾',
  shortLabel: '锁·内侧足跟勾',
  subtitle: '完整双人实体鞍位/411 腿缠 · 静默撕裂曲线（定稿前请找懂腿锁教练确认方向）',
  metricMode: 'joint',
  collisionMode: 'joint_lock',
  targetAnatomy: 'knee_acl_mcl',
  defaultShowAttacker: true,
  transitions: [
    { targetId: 'double_leg', label: '返回抱腿摔' },
    { targetId: 'kneebar', label: '膝十字固' },
  ],
  sliders: [
    {
      id: 'kneeLock',
      label: '膝线锁死度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 86,
      unit: '%',
      leftHint: '膝线已抽出',
      rightHint: '夹紧过膝',
      description: '夹在膝盖上方的腿越紧，受技者越滚不掉、膝关节承受扭矩越大。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'heelTwist',
      label: '足跟扭转角度',
      min: 0,
      max: 45,
      step: 1,
      defaultValue: 16,
      unit: '°',
      leftHint: '中立 0°',
      rightHint: '外旋示意 45°',
      description: '示意脚跟往内、脚尖往外导致小腿相对大腿外旋；教学演示切勿实操发力扭转。',
      formatValue: (v) => `${Math.round(v)}°（小腿外旋示意）`,
    },
    {
      id: 'rollEscape',
      label: '对方翻滚卸力',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 18,
      unit: '%',
      leftHint: '原地不动',
      rightHint: '顺扭转方向滚',
      description: '只有膝线和髋部没锁住时，顺势翻滚才能卸掉扭力；锁死后硬滚极危险！',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'tightness',
      label: '控制紧密度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 84,
      unit: '%',
      leftHint: '松散 0%',
      rightHint: '贴死 100%',
      description: '鞍位/411 夹腿与髋部收紧度，决定消掉多少旋转逃脱余量。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
  ],
  fulcrums: [
    {
      id: 'knee_line',
      name: '膝线夹腿',
      shortTag: '膝线 45',
      weight: 45,
      defaultEnabled: true,
      description: '最核心支点：双腿卡死对方膝线之上，移除后对方顺势滚逃并清出膝盖。',
    },
    {
      id: 'hip_block',
      name: '髋部阻挡',
      shortTag: '挡髋 30',
      weight: 30,
      defaultEnabled: true,
      description: '挡住受技者骨盆旋转，不让髋部跟着小腿一起翻走卸力。',
    },
    {
      id: 'heel_cup',
      name: '足跟杯扣',
      shortTag: '杯扣 25',
      weight: 25,
      defaultEnabled: true,
      description: '前臂桡骨刃卡住跟骨形成短杠杆扣点；没扣好脚跟容易滑脱藏起。',
    },
  ],
  grips: [
    {
      id: 'heel_cup_grip',
      name: '足跟杯扣',
      gripFactor: 1.16,
      leverRatio: 1.0,
      escapeResist: 0.88,
      effectText: '腕骨刃兜住跟骨，最能传递小腿外旋扭力（教学风险高，练习务必控速）。',
    },
    {
      id: 'gable',
      name: 'S 扣 / 掌扣',
      gripFactor: 1.02,
      leverRatio: 0.88,
      escapeResist: 0.78,
      effectText: '掌扣结合更稳固不易滑脱，力臂稍短。',
    },
  ],
  defaultGripId: 'heel_cup_grip',
  defaultTightnessForSeal: 88,
  sealOverrides: { kneeLock: 88, rollEscape: 15 },
  escapeSafetyNote: '锁已经成型时不要硬滚硬抽，先拍垫！（注意：内侧足跟勾方向与主伤韧带在各教材间表述略有差异，定稿前请找懂腿锁教练确认。）',
  escapeOpenDesc: '去掉「膝线夹腿」或「髋部阻挡」：对方可以顺扭转方向翻滚、抽回膝线逃出。',
  escapeBlockedDesc: '膝线与髋部封死：对方硬滚也转不动骨盆，反而加重膝部扭转！',
  targetStructureLabel: '右膝前交叉韧带 (ACL) / 内侧副韧带 (MCL)',
  targetStructureDesc: '内侧足跟勾常出现“还不怎么痛，但膝部韧带已进入高负荷”的静默撕裂风险。',
  cameras: {
    iso: { position: { x: 2.05, y: 1.82, z: 2.48 }, target: { x: -0.22, y: 0.34, z: 0.34 } },
    front: { position: { x: -0.22, y: 0.96, z: 2.65 }, target: { x: -0.22, y: 0.32, z: 0.36 } },
    side: { position: { x: -2.75, y: 0.85, z: 0.36 }, target: { x: -0.22, y: 0.32, z: 0.36 } },
    top: { position: { x: -0.22, y: 3.25, z: 0.38 }, target: { x: -0.22, y: 0.24, z: 0.22 } },
    closeup: { position: { x: -1.16, y: 0.86, z: 1.32 }, target: { x: -0.24, y: 0.32, z: 0.58 } },
  },
  evaluate(values, enabledFulcrums, gripId, body) {
    const grip = this.grips.find((g) => g.id === gripId) ?? this.grips[0];
    return evaluateInsideHeelHookMechanics({
      values,
      enabledFulcrums,
      fulcrums: this.fulcrums,
      grip,
      body,
    });
  },
  computeDualPose(values, enabledFulcrums, _mech, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const twist = values.heelTwist ?? 16;
    const roll = (values.rollEscape ?? 18) / 100;
    const hasKneeLine = enabledFulcrums.has('knee_line');
    const hasHip = enabledFulcrums.has('hip_block');
    const canRoll = !hasKneeLine || !hasHip;

    const defender = {
      pose: createBasePose({
        pelvisTilt: 0,
        pelvisSide: canRoll ? -roll * 42 : -roll * 4,
        spineFlex: 8,
        neckFlex: 12,
        shoulderFlexR: 34,
        shoulderAbductR: -24,
        elbowFlexR: 62,
        shoulderFlexL: 34,
        shoulderAbductL: 24,
        elbowFlexL: 62,
        hipFlexR: 48,
        hipAbductR: -18,
        kneeFlexR: 52,
        tibiaTwistR: twist,
        ankleFlexR: -18,
        hipFlexL: 64,
        hipAbductL: 30,
        kneeFlexL: 98,
      }),
      offset: { x: 0, y: 0, z: 0 },
      groundMode: 'mat' as const,
    };

    // 施技者面向 +X 低坐含胸前倾：腋窝紧贴受技者脚尖外侧，双腿上下夹锁零穿模
    const atkX = -(defEnv.thighRadius + atkEnv.pelvisHalfDepth + (hasKneeLine ? 0.34 : 0.64));
    const attacker = {
      pose: createBasePose({
        pelvisTilt: 44,
        pelvisTurn: 96,
        pelvisSide: -10,
        spineFlex: 48,
        neckFlex: 12,
        hipFlexR: 78,
        hipAbductR: -16,
        kneeFlexR: 86,
        hipFlexL: 78,
        hipAbductL: 16,
        kneeFlexL: 86,
      }),
      offset: { x: atkX, y: 0, z: 0.66 },
      groundMode: 'mat' as const,
    };

    return { defender, attacker };
  },
  applyPostPoseIK(defender, attacker, _values, enabledFulcrums, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const defLm = defender.getLandmarks();
    const atkLm = attacker.getLandmarks();
    const hasKneeLine = enabledFulcrums.has('knee_line');
    const hasHip = enabledFulcrums.has('hip_block');
    const hasCup = enabledFulcrums.has('heel_cup');

    // pelvisTurn≈96 => attacker.legL 在 -Z（靠近受技者大腿/膝线），attacker.legR 在 +Z（靠近小腿/远端）
    // 上方钳腿 legL（膝线夹腿）：高抬跨越受技者右大腿上方并落于内侧安全位
    if (hasKneeLine) {
      solveTwoBoneIK(
        attacker,
        'legL',
        new THREE.Vector3(defLm.kneeR.x + defEnv.thighRadius + atkEnv.shinRadius + 0.18, defLm.kneeR.y + 0.16, defLm.kneeR.z - 0.12),
        new THREE.Vector3(defLm.kneeR.x - 0.08, defLm.kneeR.y + defEnv.thighRadius + atkEnv.thighRadius + 0.42, defLm.kneeR.z - 0.10),
        { maxFlexDeg: 132 },
      );
    } else {
      solveTwoBoneIK(
        attacker,
        'legL',
        new THREE.Vector3(atkLm.hipL.x - 0.22, 0.10, atkLm.pelvis.z - 0.30),
        new THREE.Vector3(defLm.hipR.x - 0.34, defLm.hipR.y + 0.22, defLm.hipR.z - 0.10),
        { maxFlexDeg: 128 },
      );
    }

    // 下方楔腿 legR（髋部/大腿内侧阻挡）：贴垫面从受技者右大腿/膝盖下方穿过至内侧
    if (hasHip) {
      solveTwoBoneIK(
        attacker,
        'legR',
        new THREE.Vector3(defLm.kneeR.x + defEnv.thighRadius + atkEnv.shinRadius + 0.18, 0.075, defLm.kneeR.z + 0.08),
        new THREE.Vector3(defLm.kneeR.x - 0.04, 0.085, defLm.kneeR.z + 0.24),
        { maxFlexDeg: 128 },
      );
    } else {
      solveTwoBoneIK(
        attacker,
        'legR',
        new THREE.Vector3(atkLm.hipR.x - 0.26, 0.10, atkLm.pelvis.z + 0.34),
        new THREE.Vector3(defLm.kneeR.x - 0.28, defLm.kneeR.y + 0.24, defLm.kneeR.z + 0.14),
        { maxFlexDeg: 130 },
      );
    }

    const minY = attacker.getMinGroundY();
    if (Number.isFinite(minY)) attacker.translateWorld(0, 0.002 - minY, 0);

    const atkLmG = attacker.getLandmarks();
    // 双手足跟杯扣：贴身兜住受技者右脚跟跟骨并闭环抱扣
    if (hasCup) {
      solveTwoBoneIK(
        attacker,
        'armL',
        defLm.heelR.clone().add(new THREE.Vector3(-0.02, -0.02, 0.0)),
        new THREE.Vector3(atkLmG.shoulderL.x - 0.18, defLm.ankleR.y + 0.18, defLm.ankleR.z - 0.22),
      );
      solveLimbToAnchor(
        attacker,
        'armR',
        attacker,
        'leftWrist',
        new THREE.Vector3(atkLmG.shoulderR.x - 0.18, Math.max(0.08, defLm.ankleR.y - 0.06), defLm.ankleR.z + 0.22),
        new THREE.Vector3(0.02, 0.01, -0.02),
      );
    } else {
      solveLimbIK(
        attacker,
        'armR',
        atkLmG.chest.clone().add(new THREE.Vector3(0.08, -0.10, -0.12)),
        new THREE.Vector3(atkLmG.shoulderR.x - 0.24, atkLmG.chest.y, atkLmG.shoulderR.z),
      );
      solveLimbIK(
        attacker,
        'armL',
        atkLmG.chest.clone().add(new THREE.Vector3(-0.08, -0.10, -0.12)),
        new THREE.Vector3(atkLmG.shoulderL.x + 0.24, atkLmG.chest.y, atkLmG.shoulderL.z),
      );
    }
  },
  activeLimbs: { defender: ['legR'], attacker: ['legR', 'legL', 'armR', 'armL'], intensity: 0.80 },
  computeForceArrows(defender, _attacker, values, enabledFulcrums) {
    const defLm = defender.getLandmarks();
    const twist = (values.heelTwist ?? 16) / 45;
    const arrows = [
      { origin: { x: defLm.heelR.x, y: defLm.heelR.y, z: defLm.heelR.z }, dir: { x: 0.78, y: 0.56, z: -0.25 }, length: 0.20 + twist * 0.22, colorHex: 0xef4444 },
    ];
    if (enabledFulcrums.has('knee_line')) {
      arrows.push({ origin: { x: defLm.kneeR.x, y: defLm.kneeR.y + 0.04, z: defLm.kneeR.z }, dir: { x: -0.82, y: -0.52, z: -0.2 }, length: 0.26, colorHex: 0x38bdf8 });
    }
    return arrows;
  },
  computePadLayout(defLm, _atkLm, sv) {
    const lock = (sv.kneeLock ?? 86) / 100;
    return [
      {
        id: 'knee_line',
        label: '膝线夹腿',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.08, y: 0.12, z: 0.16 },
        position: {
          x: defLm.hipR.x + (defLm.kneeR.x - defLm.hipR.x) * 0.72,
          y: defLm.hipR.y + (defLm.kneeR.y - defLm.hipR.y) * 0.72 + 0.04,
          z: defLm.hipR.z + (defLm.kneeR.z - defLm.hipR.z) * 0.72,
        },
        pairSpreadX: 0.21 - lock * 0.03,
      },
      {
        id: 'hip_block',
        label: '髋部阻挡',
        colorHex: 0x4338ca,
        labelBg: '#312e81',
        size: { x: 0.18, y: 0.12, z: 0.16 },
        position: { x: defLm.hipR.x - 0.16, y: defLm.hipR.y + 0.08, z: defLm.hipR.z + 0.10 },
      },
      {
        id: 'heel_cup',
        label: '足跟杯扣',
        colorHex: 0x0284c7,
        labelBg: '#0369a1',
        size: { x: 0.14, y: 0.09, z: 0.13 },
        position: { x: defLm.heelR.x + 0.08, y: defLm.heelR.y + 0.02, z: defLm.heelR.z - 0.08 },
      },
    ];
  },
  escapeArrowAnchor(defLm) {
    return { x: defLm.kneeR.x - 0.06, y: defLm.kneeR.y + 0.16, z: defLm.kneeR.z + 0.06 };
  },
  computeEscapeFrame(t, baseValues, canEscape): EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      const wob = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return {
        sliderOverrides: {},
        poseOverlay: { pelvisSide: wob * 3.0, tibiaTwistR: (baseValues.heelTwist ?? 16) + Math.abs(wob) * 1.8 },
        escaped: false,
      };
    }
    return {
      sliderOverrides: {
        heelTwist: lerp(baseValues.heelTwist ?? 16, 2, ease),
        kneeLock: lerp(baseValues.kneeLock ?? 86, 18, ease),
        rollEscape: lerp(baseValues.rollEscape ?? 18, 92, ease),
      },
      poseOverlay: { pelvisSide: lerp(0, -68, ease), pelvisTurn: lerp(0, -24, ease), kneeFlexR: lerp(48, 96, ease) },
      escaped: true,
    };
  },
};

export const kneebarScenario: ScenarioConfig = {
  id: 'kneebar',
  category: 'submission',
  phaseBadge: '锁',
  name: '膝十字固',
  shortLabel: '锁·膝十字固',
  subtitle: '完整双人实体膝超伸锁 · 髋顶膝盖上方 · 双腿夹紧大腿 · 双臂抱踝',
  metricMode: 'joint',
  collisionMode: 'joint_lock',
  targetAnatomy: 'knee_post',
  defaultShowAttacker: true,
  transitions: [
    { targetId: 'inside_heel_hook', label: '返回足跟勾' },
  ],
  sliders: [
    {
      id: 'straighten',
      label: '伸膝程度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 62,
      unit: '%',
      leftHint: '屈膝保护',
      rightHint: '略超伸',
      description: '越接近伸直，对方腘绳肌屈膝抵抗越无力。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'hipPush',
      label: '髋顶推',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 56,
      unit: '%',
      leftHint: '不顶推',
      rightHint: '顶实膝上',
      description: '髋部支点顶住膝盖上方股骨远端，放大超伸力矩。',
      requiresFulcrum: 'hip_above_knee',
      disabledReason: '「髋顶膝盖上方」已移除，顶推落空（请塞回恢复）。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'tightness',
      label: '抱踝位置与紧度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 78,
      unit: '%',
      leftHint: '抱太近/松散',
      rightHint: '抱远端贴紧',
      description: '力臂拉到脚踝远端并夹紧大腿，才能省力且防止抽腿。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'bendResist',
      label: '对方屈膝抵抗',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 22,
      unit: '%',
      leftHint: '放松',
      rightHint: '全力勾腿',
      description: '对方弯曲膝盖试图把脚抽回身体一侧。',
      formatValue: (v) => `${Math.round(v)}`,
    },
  ],
  fulcrums: [
    {
      id: 'hip_above_knee',
      name: '髋顶膝盖上方',
      shortTag: '顶膝 45',
      weight: 45,
      defaultEnabled: true,
      description: '核心支点：顶在大腿下端靠膝上方，防膝盖偏转卸力。',
    },
    {
      id: 'leg_clamp',
      name: '双腿夹大腿',
      shortTag: '夹腿 30',
      weight: 30,
      defaultEnabled: true,
      description: '夹紧右大腿限制受技者转膝抽腿。',
    },
    {
      id: 'ankle_hug',
      name: '手臂抱小腿',
      shortTag: '抱踝 25',
      weight: 25,
      defaultEnabled: true,
      description: '抱牢踝部远端形成长力臂，防止脚跟滑脱。',
    },
  ],
  grips: [
    {
      id: 'two_on_one',
      name: '二控一',
      gripFactor: 1.14,
      leverRatio: 1.0,
      escapeResist: 0.84,
      effectText: '双手紧抱脚踝与跟腱远端，力臂最长、最省力。',
    },
    {
      id: 'gable',
      name: 'S 扣 / 掌扣',
      gripFactor: 1.04,
      leverRatio: 0.90,
      escapeResist: 0.78,
      effectText: '贴胸抱死小腿形成稳固压迫，力臂略短于二控一。',
    },
  ],
  defaultGripId: 'two_on_one',
  defaultTightnessForSeal: 86,
  sealOverrides: { bendResist: 18 },
  escapeSafetyNote: '锁已经成型时不要硬滚硬抽，先拍垫。',
  escapeOpenDesc: '有支点缺口：对方可转膝离开你的髋部，迅速屈膝抽腿逃出。',
  escapeBlockedDesc: '髋顶、夹腿、抱踝三支点闭合：小腿无处躲藏，受力无法泄掉。',
  targetStructureLabel: '右膝后关节囊与韧带群',
  targetStructureDesc: '膝关节超伸时后侧关节囊与交叉韧带承受牵拉，痛感提醒应及时拍垫。',
  cameras: {
    iso: { position: { x: -2.35, y: 1.65, z: 2.28 }, target: { x: -0.10, y: 0.42, z: 0.30 } },
    front: { position: { x: -0.10, y: 1.02, z: 2.75 }, target: { x: -0.10, y: 0.45, z: 0.25 } },
    side: { position: { x: -2.65, y: 0.85, z: 0.30 }, target: { x: -0.10, y: 0.42, z: 0.30 } },
    top: { position: { x: -0.10, y: 2.95, z: 0.55 }, target: { x: -0.10, y: 0.28, z: 0.26 } },
    closeup: { position: { x: -1.16, y: 1.02, z: 1.12 }, target: { x: -0.12, y: 0.48, z: 0.42 } },
  },
  evaluate(values, enabledFulcrums, gripId, body) {
    const grip = this.grips.find((g) => g.id === gripId) ?? this.grips[0];
    const straight = values.straighten ?? 62;
    const hasHip = enabledFulcrums.has('hip_above_knee');
    return evaluatePainFirstJointLock({
      fulcrums: this.fulcrums,
      enabledFulcrums,
      keyFulcrumId: 'hip_above_knee',
      grip,
      body,
      tightness: values.tightness ?? 78,
      primaryDrive: straight,
      secondaryDrive: hasHip ? (values.hipPush ?? 56) : 0,
      resist: values.bendResist ?? 22,
      resistLeverage: 1 - (straight - 15) / 80,
      baseLever: 2.6,
      targetStructureLabel: this.targetStructureLabel,
      notes: {
        overLimit: '右膝后囊与韧带示意受力已超限，训练中应立刻拍垫松手！',
        keyGap: '缺少“髋顶膝盖上方”，膝盖无支点，对方能转膝抽腿逃出。',
        looseGap: '抱踝与夹腿偏松，对方有机会屈膝把脚收回去。',
        otherGap: '双腿夹紧或抱踝未闭合，仍有转腿卸力余量。',
        noThreat: '右腿仍较弯曲，腘绳肌处于强势保护区间。',
        forming: '三支点闭合！继续微收抱踝或轻顶髋部即可完成。',
      },
    });
  },
  computeDualPose(values, enabledFulcrums, _mech, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const straight = (values.straighten ?? 62) / 100;
    const bend = (values.bendResist ?? 22) / 100;
    const hasHip = enabledFulcrums.has('hip_above_knee');
    const kneeFlexR = Math.max(-10, lerp(78, -10, straight) + bend * 28 * (1 - straight * 0.85));

    const defender = {
      pose: createBasePose({
        pelvisTilt: 0,
        spineFlex: 6,
        neckFlex: 12,
        shoulderFlexR: 32,
        shoulderAbductR: -22,
        elbowFlexR: 76,
        shoulderFlexL: 34,
        shoulderAbductL: 24,
        elbowFlexL: 78,
        hipFlexR: hasHip ? 90 : 76,
        hipAbductR: -6,
        kneeFlexR,
        ankleFlexR: -18,
        hipFlexL: 52,
        hipAbductL: 22,
        kneeFlexL: 86,
      }),
      offset: { x: 0, y: 0, z: 0 },
      groundMode: 'mat' as const,
    };

    const atkZ = defEnv.thighLen * 0.55 + atkEnv.pelvisHalfDepth + (hasHip ? 0.22 : 0.62);
    const attacker = {
      pose: createBasePose({
        pelvisTilt: 72,
        pelvisTurn: 180,
        spineFlex: 12,
        hipFlexR: 82,
        hipAbductR: -20,
        kneeFlexR: 86,
        hipFlexL: 82,
        hipAbductL: 20,
        kneeFlexL: 86,
      }),
      offset: { x: -defEnv.pelvisHalfWidth * 0.6, y: 0, z: atkZ },
      groundMode: 'mat' as const,
    };

    return { defender, attacker };
  },
  applyPostPoseIK(defender, attacker, _values, enabledFulcrums, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const defLm = defender.getLandmarks();
    const hasClamp = enabledFulcrums.has('leg_clamp');
    const hasHug = enabledFulcrums.has('ankle_hug');

    // 施技者双腿夹在受技者右大腿两侧防抽腿（pelvisTurn 180: R=+X, L=-X）
    const clampSpread = hasClamp ? defEnv.thighRadius + 0.04 : defEnv.thighRadius + 0.28;
    solveLimbIK(
      attacker,
      'legR',
      new THREE.Vector3(defLm.hipR.x + clampSpread, 0.14, defLm.hipR.z + 0.06),
      new THREE.Vector3(defLm.hipR.x + clampSpread + 0.12, defLm.hipR.y + 0.28, defLm.hipR.z + 0.18),
      128,
    );
    solveLimbIK(
      attacker,
      'legL',
      new THREE.Vector3(defLm.hipR.x - clampSpread, 0.14, defLm.hipR.z + 0.06),
      new THREE.Vector3(defLm.hipR.x - clampSpread - 0.12, defLm.hipR.y + 0.28, defLm.hipR.z + 0.18),
      128,
    );

    // 先将腿部 IK 完成后的施技者落回垫面 y=0.002，再解双臂抱踝 IK
    const minY = attacker.getMinGroundY();
    if (Number.isFinite(minY)) attacker.translateWorld(0, 0.002 - minY, 0);

    const atkLmG = attacker.getLandmarks();
    // 双臂紧抱受技者右脚踝远端（R=+X, L=-X）
    if (hasHug) {
      solveLimbIK(
        attacker,
        'armR',
        defLm.ankleR.clone().add(new THREE.Vector3(0.04, -0.02, 0.0)),
        new THREE.Vector3(defLm.ankleR.x + 0.28, defLm.ankleR.y + 0.02, atkLmG.chest.z),
      );
      solveLimbIK(
        attacker,
        'armL',
        defLm.ankleR.clone().add(new THREE.Vector3(-0.04, 0.02, 0.0)),
        new THREE.Vector3(defLm.ankleR.x - 0.28, defLm.ankleR.y + 0.02, atkLmG.chest.z),
      );
    } else {
      solveLimbIK(
        attacker,
        'armR',
        atkLmG.chest.clone().add(new THREE.Vector3(0.14, -0.10, -0.14)),
        new THREE.Vector3(atkLmG.shoulderR.x + 0.24, atkLmG.chest.y, atkLmG.shoulderR.z),
      );
      solveLimbIK(
        attacker,
        'armL',
        atkLmG.chest.clone().add(new THREE.Vector3(-0.14, -0.10, -0.14)),
        new THREE.Vector3(atkLmG.shoulderL.x - 0.24, atkLmG.chest.y, atkLmG.shoulderL.z),
      );
    }
  },
  activeLimbs: { defender: ['legR'], attacker: ['armR', 'armL', 'legR', 'legL'], intensity: 0.76 },
  computeForceArrows(defender, _attacker, values, enabledFulcrums) {
    const defLm = defender.getLandmarks();
    const straight = clamp((values.straighten ?? 62) / 100, 0, 1);
    const hipPush = clamp((values.hipPush ?? 56) / 100, 0, 1);
    const arrows = [
      { origin: { x: defLm.ankleR.x, y: defLm.ankleR.y, z: defLm.ankleR.z }, dir: { x: 0, y: -0.92, z: 0.38 }, length: 0.22 + straight * 0.20, colorHex: 0xef4444 },
    ];
    if (enabledFulcrums.has('hip_above_knee')) {
      arrows.push({ origin: { x: defLm.kneeR.x, y: defLm.kneeR.y - 0.04, z: defLm.kneeR.z - 0.06 }, dir: { x: 0, y: 0.94, z: -0.34 }, length: 0.18 + hipPush * 0.18, colorHex: 0x38bdf8 });
    }
    return arrows;
  },
  computePadLayout(defLm, _atkLm, sv) {
    const tight = (sv.tightness ?? 78) / 100;
    return [
      {
        id: 'hip_above_knee',
        label: '髋顶膝上',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.16, y: 0.09, z: 0.14 },
        position: { x: defLm.kneeR.x, y: defLm.kneeR.y - 0.04, z: defLm.kneeR.z - 0.14 },
      },
      {
        id: 'leg_clamp',
        label: '夹腿',
        colorHex: 0x0284c7,
        labelBg: '#0369a1',
        size: { x: 0.075, y: 0.12, z: 0.13 },
        position: {
          x: defLm.hipR.x + (defLm.kneeR.x - defLm.hipR.x) * 0.52,
          y: defLm.hipR.y + (defLm.kneeR.y - defLm.hipR.y) * 0.52,
          z: defLm.hipR.z + (defLm.kneeR.z - defLm.hipR.z) * 0.52,
        },
        pairSpreadX: 0.175 - tight * 0.04,
      },
      {
        id: 'ankle_hug',
        label: '抱踝控跟',
        colorHex: 0x4338ca,
        labelBg: '#312e81',
        size: { x: 0.18, y: 0.10, z: 0.12 },
        position: { x: defLm.ankleR.x, y: defLm.ankleR.y, z: defLm.ankleR.z + 0.10 },
      },
    ];
  },
  escapeArrowAnchor(defLm) {
    return { x: defLm.ankleR.x - 0.06, y: defLm.ankleR.y + 0.08, z: defLm.ankleR.z };
  },
  computeEscapeFrame(t, baseValues, canEscape): EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      const wob = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return { sliderOverrides: {}, poseOverlay: { hipTwistR: wob * 4 }, escaped: false };
    }
    return {
      sliderOverrides: {
        straighten: lerp(baseValues.straighten ?? 62, 14, ease),
        hipPush: lerp(baseValues.hipPush ?? 56, 10, ease),
        bendResist: lerp(baseValues.bendResist ?? 22, 92, ease),
      },
      poseOverlay: { hipTwistR: lerp(0, 32, ease), kneeFlexR: lerp(12, 98, ease) },
      escaped: true,
    };
  },
};
