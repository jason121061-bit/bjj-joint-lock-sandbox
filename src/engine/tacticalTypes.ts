import type { Mannequin } from '../body/Mannequin';
import type {
  ActiveLimbsConfig,
  CollisionMode,
  ForceArrowSpec,
  JointAngles,
  MannequinPlacement,
  Vec3Tuple,
} from '../model/types';

/** 1. 选手体格、素质与技术阶段 */
export type SkillStage = 'beginner' | 'intermediate';

export interface FighterProfile {
  heightCm: number;          // 150 - 205 cm
  weightKg: number;          // 45 - 125 kg
  wingspanCm: number;        // 150 - 215 cm
  strength: number;          // 1 - 10
  cardio: number;            // 1 - 10（有氧恢复/抗消耗能力）
  currentStaminaPct: number; // 0 - 100（当下剩余体力百分比，默认 100）
  skillStage: SkillStage;    // 初阶白带 / 进阶
}

export const DEFAULT_USER_PROFILE: FighterProfile = {
  heightCm: 175,
  weightKg: 72,
  wingspanCm: 176,
  strength: 5,
  cardio: 6,
  currentStaminaPct: 100,
  skillStage: 'beginner',
};

export const DEFAULT_OPPONENT_PROFILE: FighterProfile = {
  heightCm: 178,
  weightKg: 78,
  wingspanCm: 180,
  strength: 6,
  cardio: 6,
  currentStaminaPct: 100,
  skillStage: 'intermediate',
};

/** 2. 实战环境变量 */
export type RuleSet = 'nogi' | 'gi';
export type SweatLevel = 'low' | 'medium' | 'high';

export interface MatchEnvironment {
  ruleSet: RuleSet;       // No-Gi 无道服 / Gi 有道服
  sweatLevel: SweatLevel; // 低 / 中 / 高
}

export const DEFAULT_MATCH_ENV: MatchEnvironment = {
  ruleSet: 'nogi',
  sweatLevel: 'medium',
};

/** 3. 动作库 4 大分类 */
export type TechniqueCategory =
  | 'takedown_defense'  // 1. 站立与被下潜
  | 'bottom_guard'      // 2. 下位防守
  | 'pin_escape'        // 3. 压制与逃脱
  | 'submission_escape';// 4. 降服与基础解脱

export const TECHNIQUE_CATEGORY_META: Array<{ id: TechniqueCategory; label: string }> = [
  { id: 'takedown_defense', label: '站立与被下潜' },
  { id: 'bottom_guard', label: '下位防守' },
  { id: 'pin_escape', label: '压制与逃脱' },
  { id: 'submission_escape', label: '降服与基础解脱' },
];

/** 4. 关键帧与平滑过渡步骤 */
export interface DualKeyframe {
  defender: MannequinPlacement;
  attacker: MannequinPlacement;
  /** 可选：在核心躯干防穿模之后执行精确手/脚接触点 IK（防止抓腕/压脸飘离或抖动） */
  postIK?: (
    defender: Mannequin,
    attacker: Mannequin,
    t: number,
    user: FighterProfile,
    opponent: FighterProfile,
  ) => void;
}

export type EasingKind = 'linear' | 'easeInOutCubic' | 'easeOutQuad';

export interface TimelineStep {
  id: string;
  stepNumber: number;         // 1, 2, 3, 4, 5, 6
  title: string;              // 例："对手下潜抱腿"
  commentary: string;         // 1-2 句当前步核心力学解说
  durationSec: number;        // 过渡到此帧耗时（秒），如 1.4
  easing?: EasingKind;
  collisionMode: CollisionMode;
  pauseForDecision?: boolean; // true 时播完此步自动暂停并弹出三选一
  cameraTargetY?: number;     // 可选镜头垂直柔跟踪高度（不抢手动旋转视角）
  activeLimbs?: ActiveLimbsConfig;
  computeForceArrows?: (defender: Mannequin, attacker: Mannequin) => ForceArrowSpec[];
  keyframe: DualKeyframe;
}

/** 5. 象棋式三选一防守选项（数据配置） */
export type MoveRating = 'brilliant' | 'solid' | 'blunder';
export type CostLevel = 'low' | 'medium' | 'high';
export type TimingStatus = 'ample' | 'tight' | 'near_impossible';
export type StrategyRecommendation = 'wrestle_up' | 'stay_guard';

