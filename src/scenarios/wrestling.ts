import { createBasePose, lerp } from '../model/kinematics';
import { evaluateControlMechanics } from '../model/mechanics';
import type { EscapeFrameResult, ScenarioConfig } from '../model/types';

export const doubleLegScenario: ScenarioConfig = {
  id: 'double_leg',
  category: 'wrestling',
  phaseBadge: '摔',
  name: '下潜抱腿摔',
  shortLabel: '摔·下潜抱腿',
  subtitle: '站立摔跤起点：降低重心切入前脚底面 · 切角摔倒 vs 下压防摔 (Sprawl)',
  metricMode: 'wrestling',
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
      description: '前脚扎进对方双脚连线内侧，肩膀顶到髋腹高度才能撬动重心。',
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
      description: '双手扣死膝窝往自己拉，同时向斜后切角推肩，绕开对方双腿支撑线。',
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
      description: '耳朵紧贴对方肋侧作为顶推轴，防被断头台顺势夹颈。',
    },
    {
      id: 'knee_cup',
      name: '双手扣死膝窝',
      shortTag: '扣膝 30',
      weight: 30,
      defaultEnabled: true,
      description: '锁住膝后防对方把腿抽走后甩。',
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
    iso: { position: { x: -2.45, y: 1.72, z: 2.38 }, target: { x: 0.0, y: 0.78, z: 0.0 } },
    front: { position: { x: -0.05, y: 1.25, z: 3.10 }, target: { x: 0.0, y: 0.80, z: 0.0 } },
    side: { position: { x: -2.95, y: 1.15, z: 0.0 }, target: { x: 0.0, y: 0.78, z: 0.0 } },
    top: { position: { x: 0.0, y: 3.35, z: 0.45 }, target: { x: 0.0, y: 0.65, z: 0.0 } },
    closeup: { position: { x: -1.35, y: 1.05, z: 1.15 }, target: { x: 0.0, y: 0.72, z: 0.0 } },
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
  computeDualPose(values, enabledFulcrums) {
    const pen = (values.penetration ?? 74) / 100;
    const pos = (values.posture ?? 78) / 100;
    const tight = (values.tightness ?? 76) / 100;
    const sprawl = (values.sprawlResist ?? 28) / 100;
    const hasStep = enabledFulcrums.has('lead_step');
    const hasHead = enabledFulcrums.has('head_ribs');
    const hasCup = enabledFulcrums.has('knee_cup');

    const leanBack = (pen * 0.6 + tight * 0.4) * (hasStep ? 14 : 6) - sprawl * 24;
    const sprawlShift = sprawl * (hasStep ? 0.08 : 0.34);

    // 受技者：较低运动站姿，双手前架抵挡在施技者肩部上方
    const defender = {
      pose: createBasePose({
        pelvisTilt: 98 - leanBack,
        pelvisTurn: tight * 10,
        spineFlex: 18 + sprawl * 22,
        neckFlex: 12,
        shoulderFlexR: 54 + sprawl * 14,
        shoulderAbductR: -20,
        shoulderTwistR: 42,
        elbowFlexR: 62,
        shoulderFlexL: 54 + sprawl * 14,
        shoulderAbductL: 20,
        shoulderTwistL: -42,
        elbowFlexL: 62,
        hipFlexR: 42 + sprawl * 20,
        hipAbductR: -14,
        kneeFlexR: 50 + sprawl * 16,
        ankleFlexR: -14,
        hipFlexL: 48 + sprawl * 22,
        hipAbductL: 16,
        kneeFlexL: 54 + sprawl * 16,
        ankleFlexL: -18,
      }),
      offset: { x: 0, y: 0, z: -0.22 - sprawlShift },
      groundMode: 'mat' as const,
    };

    const shootZ = lerp(0.84, 0.30, pen * (hasStep ? 1 : 0.50));
    const headPitch = lerp(34, 8, pos) + (hasHead ? 0 : 12);

    // 施技者（战术青绿）：标准低重心箭步跪潜，头贴对方右侧肋骨、双臂水平环抱双膝！
    const attacker = {
      pose: createBasePose({
        pelvisTilt: 118,
        pelvisTurn: 180,
        spineFlex: headPitch,
        neckFlex: -lerp(8, 28, pos),
        shoulderFlexR: hasCup ? 62 : 42,
        shoulderAbductR: -18,
        shoulderTwistR: hasCup ? 78 : 25,
        elbowFlexR: hasCup ? 92 : 40,
        shoulderFlexL: hasCup ? 62 : 42,
        shoulderAbductL: 18,
        shoulderTwistL: hasCup ? -78 : -25,
        elbowFlexL: hasCup ? 92 : 40,
        hipFlexR: 96,
        hipAbductR: -16,
        kneeFlexR: 118,
        ankleFlexR: -32,
        hipFlexL: 104,
        hipAbductL: 14,
        kneeFlexL: 96,
        ankleFlexL: -18,
      }),
      offset: { x: -0.10 * tight, y: 0, z: shootZ },
      groundMode: 'mat' as const,
    };

    return { defender, attacker };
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
        position: { x: defLm.chest.x - 0.20, y: defLm.chest.y, z: defLm.chest.z + 0.08 },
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
    return { x: defLm.pelvis.x + 0.24, y: defLm.pelvis.y + 0.06, z: defLm.pelvis.z };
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
        penetration: lerp(baseValues.penetration ?? 74, 24, ease),
        sprawlResist: lerp(baseValues.sprawlResist ?? 28, 92, ease),
        tightness: lerp(baseValues.tightness ?? 76, 20, ease),
      },
      poseOverlay: { pelvisTilt: lerp(90, 126, ease), hipFlexL: lerp(42, -16, ease) },
      defenderOffsetDelta: { z: -0.45 * ease },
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
      description: '没有贴紧髋部就没有摔投支点，贴越紧对方越难架肘顶开。',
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
    iso: { position: { x: -2.25, y: 1.72, z: 2.15 }, target: { x: 0.0, y: 0.88, z: 0.0 } },
    front: { position: { x: 0.0, y: 1.25, z: 2.90 }, target: { x: 0.0, y: 0.90, z: 0.0 } },
    side: { position: { x: -2.75, y: 1.18, z: 0.0 }, target: { x: 0.0, y: 0.88, z: 0.0 } },
    top: { position: { x: 0.0, y: 3.30, z: 0.40 }, target: { x: 0.0, y: 0.75, z: 0.0 } },
    closeup: { position: { x: -1.25, y: 1.28, z: 1.10 }, target: { x: 0.0, y: 1.02, z: 0.0 } },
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
  computeDualPose(values, enabledFulcrums) {
    const snap = (values.snapForce ?? 74) / 100;
    const under = (values.underhookDrive ?? 76) / 100;
    const tight = (values.tightness ?? 72) / 100;
    const res = (values.frameResist ?? 26) / 100;
    const hasHook = enabledFulcrums.has('underhook_anchor');
    const hasTie = enabledFulcrums.has('collar_tie');

    const bend = snap * (hasTie ? 34 : 14) - res * 18;
    const sep = lerp(0.56, 0.34, under * (hasHook ? 1 : 0.4));

    const defender = {
      pose: createBasePose({
        pelvisTilt: 90 + bend * 0.45,
        pelvisTurn: -tight * 18,
        spineFlex: Math.max(0, bend),
        neckFlex: hasTie ? snap * 26 : 0,
        shoulderFlexR: 54,
        shoulderAbductR: -28,
        elbowFlexR: 72,
        shoulderFlexL: 62,
        shoulderAbductL: 24,
        elbowFlexL: 78,
        hipFlexR: 18,
        hipAbductR: -12,
        kneeFlexR: 22,
        hipFlexL: 24,
        hipAbductL: 12,
        kneeFlexL: 26,
      }),
      offset: { x: 0, y: 0, z: -sep * 0.48 },
      groundMode: 'mat' as const,
    };

    const attacker = {
      pose: createBasePose({
        pelvisTilt: 92,
        pelvisTurn: 180 + tight * 18,
        spineFlex: 16,
        neckFlex: -8,
        shoulderFlexL: hasTie ? 94 : 44,
        shoulderAbductL: 18,
        shoulderTwistL: hasTie ? -62 : -15,
        elbowFlexL: hasTie ? 82 : 42,
        shoulderFlexR: hasHook ? 76 : 42,
        shoulderAbductR: -28,
        shoulderTwistR: hasHook ? 68 : 20,
        elbowFlexR: hasHook ? 86 : 45,
        hipFlexR: 22,
        hipAbductR: -14,
        kneeFlexR: 26,
        hipFlexL: 16,
        hipAbductL: 16,
        kneeFlexL: 24,
      }),
      offset: { x: -0.06 * tight, y: 0, z: sep * 0.52 },
      groundMode: 'mat' as const,
    };

    return { defender, attacker };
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
    return { x: defLm.chest.x + 0.28, y: defLm.chest.y + 0.12, z: defLm.chest.z };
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
