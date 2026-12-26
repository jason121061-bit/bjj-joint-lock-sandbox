import type { FlexibilityLevel, ScenarioConfig, SliderDef } from '../model/types';
import type { AppState } from '../state/store';

export interface ControlPanelCallbacks {
  onSliderChange: (id: string, value: number) => void;
  onToggleFulcrum: (id: string) => void;
  onSealFulcrums: () => void;
  onPlayEscape: () => void;
  onSelectGrip: (id: string) => void;
  onAttackerKg: (kg: number) => void;
  onDefenderKg: (kg: number) => void;
  onFlexibility: (flex: FlexibilityLevel) => void;
  onResetPose: () => void;
}

const FLEX_OPTIONS: Array<{ id: FlexibilityLevel; label: string }> = [
  { id: 'tight', label: '偏紧' },
  { id: 'average', label: '常人' },
  { id: 'flexible', label: '柔韧' },
];

export class ControlPanel {
  private sliderInputs = new Map<string, HTMLInputElement>();
  private sliderValues = new Map<string, HTMLElement>();
  private sliderBlocks = new Map<string, HTMLElement>();
  private sliderDescs = new Map<string, HTMLElement>();
  private sliderDefs = new Map<string, SliderDef>();
  private fulcrumBtns = new Map<string, HTMLButtonElement>();
  private gripBtns = new Map<string, HTMLButtonElement>();
  private flexBtns = new Map<FlexibilityLevel, HTMLButtonElement>();
  private gripEffectEl: HTMLElement | null = null;
  private detailNoteEl: HTMLElement | null = null;
  private escapeMsgEl: HTMLElement | null = null;
  private atkInput: HTMLInputElement | null = null;
  private defInput: HTMLInputElement | null = null;
  private atkVal: HTMLElement | null = null;
  private defVal: HTMLElement | null = null;

  constructor(
    private readonly host: HTMLElement,
    private readonly cb: ControlPanelCallbacks,
  ) {}

  renderScenario(sc: ScenarioConfig, state: AppState): void {
    this.host.innerHTML = '';
    this.sliderInputs.clear();
    this.sliderValues.clear();
    this.sliderBlocks.clear();
    this.sliderDescs.clear();
    this.sliderDefs.clear();
    this.fulcrumBtns.clear();
    this.gripBtns.clear();
    this.flexBtns.clear();

    // 1. 情境滑杆卡片
    const sliderCard = document.createElement('section');
    sliderCard.className = 'panel-card';
    const head = document.createElement('div');
    head.className = 'card-head';
    head.innerHTML = `<div><h2 class="card-title">${sc.name} · 情境滑杆</h2><p class="card-sub" data-role="detail-note">${state.mechanics.detailNote}</p></div>`;
    this.detailNoteEl = head.querySelector('[data-role="detail-note"]');
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'touch-btn is-secondary';
    resetBtn.textContent = '重置本招';
    resetBtn.addEventListener('click', () => this.cb.onResetPose());
    head.appendChild(resetBtn);
    sliderCard.appendChild(head);

    for (const def of sc.sliders) {
      this.sliderDefs.set(def.id, def);
      const val = state.sliderValues[def.id] ?? def.defaultValue;

      const block = document.createElement('div');
      block.className = 'slider-block';

      const top = document.createElement('div');
      top.className = 'slider-top';
      const label = document.createElement('label');
      label.className = 'slider-label';
      label.htmlFor = `slider-${def.id}`;
      label.textContent = def.label;
      const valSpan = document.createElement('span');
      valSpan.className = 'slider-value';
      valSpan.textContent = this.formatVal(def, val);
      top.append(label, valSpan);

      const trackArea = document.createElement('div');
      trackArea.className = 'slider-track-area';
      const input = document.createElement('input');
      input.type = 'range';
      input.id = `slider-${def.id}`;
      input.className = 'range-input';
      input.min = String(def.min);
      input.max = String(def.max);
      input.step = String(def.step);
      input.value = String(val);
      input.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });
      input.addEventListener('input', () => {
        const num = Number(input.value);
        valSpan.textContent = this.formatVal(def, num);
        this.cb.onSliderChange(def.id, num);
      });
      trackArea.appendChild(input);

      const hints = document.createElement('div');
      hints.className = 'slider-hints';
      hints.innerHTML = `<span>${def.leftHint}</span><span>${def.rightHint}</span>`;

      const desc = document.createElement('div');
      desc.className = 'slider-desc';
      desc.textContent = def.description;