export interface DefenseOptionSpec {
  id: string;
  label: string;                // 例："封闭防守 + 控头破重心"
  shortTag: string;             // 例："基础保命 / 新手推荐"
  beginnerDifficulty: 1 | 2 | 3;// 1=新手易上手, 2=需专项练习, 3=初阶极难
  baseRating: MoveRating;       // 基准评级（会随体格/体能/技术/汗水动态升降）
  baseWinDeltaPct: number;      // 基准胜率变化，如 +26 / +6 / -24
  baseCardioCostPct: number;    // 基准体能消耗（占当前体能条百分比）
  strengthRequirement: number;  // 1-10 爆发/推顶力量门槛
  timingWindowScore: number;    // 0-100（越高窗口越充裕）
  /** 正值表示无道服高汗水有利（如易脱腕/滑脱），负值表示易打滑吃亏 */
  sweatSensitivity: number;     // -1.0 ~ +1.0
  giGripBonusPct: number;       // 穿道服抓衣领/袖口带来的额外修正 %
  favorsWrestleUp: boolean;     // 该选择是否偏向造空间回站立
  nextSceneId?: string;         // 预留连招串联接口（如昏招→armbar/back_control）
  pros: string[];
  cons: string[];
  nextStepHint: string;
  branchSteps: TimelineStep[];
}

/** 6. 算分引擎输出的实时评估结果 */
export interface EvaluatedDefenseOption {
  spec: DefenseOptionSpec;
  rating: MoveRating;
  ratingBadge: string;
  winRateBefore: number;
  winRateAfter: number;
  winDeltaPct: number;
  cardioCostLevel: CostLevel;
  cardioCostPct: number;
  strengthWarning: string | null;
  timingStatus: TimingStatus;
  timingLabel: string;
  sweatRuleNote: string;
  strategyAdvice: {
    recommendation: StrategyRecommendation;
    headline: string;
    rationale: string;
  };
}

export interface TechniqueEvaluationResult {
  baselineWinRate: number;
  options: EvaluatedDefenseOption[];
  overallStrategy: {
    recommendation: StrategyRecommendation;
    headline: string;
    rationale: string;
  };
}

/** 7. 统一动作库条目 Schema（20 招共用） */
export interface TechniqueEntry {
  id: string;
  category: TechniqueCategory;
  name: string;
  enName: string;
  beginnerFriendly: boolean;
  tier: 'full_interactive' | 'base_pose_ready';
  summary: string;
  baseWinRatePct: number;
  isChoke?: boolean;
  chokeSafetyNote?: string;
  linkedFullSceneId?: string; // 若基础位姿有对应完整推演场景（如美国锁→侧控接美国锁）
  defaultCamera: { position: Vec3Tuple; target: Vec3Tuple };
  introSteps: TimelineStep[];
  decisionPrompt?: string;
  defenseOptions: DefenseOptionSpec[];
}

/** 8. 播放器运行态 */
export type PlaybackSpeed = 0.25 | 0.5 | 1.0;

export interface PlaybackState {
  techniqueId: string;
  activeBranchId: string | null;
  isPlaying: boolean;
  waitingForDecision: boolean;
  branchCompleted: boolean;
  speed: PlaybackSpeed;
  currentTimeSec: number;
  totalDurationSec: number;
  currentStepIndex: number;
  totalStepCount: number;
  currentStepNumber: number;
  currentStepTitle: string;
  currentCommentary: string;
  currentCameraTargetY: number | undefined;
}

/** 9. 供 Mannequin 直接消费的四元数插值帧 */
export type BoneKey =
  | 'pelvis' | 'spine' | 'neck'
  | 'shoulderR' | 'elbowR' | 'forearmTwistR' | 'wristR'
  | 'shoulderL' | 'elbowL' | 'forearmTwistL' | 'wristL'
  | 'hipR' | 'kneeR' | 'tibiaTwistR' | 'ankleR'
  | 'hipL' | 'kneeL' | 'tibiaTwistL' | 'ankleL';

export interface BlendedMannequinFrame {
  position: Vec3Tuple;
  groundMode: MannequinPlacement['groundMode'];
  quaternions: Record<BoneKey, [number, number, number, number]>;
  rawPoseFallback: JointAngles;
}
