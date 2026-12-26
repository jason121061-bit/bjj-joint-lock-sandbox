import type {
  EvaluatedDefenseOption,
  PlaybackState,
  TechniqueEntry,
  TechniqueEvaluationResult,
} from '../engine/tacticalTypes';
import { getTechniqueById } from '../data/techniquesLibrary';

export interface TacticalPanelCallbacks {
  onChooseOption: (optionId: string) => void;
  onRetryDecision: () => void;
  onJumpToTechnique: (id: string) => void;
}

const COST_LABELS = {
  low: '低',
  medium: '中',
  high: '高',
};

export class TacticalPanel {
  private selectedOptionId: string | null = null;
  private lastTechId = '';
  private renderedStructKey = '';

  constructor(
    private readonly host: HTMLElement,
    private readonly callbacks: TacticalPanelCallbacks,
  ) {}

  setSelectedOption(optionId: string | null): void {
    this.selectedOptionId = optionId;
  }

  private buildStructKey(
    entry: TechniqueEntry,
    evalResult: TechniqueEvaluationResult,
    playback: PlaybackState,
  ): string {
    const warnFlags = evalResult.options.map((o) => (o.strengthWarning ? '1' : '0')).join('');
    return `${entry.id}|${this.selectedOptionId ?? ''}|${playback.waitingForDecision}|${playback.branchCompleted}|${evalResult.overallStrategy.recommendation}|${warnFlags}`;
  }

  /**
   * 高频滑块拖动就地更新胜率条、数值与预警文本，绝不销毁重建 innerHTML（彻底消除拖滑块掉帧）
   */
  syncMetricsInPlace(
    entry: TechniqueEntry,
    evalResult: TechniqueEvaluationResult,
    playback: PlaybackState,
  ): void {
    const nextKey = this.buildStructKey(entry, evalResult, playback);
    if (nextKey !== this.renderedStructKey || !this.host.querySelector('.tac-card')) {
      this.render(entry, evalResult, playback);
      return;
    }

    const activeOption: EvaluatedDefenseOption | undefined = this.selectedOptionId
      ? evalResult.options.find((o) => o.spec.id === this.selectedOptionId)
      : undefined;

    const displayedWin = activeOption ? activeOption.winRateAfter : evalResult.baselineWinRate;
    const oppWin = 100 - displayedWin;

    const deltaEl = this.host.querySelector<HTMLElement>('[data-role="eval-delta"]');
    if (deltaEl) {
      if (activeOption) {
        deltaEl.className = `eval-delta ${activeOption.winDeltaPct >= 0 ? 'is-pos' : 'is-neg'}`;
        deltaEl.textContent = `${activeOption.winRateBefore}% → ${activeOption.winRateAfter}% (${activeOption.winDeltaPct >= 0 ? '+' : ''}${activeOption.winDeltaPct}%)`;
      } else {
        deltaEl.className = 'eval-delta';
        deltaEl.textContent = `决策前基准 ${evalResult.baselineWinRate}%`;
      }
    }

    const barEl = this.host.querySelector<HTMLElement>('[data-role="eval-bar"]');
    if (barEl) barEl.setAttribute('aria-label', `我方胜率 ${displayedWin}% 对手 ${oppWin}%`);
    const barUser = this.host.querySelector<HTMLElement>('[data-role="eval-bar-user"]');
    if (barUser) barUser.style.width = `${displayedWin}%`;
    const lblUser = this.host.querySelector<HTMLElement>('[data-role="eval-lbl-user"]');
    if (lblUser) lblUser.textContent = `我方 ${displayedWin}%`;
    const lblOpp = this.host.querySelector<HTMLElement>('[data-role="eval-lbl-opp"]');
    if (lblOpp) lblOpp.textContent = `对手 ${oppWin}%`;

    const stratHead = this.host.querySelector<HTMLElement>('[data-role="strat-head"]');
    const stratText = this.host.querySelector<HTMLElement>('[data-role="strat-text"]');
    const overallStrat = evalResult.overallStrategy;
    const stratIcon = overallStrat.recommendation === 'wrestle_up' ? '🧍' : '🛡️';
    if (stratHead) stratHead.textContent = `${stratIcon} ${overallStrat.headline}`;
    if (stratText) stratText.textContent = overallStrat.rationale;

    for (const opt of evalResult.options) {
      const btn = this.host.querySelector<HTMLElement>(`[data-opt-id="${opt.spec.id}"]`);
      if (!btn) continue;
      const costPill = btn.querySelector<HTMLElement>('[data-role="opt-cost"]');
      if (costPill) {
        costPill.className = `opt-pill is-cost-${opt.cardioCostLevel}`;
        costPill.textContent = `消耗 ${COST_LABELS[opt.cardioCostLevel]}（-${opt.cardioCostPct}%）`;
      }
      const timingPill = btn.querySelector<HTMLElement>('[data-role="opt-timing"]');
      if (timingPill) {
        const timingClass =
          opt.timingStatus === 'ample'
            ? 'is-ample'
            : opt.timingStatus === 'tight'
              ? 'is-tight'
              : 'is-hard';
        timingPill.className = `opt-pill ${timingClass}`;
        timingPill.textContent = opt.timingLabel;
      }
      const warnEl = btn.querySelector<HTMLElement>('[data-role="opt-warn"]');
      if (warnEl && opt.strengthWarning) {
        warnEl.textContent = opt.strengthWarning;
      }
    }

    if (activeOption) {
      const revBadge = this.host.querySelector<HTMLElement>('[data-role="rev-badge"]');
      if (revBadge) {
        revBadge.className = `rev-badge is-${activeOption.rating}`;
        revBadge.textContent = activeOption.ratingBadge;
      }
      const revDelta = this.host.querySelector<HTMLElement>('[data-role="rev-delta"]');
      if (revDelta) {
        revDelta.textContent = `${activeOption.winRateBefore}% → ${activeOption.winRateAfter}%（${activeOption.winDeltaPct >= 0 ? '+' : ''}${activeOption.winDeltaPct}%）`;
      }
      const revCost = this.host.querySelector<HTMLElement>('[data-role="rev-cost"]');
      if (revCost) {
        revCost.textContent = `${COST_LABELS[activeOption.cardioCostLevel]}（-${activeOption.cardioCostPct}%）`;
      }
      const revTiming = this.host.querySelector<HTMLElement>('[data-role="rev-timing"]');
      if (revTiming) revTiming.textContent = activeOption.timingLabel;
      const revEnv = this.host.querySelector<HTMLElement>('[data-role="rev-env"]');
      if (revEnv) revEnv.textContent = activeOption.sweatRuleNote;
      const revWarn = this.host.querySelector<HTMLElement>('[data-role="rev-warn"]');
      if (revWarn && activeOption.strengthWarning) revWarn.textContent = activeOption.strengthWarning;
    }
  }

