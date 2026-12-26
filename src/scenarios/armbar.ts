import { describeThumbAngle, lerp, mapArmbarSlidersToPose } from '../model/kinematics';
import { evaluateArmbarMechanics } from '../model/mechanics';
import type { ScenarioConfig } from '../model/types';

export const armbarScenario: ScenarioConfig = {
  id: 'armbar',
  name: '十字固',
  shortLabel: '十字固',
  subtitle: '单一招式做透：肘关节超伸锁 · 支点闭环 · 逃脱与力量差',
  sliders: [
    {
      id: 'straighten',
      label: '压腕伸直度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 74,
      unit: '',
      leftHint: '肘弯约 90°',
      rightHint: '略超过伸直',
      description: '压住手腕让前臂绕肘球铰转动，越直对方肱二头肌越使不上劲。',
      formatValue: (v) => {
        const deg = Math.round(lerp(88, -10, v / 100));
        return `${Math.round(v)}%（约 ${deg < 0 ? '超伸 ' + Math.abs(deg) : '屈 ' + deg}°）`;
      },
    },
    {
      id: 'thumbDeg',
      label: '拇指朝向',
      min: -90,
      max: 90,
      step: 1,
      defaultValue: 0,
      unit: '°',
      leftHint: '朝内偏 -90°',
      rightHint: '朝外偏 +90°',
      description: '0° 为拇指朝天；转得越偏，力量越打不到肘关节上。',
      formatValue: (v) => `${v > 0 ? '+' : ''}${Math.round(v)}° ${describeThumbAngle(v)}`,
    },
    {
      id: 'bendResist',
      label: '对方屈肘抵抗',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 20,
      unit: '',
      leftHint: '放松 0',
      rightHint: '全力回弯 100',
      description: '模拟受技者拼命屈肘抱手；手臂越接近伸直，这项抵抗越没用。',
      formatValue: (v) => `${Math.round(v)}`,
    },
    {
      id: 'hipPush',
      label: '髋部顶推',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 68,
      unit: '',
      leftHint: '不顶推 0',
      rightHint: '全力上顶 100',
      description: '垫块从肘后向上顶起支点，放大肘超伸杠杆力。',
      requiresFulcrum: 'hip_wedge',
      disabledReason: '「髋顶肘后」支点已移除，顶推力落空（点下方塞回即可恢复）',
      formatValue: (v) => `${Math.round(v)}`,
    },
    {
      id: 'tightness',
      label: '控制紧密度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 82,
      unit: '%',
      leftHint: '松散 0%',
      rightHint: '贴紧 100%',
      description: '双膝侧垫与腿压胸垫贴紧程度，直接决定消掉多少活动余量。',
      formatValue: (v) => `${Math.round(v)}%`,
    },
  ],
  fulcrums: [
    {
      id: 'hip_wedge',
      name: '髋顶肘后',
      shortTag: '髋顶 45',
      weight: 45,
      defaultEnabled: true,
      description: '最核心支点：顶死肘后方，移除后顶推失效且可翻身抽肘。',
    },
    {
      id: 'knees_pinch',
      name: '双膝夹臂',
      shortTag: '夹臂 25',
      weight: 25,
      defaultEnabled: true,
      description: '夹住上臂两侧限制左右摆动，不遮挡肘部观察视线。',
    },
    {
      id: 'leg_chest',
      name: '腿压头胸',
      shortTag: '压胸 30',
      weight: 30,
      defaultEnabled: true,
      description: '横压胸口防对方坐起压垛，锁定上半身翻滚轴。',
    },
  ],
  grips: [
    {
      id: 'two_on_one',
      name: '二控一',
      gripFactor: 1.15,
      leverRatio: 1.0,
      escapeResist: 0.85,
      effectText: '双手抓牢手腕最远端，力臂最长、最难被转拇指挣脱。',
    },
    {
      id: 'gable',
      name: 'S 扣 / 掌扣',
      gripFactor: 1.04,
      leverRatio: 0.86,
      escapeResist: 0.78,
      effectText: '前臂近端扣合快、稳，但施力点略近肘关节，杠杆稍短。',
    },
    {
      id: 'c_clamp',
      name: '单手 C 型',
      gripFactor: 0.72,
      leverRatio: 0.92,
      escapeResist: 0.42,
      effectText: '只用单手按腕，省力有限且很容易被对手转拇指或屈肘抢回。',
    },
  ],
  defaultGripId: 'two_on_one',
  defaultTightnessForSeal: 86,
  escapeSafetyNote: '锁已经成型时不要硬滚硬抽，先拍垫。',
  escapeOpenDesc: '有支点缺口或余量过大：演示中受技者会转拇指、侧翻身体并屈肘抽手逃出。',
  escapeBlockedDesc: '三支点闭合且控制紧实：演示中只能小幅挣扎，滚不动、受力不会下降。',
  targetStructureLabel: '右肘尺侧副韧带 (UCL) / 前关节囊',
  targetStructureDesc: '跨过肘球铰内前侧的实体发光条：黄 → 橙 → 红表示受力攀升。痛感通常先到，给足拍垫预警。',
  cameras: {
    iso: { position: { x: -2.28, y: 1.72, z: 2.28 }, target: { x: -0.06, y: 0.36, z: 0.0 } },
    front: { position: { x: -0.15, y: 1.05, z: 2.65 }, target: { x: -0.14, y: 0.42, z: -0.02 } },
    side: { position: { x: -2.55, y: 0.82, z: -0.04 }, target: { x: -0.14, y: 0.42, z: -0.04 } },
    top: { position: { x: -0.14, y: 2.85, z: 0.28 }, target: { x: -0.14, y: 0.28, z: 0.0 } },
    closeup: { position: { x: -1.10, y: 1.02, z: 0.95 }, target: { x: -0.22, y: 0.56, z: -0.08 } },
  },
  evaluate(values, enabledFulcrums, gripId, body) {
    const grip = this.grips.find((g) => g.id === gripId) ?? this.grips[0];
    return evaluateArmbarMechanics({
      values,
      enabledFulcrums,
      fulcrums: this.fulcrums,
      grip,
      body,
    });
  },
  computePose(values, enabledFulcrums) {
    return mapArmbarSlidersToPose(values, enabledFulcrums);
  },
  computeEscapeFrame(t, baseValues, canEscape): import('../model/types').EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      // 锁死状态下只能做微幅受限挣扎，数字和位置都不降
      const wobble = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return {
        sliderOverrides: {} as Record<string, number>,
        poseOverlay: {
          pelvisSide: wobble * 3.2,
          forearmTwistR: (baseValues.thumbDeg ?? 0) + wobble * 4.5,
          elbowFlexR: lerp(88, -10, (baseValues.straighten ?? 74) / 100) + Math.abs(wobble) * 2.2,
        },
        escaped: false,
      };
    }

    // 有缺口：真实转拇指 -> 侧翻让肘尖离开髋 -> 屈肘抽手逃脱，数字同步大幅下降！
    const startStraight = baseValues.straighten ?? 74;
    const startThumb = baseValues.thumbDeg ?? 0;
    const startPush = baseValues.hipPush ?? 68;
    const thumbTarget = startThumb < 0 ? -78 : 78;
    return {
      sliderOverrides: {
        straighten: lerp(startStraight, 12, ease),
        thumbDeg: lerp(startThumb, thumbTarget, Math.min(1, ease * 1.2)),
        hipPush: lerp(startPush, 8, ease),
        bendResist: lerp(baseValues.bendResist ?? 20, 88, ease),
      },
      poseOverlay: {
        pelvisSide: lerp(0, thumbTarget > 0 ? 46 : -46, ease),
        pelvisTurn: lerp(0, thumbTarget > 0 ? 18 : -18, ease),
      },
      escaped: true,
    };
  },
};
