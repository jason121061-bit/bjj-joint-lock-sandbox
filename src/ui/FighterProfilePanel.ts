import type {
  FighterProfile,
  MatchEnvironment,
  RuleSet,
  SkillStage,
  SweatLevel,
} from '../engine/tacticalTypes';

export interface FighterProfileCallbacks {
  onChangeUser: (patch: Partial<FighterProfile>) => void;
  onChangeOpponent: (patch: Partial<FighterProfile>) => void;
  onChangeEnv: (patch: Partial<MatchEnvironment>) => void;
}

export class FighterProfilePanel {
  private activeTab: 'user' | 'opponent' = 'user';
  private userProfile: FighterProfile;
  private oppProfile: FighterProfile;
  private env: MatchEnvironment;

  constructor(
    private readonly host: HTMLElement,
    user: FighterProfile,
    opponent: FighterProfile,
    env: MatchEnvironment,
    private readonly callbacks: FighterProfileCallbacks,
  ) {
    this.userProfile = user;
    this.oppProfile = opponent;
    this.env = env;
    this.render();
  }

  update(user: FighterProfile, opponent: FighterProfile, env: MatchEnvironment): void {
    this.userProfile = user;
    this.oppProfile = opponent;
    this.env = env;
    this.syncValuesOnly();
  }

