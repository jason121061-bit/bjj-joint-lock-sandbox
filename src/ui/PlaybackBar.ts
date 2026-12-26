import type { PlaybackSpeed, PlaybackState } from '../engine/tacticalTypes';

export interface PlaybackBarCallbacks {
  onTogglePlay: () => void;
  onStepBack: () => void;
  onStepForward: () => void;
  onSeek: (timeSec: number) => void;
  onSpeed: (speed: PlaybackSpeed) => void;
}

const SPEEDS: PlaybackSpeed[] = [0.25, 0.5, 1.0];

export class PlaybackBar {
  private readonly stepTagEl: HTMLElement;
  private readonly stepTitleEl: HTMLElement;
  private readonly commentaryEl: HTMLElement;
  private readonly playBtn: HTMLButtonElement;
  private readonly prevBtn: HTMLButtonElement;
  private readonly nextBtn: HTMLButtonElement;
  private readonly scrubInput: HTMLInputElement;
  private readonly timeEl: HTMLElement;
  private readonly speedBtns = new Map<PlaybackSpeed, HTMLButtonElement>();
  private isScrubbing = false;

  constructor(host: HTMLElement, private readonly callbacks: PlaybackBarCallbacks) {
    host.innerHTML = `
      <div class="pb-commentary" data-comm-wrap>
        <div class="pb-comm-head">
          <span class="pb-step-tag" data-step-tag>Step 1</span>
          <span class="pb-step-title" data-step-title></span>
        </div>
        <div class="pb-comm-text" data-commentary></div>
      </div>
      <div class="pb-controls">
        <div class="pb-btn-group">
          <button type="button" class="pb-btn" data-prev aria-label="上一步">⏮</button>
          <button type="button" class="pb-btn pb-btn-play" data-play aria-label="播放或暂停">▶ 播放</button>
          <button type="button" class="pb-btn" data-next aria-label="下一步">⏭</button>
        </div>
        <div class="pb-scrub-wrap">
          <input type="range" class="pb-scrub" data-scrub min="0" max="1" step="0.01" value="0" aria-label="动画进度条" />
          <span class="pb-time" data-time>0.0s</span>
        </div>
        <div class="pb-speeds" role="group" aria-label="播放倍速">
          ${SPEEDS.map((s) => `<button type="button" class="pb-speed" data-speed="${s}">${s}x</button>`).join('')}
        </div>
      </div>
    `;

    this.stepTagEl = host.querySelector('[data-step-tag]') as HTMLElement;
    this.stepTitleEl = host.querySelector('[data-step-title]') as HTMLElement;
    this.commentaryEl = host.querySelector('[data-commentary]') as HTMLElement;
    this.playBtn = host.querySelector('[data-play]') as HTMLButtonElement;
    this.prevBtn = host.querySelector('[data-prev]') as HTMLButtonElement;
    this.nextBtn = host.querySelector('[data-next]') as HTMLButtonElement;
    this.scrubInput = host.querySelector('[data-scrub]') as HTMLInputElement;
    this.timeEl = host.querySelector('[data-time]') as HTMLElement;

    this.playBtn.addEventListener('click', () => this.callbacks.onTogglePlay());
    this.prevBtn.addEventListener('click', () => this.callbacks.onStepBack());
    this.nextBtn.addEventListener('click', () => this.callbacks.onStepForward());

    this.scrubInput.addEventListener('pointerdown', () => {
      this.isScrubbing = true;
    });
    this.scrubInput.addEventListener('pointerup', () => {
      this.isScrubbing = false;
    });
    this.scrubInput.addEventListener('change', () => {
      this.isScrubbing = false;
    });
    this.scrubInput.addEventListener('input', () => {
      this.callbacks.onSeek(Number(this.scrubInput.value));
    });

    for (const s of SPEEDS) {
      const btn = host.querySelector(`[data-speed="${s}"]`) as HTMLButtonElement;
      btn.addEventListener('click', () => this.callbacks.onSpeed(s));
      this.speedBtns.set(s, btn);
    }
  }

  sync(state: PlaybackState): void {
    const decisionBadge = state.waitingForDecision ? ' · ⏸ 待选择' : '';
    this.stepTagEl.textContent = `Step ${state.currentStepNumber} / ${state.totalStepCount}${decisionBadge}`;
    this.stepTagEl.classList.toggle('is-decision', state.waitingForDecision);
    this.stepTitleEl.textContent = state.currentStepTitle;
    this.commentaryEl.textContent = state.currentCommentary;

    const total = Math.max(0, state.totalDurationSec);
    this.playBtn.disabled = total <= 0;
    this.playBtn.textContent = state.isPlaying
      ? '⏸ 暂停'
      : state.waitingForDecision
        ? '↺ 重放'
        : state.branchCompleted
          ? '↺ 重播'
          : '▶ 播放';
    this.prevBtn.disabled = state.currentStepIndex <= 0;
    this.nextBtn.disabled = state.currentStepIndex >= state.totalStepCount - 1;

    this.scrubInput.disabled = total <= 0;
    this.scrubInput.max = String(Math.max(0.01, total));
    if (!this.isScrubbing) {
      this.scrubInput.value = String(Math.min(total, state.currentTimeSec));
    }
    this.timeEl.textContent = `${state.currentTimeSec.toFixed(1)} / ${total.toFixed(1)}s`;

    for (const [s, btn] of this.speedBtns) {
      const active = Math.abs(s - state.speed) < 0.01;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
  }
}
