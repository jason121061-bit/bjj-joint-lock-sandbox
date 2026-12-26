import type { Mannequin } from '../body/Mannequin';

/** 五种固定判定结果（严格按说明书第六节文案，一字不改） */
export type VerdictCode =
  | 'no_threat'        // 尚未形成威胁
  | 'forming'          // 控制成形，收掉余量即可完成
  | 'gap_escapable'    // 支点有缺口，对方可逃
  | 'over_limit'       // 超过组织耐受，现在就该拍、该放
  | 'silent_risk';     // 静默风险：还不怎么痛，结构已超限

export const VERDICT_TEXT: Record<VerdictCode, string> = {
  no_threat: '尚未形成威胁',
  forming: '控制成形，收掉余量即可完成',
  gap_escapable: '支点有缺口，对方可逃',
  over_limit: '超过组织耐受，现在就该拍、该放',
  silent_risk: '静默风险：还不怎么痛，结构已超限',
};

export type ScenarioCategory = 'wrestling' | 'pinning' | 'submission';

export type MetricMode = 'joint' | 'choke' | 'wrestling' | 'pin';

export const METRIC_LABELS: Record<MetricMode, { primary: string; secondary: string }> = {
  joint: { primary: '疼痛', secondary: '损伤' },
  choke: { primary: '血流受阻', secondary: '失神风险' },
  wrestling: { primary: '破衡程度', secondary: '摔倒把握' },
  pin: { primary: '压迫感', secondary: '锁困稳度' },
};

export type TargetAnatomyKind =
  | 'elbow_ucl'
  | 'knee_acl_mcl'
  | 'knee_post'
  | 'shoulder_ant'
  | 'shoulder_post'
  | 'neck_vascular'
  | 'core_hip';

export type AdvancedPartId = 'elbow_forearm' | 'shoulder' | 'hip' | 'knee_shin' | 'neck_spine';

export type BiArticularMuscleId =
  | 'biceps_r'
  | 'rectus_femoris_r'
  | 'hamstrings_r'
  | 'gastrocnemius_r';

export interface AnatomyLayerState {
  primaryTissue: boolean;
  biArticularMuscles: boolean;
  fasciaChains: boolean;
}

export interface TransitionLink {
  targetId: string;
  label: string;
}

export type CameraPresetId = 'iso' | 'front' | 'side' | 'top' | 'closeup' | 'reset';

export type FlexibilityLevel = 'tight' | 'average' | 'flexible';

export type CollisionMode = 'standing' | 'top_pin' | 'guard_choke' | 'joint_lock';

export type LimbName = 'armR' | 'armL' | 'legR' | 'legL';

export type ActiveLimbId = 'torso' | 'head' | 'armR' | 'armL' | 'legR' | 'legL';

export type AnchorName =
  | 'leftRibs'
  | 'rightRibs'
  | 'leftKneePit'
  | 'rightKneePit'
  | 'leftWrist'
  | 'rightWrist'
  | 'lowerBackCenter'
  | 'neckLeft'
  | 'neckRight'
  | 'hipLeft'
  | 'hipRight';

export interface ActiveLimbsConfig {
  defender?: ActiveLimbId[];
  attacker?: ActiveLimbId[];
  intensity?: number; // 0..1，默认 0.55
}

export interface ForceArrowSpec {
  origin: Vec3Tuple;
  dir: Vec3Tuple;
  length?: number;    // 默认 0.34m
  colorHex?: number;  // 默认 0xf59e0b
}

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface EscapeProgress {
  t: number;
  canEscape: boolean;
}

/** 体型包络参数（由真实体重 45–125kg 动态缩放得出） */
export interface BodyEnvelope {
  kg: number;
  lenScale: number;
  girthScale: number;
  chestHalfDepth: number;
  chestHalfWidth: number;
  pelvisHalfDepth: number;
  pelvisHalfWidth: number;
  thighRadius: number;
  shinRadius: number;
  upperArmRadius: number;
  forearmRadius: number;
  headRadius: number;
  upperArmLen: number;
  forearmLen: number;
  thighLen: number;
  shinLen: number;
}

/** 关节角度（单位：度，仅内部运动学使用，绝不在 UI 中暴露 Pitch/Yaw/Roll） */
export interface JointAngles {
  pelvisTilt: number;
  pelvisTurn: number;
  pelvisSide: number;
  spineFlex: number;
  spineTurn?: number;
  neckFlex: number;
  neckTurn?: number;

  shoulderFlexR: number;
  shoulderAbductR: number;
  shoulderTwistR: number;
  elbowFlexR: number;
  forearmTwistR: number;
  wristFlexR: number;

  shoulderFlexL: number;
  shoulderAbductL: number;
  shoulderTwistL: number;
  elbowFlexL: number;
  forearmTwistL: number;
  wristFlexL: number;

  hipFlexR: number;
  hipAbductR: number;
  hipTwistR: number;
  kneeFlexR: number;
  tibiaTwistR: number;
  ankleFlexR: number;

  hipFlexL: number;
  hipAbductL: number;
  hipTwistL: number;
  kneeFlexL: number;
  tibiaTwistL: number;
  ankleFlexL: number;
}

