/** 五种固定判定结果（第 2–4 阶段启用力学计算后切换） */
export type VerdictCode =
  | 'no_threat'        // 尚未形成威胁
  | 'forming'          // 控制成形，收掉余量即可完成
  | 'gap_escapable'    // 支点有缺口，对方可逃
  | 'over_limit'       // 超过组织耐受，现在就该拍、该放
  | 'silent_risk';     // 静默风险：还不怎么痛，结构已超限

export type CameraPresetId = 'iso' | 'front' | 'side' | 'top' | 'closeup' | 'reset';

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

/** 关节角度（单位：度，仅内部运动学使用，绝不在 UI 中暴露 Pitch/Yaw/Roll） */
export interface JointAngles {
  /** 骨盆在垫面的前倾/仰卧倾角（0 = 仰卧平躺，约 90 = 坐直） */
  pelvisTilt: number;
  /** 骨盆左右转身角 */
  pelvisTurn: number;
  /** 骨盆侧倾角 */
  pelvisSide: number;
  /** 腰胸前屈（正值向前含胸） */
  spineFlex: number;
  /** 颈部低头（正值低头收下巴） */
  neckFlex: number;
  /** 肩关节：前屈(+)/后伸(-)、外展(右负左正)、内外旋 */
  shoulderFlexR: number;
  shoulderAbductR: number;
  shoulderTwistR: number;
  /** 肘关节：屈曲 0–150°，前臂旋前/旋后 -80..+80°（0° 拇指朝天） */
  elbowFlexR: number;
  forearmTwistR: number;
  wristFlexR: number;

  shoulderFlexL: number;
  shoulderAbductL: number;
  shoulderTwistL: number;
  elbowFlexL: number;
  forearmTwistL: number;
  wristFlexL: number;

  /** 髋关节：屈曲 0–120°、外展、旋转 */
  hipFlexR: number;
  hipAbductR: number;
  hipTwistR: number;
  /** 膝关节：屈曲 0–135°、屈膝小腿旋转（第 3 阶段足跟勾预留） */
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
  formatValue?: (val: number) => string;
}

export interface CameraPresetConfig {
  position: Vec3Tuple;
  target: Vec3Tuple;
}

export interface ScenarioConfig {
  id: string;
  name: string;
  shortLabel: string;
  subtitle: string;
  sliders: SliderDef[];
  cameras: Record<Exclude<CameraPresetId, 'reset'>, CameraPresetConfig>;
  computePose: (values: Record<string, number>) => JointAngles;
}

export interface DashboardMetrics {
  pain: number | null;
  damage: number | null;
  slackElim: number | null;
  fulcrumClosed: number | null;
  verdict: VerdictCode;
  verdictText: string;
  note: string;
}