  render(
    entry: TechniqueEntry,
    evalResult: TechniqueEvaluationResult,
    playback: PlaybackState,
  ): void {
    if (this.lastTechId !== entry.id) {
      this.lastTechId = entry.id;
      this.selectedOptionId = playback.activeBranchId;
    }
    this.renderedStructKey = this.buildStructKey(entry, evalResult, playback);

    const activeOption: EvaluatedDefenseOption | undefined = this.selectedOptionId
      ? evalResult.options.find((o) => o.spec.id === this.selectedOptionId)
      : undefined;

    const displayedWin = activeOption ? activeOption.winRateAfter : evalResult.baselineWinRate;
    const oppWin = 100 - displayedWin;
    const deltaHtml = activeOption
      ? `<span class="eval-delta ${activeOption.winDeltaPct >= 0 ? 'is-pos' : 'is-neg'}" data-role="eval-delta">${activeOption.winRateBefore}% → ${activeOption.winRateAfter}% (${activeOption.winDeltaPct >= 0 ? '+' : ''}${activeOption.winDeltaPct}%)</span>`
      : `<span class="eval-delta" data-role="eval-delta">决策前基准 ${evalResult.baselineWinRate}%</span>`;

    const chokeBanner = entry.isChoke && entry.chokeSafetyNote
      ? `<div class="tac-choke-warn">${entry.chokeSafetyNote}</div>`
      : '';

    const linkedBtn = entry.linkedFullSceneId
      ? `<button type="button" class="tac-link-btn" data-jump="${entry.linkedFullSceneId}">▶ 进入完整 5 步推演：侧控接美国锁</button>`
      : '';

    const decisionClass = playback.waitingForDecision ? ' is-prompt-pulse' : '';

    const optionsHtml = evalResult.options
      .map((opt) => {
        const isSel = opt.spec.id === this.selectedOptionId;
        const timingClass =
          opt.timingStatus === 'ample'
            ? 'is-ample'
            : opt.timingStatus === 'tight'
              ? 'is-tight'
              : 'is-hard';
        const costClass = `is-cost-${opt.cardioCostLevel}`;
        const hasAnim = opt.spec.branchSteps.length > 0;
        return `
          <button
            type="button"
            class="opt-card${isSel ? ' is-selected' : ''}"
            data-opt-id="${opt.spec.id}"
            aria-pressed="${isSel}"
          >
            <div class="opt-head">
              <span class="opt-title">${opt.spec.label}</span>
              <span class="opt-tag">${hasAnim ? opt.spec.shortTag : '算分预览'}</span>
            </div>
            <div class="opt-metrics">
              <span class="opt-pill ${costClass}" data-role="opt-cost">消耗 ${COST_LABELS[opt.cardioCostLevel]}（-${opt.cardioCostPct}%）</span>
              <span class="opt-pill ${timingClass}" data-role="opt-timing">${opt.timingLabel}</span>
            </div>
            ${opt.strengthWarning ? `<div class="opt-warn" data-role="opt-warn">${opt.strengthWarning}</div>` : ''}
          </button>
        `;
      })
      .join('');

    const reviewHtml = activeOption ? this.buildReviewCard(activeOption) : '';

    const overallStrat = evalResult.overallStrategy;
    const stratIcon = overallStrat.recommendation === 'wrestle_up' ? '🧍' : '🛡️';

    this.host.innerHTML = `
      <div class="tac-card">
        <div class="tac-header">
          <div>
            <div class="tac-title">${entry.name}</div>
            <div class="tac-sub">${entry.tier === 'full_interactive' ? '完整推演场景' : 'Phase 2 基础位姿'} · ${entry.enName}</div>
          </div>
          <span class="tac-tier-pill ${entry.tier === 'full_interactive' ? 'is-full' : 'is-base'}">
            ${entry.tier === 'full_interactive' ? '5 步可播' : '基础位姿'}
          </span>
        </div>
        <p class="tac-summary">${entry.summary}</p>
        ${chokeBanner}
        ${linkedBtn}

        <div class="eval-block">
          <div class="eval-top">
            <span class="eval-label">象棋式局势评估</span>
            ${deltaHtml}
          </div>
          <div class="eval-bar" data-role="eval-bar" role="img" aria-label="我方胜率 ${displayedWin}% 对手 ${oppWin}%">
            <div class="eval-bar-user" data-role="eval-bar-user" style="width:${displayedWin}%"></div>
            <div class="eval-bar-opp"></div>
            <div class="eval-bar-labels">
              <span data-role="eval-lbl-user">我方 ${displayedWin}%</span>
              <span data-role="eval-lbl-opp">对手 ${oppWin}%</span>
            </div>
          </div>
          <div class="eval-disclaimer">数值为教学示意，非实测概率</div>
        </div>

        <div class="strat-box ${overallStrat.recommendation === 'wrestle_up' ? 'is-stand' : 'is-guard'}">
          <div class="strat-head" data-role="strat-head">${stratIcon} ${overallStrat.headline}</div>
          <div class="strat-text" data-role="strat-text">${overallStrat.rationale}</div>
        </div>

        <div class="opt-section${decisionClass}">
          <div class="opt-prompt">${entry.decisionPrompt ?? '请选择你的防守应对：'}</div>
          <div class="opt-list">${optionsHtml}</div>
        </div>

        ${reviewHtml}
      </div>
    `;

    this.host.querySelectorAll<HTMLButtonElement>('[data-opt-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.optId!;
        this.selectedOptionId = id;
        this.callbacks.onChooseOption(id);
      });
    });

    const retryBtn = this.host.querySelector<HTMLButtonElement>('[data-retry]');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        this.selectedOptionId = null;
        this.callbacks.onRetryDecision();
      });
    }

    this.host.querySelectorAll<HTMLButtonElement>('[data-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.jump!;
        this.callbacks.onJumpToTechnique(id);
      });
    });
  }

  private buildReviewCard(opt: EvaluatedDefenseOption): string {
    const ratingClass = `is-${opt.rating}`;
    const prosList = opt.spec.pros.map((p) => `<li>${p}</li>`).join('');
    const consList = opt.spec.cons.map((c) => `<li>${c}</li>`).join('');
    const nextEntry = opt.spec.nextSceneId ? getTechniqueById(opt.spec.nextSceneId) : null;
    const nextBtn = nextEntry
      ? `<button type="button" class="rev-next-btn" data-jump="${nextEntry.id}">顺势查看下一步：${nextEntry.name} →</button>`
      : '';

    return `
      <div class="review-card ${ratingClass}">
        <div class="rev-head">
          <span class="rev-badge ${ratingClass}" data-role="rev-badge">${opt.ratingBadge}</span>
          <span class="rev-delta" data-role="rev-delta">${opt.winRateBefore}% → ${opt.winRateAfter}%（${opt.winDeltaPct >= 0 ? '+' : ''}${opt.winDeltaPct}%）</span>
        </div>
        <div class="rev-meta">
          <span>预计消耗：<strong data-role="rev-cost">${COST_LABELS[opt.cardioCostLevel]}（-${opt.cardioCostPct}%）</strong></span>
          <span>时机：<strong data-role="rev-timing">${opt.timingLabel}</strong></span>
        </div>
        <div class="rev-env" data-role="rev-env">${opt.sweatRuleNote}</div>
        ${opt.strengthWarning ? `<div class="rev-warn" data-role="rev-warn">${opt.strengthWarning}</div>` : ''}
        <div class="rev-cols">
          <div>
            <div class="rev-sub is-good">优点 / 特色</div>
            <ul>${prosList}</ul>
          </div>
          <div>
            <div class="rev-sub is-bad">缺点 / 风险</div>
            <ul>${consList}</ul>
          </div>
        </div>
        <div class="rev-hint"><strong>衔接建议：</strong>${opt.spec.nextStepHint}</div>
        <div class="rev-actions">
          <button type="button" class="rev-retry-btn" data-retry>↺ 换一招试试</button>
          ${nextBtn}
        </div>
      </div>
    `;
  }
}
