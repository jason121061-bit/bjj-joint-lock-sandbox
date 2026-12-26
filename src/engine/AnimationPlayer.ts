import type { CollisionMode } from '../model/types';
import { applyEasing, blendMannequinPlacements } from './PoseInterpolator';
import type {
  BlendedMannequinFrame,
  DualKeyframe,
  FighterProfile,
  PlaybackSpeed,
  PlaybackState,
  TechniqueEntry,
  TimelineStep,
} from './tacticalTypes';

export interface EvaluatedFrame {
  defenderFrame: BlendedMannequinFrame;
  attackerFrame: BlendedMannequinFrame;
  collisionMode: CollisionMode;
  postIK: DualKeyframe['postIK'];
  postIKT: number;
  cameraTargetY: number | undefined;
}

type Listener = (state: PlaybackState) => void;

/**
 * 阶段化状态机与时间轴播放器：
 * Step 1 -> Step 2 -> Step 3 -> Step 4 (pauseForDecision=true 自动暂停) -> 用户选招后平滑播 Step 5/6 分支
 */
export class AnimationPlayer {
  private entry: TechniqueEntry;
  private activeBranchId: string | null = null;
  private isPlaying = false;
  private waitingForDecision = false;
  private branchCompleted = false;
  private speed: PlaybackSpeed = 1.0;
  private currentTimeSec = 0;
  private rafId = 0;
  private lastTickMs = 0;
  private listeners = new Set<Listener>();

  constructor(initialEntry: TechniqueEntry) {
    this.entry = initialEntry;
  }

  getEntry(): TechniqueEntry {
    return this.entry;
  }

  getSteps(): TimelineStep[] {
    if (!this.activeBranchId) return this.entry.introSteps;
    const branch = this.entry.defenseOptions.find((o) => o.id === this.activeBranchId);
    if (!branch) return this.entry.introSteps;
    return [...this.entry.introSteps, ...branch.branchSteps];
  }

  /** 每个步骤占据的时间区间：Step 0 为初始停顿点 (t=0)，后续步骤持续 durationSec */
  private getStepBoundaries(steps: TimelineStep[]): number[] {
    const ends: number[] = [];
    let acc = 0;
    for (let i = 0; i < steps.length; i++) {
      acc += i === 0 ? 0 : Math.max(0.25, steps[i].durationSec);
      ends.push(acc);
    }
    return ends;
  }

  getTotalDurationSec(): number {
    const steps = this.getSteps();
    const ends = this.getStepBoundaries(steps);
    return ends.length > 0 ? ends[ends.length - 1] : 0;
  }

  private getDecisionTimeSec(): number | null {
    const steps = this.entry.introSteps;
    const ends = this.getStepBoundaries(steps);
    for (let i = 0; i < steps.length; i++) {
      if (steps[i].pauseForDecision) return ends[i];
    }
    return null;
  }

  private getCurrentStepInfo(): {
    index: number;
    fromIndex: number;
    localT: number;
    step: TimelineStep;
    prevStep: TimelineStep;
  } {
    const steps = this.getSteps();
    if (steps.length === 0) {
      throw new Error(`动作 ${this.entry.id} 缺少关键帧步骤`);
    }
    const ends = this.getStepBoundaries(steps);
    const total = ends[ends.length - 1];
    const t = Math.max(0, Math.min(total, this.currentTimeSec));

    if (steps.length === 1 || t <= 0) {
      return { index: 0, fromIndex: 0, localT: 1, step: steps[0], prevStep: steps[0] };
    }

    for (let i = 1; i < steps.length; i++) {
      const start = ends[i - 1];
      const end = ends[i];
      if (t <= end + 1e-6 || i === steps.length - 1) {
        const span = Math.max(0.001, end - start);
        return {
          index: i,
          fromIndex: i - 1,
          localT: Math.max(0, Math.min(1, (t - start) / span)),
          step: steps[i],
          prevStep: steps[i - 1],
        };
      }
    }
    const last = steps.length - 1;
    return { index: last, fromIndex: Math.max(0, last - 1), localT: 1, step: steps[last], prevStep: steps[Math.max(0, last - 1)] };
  }