  private render(): void {
    const p = this.activeTab === 'user' ? this.userProfile : this.oppProfile;
    const staminaColor =
      p.currentStaminaPct < 30 ? 'is-low' : p.currentStaminaPct < 55 ? 'is-mid' : 'is-high';

    this.host.innerHTML = `
      <details class="fp-details" open>
        <summary class="fp-summary">
          <span>双方体格与实战参数</span>
          <span class="fp-summary-meta" data-fp-meta>${this.buildMetaText()}</span>
        </summary>
        <div class="fp-body">
          <div class="fp-env-row">
            <div class="fp-seg" role="group" aria-label="规则切换">
              <button type="button" class="fp-seg-btn${this.env.ruleSet === 'nogi' ? ' is-active' : ''}" data-rule="nogi">No-Gi 无道服</button>
              <button type="button" class="fp-seg-btn${this.env.ruleSet === 'gi' ? ' is-active' : ''}" data-rule="gi">Gi 有道服</button>
            </div>
            <div class="fp-seg" role="group" aria-label="汗水打滑度">
              <button type="button" class="fp-seg-btn${this.env.sweatLevel === 'low' ? ' is-active' : ''}" data-sweat="low">低汗</button>
              <button type="button" class="fp-seg-btn${this.env.sweatLevel === 'medium' ? ' is-active' : ''}" data-sweat="medium">中汗</button>
              <button type="button" class="fp-seg-btn${this.env.sweatLevel === 'high' ? ' is-active' : ''}" data-sweat="high">高汗</button>
            </div>
          </div>

          <div class="fp-tabs" role="tablist">
            <button type="button" class="fp-tab${this.activeTab === 'user' ? ' is-active' : ''}" data-tab="user" role="tab">我方（珊瑚橙/白）</button>
            <button type="button" class="fp-tab${this.activeTab === 'opponent' ? ' is-active' : ''}" data-tab="opponent" role="tab">对手（天蓝/深灰）</button>
          </div>

          <div class="fp-stamina-box">
            <div class="fp-slider-head">
              <span>当前剩余体能</span>
              <strong class="fp-stamina-val ${staminaColor}" data-val="currentStaminaPct">${Math.round(p.currentStaminaPct)}%</strong>
            </div>
            <input type="range" min="0" max="100" step="1" value="${p.currentStaminaPct}" data-field="currentStaminaPct" aria-label="当前剩余体能" />
            <div class="fp-stamina-bar"><div class="fp-stamina-fill ${staminaColor}" data-stamina-fill style="width:${p.currentStaminaPct}%"></div></div>
          </div>

          <div class="fp-grid">
            ${this.sliderHtml('heightCm', '身高', p.heightCm, 150, 205, 1, 'cm')}
            ${this.sliderHtml('weightKg', '体重', p.weightKg, 45, 125, 1, 'kg')}
            ${this.sliderHtml('wingspanCm', '臂展', p.wingspanCm, 150, 215, 1, 'cm')}
            ${this.sliderHtml('strength', '力量', p.strength, 1, 10, 1, '/10')}
            ${this.sliderHtml('cardio', '有氧抗耗', p.cardio, 1, 10, 1, '/10')}
          </div>

          <div class="fp-skill-row">
            <span class="fp-skill-label">技术阶段</span>
            <div class="fp-seg">
              <button type="button" class="fp-seg-btn${p.skillStage === 'beginner' ? ' is-active' : ''}" data-skill="beginner">初阶白带</button>
              <button type="button" class="fp-seg-btn${p.skillStage === 'intermediate' ? ' is-active' : ''}" data-skill="intermediate">进阶</button>
            </div>
          </div>
        </div>
      </details>
    `;

    this.host.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.tab as 'user' | 'opponent';
        this.render();
      });
    });

    this.host.querySelectorAll<HTMLButtonElement>('[data-rule]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ruleSet = btn.dataset.rule as RuleSet;
        this.env = { ...this.env, ruleSet };
        this.callbacks.onChangeEnv({ ruleSet });
        this.render();
      });
    });

    this.host.querySelectorAll<HTMLButtonElement>('[data-sweat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sweatLevel = btn.dataset.sweat as SweatLevel;
        this.env = { ...this.env, sweatLevel };
        this.callbacks.onChangeEnv({ sweatLevel });
        this.render();
      });
    });

    this.host.querySelectorAll<HTMLButtonElement>('[data-skill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const skillStage = btn.dataset.skill as SkillStage;
        if (this.activeTab === 'user') {
          this.userProfile = { ...this.userProfile, skillStage };
          this.callbacks.onChangeUser({ skillStage });
        } else {
          this.oppProfile = { ...this.oppProfile, skillStage };
          this.callbacks.onChangeOpponent({ skillStage });
        }
        this.render();
      });
    });

    this.host.querySelectorAll<HTMLInputElement>('[data-field]').forEach((input) => {
      input.addEventListener('input', () => {
        const field = input.dataset.field as keyof FighterProfile;
        const val = Number(input.value);
        if (this.activeTab === 'user') {
          this.userProfile = { ...this.userProfile, [field]: val };
          this.callbacks.onChangeUser({ [field]: val });
        } else {
          this.oppProfile = { ...this.oppProfile, [field]: val };
          this.callbacks.onChangeOpponent({ [field]: val });
        }
        this.syncValuesOnly();
      });
    });
  }

  private sliderHtml(
    field: keyof FighterProfile,
    label: string,
    val: number,
    min: number,
    max: number,
    step: number,
    unit: string,
  ): string {
    return `
      <label class="fp-slider-cell">
        <div class="fp-slider-head">
          <span>${label}</span>
          <strong data-val="${field}">${Math.round(val)}${unit}</strong>
        </div>
        <input type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-field="${field}" aria-label="${label}" />
      </label>
    `;
  }

  private buildMetaText(): string {
    const r = this.env.ruleSet === 'nogi' ? 'No-Gi' : 'Gi';
    const sw = this.env.sweatLevel === 'low' ? '低汗' : this.env.sweatLevel === 'high' ? '高汗' : '中汗';
    return `${r} · ${sw} · 体力 ${Math.round(this.userProfile.currentStaminaPct)}%`;
  }

  private syncValuesOnly(): void {
    const metaEl = this.host.querySelector('[data-fp-meta]');
    if (metaEl) metaEl.textContent = this.buildMetaText();

    const p = this.activeTab === 'user' ? this.userProfile : this.oppProfile;
    const units: Partial<Record<keyof FighterProfile, string>> = {
      heightCm: 'cm',
      weightKg: 'kg',
      wingspanCm: 'cm',
      strength: '/10',
      cardio: '/10',
      currentStaminaPct: '%',
    };
    for (const [k, unit] of Object.entries(units)) {
      const key = k as keyof FighterProfile;
      const val = Number(p[key]);
      const valEl = this.host.querySelector(`[data-val="${key}"]`);
      if (valEl) valEl.textContent = `${Math.round(val)}${unit}`;
      const inputEl = this.host.querySelector<HTMLInputElement>(`[data-field="${key}"]`);
      if (inputEl && document.activeElement !== inputEl) {
        inputEl.value = String(val);
      }
    }

    const staminaClass =
      p.currentStaminaPct < 30 ? 'is-low' : p.currentStaminaPct < 55 ? 'is-mid' : 'is-high';
    const fill = this.host.querySelector<HTMLElement>('[data-stamina-fill]');
    if (fill) {
      fill.style.width = `${p.currentStaminaPct}%`;
      fill.className = `fp-stamina-fill ${staminaClass}`;
    }
    const stVal = this.host.querySelector<HTMLElement>('[data-val="currentStaminaPct"]');
    if (stVal) stVal.className = `fp-stamina-val ${staminaClass}`;
  }
}
