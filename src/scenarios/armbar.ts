import * as THREE from 'three';
import { getBodyEnvelope } from '../body/Mannequin';
import { solveLimbIK } from '../model/ik';
import { createBasePose, describeThumbAngle, lerp, mapArmbarSlidersToPose } from '../model/kinematics';
import { clamp, evaluateArmbarMechanics } from '../model/mechanics';
import type { EscapeFrameResult, ScenarioConfig } from '../model/types';

export const armbarScenario: ScenarioConfig = {
  id: 'armbar',
  category: 'submission',
  phaseBadge: '锁',
  name: '十字固',
  shortLabel: '锁·十字固',
  subtitle: '肘关节超伸锁 · 完整双人实体（跨脸腿 + 夹臂 + 髋顶肘后 + 双手抓腕）',
  metricMode: 'joint',
  collisionMode: 'joint_lock',
  targetAnatomy: 'elbow_ucl',
  defaultShowAttacker: true,
  transitions: [
    { targetId: 'mount_pin', label: '返回骑乘' },
    { targetId: 'triangle', label: '三角绞' },
  ],
  sliders: [
    {
      id: 'straighten',
      label: '压腕伸直度',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 62,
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
      defaultValue: 54,
      unit: '',
      leftHint: '不顶推 0',
      rightHint: '全力上顶 100',
      description: '垫块/髋部从肘后向上顶起支点，放大肘超伸杠杆力。',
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
      defaultValue: 78,
      unit: '%',
      leftHint: '松散 0%',
      rightHint: '贴紧 100%',
      description: '双膝夹臂与腿压头胸贴紧程度，直接决定消掉多少活动余量。',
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
      description: '右腿横压对方头脸与胸口，防对方坐起压垛。',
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
  sealOverrides: { thumbDeg: 0, bendResist: 18 },
  escapeSafetyNote: '锁已经成型时不要硬滚硬抽，先拍垫。',
  escapeOpenDesc: '有支点缺口或余量过大：演示中受技者会转拇指、侧翻身体并屈肘抽手逃出。',
  escapeBlockedDesc: '三支点闭合且控制紧实：演示中只能小幅挣扎，滚不动、受力不会下降。',
  targetStructureLabel: '右肘尺侧副韧带 (UCL) / 前关节囊',
  targetStructureDesc: '跨过肘球铰内前侧的实体发光条：黄 → 橙 → 红表示受力攀升。痛感通常先到，给足拍垫预警。',
  cameras: {
    iso: { position: { x: 1.75, y: 1.82, z: 2.10 }, target: { x: -0.22, y: 0.36, z: -0.34 } },
    front: { position: { x: -0.18, y: 1.02, z: 2.65 }, target: { x: -0.18, y: 0.42, z: -0.02 } },
    side: { position: { x: -2.65, y: 0.82, z: -0.04 }, target: { x: -0.18, y: 0.42, z: -0.04 } },
    top: { position: { x: -0.18, y: 2.88, z: 0.28 }, target: { x: -0.18, y: 0.28, z: 0.0 } },
    closeup: { position: { x: -1.16, y: 1.02, z: 0.95 }, target: { x: -0.22, y: 0.56, z: -0.08 } },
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
  computeDualPose(values, enabledFulcrums, _mech, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const atkEnv = getBodyEnvelope(body.attackerKg);
    const hipPush = clamp((values.hipPush ?? 54) / 100, 0, 1);
    const tighten = clamp((values.tightness ?? 78) / 100, 0, 1);
    const hasHip = enabledFulcrums.has('hip_wedge');

    const defender = {
      pose: mapArmbarSlidersToPose(values, enabledFulcrums),
      offset: { x: 0, y: 0, z: 0 },
      groundMode: 'mat' as const,
    };

    // 施技者垂直坐于受技者右肩/腋窝旁，骨盆紧贴右肘后侧支点位置（随体型和 hip_wedge 偏移）
    const hipX = hasHip
      ? -(defEnv.chestHalfWidth + atkEnv.pelvisHalfDepth + lerp(0.10, 0.04, tighten))
      : -(defEnv.chestHalfWidth + atkEnv.pelvisHalfDepth + 0.36);
    const attacker = {
      pose: createBasePose({
        pelvisTilt: 58 - hipPush * 14,
        pelvisTurn: 90,
        spineFlex: 16,
        neckFlex: 14,
        hipFlexR: 86,
        hipAbductR: -18,
        kneeFlexR: 88,
        hipFlexL: 86,
        hipAbductL: 18,
        kneeFlexL: 88,
      }),
      offset: { x: hipX, y: hasHip ? hipPush * 0.04 : 0, z: -0.44 },
      groundMode: 'mat' as const,
    };

    return { defender, attacker };
  },
  applyPostPoseIK(defender, attacker, values, enabledFulcrums, body) {
    const defEnv = getBodyEnvelope(body.defenderKg);
    const defLm = defender.getLandmarks();
    const hasChestLeg = enabledFulcrums.has('leg_chest');
    const hasKnees = enabledFulcrums.has('knees_pinch');
    const tighten = clamp((values.tightness ?? 78) / 100, 0, 1);

    // 远侧左腿（pelvisTurn 90 下 L=-Z 头侧）跨过受技者头脸上方贴垫（移除 leg_chest 时明显抬开）
    const faceLegTarget = hasChestLeg
      ? new THREE.Vector3(defLm.shoulderL.x + 0.14, 0.08, defLm.head.z + 0.02)
      : new THREE.Vector3(defLm.shoulderR.x - 0.36, 0.14, defLm.head.z - 0.24);
    solveLimbIK(
      attacker,
      'legL',
      faceLegTarget,
      new THREE.Vector3(defLm.shoulderR.x - 0.06, defEnv.chestHalfDepth * 2.0 + 0.32, defLm.head.z + 0.04),
    );

    // 近侧右腿（pelvisTurn 90 下 R=+Z 胸侧）横压胸腹，双膝向内收紧夹住受技者右上臂
    const pinchOff = hasKnees ? lerp(0.05, 0.0, tighten) : 0.22;
    solveLimbIK(
      attacker,
      'legR',
      new THREE.Vector3(defLm.shoulderL.x + 0.14, 0.075, defLm.chest.z + 0.10),
      new THREE.Vector3(defLm.shoulderR.x - 0.02, defEnv.chestHalfDepth * 2.0 + 0.28 + pinchOff, defLm.chest.z + 0.14),
    );

    // 先将腿部 IK 完成后的施技者准确压落垫面 y=0.002，再解双手抓腕 IK
    const minY = attacker.getMinGroundY();
    if (Number.isFinite(minY)) attacker.translateWorld(0, 0.002 - minY, 0);

    // 双手通过 IK 精准抓握受技者右手腕并向下施压（骨盆对齐肩线后双臂均可 0 误差触及腕部）
    solveLimbIK(
      attacker,
      'armR',
      defLm.wristR.clone().add(new THREE.Vector3(-0.02, -0.02, 0.04)),
      new THREE.Vector3(defLm.wristR.x - 0.32, defLm.wristR.y - 0.06, defLm.wristR.z + 0.18),
    );
    solveLimbIK(
      attacker,
      'armL',
      defLm.wristR.clone().add(new THREE.Vector3(-0.02, 0.02, -0.04)),
      new THREE.Vector3(defLm.wristR.x - 0.32, defLm.wristR.y - 0.04, defLm.wristR.z - 0.18),
    );
    const minYAfter = attacker.getMinGroundY();
    if (Number.isFinite(minYAfter) && minYAfter > 0.02) {
      attacker.translateWorld(0, 0.002 - minYAfter, 0);
    }
  },
  activeLimbs: { defender: ['armR'], attacker: ['legR', 'legL', 'armR', 'armL'], intensity: 0.72 },
  computeForceArrows(defender, _attacker, values, enabledFulcrums) {
    const rw = defender.getAnchorWorldPosition('rightWrist');
    const elbow = defender.getLandmarks().elbowR;
    const straight = clamp((values.straighten ?? 62) / 100, 0, 1);
    const hipPush = clamp((values.hipPush ?? 54) / 100, 0, 1);
    const arrows = [
      { origin: { x: rw.x, y: rw.y, z: rw.z }, dir: { x: -0.25, y: -0.92, z: -0.28 }, length: 0.24 + straight * 0.20, colorHex: 0xef4444 },
    ];
    if (enabledFulcrums.has('hip_wedge')) {
      arrows.push({ origin: { x: elbow.x, y: elbow.y - 0.04, z: elbow.z - 0.05 }, dir: { x: 0.1, y: 0.96, z: 0.25 }, length: 0.20 + hipPush * 0.18, colorHex: 0x38bdf8 });
    }
    return arrows;
  },
  computePadLayout(defLm, _atkLm, sv) {
    const tightness = (sv.tightness ?? 78) / 100;
    const hipPush = (sv.hipPush ?? 54) / 100;
    return [
      {
        id: 'hip_wedge',
        label: '髋顶肘后',
        colorHex: 0x0f766e,
        labelBg: '#0b554f',
        size: { x: 0.16, y: 0.085, z: 0.13 },
        position: {
          x: defLm.elbowR.x - 0.04,
          y: defLm.elbowR.y - 0.075 + hipPush * 0.04,
          z: defLm.elbowR.z - 0.115,
        },
      },
      {
        id: 'knees_pinch',
        label: '夹臂',
        colorHex: 0x0284c7,
        labelBg: '#0369a1',
        size: { x: 0.068, y: 0.115, z: 0.13 },
        position: {
          x: defLm.shoulderR.x + (defLm.elbowR.x - defLm.shoulderR.x) * 0.36,
          y: defLm.shoulderR.y + (defLm.elbowR.y - defLm.shoulderR.y) * 0.36,
          z: defLm.shoulderR.z + (defLm.elbowR.z - defLm.shoulderR.z) * 0.36,
        },
        pairSpreadX: 0.172 - tightness * 0.048,
      },
      {
        id: 'leg_chest',
        label: '腿压头胸',
        colorHex: 0x4338ca,
        labelBg: '#312e81',
        size: { x: 0.38, y: 0.082, z: 0.105 },
        position: {
          x: defLm.chest.x + 0.02,
          y: defLm.chest.y + 0.23 - tightness * 0.045,
          z: defLm.chest.z - 0.14,
        },
      },
    ];
  },
  escapeArrowAnchor(defLm) {
    return { x: defLm.wristR.x + 0.04, y: defLm.wristR.y + 0.02, z: defLm.wristR.z };
  },
  computeEscapeFrame(t, baseValues, canEscape): EscapeFrameResult {
    const ease = 1 - Math.pow(1 - t, 3);
    if (!canEscape) {
      const wobble = Math.sin(t * Math.PI * 6) * (1 - t * 0.35);
      return {
        sliderOverrides: {},
        poseOverlay: {
          pelvisSide: wobble * 3.2,
          forearmTwistR: (baseValues.thumbDeg ?? 0) + wobble * 4.5,
          elbowFlexR: lerp(88, -10, (baseValues.straighten ?? 62) / 100) + Math.abs(wobble) * 2.2,
        },
        escaped: false,
      };
    }

    const startStraight = baseValues.straighten ?? 62;
    const startThumb = baseValues.thumbDeg ?? 0;
    const startPush = baseValues.hipPush ?? 54;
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
