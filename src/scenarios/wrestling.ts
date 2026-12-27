import * as THREE from 'three';
import { getBodyEnvelope } from '../body/Mannequin';
import { solveLimbIK, solveLimbToAnchor, solveTwoBoneIK } from '../model/ik';
import { createBasePose, lerp } from '../model/kinematics';
import { clamp, evaluateControlMechanics } from '../model/mechanics';
import type { EscapeFrameResult, ScenarioConfig } from '../model/types';

export const doubleLegScenario: ScenarioConfig = {
  id: 'double_leg',
  category: 'wrestling',
  phaseBadge: '摔',
  name: '下潜抱腿摔',
  shortLabel: '摔·下潜抱腿',
  subtitle: '站立摔跤起点：降步下潜 · 头贴外侧肋部 · 双手从外侧兜膝窝 vs 下压防摔 (Sprawl)',
  metricMode: 'wrestling',
  collisionMode: 'standing',
  targetAnatomy: 'core_hip',
  defaultShowAttacker: true,
  transitions: [
    { targetId: 'side_control_pin', label: '侧控压制' },
    { targetId: 'mount_pin', label: '骑乘压制' },
    { targetId: 'inside_heel_hook', label: '内侧足跟勾' },
  ],
  sliders: [
    {
      id: 'penetration',
      label: '下潜切入深度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 74,
      unit: '%',
      leftHint: '距离过远',
      rightHint: '深入双腿间',
      description: '前脚扎进对方双脚连线内侧，肩膀顶到髋腹外侧才能撬动重心。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'posture',
      label: '挺胸抬头姿态',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 78,
      unit: '%',
      leftHint: '低头塌腰',
      rightHint: '头贴肋挺背',
      description: '低头塌腰容易被断头台或下压压扁；抬头挺胸才能把腿力顶进对方重心。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'tightness',
      label: '抱膝收紧与切角',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 76,
      unit: '%',
      leftHint: '直撞松手',
      rightHint: '抱紧横切',
      description: '双手从外侧扣死膝窝往自己拉，同时向斜后切角推肩。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'sprawlResist',
      label: '对方下压防摔',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 28,
      unit: '%',
      leftHint: '直立放松',
      rightHint: '全力后抛沉髋',
      description: '对方甩腿后撤压肩（Sprawl）；切入不深或头低时最容易被防住。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
  ],
  fulcrums: [
    {
      id: 'lead_step',
      name: '前脚深入底面',
      shortTag: '深步 40',
      weight: 40,
      defaultEnabled: true,
      description: '核心支点：没抢到深步，只能伸手捞腿，会被一脚踢退。',
    },
    {
      id: 'head_ribs',
      name: '头耳贴肋顶压',
      shortTag: '顶肋 30',
      weight: 30,
      defaultEnabled: true,
      description: '耳朵紧贴对方外侧肋骨作为顶推轴，防被断头台顺势夹颈。',
    },
    {
      id: 'knee_cup',
      name: '双手扣死膝窝',
      shortTag: '扣膝 30',
      weight: 30,
      defaultEnabled: true,
      description: '双手从大腿外侧绕到膝窝后侧锁住，防对方后抽腿。',
    },
  ],
  grips: [
    {
      id: 'gable',
      name: 'S 扣 / 掌扣',
      gripFactor: 1.12,
      leverRatio: 1.0,
      escapeResist: 0.84,
      effectText: '抱紧双膝后侧扣合掌扣，防止对方甩腿拉断把位。',
    },
    {
      id: 'two_on_one',
      name: '双手兜膝窝',
      gripFactor: 1.06,
      leverRatio: 0.94,
      escapeResist: 0.78,
      effectText: '经典双手分兜两侧膝窝往怀里拽，切角转倒最灵活。',
    },
    {
      id: 'c_clamp',
      name: '单手捞腿',
      gripFactor: 0.68,
      leverRatio: 0.76,
      escapeResist: 0.42,
      effectText: '单手抓腿缺乏夹角力偶，对方后撤即可轻松摆脱。',
    },
  ],
  defaultGripId: 'gable',
  defaultTightnessForSeal: 86,
  sealOverrides: { penetration: 84, posture: 85, sprawlResist: 20 },
  escapeSafetyNote: '站立练习摔投前先确认垫面安全与受身（倒地护头拍垫）。',
  escapeOpenDesc: '有支点缺口或切入不够深：对方可后抛双腿压扁（Sprawl）成功防摔。',
  escapeBlockedDesc: '深步、顶肋、扣膝三支点闭合：对方双脚被封死，很难靠后甩腿挣脱。',
  targetStructureLabel: '受技者骨盆支撑线与核心重心',
  targetStructureDesc: '高亮条显示骨盆与前腰核心在被横推切角时的失衡负荷。',
  cameras: {
    iso: { position: { x: -2.50, y: 1.62, z: 2.28 }, target: { x: -0.06, y: 0.72, z: 0.05 } },
    front: { position: { x: -0.05, y: 1.18, z: 3.15 }, target: { x: 0.0, y: 0.74, z: 0.05 } },
    side: { position: { x: -2.95, y: 1.05, z: 0.05 }, target: { x: -0.06, y: 0.72, z: 0.05 } },
    top: { position: { x: 0.0, y: 3.35, z: 0.45 }, target: { x: 0.0, y: 0.65, z: 0.0 } },
    closeup: { position: { x: -1.42, y: 0.96, z: 1.12 }, target: { x: -0.08, y: 0.64, z: 0.08 } },
  },
  evaluate(values, enabledFulcrums, gripId, body) {
    const grip = this.grips.find((g) => g.id === gripId) ?? this.grips[0];
    return evaluateControlMechanics({
      fulcrums: this.fulcrums,
      enabledFulcrums,
      keyFulcrumId: 'lead_step',
      grip,
      body,
      driveA: values.penetration ?? 74,
      driveB: values.posture ?? 78,
      tightness: values.tightness ?? 76,
      resist: values.sprawlResist ?? 28,
      targetStructureLabel: this.targetStructureLabel,
      mode: 'wrestling',
      notes: {
        keyGap: '缺少“前脚深入底面”，下潜距离过远，对方后甩腿就能防摔。',
        otherGap: '顶肋或扣膝未封紧，对方有空间插手推脸或抽出后腿。',
        looseGap: '抱膝切角偏松，余量太大，对方能硬顶重心逃开。',
        noThreat: '尚未形成有效破衡，继续降重心扎深并抬头顶肋。',
        forming: '深步、顶肋、扣膝已闭合，向侧后切角推肩即可完成摔倒并顺势进侧控！',
      },
    });
  },
  computeDualPose(values, enabledFulcrums, _mech, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const pen = clamp((values.penetration ?? 74) / 100, 0, 1);
    const pos = clamp((values.posture ?? 78) / 100, 0, 1);
    const tight = clamp((values.tightness ?? 76) / 100, 0, 1);
    const sprawl = clamp((values.sprawlResist ?? 28) / 100, 0, 1);
    const hasStep = enabledFulcrums.has('lead_step');
    const hasHead = enabledFulcrums.has('head_ribs');
    const hasCup = enabledFulcrums.has('knee_cup');

    // 连续驱动力：三支点闭合 + 切入深度 + 抱膝收紧，真实把受技者向侧后掀翻
    const drive =
      pen * (hasStep ? 1.0 : 0.30) * (hasCup ? 1.0 : 0.40) * (0.40 + 0.60 * tight) * (1 - sprawl * 0.72);
    const sprawlShift = sprawl * (hasStep ? 0.10 : 0.34);

    const defender = {
      pose: createBasePose({
        pelvisTilt: 94 - 28 * drive + sprawl * 22,
        pelvisTurn: tight * 16,
        pelvisSide: 22 * drive,
        spineFlex: 14 + sprawl * 24 + 8 * drive,
        neckFlex: 12,
        shoulderFlexR: 52,
        shoulderAbductR: -22,
        elbowFlexR: 58,
        shoulderFlexL: 52,
        shoulderAbductL: 22,
        elbowFlexL: 58,
        hipFlexR: 38 + sprawl * 22 + 10 * drive,
        hipAbductR: lerp(-26, -16, hasCup ? drive : 0),
        kneeFlexR: 44 + sprawl * 16 + 10 * drive,
        ankleFlexR: -12,
        hipFlexL: 42 + sprawl * 26 + 8 * drive,
        hipAbductL: lerp(26, 16, hasCup ? drive : 0),
        kneeFlexL: 48 + sprawl * 14 + 8 * drive,
        ankleFlexL: -16,
      }),
      offset: {
        x: 0.26 * drive,
        y: 0,
        z: -0.22 - sprawlShift - 0.14 * drive,
      },
      groundMode: 'mat' as const,
    };

    // 施技者在受技者右侧外缘（-X），随支点开关真实拉近/远离
    const headSideOffset = hasHead
      ? -(defEnv.pelvisHalfWidth + atkEnv.headRadius * 0.72 + 0.04)
      : -(defEnv.pelvisHalfWidth + atkEnv.headRadius * 1.65 + 0.24);
    const minBodyGap = defEnv.pelvisHalfDepth + atkEnv.chestHalfDepth + 0.14;
    const shootZ =
      lerp(minBodyGap + 0.44, minBodyGap + 0.08, pen * (hasStep ? 1 : 0.35)) + (hasStep ? 0 : 0.36);

    const attacker = {
      pose: createBasePose({
        pelvisTilt: 142 + lerp(10, 0, pos),
        pelvisTurn: 180 - tight * 8,
        spineFlex: lerp(20, 8, pos),
        neckFlex: hasHead ? -lerp(12, 26, pos) : 14,
        shoulderFlexR: 56,
        shoulderAbductR: -24,
        elbowFlexR: 72,
        shoulderFlexL: 56,
        shoulderAbductL: 24,
        elbowFlexL: 72,
        hipFlexR: 108,
        hipAbductR: -16,
        kneeFlexR: 126,
        ankleFlexR: -30,
        hipFlexL: 86,
        hipAbductL: 22,
        kneeFlexL: 98,
        ankleFlexL: -24,
      }),
      offset: { x: headSideOffset + 0.14 * drive, y: 0, z: -0.22 + shootZ - 0.10 * drive },
      groundMode: 'mat' as const,
    };

    return { defender, attacker };
  },
  applyPostPoseIK(defender, attacker, values, enabledFulcrums, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const hasStep = enabledFulcrums.has('lead_step');
    const hasHead = enabledFulcrums.has('head_ribs');
    const hasCup = enabledFulcrums.has('knee_cup');
    const pen = clamp((values.penetration ?? 74) / 100, 0, 1);
    const sprawl = clamp((values.sprawlResist ?? 28) / 100, 0, 1);

    const solveLegsAndGround = () => {
      const defLm0 = defender.getLandmarks();
      const defMidFootX = (defLm0.ankleR.x + defLm0.ankleL.x) * 0.5;
      const defMidFootZ = (defLm0.ankleR.z + defLm0.ankleL.z) * 0.5;
      const atkLm0 = attacker.getLandmarks();

      // 前脚 legR（pelvisTurn=180 下位于 +X）：开启时精准切入对手双脚中心通道后方，避开 thighR
      const leadTarget = hasStep
        ? new THREE.Vector3(defMidFootX + 0.16, 0.065, defMidFootZ - 0.14 - pen * 0.10)
        : new THREE.Vector3(defMidFootX - 0.10, 0.065, defMidFootZ + 0.32);
      const leadPole = hasStep
        ? new THREE.Vector3(defMidFootX + 0.16, 0.16, defMidFootZ - 0.36)
        : new THREE.Vector3(defMidFootX - 0.08, 0.24, defMidFootZ + 0.10);

      solveTwoBoneIK(attacker, 'legR', leadTarget, leadPole, { maxFlexDeg: 128 });
      solveTwoBoneIK(
        attacker,
        'legL',
        new THREE.Vector3(atkLm0.hipL.x - 0.24, 0.065, atkLm0.pelvis.z + 0.30),
        new THREE.Vector3(atkLm0.hipL.x - 0.28, 0.42, atkLm0.pelvis.z - 0.10),
        { maxFlexDeg: 120 },
      );
      const minY = attacker.getMinGroundY();
      if (Number.isFinite(minY)) attacker.translateWorld(0, 0.002 - minY, 0);
    };

    solveLegsAndGround();

    // 头耳贴肋顶压：开启时将头部水平贴靠 defender.rightRibs；关闭时拉远脱离
    const defRibs = defender.getAnchorWorldPosition('rightRibs');
    const atkHead = attacker.getLandmarks().head;
    if (hasHead) {
      const targetHead = defRibs.clone().add(new THREE.Vector3(-atkEnv.headRadius * 0.96, 0.02, 0.02));
      const dx = clamp(targetHead.x - atkHead.x, -0.32, 0.32);
      const dz = clamp(targetHead.z - atkHead.z, -0.32, 0.32);
      attacker.translateWorld(dx, 0, dz);
      solveLegsAndGround();
    } else if (atkHead.distanceTo(defRibs) < 0.26) {
      attacker.translateWorld(-0.22, 0, 0.08);
      solveLegsAndGround();
    }

    const defLm = defender.getLandmarks();
    const atkLmG = attacker.getLandmarks();

    // 双手兜膝窝：严格使用 solveLimbToAnchor 吸附至 rightKneePit / leftKneePit
    if (hasCup) {
      solveLimbToAnchor(
        attacker,
        'armL',
        defender,
        'rightKneePit',
        new THREE.Vector3(defLm.kneeR.x - defEnv.thighRadius - 0.44, defLm.kneeR.y + 0.04, atkLmG.shoulderL.z),
        new THREE.Vector3(0, 0, 0),
      );
      solveLimbToAnchor(
        attacker,
        'armR',
        defender,
        'leftKneePit',
        new THREE.Vector3(defLm.kneeL.x + defEnv.thighRadius + 0.44, defLm.kneeL.y + 0.04, atkLmG.shoulderR.z),
        new THREE.Vector3(0, 0, 0),
      );
    } else {
      solveTwoBoneIK(
        attacker,
        'armL',
        atkLmG.chest.clone().add(new THREE.Vector3(-0.20, -0.14, -0.18)),
        new THREE.Vector3(atkLmG.shoulderL.x - 0.32, atkLmG.shoulderL.y, atkLmG.shoulderL.z),
      );
      solveTwoBoneIK(
        attacker,
        'armR',
        atkLmG.chest.clone().add(new THREE.Vector3(0.20, -0.14, -0.18)),
        new THREE.Vector3(atkLmG.shoulderR.x + 0.32, atkLmG.shoulderR.y, atkLmG.shoulderR.z),
      );
    }

    // 受技者双手压向施技者肩背形成防摔框架
    const atkLm2 = attacker.getLandmarks();
    const defFrameY = lerp(atkLm2.shoulderR.y + atkEnv.upperArmRadius + 0.04, atkLm2.chest.y + 0.12, sprawl);
    solveTwoBoneIK(
      defender,
      'armR',
      new THREE.Vector3(atkLm2.shoulderL.x, defFrameY, atkLm2.shoulderL.z),
      new THREE.Vector3(defLm.shoulderR.x - 0.42, defLm.shoulderR.y + 0.06, defLm.shoulderR.z + 0.12),
    );
    solveTwoBoneIK(
      defender,
      'armL',
      new THREE.Vector3(atkLm2.shoulderR.x, defFrameY, atkLm2.shoulderR.z),
      new THREE.Vector3(defLm.shoulderL.x + 0.42, defLm.shoulderL.y + 0.06, defLm.shoulderL.z + 0.12),
    );
  },
  activeLimbs: { defender: ['legR', 'legL'], attacker: ['armR', 'armL', 'torso'], intensity: 0.68 },
  computeForceArrows(defender, _attacker, values, enabledFulcrums) {
    const pen = clamp((values.penetration ?? 74) / 100, 0, 1);
    const rk = defender.getAnchorWorldPosition('rightKneePit');
    const lk = defender.getAnchorWorldPosition('leftKneePit');
    const ribs = defender.getAnchorWorldPosition('rightRibs');
    const arrows = [];
    if (enabledFulcrums.has('knee_cup')) {
      arrows.push(
        { origin: { x: rk.x, y: rk.y, z: rk.z }, dir: { x: 0, y: 0.1, z: 1 }, length: 0.22 + pen * 0.18, colorHex: 0x38bdf8 },
        { origin: { x: lk.x, y: lk.y, z: lk.z }, dir: { x: 0, y: 0.1, z: 1 }, length: 0.22 + pen * 0.18, colorHex: 0x38bdf8 },
      );
    }
    if (enabledFulcrums.has('head_ribs')) {
      arrows.push({ origin: { x: ribs.x, y: ribs.y, z: ribs.z }, dir: { x: 0.68, y: -0.05, z: -0.73 }, length: 0.24 + pen * 0.16, colorHex: 0xf59e0b });
    }
    return arrows;
  },
  computePadLayout(defLm, _atkLm, sv) {
    const tight = (sv.tightness ?? 76) / 100;
    return [
      {
        id: 'lead_step',
        label: '前脚深步',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.22, y: 0.08, z: 0.16 },
        position: { x: defLm.pelvis.x, y: 0.06, z: defLm.pelvis.z + 0.18 },
      },
      {
        id: 'head_ribs',
        label: '头耳顶肋',
        colorHex: 0x4338ca,
        labelBg: '#312e81',
        size: { x: 0.14, y: 0.16, z: 0.14 },
        position: { x: defLm.chest.x - 0.22, y: defLm.chest.y, z: defLm.chest.z + 0.08 },
      },
      {
        id: 'knee_cup',
        label: '扣膝',
        colorHex: 0x0284c7,
        labelBg: '#0369a1',
        size: { x: 0.08, y: 0.12, z: 0.15 },
        position: { x: defLm.pelvis.x, y: (defLm.kneeR.y + defLm.kneeL.y) * 0.5, z: (defLm.kneeR.z + defLm.kneeL.z) * 0.5 - 0.02 },
        pairSpreadX: 0.22 - tight * 0.05,
      },
    ];
  },
  escapeArrowAnchor(defLm) {
    return { x: defLm.pelvis.x + 0.28, y: defLm.pelvis.y + 0.06, z: defLm.pelvis.z };
  },
  computeEscapeFrame(t, baseValues, canEscape): EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      const wob = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return {
        sliderOverrides: {},
        poseOverlay: { pelvisTurn: wob * 4, spineFlex: 18 + Math.abs(wob) * 4 },
        escaped: false,
      };
    }
    return {
      sliderOverrides: {
        penetration: lerp(baseValues.penetration ?? 74, 22, ease),
        sprawlResist: lerp(baseValues.sprawlResist ?? 28, 94, ease),
        tightness: lerp(baseValues.tightness ?? 76, 18, ease),
      },
      poseOverlay: { pelvisTilt: lerp(96, 128, ease), hipFlexL: lerp(44, -12, ease) },
      defenderOffsetDelta: { z: -0.42 * ease },
      escaped: true,
    };
  },
};

