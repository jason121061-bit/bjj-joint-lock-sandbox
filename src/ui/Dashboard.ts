import type { MechanicsOutput, VerdictCode } from '../model/types';

const VERDICT_COLORS: Record<VerdictCode, string> = {
  no_threat: '#64748b',
  forming: '#2563eb',
  gap_escapable: '#d97706',
  over_limit: '#dc2626',
  silent_risk: '#b91c1c',
};

function levelColor(v: number): string {
  if (v >= 7.2) return '#dc2626';
  if (v >= 4.2) return '#d97706';
  return '#151d28';
}

/**
 * 常驻仪表栏：固定展示疼痛、损伤、余量消除、支点闭合、一句话判定、杠杆倍率与诚实声明。
 */
export class Dashboard {
  private painEl: HTMLElement;
  private damageEl: HTMLElement;
  private slackEl: HTMLElement;
  private fulcrumEl: HTMLElement;
  private dotEl: HTMLElement;
  private verdictEl: HTMLElement;
  private leverEl: HTMLElement;

  constructor(host: HTMLElement) {
    host.innerHTML = `
      <div class="metrics-grid">
        <div class="metric-cell">
          <div class="metric-label">疼痛</div>
          <div class="metric-value" data-m="pain">0.0</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label">损伤</div>
          <div class="metric-value" data-m="damage">0.0</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label">余量消除</div>
          <div class="metric-value" data-m="slack">0%</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label">支点闭合</div>
          <div class="metric-value" data-m="fulcrum">0%</div>
        </div>
      </div>
      <div class="verdict-row">
        <div class="verdict-badge">
          <span class="verdict-dot" data-m="dot"></span>
          <span data-m="verdict">尚未形成威胁</span>
        </div>
        <span class="lever-pill" data-m="lever">杠杆 1.0×</span>
      </div>
      <div class="disclaimer-line">数值为教学示意，非实测</div>
    `;

    this.painEl = host.querySelector('[data-m="pain"]')!;
    this.damageEl = host.querySelector('[data-m="damage"]')!;
    this.slackEl = host.querySelector('[data-m="slack"]')!;
    this.fulcrumEl = host.querySelector('[data-m="fulcrum"]')!;
    this.dotEl = host.querySelector('[data-m="dot"]')!;
    this.verdictEl = host.querySelector('[data-m="verdict"]')!;
    this.leverEl = host.querySelector('[data-m="lever"]')!;
  }

  update(m: MechanicsOutput): void {
    this.painEl.textContent = m.pain.toFixed(1);
    this.painEl.style.color = levelColor(m.pain);
    this.damageEl.textContent = m.damage.toFixed(1);
    this.damageEl.style.color = levelColor(m.damage);
    this.slackEl.textContent = `${m.slackElim}%`;
    this.fulcrumEl.textContent = `${m.fulcrumClosed}%`;
    this.dotEl.style.background = VERDICT_COLORS[m.verdict];
    this.verdictEl.textContent = m.verdictText;
    this.leverEl.textContent = `杠杆 ${m.leverageMultiplier.toFixed(1)}×`;
  }
}
