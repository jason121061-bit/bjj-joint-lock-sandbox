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

export type CameraPresetId = 'iso' | 'front' | 'side' | 'top' | 'closeup' | 'reset';

export type FlexibilityLevel = 'tight' | 'average' | 'flexible';

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

/** 关节角度（单位：度，仅内部运动学使用，绝不在 UI 中暴露 Pitch/Yaw/Roll） */
export interface JointAngles {
  pelvisTilt: number;
  pelvisTurn: number;
  pelvisSide: number;
  spineFlex: number;
  neckFlex: number;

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
  /** 若依赖某个支点，当支点被移除时变灰禁用并显示此原因 */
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
  /** 0..1 归一化关节净受力（驱动韧带黄→红高亮） */
  jointStress: number;
  /** 杠杆倍率（如 2.8x） */
  leverageMultiplier: number;
  /** 0..1 疼痛起始与有效抵消参考 */
  defenderEffectiveResist: number;
  /** 当前是否有支点或紧密度缺口可逃 */
  canEscape: boolean;
  /** 可逃时的泄力百分比（例如 68） */
  escapeReliefPct: number;
  verdict: VerdictCode;
  verdictText: string;
  /** 当前受载简短说明 */
  detailNote: string;
  /** 局部高亮结构名称 */
  targetStructureLabel: string;
}

export interface EscapeFrameResult {
  sliderOverrides: Record<string, number>;
  poseOverlay: Partial<JointAngles>;
  escaped: boolean;
}

export interface ScenarioConfig {
  id: string;
  name: string;
  shortLabel: string;
  subtitle: string;
  sliders: SliderDef[];
  fulcrums: FulcrumDef[];
  grips: GripDef[];
  defaultGripId: string;
  defaultTightnessForSeal: number;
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
  computePose: (
    values: Record<string, number>,
    enabledFulcrums: ReadonlySet<string>,
    mechanics: MechanicsOutput,
  ) => JointAngles;
  /** 返回 t ∈ [0,1] 的逃脱动画帧 */
  computeEscapeFrame: (
    t: number,
    baseValues: Record<string, number>,
    canEscape: boolean,
  ) => EscapeFrameResult;
}