export const snapdownBodylockScenario: ScenarioConfig = {
  id: 'snapdown_bodylock',
  category: 'wrestling',
  phaseBadge: '摔',
  name: '拉头抱腰摔',
  shortLabel: '摔·拉头抱腰',
  subtitle: '站立抱缠（Clinch）：破颈姿 + 腋下钩贴髋 + 绕步转角别腿',
  metricMode: 'wrestling',
  collisionMode: 'standing',
  targetAnatomy: 'core_hip',
  defaultShowAttacker: true,
  transitions: [
    { targetId: 'rnc', label: '拿背裸绞' },
    { targetId: 'side_control_pin', label: '侧控压制' },
    { targetId: 'kimura', label: '木村锁' },
  ],
  sliders: [
    {
      id: 'snapForce',
      label: '拉头破姿力度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 74,
      unit: '%',
      leftHint: '对手挺直',
      rightHint: '头部拉低于髋',
      description: '利用颈部杠杆下压破坏对方脊柱直立姿态，迫使其低头撑垫或抬起重心。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'underhookDrive',
      label: '腋下切入与贴髋',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 76,
      unit: '%',
      leftHint: '空隙很大',
      rightHint: '胸髋贴死',
      description: '按双方体型贴紧外侧安全间距发力，不让对方架肘顶开。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'tightness',
      label: '绕步转角别腿',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 72,
      unit: '%',
      leftHint: '原地站死',
      rightHint: '绕步切角',
      description: '边拉边向受技者侧后绕步切角，把对方重心带离两脚支撑面。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
    {
      id: 'frameResist',
      label: '对方挺颈架肘抵抗',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 26,
      unit: '%',
      leftHint: '放松顺势',
      rightHint: '全力挺颈架臂',
      description: '对方抬头挺背并在胸前架起前臂防抱腰。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
  ],
  fulcrums: [
    {
      id: 'underhook_anchor',
      name: '深插腋下钩',
      shortTag: '腋钩 40',
      weight: 40,
      defaultEnabled: true,
      description: '核心支点：抢到深腋下钩才能抬高肩侧、贴近对方躯干绕背。',
    },
    {
      id: 'collar_tie',
      name: '扣颈压头点',
      shortTag: '扣颈 35',
      weight: 35,
      defaultEnabled: true,
      description: '扣住后枕部下压破姿，移除后对方可轻松抬头挺胸。',
    },
    {
      id: 'hip_trip',
      name: '贴髋别腿封步',
      shortTag: '贴髋 25',
      weight: 25,
      defaultEnabled: true,
      description: '用自己髋部与外脚封住对方后撤路线，形成跌落力偶。',
    },
  ],
  grips: [
    {
      id: 'gable',
      name: 'S 扣 / 掌扣',
      gripFactor: 1.12,
      leverRatio: 1.0,
      escapeResist: 0.85,
      effectText: '双手在对方后腰扣紧掌扣，防被转髋挤断抱缠。',
    },
    {
      id: 'two_on_one',
      name: '二控一',
      gripFactor: 0.98,
      leverRatio: 0.92,
      escapeResist: 0.72,
      effectText: '先控制对方单臂再切入背后，适合拉头接拿背。',
    },
    {
      id: 'c_clamp',
      name: '单手搭颈',
      gripFactor: 0.70,
      leverRatio: 0.78,
      escapeResist: 0.44,
      effectText: '仅搭颈缺乏腋下闭合，对方抬肘即可挣开。',
    },
  ],
  defaultGripId: 'gable',
  defaultTightnessForSeal: 86,
  sealOverrides: { snapForce: 84, underhookDrive: 84, frameResist: 20 },
  escapeSafetyNote: '站立抱缠模拟时切勿猛拽对方颈椎，先练角度与破姿节奏。',
  escapeOpenDesc: '有缺口时，对方能挺颈抬头架出前臂框（Frame），一步后撤脱出抱缠。',
  escapeBlockedDesc: '腋钩、扣颈、贴髋闭合：对方脊柱被拉弯且后脚受阻，随时可绕背或绊倒。',
  targetStructureLabel: '受技者颈胸曲度与双髋旋转轴',
  targetStructureDesc: '拉头破坏颈胸中立线后，腋下钩叠加绕步即可轻松带动整个骨盆失衡。',
  cameras: {
    iso: { position: { x: -2.42, y: 1.65, z: 2.15 }, target: { x: 0.0, y: 0.86, z: 0.0 } },
    front: { position: { x: 0.0, y: 1.25, z: 3.05 }, target: { x: 0.0, y: 0.88, z: 0.0 } },
    side: { position: { x: -2.85, y: 1.15, z: 0.0 }, target: { x: 0.0, y: 0.86, z: 0.0 } },
    top: { position: { x: 0.0, y: 3.30, z: 0.40 }, target: { x: 0.0, y: 0.75, z: 0.0 } },
    closeup: { position: { x: -1.32, y: 1.25, z: 1.15 }, target: { x: 0.0, y: 1.00, z: 0.0 } },
  },
  evaluate(values, enabledFulcrums, gripId, body) {
    const grip = this.grips.find((g) => g.id === gripId) ?? this.grips[0];
    return evaluateControlMechanics({
      fulcrums: this.fulcrums,
      enabledFulcrums,
      keyFulcrumId: 'underhook_anchor',
      grip,
      body,
      driveA: values.snapForce ?? 74,
      driveB: values.underhookDrive ?? 76,
      tightness: values.tightness ?? 72,
      resist: values.frameResist ?? 26,
      targetStructureLabel: this.targetStructureLabel,
      mode: 'wrestling',
      notes: {
        keyGap: '缺少“深插腋下钩”，没能锁住对方躯干，很容易被对方反挤退开。',
        otherGap: '扣颈或贴髋别腿未封住，对方可以抬头或后退稳住重心。',
        looseGap: '绕步切角余量太大，难以形成旋转失衡。',
        noThreat: '站立姿态仍稳，先通过拉头压颈把对方重心拉向前方。',
        forming: '抱缠已闭合！继续绕步切角即可转进侧控压制或顺势拿背裸绞。',
      },
    });
  },
  computeDualPose(values, enabledFulcrums, _mech, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const snap = clamp((values.snapForce ?? 74) / 100, 0, 1);
    const under = clamp((values.underhookDrive ?? 76) / 100, 0, 1);
    const tight = clamp((values.tightness ?? 72) / 100, 0, 1);
    const res = clamp((values.frameResist ?? 26) / 100, 0, 1);
    const hasHook = enabledFulcrums.has('underhook_anchor');
    const hasTie = enabledFulcrums.has('collar_tie');

    const bend = snap * (hasTie ? 26 : 10) - res * 14;
    // 按双方胸廓包络厚度动态保持安全间距，绝不把头肩融进对方胸口！
    const minClinchZ = defEnv.chestHalfDepth + atkEnv.chestHalfDepth + 0.14;
    const sep = lerp(minClinchZ + 0.22, minClinchZ + 0.02, under * (hasHook ? 1 : 0.45));

    const defender = {
      pose: createBasePose({
        pelvisTilt: 90 + Math.max(0, bend) * 0.4,
        pelvisTurn: -tight * 16,
        spineFlex: Math.max(0, bend),
        neckFlex: hasTie ? snap * 22 : 0,
        shoulderFlexR: 54,
        shoulderAbductR: -28,
        elbowFlexR: 72,
        shoulderFlexL: 58,
        shoulderAbductL: 28,
        elbowFlexL: 78,
        hipFlexR: 20,
        hipAbductR: -14,
        kneeFlexR: 26,
        hipFlexL: 26,
        hipAbductL: 14,
        kneeFlexL: 30,
      }),
      offset: { x: 0, y: 0, z: -sep * 0.5 },
      groundMode: 'mat' as const,
    };

    const attacker = {
      pose: createBasePose({
        pelvisTilt: 92,
        pelvisTurn: 180 + tight * 16,
        spineFlex: 10,
        neckFlex: -6,
        shoulderFlexL: 62,
        shoulderAbductL: 20,
        elbowFlexL: 72,
        shoulderFlexR: 62,
        shoulderAbductR: -20,
        elbowFlexR: 72,
        hipFlexR: 24,
        hipAbductR: -14,
        kneeFlexR: 30,
        hipFlexL: 20,
        hipAbductL: 16,
        kneeFlexL: 26,
      }),
      offset: { x: -(defEnv.chestHalfWidth * 0.22) * tight, y: 0, z: sep * 0.5 },
      groundMode: 'mat' as const,
    };

    return { defender, attacker };
  },
  applyPostPoseIK(defender, attacker, _values, enabledFulcrums, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const defLm = defender.getLandmarks();
    const atkLm = attacker.getLandmarks();
    const hasHook = enabledFulcrums.has('underhook_anchor');
    const hasTie = enabledFulcrums.has('collar_tie');

    // 施技者左手扣住受技者后颈/枕骨，肘部绕外侧防穿胸
    const tieTarget = hasTie
      ? new THREE.Vector3(defLm.neck.x - 0.04, defLm.head.y + 0.02, defLm.neck.z - defEnv.headRadius * 0.55)
      : new THREE.Vector3(atkLm.shoulderL.x + 0.16, atkLm.chest.y + 0.04, atkLm.chest.z - 0.18);
    solveLimbIK(
      attacker,
      'armL',
      tieTarget,
      new THREE.Vector3(atkLm.shoulderL.x - 0.42, atkLm.shoulderL.y + 0.08, atkLm.shoulderL.z - 0.08),
    );

    // 施技者右手深插腋下环抱对方后腰
    const hookTarget = hasHook
      ? new THREE.Vector3(defLm.chest.x + defEnv.chestHalfWidth * 0.65, defLm.chest.y - 0.08, defLm.chest.z - defEnv.chestHalfDepth - 0.04)
      : new THREE.Vector3(atkLm.shoulderR.x - 0.16, atkLm.chest.y - 0.12, atkLm.chest.z - 0.16);
    solveLimbIK(
      attacker,
      'armR',
      hookTarget,
      new THREE.Vector3(defLm.shoulderL.x + defEnv.chestHalfWidth + 0.34, defLm.chest.y - 0.08, atkLm.shoulderR.z),
    );

    // 受技者双手架在施技者双肩前方防抱紧
    solveLimbIK(
      defender,
      'armR',
      new THREE.Vector3(atkLm.shoulderL.x, atkLm.shoulderL.y - 0.04, atkLm.shoulderL.z - 0.04),
      new THREE.Vector3(defLm.shoulderR.x - 0.42, defLm.shoulderR.y - 0.04, defLm.shoulderR.z + 0.10),
    );
    solveLimbIK(
      defender,
      'armL',
      new THREE.Vector3(atkLm.shoulderR.x, atkLm.shoulderR.y - 0.04, atkLm.shoulderR.z - 0.04),
      new THREE.Vector3(defLm.shoulderL.x + 0.42, defLm.shoulderL.y - 0.04, defLm.shoulderL.z + 0.10),
    );
  },
  activeLimbs: { defender: ['head', 'torso'], attacker: ['armL', 'armR', 'torso'], intensity: 0.68 },
  computeForceArrows(defender, _attacker, values, enabledFulcrums) {
    const snap = clamp((values.snapForce ?? 74) / 100, 0, 1);
    const under = clamp((values.underhookDrive ?? 76) / 100, 0, 1);
    const neckL = defender.getAnchorWorldPosition('neckLeft');
    const leftRibs = defender.getAnchorWorldPosition('leftRibs');
    const arrows = [];
    if (enabledFulcrums.has('collar_tie')) {
      arrows.push({ origin: { x: neckL.x, y: neckL.y + 0.06, z: neckL.z }, dir: { x: 0, y: -0.92, z: 0.38 }, length: 0.22 + snap * 0.22, colorHex: 0xef4444 });
    }
    if (enabledFulcrums.has('underhook_anchor')) {
      arrows.push({ origin: { x: leftRibs.x, y: leftRibs.y, z: leftRibs.z }, dir: { x: -0.35, y: 0.32, z: -0.88 }, length: 0.22 + under * 0.18, colorHex: 0x38bdf8 });
    }
    return arrows;
  },
  computePadLayout(defLm) {
    return [
      {
        id: 'underhook_anchor',
        label: '深腋下钩',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.14, y: 0.14, z: 0.14 },
        position: { x: defLm.shoulderL.x + 0.08, y: defLm.shoulderL.y - 0.10, z: defLm.chest.z + 0.10 },
      },
      {
        id: 'collar_tie',
        label: '扣颈压头',
        colorHex: 0x4338ca,
        labelBg: '#312e81',
        size: { x: 0.18, y: 0.09, z: 0.14 },
        position: { x: defLm.neck.x, y: defLm.head.y + 0.12, z: defLm.neck.z - 0.06 },
      },
      {
        id: 'hip_trip',
        label: '贴髋封步',
        colorHex: 0x0284c7,
        labelBg: '#0369a1',
        size: { x: 0.24, y: 0.10, z: 0.14 },
        position: { x: defLm.pelvis.x, y: defLm.pelvis.y, z: defLm.pelvis.z + 0.18 },
      },
    ];
  },
  escapeArrowAnchor(defLm) {
    return { x: defLm.chest.x + 0.30, y: defLm.chest.y + 0.12, z: defLm.chest.z };
  },
  computeEscapeFrame(t, baseValues, canEscape): EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      const wob = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return {
        sliderOverrides: {},
        poseOverlay: { neckFlex: 18 + wob * 4, spineFlex: 22 + wob * 3 },
        escaped: false,
      };
    }
    return {
      sliderOverrides: {
        snapForce: lerp(baseValues.snapForce ?? 74, 15, ease),
        underhookDrive: lerp(baseValues.underhookDrive ?? 76, 18, ease),
        frameResist: lerp(baseValues.frameResist ?? 26, 90, ease),
      },
      poseOverlay: { spineFlex: lerp(24, 0, ease), neckFlex: lerp(18, -10, ease) },
      defenderOffsetDelta: { z: -0.34 * ease },
      escaped: true,
    };
  },
};
