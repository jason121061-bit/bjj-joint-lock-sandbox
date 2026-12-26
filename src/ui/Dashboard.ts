import type { DashboardMetrics, VerdictCode } from '../model/types';

const VERDICT_DOT_COLORS: Record<VerdictCode, string> = {
  no_threat: '#64748b',
  forming: '#2563eb',
  gap_escapable: '#d97706',
  over_limit: '#dc2626',
  silent_risk: '#b91c1c',
};

/**
 * 常驻仪表栏：固定展示疼痛、损伤、余量消除、支点闭合、一句话判定与教学示意声明。
 */
export class Dashboard {
  private painEl: HTMLElement;
  private damageEl: HTMLElement;
  private slackEl: HTMLElement;
  private fulcrumEl: HTMLElement;
  private dotEl: HTMLElement;
  private verdictEl: HTMLElement;

  constructor(host: HTMLElement) {
    host.innerHTML = `
      <div class="metrics-grid">
        <div class="metric-cell">
          <div class="metric-label">疼痛</div>
          <div class="metric-value" data-m="pain">--</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label">损伤</div>
          <div class="metric-value" data-m="damage">--</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label">余量消除</div>
          <div class="metric-value" data-m="slack">--</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label">支点闭合</div>
          <div class="metric-value" data-m="fulcrum">--</div>
        </div>
      </div>
      <div class="verdict-row">
        <div class="verdict-badge">
          <span class="verdict-dot" data-m="dot"></span>
          <span data-m="verdict">尚未形成威胁</span>
        </div>
        <span class="disclaimer-text">数值为教学示意，非实测</span>
      </div>
    `;

    this.painEl = host.querySelector('[data-m="pain"]')!;
    this.damageEl = host.querySelector('[data-m="damage"]')!;
    this.slackEl = host.querySelector('[data-m="slack"]')!;
    this.fulcrumEl = host.querySelector('[data-m="fulcrum"]')!;
    this.dotEl = host.querySelector('[data-m="dot"]')!;
    this.verdictEl = host.querySelector('[data-m="verdict"]')!;
  }

  update(m: DashboardMetrics): void {
    this.painEl.textContent = m.pain === null ? '--' : `${m.pain.toFixed(1)}`;
    this.damageEl.textContent = m.damage === null ? '--' : `${m.damage.toFixed(1)}`;
    this.slackEl.textContent = m.slackElim === null ? '--' : `${Math.round(m.slackElim)}%`;
    this.fulcrumEl.textContent = m.fulcrumClosed === null ? '--' : `${Math.round(m.fulcrumClosed)}%`;
    this.dotEl.style.background = VERDICT_DOT_COLORS[m.verdict];
    this.verdictEl.textContent = m.verdictText;
  }
}