export interface MannequinPlacement {
  pose: JointAngles;
  offset: Vec3Tuple;
  /**
   * mat: 最低标记贴垫面 y=0.002 + offset.y
   * manual: 按 offset.y 摆放并做防穿地钳位
   * pin_contact: 精确贴合下方受技者表面 y=offset.y（后续 IK 将四肢压落垫面并做防穿地钳位）
   */
  groundMode: 'mat' | 'manual' | 'pin_contact';
}

export interface DualScenePose {
  defender: MannequinPlacement;
  attacker: MannequinPlacement;
}

/** 供动态支点垫块与解剖层定位的世界坐标地标 */
export interface WorldLandmarks {
  pelvis: Vec3Tuple;
  chest: Vec3Tuple;
  neck: Vec3Tuple;
  head: Vec3Tuple;
  shoulderR: Vec3Tuple;
  elbowR: Vec3Tuple;
  wristR: Vec3Tuple;
  thumbTipR: Vec3Tuple;
  shoulderL: Vec3Tuple;
  elbowL: Vec3Tuple;
  wristL: Vec3Tuple;
  hipR: Vec3Tuple;
  kneeR: Vec3Tuple;
  ankleR: Vec3Tuple;
  heelR: Vec3Tuple;
  toeR: Vec3Tuple;
  hipL: Vec3Tuple;
  kneeL: Vec3Tuple;
  ankleL: Vec3Tuple;
}

export interface PadLayoutSpec {
  id: string;
  label: string;
  colorHex: number;
  labelBg: string;
  size: Vec3Tuple;
  position: Vec3Tuple;
  pairSpreadX?: number;
}

export interface SliderDef {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit: string;
  leftHint: string;
  rightHint: string;
  description: string;
  requiresFulcrum?: string;
  disabledReason?: string;
  formatValue?: (val: number) => string;
}

export interface FulcrumDef {
  id: string;
  name: string;
  shortTag: string;
  weight: number;
  defaultEnabled: boolean;
  description: string;
}

export interface GripDef {
  id: string;
  name: string;
  gripFactor: number;
  leverRatio: number;
  escapeResist: number;
  effectText: string;
}

export interface CameraPresetConfig {
  position: Vec3Tuple;
  target: Vec3Tuple;
}

export interface BodyParams {
  attackerKg: number;
  defenderKg: number;
  flexibility: FlexibilityLevel;
}

export interface MechanicsOutput {
  pain: number;
  damage: number;
  slackElim: number;
  fulcrumClosed: number;
  jointStress: number;
  leverageMultiplier: number;
  defenderEffectiveResist: number;
  canEscape: boolean;
  escapeReliefPct: number;
  verdict: VerdictCode;
  verdictText: string;
  detailNote: string;
  targetStructureLabel: string;
}

export interface EscapeFrameResult {
  sliderOverrides: Record<string, number>;
  poseOverlay: Partial<JointAngles>;
  attackerPoseOverlay?: Partial<JointAngles>;
  defenderOffsetDelta?: Partial<Vec3Tuple>;
  attackerOffsetDelta?: Partial<Vec3Tuple>;
  escaped: boolean;
}

export interface ScenarioConfig {
  id: string;
  category: ScenarioCategory;
  phaseBadge: string;
  name: string;
  shortLabel: string;
  subtitle: string;
  metricMode: MetricMode;
  chokeSafetyNote?: string;
  targetAnatomy: TargetAnatomyKind;
  collisionMode?: CollisionMode;
  defaultShowAttacker: boolean;
  transitions: TransitionLink[];
  sliders: SliderDef[];
  fulcrums: FulcrumDef[];
  grips: GripDef[];
  defaultGripId: string;
  defaultTightnessForSeal: number;
  sealOverrides?: Record<string, number>;
  escapeSafetyNote: string;
  escapeOpenDesc: string;
  escapeBlockedDesc: string;
  targetStructureLabel: string;
  targetStructureDesc: string;
  cameras: Record<Exclude<CameraPresetId, 'reset'>, CameraPresetConfig>;
  evaluate: (
    values: Record<string, number>,
    enabledFulcrums: ReadonlySet<string>,
    gripId: string,
    body: BodyParams,
  ) => MechanicsOutput;
  computeDualPose: (
    values: Record<string, number>,
    enabledFulcrums: ReadonlySet<string>,
    mechanics: MechanicsOutput,
    body: BodyParams,
  ) => DualScenePose;
  /** 基于实时世界地标执行双骨 IK（抓腕、扣颈、三角绞扣踝、支撑脚/膝落地等） */
  applyPostPoseIK?: (
    defender: Mannequin,
    attacker: Mannequin,
    values: Record<string, number>,
    enabledFulcrums: ReadonlySet<string>,
    body: BodyParams,
    escapeProgress: EscapeProgress | null,
  ) => void;
  activeLimbs?: ActiveLimbsConfig;
  computeForceArrows?: (
    defender: Mannequin,
    attacker: Mannequin,
    values: Record<string, number>,
    enabledFulcrums: ReadonlySet<string>,
  ) => ForceArrowSpec[];
  computePadLayout: (
    defenderLm: WorldLandmarks,
    attackerLm: WorldLandmarks,
    sliderValues: Record<string, number>,
  ) => PadLayoutSpec[];
  escapeArrowAnchor: (defenderLm: WorldLandmarks) => Vec3Tuple;
  computeEscapeFrame: (
    t: number,
    baseValues: Record<string, number>,
    canEscape: boolean,
  ) => EscapeFrameResult;
}