  getState(): PlaybackState {
    const steps = this.getSteps();
    const { index, step } = this.getCurrentStepInfo();
    return {
      techniqueId: this.entry.id,
      activeBranchId: this.activeBranchId,
      isPlaying: this.isPlaying,
      waitingForDecision: this.waitingForDecision,
      branchCompleted: this.branchCompleted,
      speed: this.speed,
      currentTimeSec: this.currentTimeSec,
      totalDurationSec: this.getTotalDurationSec(),
      currentStepIndex: index,
      totalStepCount: steps.length,
      currentStepNumber: step.stepNumber,
      currentStepTitle: step.title,
      currentCommentary: step.commentary,
      currentCameraTargetY: step.cameraTargetY,
    };
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  private emit(): void {
    const st = this.getState();
    for (const l of this.listeners) l(st);
  }

  private stopLoop(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    this.lastTickMs = 0;
  }

  private startLoop(): void {
    if (this.rafId) return;
    this.lastTickMs = performance.now();
    const tick = (now: number) => {
      if (!this.isPlaying) {
        this.rafId = 0;
        return;
      }
      const dt = Math.min(0.1, (now - this.lastTickMs) / 1000) * this.speed;
      this.lastTickMs = now;
      const total = this.getTotalDurationSec();
      const decisionAt = this.getDecisionTimeSec();

      const nextTime = this.currentTimeSec + dt;

      if (!this.activeBranchId && decisionAt !== null && this.currentTimeSec < decisionAt && nextTime >= decisionAt) {
        this.currentTimeSec = decisionAt;
        this.isPlaying = false;
        this.waitingForDecision = true;
        this.stopLoop();
        this.emit();
        return;
      }

      if (nextTime >= total) {
        this.currentTimeSec = total;
        this.isPlaying = false;
        if (this.activeBranchId) {
          this.branchCompleted = true;
        } else if (decisionAt !== null) {
          this.waitingForDecision = true;
        }
        this.stopLoop();
        this.emit();
        return;
      }

      this.currentTimeSec = nextTime;
      this.emit();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  loadTechnique(entry: TechniqueEntry, autoPlay = false): void {
    this.stopLoop();
    this.entry = entry;
    this.activeBranchId = null;
    this.currentTimeSec = 0;
    this.branchCompleted = false;
    this.waitingForDecision = entry.introSteps.length === 1 && !!entry.introSteps[0].pauseForDecision;
    this.isPlaying = false;
    if (autoPlay && this.getTotalDurationSec() > 0) {
      this.isPlaying = true;
      this.waitingForDecision = false;
      this.startLoop();
    }
    this.emit();
  }

  play(): void {
    const total = this.getTotalDurationSec();
    if (total <= 0) return;
    if (this.waitingForDecision && !this.activeBranchId) {
      // 用户仍在决策点：点播放则重放主线到决策点
      this.currentTimeSec = 0;
      this.waitingForDecision = false;
    } else if (this.currentTimeSec >= total - 0.005) {
      this.currentTimeSec = this.activeBranchId ? (this.getDecisionTimeSec() ?? 0) : 0;
      this.branchCompleted = false;
    }
    this.isPlaying = true;
    this.startLoop();
    this.emit();
  }

  pause(): void {
    this.isPlaying = false;
    this.stopLoop();
    this.emit();
  }

  togglePlay(): void {
    if (this.isPlaying) this.pause();
    else this.play();
  }

  setSpeed(speed: PlaybackSpeed): void {
    this.speed = speed;
    this.emit();
  }

  seekTo(timeSec: number): void {
    this.stopLoop();
    this.isPlaying = false;
    const total = this.getTotalDurationSec();
    this.currentTimeSec = Math.max(0, Math.min(total, timeSec));
    const decisionAt = this.getDecisionTimeSec();
    this.waitingForDecision = !this.activeBranchId && decisionAt !== null && Math.abs(this.currentTimeSec - decisionAt) < 0.02;
    this.branchCompleted = Boolean(this.activeBranchId && this.currentTimeSec >= total - 0.01);
    this.emit();
  }

  stepForward(): void {
    this.stopLoop();
    this.isPlaying = false;
    const steps = this.getSteps();
    const ends = this.getStepBoundaries(steps);
    const cur = this.getCurrentStepInfo().index;
    const targetIdx = Math.min(steps.length - 1, cur + 1);
    this.currentTimeSec = ends[targetIdx];
    const decisionAt = this.getDecisionTimeSec();
    this.waitingForDecision = !this.activeBranchId && decisionAt !== null && targetIdx === steps.length - 1 && !!steps[targetIdx].pauseForDecision;
    this.branchCompleted = Boolean(this.activeBranchId && targetIdx === steps.length - 1);
    this.emit();
  }

  stepBackward(): void {
    this.stopLoop();
    this.isPlaying = false;
    const steps = this.getSteps();
    const ends = this.getStepBoundaries(steps);
    const cur = this.getCurrentStepInfo().index;
    const targetIdx = Math.max(0, cur - 1);
    this.currentTimeSec = ends[targetIdx];
    this.waitingForDecision = false;
    this.branchCompleted = false;
    this.emit();
  }

  selectDefenseBranch(optionId: string): boolean {
    const option = this.entry.defenseOptions.find((o) => o.id === optionId);
    if (!option || option.branchSteps.length === 0) return false;
    const decisionAt = this.getDecisionTimeSec() ?? this.getStepBoundaries(this.entry.introSteps).slice(-1)[0] ?? 0;
    this.stopLoop();
    this.activeBranchId = optionId;
    this.waitingForDecision = false;
    this.branchCompleted = false;
    this.currentTimeSec = decisionAt;
    this.isPlaying = true;
    this.startLoop();
    this.emit();
    return true;
  }

  resetToDecisionPoint(): void {
    const decisionAt = this.getDecisionTimeSec();
    this.stopLoop();
    this.isPlaying = false;
    this.activeBranchId = null;
    this.branchCompleted = false;
    if (decisionAt !== null) {
      this.currentTimeSec = decisionAt;
      this.waitingForDecision = true;
    } else {
      this.currentTimeSec = 0;
      this.waitingForDecision = false;
    }
    this.emit();
  }

  /** 根据当前播放时间戳与双方真实体型计算插值后的双人渲染帧 */
  evaluateFrame(user: FighterProfile, opponent: FighterProfile): EvaluatedFrame {
    const { fromIndex, index, localT, step, prevStep } = this.getCurrentStepInfo();
    const easing = step.easing ?? 'easeInOutCubic';
    const easedT = applyEasing(localT, easing);

    const defenderFrame = blendMannequinPlacements(
      prevStep.keyframe.defender,
      step.keyframe.defender,
      localT,
      easing,
      user,
      'defender',
    );
    const attackerFrame = blendMannequinPlacements(
      prevStep.keyframe.attacker,
      step.keyframe.attacker,
      localT,
      easing,
      opponent,
      'attacker',
    );

    const yFrom = prevStep.cameraTargetY;
    const yTo = step.cameraTargetY;
    const cameraTargetY =
      typeof yFrom === 'number' && typeof yTo === 'number'
        ? yFrom + (yTo - yFrom) * easedT
        : yTo ?? yFrom;

    // 关键帧过渡时：后半程逐步切向目标步 postIK，保证手腕/腿锁平滑贴合
    const activePostIK = fromIndex === index ? step.keyframe.postIK : (step.keyframe.postIK ?? prevStep.keyframe.postIK);
    const postIKT = fromIndex === index ? 1 : (step.keyframe.postIK ? easedT : 1 - easedT);

    return {
      defenderFrame,
      attackerFrame,
      collisionMode: step.collisionMode,
      postIK: activePostIK,
      postIKT,
      cameraTargetY,
    };
  }
}