      block.append(top, trackArea, hints, desc);
      sliderCard.appendChild(block);

      this.sliderInputs.set(def.id, input);
      this.sliderValues.set(def.id, valSpan);
      this.sliderBlocks.set(def.id, block);
      this.sliderDescs.set(def.id, desc);
    }
    this.host.appendChild(sliderCard);

    // 2. 支点开关与逃脱演示
    const fulcrumCard = document.createElement('section');
    fulcrumCard.className = 'panel-card';
    fulcrumCard.innerHTML = `
      <div class="card-head">
        <h2 class="card-title">支点开关与逃脱演示</h2>
        <span class="card-sub">也可轻点 3D 垫块切换</span>
      </div>
    `;
    const fGrid = document.createElement('div');
    fGrid.className = 'fulcrum-grid';
    for (const f of sc.fulcrums) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'touch-btn fulcrum-btn';
      btn.innerHTML = `<span>${f.name}</span><small>权重 ${f.weight}%</small>`;
      btn.addEventListener('click', () => this.cb.onToggleFulcrum(f.id));
      this.fulcrumBtns.set(f.id, btn);
      fGrid.appendChild(btn);
    }
    fulcrumCard.appendChild(fGrid);

    const actionRow = document.createElement('div');
    actionRow.className = 'action-row';
    const escBtn = document.createElement('button');
    escBtn.type = 'button';
    escBtn.className = 'touch-btn is-active action-btn';
    escBtn.textContent = '模拟逃脱';
    escBtn.addEventListener('click', () => this.cb.onPlayEscape());

    const sealBtn = document.createElement('button');
    sealBtn.type = 'button';
    sealBtn.className = 'touch-btn is-secondary action-btn';
    sealBtn.textContent = '补支点封堵';
    sealBtn.addEventListener('click', () => this.cb.onSealFulcrums());
    actionRow.append(escBtn, sealBtn);
    fulcrumCard.appendChild(actionRow);

    const safety = document.createElement('div');
    safety.className = 'safety-note';
    safety.textContent = sc.escapeSafetyNote;
    fulcrumCard.appendChild(safety);

    const escMsg = document.createElement('div');
    escMsg.className = 'card-sub';
    escMsg.setAttribute('data-role', 'escape-msg');
    this.escapeMsgEl = escMsg;
    fulcrumCard.appendChild(escMsg);
    this.host.appendChild(fulcrumCard);

    // 3. 握法与体型差距
    const gripCard = document.createElement('section');
    gripCard.className = 'panel-card';
    gripCard.innerHTML = `<h2 class="card-title">握法与体型差距</h2>`;

    const gripRow = document.createElement('div');
    gripRow.className = 'grip-row';
    for (const g of sc.grips) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'touch-btn grip-btn';
      btn.textContent = g.name;
      btn.addEventListener('click', () => this.cb.onSelectGrip(g.id));
      this.gripBtns.set(g.id, btn);
      gripRow.appendChild(btn);
    }
    gripCard.appendChild(gripRow);

    const gripEff = document.createElement('p');
    gripEff.className = 'card-sub';
    this.gripEffectEl = gripEff;
    gripCard.appendChild(gripEff);

    const weightWrap = document.createElement('div');
    weightWrap.className = 'weight-grid';
    weightWrap.innerHTML = `
      <div class="slider-block">
        <div class="slider-top"><label class="slider-label" for="sl-atk-kg">施技者体重</label><span class="slider-value" id="val-atk-kg">${state.body.attackerKg} kg</span></div>
        <div class="slider-track-area"><input id="sl-atk-kg" class="range-input" type="range" min="45" max="125" step="1" value="${state.body.attackerKg}" /></div>
      </div>
      <div class="slider-block">
        <div class="slider-top"><label class="slider-label" for="sl-def-kg">受技者体重</label><span class="slider-value" id="val-def-kg">${state.body.defenderKg} kg</span></div>
        <div class="slider-track-area"><input id="sl-def-kg" class="range-input" type="range" min="45" max="125" step="1" value="${state.body.defenderKg}" /></div>
      </div>
    `;
    this.atkInput = weightWrap.querySelector('#sl-atk-kg');
    this.defInput = weightWrap.querySelector('#sl-def-kg');
    this.atkVal = weightWrap.querySelector('#val-atk-kg');
    this.defVal = weightWrap.querySelector('#val-def-kg');
    this.atkInput!.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });
    this.defInput!.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });
    this.atkInput!.addEventListener('input', () => this.cb.onAttackerKg(Number(this.atkInput!.value)));
    this.defInput!.addEventListener('input', () => this.cb.onDefenderKg(Number(this.defInput!.value)));
    gripCard.appendChild(weightWrap);

    const flexLabel = document.createElement('div');
    flexLabel.className = 'slider-label';
    flexLabel.textContent = '受技者柔韧度（影响损伤起始点）';
    gripCard.appendChild(flexLabel);

    const flexRow = document.createElement('div');
    flexRow.className = 'grip-row';
    for (const opt of FLEX_OPTIONS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'touch-btn grip-btn';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => this.cb.onFlexibility(opt.id));
      this.flexBtns.set(opt.id, btn);
      flexRow.appendChild(btn);
    }
    gripCard.appendChild(flexRow);
    this.host.appendChild(gripCard);

    // 4. 默认收起的折叠区（符合说明书第 3 节）
    const advAcc = document.createElement('details');
    advAcc.className = 'accordion';
    advAcc.innerHTML = `
      <summary class="accordion-summary"><span>进阶精调（第 5 阶段启用）</span><span>展开 ▾</span></summary>
      <div class="accordion-body">
        <div>当前阶段先专注把「十字固」实体模型与力学闭环做透；单关节绿/红区间精调将在第 5 阶段开放。</div>
      </div>
    `;
    this.host.appendChild(advAcc);

    const anatAcc = document.createElement('details');
    anatAcc.className = 'accordion';
    anatAcc.innerHTML = `
      <summary class="accordion-summary"><span>解剖图层（第 5 阶段启用完整版）</span><span>展开 ▾</span></summary>
      <div class="accordion-body">
        <div><strong>当前已高亮：</strong>${sc.targetStructureLabel}</div>
        <div>${sc.targetStructureDesc}</div>
        <div>完整的骨骼、双关节肌肉与筋膜链（将注明为理论模型）将在第 5 阶段开放。</div>
      </div>
    `;
    this.host.appendChild(anatAcc);

    this.sync(sc, state);
  }

  sync(sc: ScenarioConfig, state: AppState): void {
    // 滑杆数值与依赖支点置灰禁用
    for (const [id, input] of this.sliderInputs) {
      const def = this.sliderDefs.get(id)!;
      const val = state.sliderValues[id] ?? def.defaultValue;
      if (Number(input.value) !== Math.round(val)) input.value = String(val);
      const lbl = this.sliderValues.get(id);
      if (lbl) lbl.textContent = this.formatVal(def, val);

      const blocked = Boolean(def.requiresFulcrum && !state.enabledFulcrums.has(def.requiresFulcrum));
      input.disabled = blocked;
      this.sliderBlocks.get(id)?.classList.toggle('is-disabled', blocked);
      const desc = this.sliderDescs.get(id);
      if (desc) desc.textContent = blocked ? (def.disabledReason ?? def.description) : def.description;
    }

    // 支点按钮态
    for (const [id, btn] of this.fulcrumBtns) {
      const on = state.enabledFulcrums.has(id);
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    }

    // 握法按钮态与一句效果说明
    for (const [id, btn] of this.gripBtns) {
      const on = state.gripId === id;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    }
    const activeGrip = sc.grips.find((g) => g.id === state.gripId) ?? sc.grips[0];
    if (this.gripEffectEl) this.gripEffectEl.textContent = activeGrip.effectText;

    // 体重与柔韧度
    if (this.atkVal) this.atkVal.textContent = `${state.body.attackerKg} kg`;
    if (this.defVal) this.defVal.textContent = `${state.body.defenderKg} kg`;
    if (this.atkInput) this.atkInput.value = String(state.body.attackerKg);
    if (this.defInput) this.defInput.value = String(state.body.defenderKg);
    for (const [fid, btn] of this.flexBtns) {
      const on = state.body.flexibility === fid;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    }

    if (this.detailNoteEl) this.detailNoteEl.textContent = state.mechanics.detailNote;
    if (this.escapeMsgEl) {
      this.escapeMsgEl.textContent = state.escapeMessage || (state.mechanics.canEscape ? sc.escapeOpenDesc : sc.escapeBlockedDesc);
    }
  }

  private formatVal(def: SliderDef, value: number): string {
    if (def.formatValue) return def.formatValue(value);
    return `${Math.round(value)}${def.unit}`;
  }
}
