import { BI_ARTICULAR_MUSCLES } from '../body/AnatomyOverlay';
import type {
  AdvancedPartId,
  AnatomyLayerState,
  BiArticularMuscleId,
  FlexibilityLevel,
  JointAngles,
  ScenarioConfig,
  SliderDef,
} from '../model/types';
import { ADV_PART_SLIDERS, type AppState } from '../state/store';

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
  onTransitionScenario: (targetId: string) => void;
  onSelectAdvPart: (part: AdvancedPartId) => void;
  onAdvJointChange: (key: keyof JointAngles, targetDeg: number) => void;
  onResetAdvJoints: () => void;
  onToggleAnatomyLayer: (layer: keyof AnatomyLayerState) => void;
  onFocusMuscle: (id: BiArticularMuscleId | null) => void;
}

const FLEX_OPTIONS: Array<{ id: FlexibilityLevel; label: string }> = [
  { id: 'tight', label: '偏紧' },
  { id: 'average', label: '常人' },
  { id: 'flexible', label: '柔韧' },
];

const ADV_PARTS: AdvancedPartId[] = ['elbow_forearm', 'shoulder', 'hip', 'knee_shin', 'neck_spine'];

export class ControlPanel {
  private sliderInputs = new Map<string, HTMLInputElement>();
  private sliderValues = new Map<string, HTMLElement>();
  private sliderBlocks = new Map<string, HTMLElement>();
  private sliderDescs = new Map<string, HTMLElement>();
  private sliderDefs = new Map<string, SliderDef>();
  private fulcrumBtns = new Map<string, HTMLButtonElement>();
  private gripBtns = new Map<string, HTMLButtonElement>();
  private flexBtns = new Map<FlexibilityLevel, HTMLButtonElement>();
  private advPartBtns = new Map<AdvancedPartId, HTMLButtonElement>();
  private advSlidersHost: HTMLElement | null = null;
  private advInputs = new Map<keyof JointAngles, { input: HTMLInputElement; valEl: HTMLElement; block: HTMLElement }>();
  private lastAdvPart: AdvancedPartId | null = null;
  private layerBtns = new Map<keyof AnatomyLayerState, HTMLButtonElement>();
  private muscleBtns = new Map<BiArticularMuscleId, HTMLButtonElement>();
  private muscleInfoEl: HTMLElement | null = null;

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
    this.advPartBtns.clear();
    this.advInputs.clear();
    this.lastAdvPart = null;
    this.layerBtns.clear();
    this.muscleBtns.clear();

    // 1. 情境滑杆 + 顺势过渡连招卡片
    const sliderCard = document.createElement('section');
    sliderCard.className = 'panel-card';
    const head = document.createElement('div');
    head.className = 'card-head';
    head.innerHTML = `<div><h2 class="card-title">${sc.phaseBadge} · ${sc.name}</h2><p class="card-sub" data-role="detail-note">${state.mechanics.detailNote}</p></div>`;
    this.detailNoteEl = head.querySelector('[data-role="detail-note"]');
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'touch-btn is-secondary';
    resetBtn.textContent = '重置本招';
    resetBtn.addEventListener('click', () => this.cb.onResetPose());
    head.appendChild(resetBtn);
    sliderCard.appendChild(head);

    if (sc.transitions.length > 0) {
      const transWrap = document.createElement('div');
      transWrap.className = 'transition-bar';
      const lbl = document.createElement('span');
      lbl.className = 'transition-lbl';
      lbl.textContent = '顺势过渡 →';
      transWrap.appendChild(lbl);
      for (const tr of sc.transitions) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'touch-btn transition-btn';
        btn.textContent = tr.label;
        btn.addEventListener('click', () => this.cb.onTransitionScenario(tr.targetId));
        transWrap.appendChild(btn);
      }
      sliderCard.appendChild(transWrap);
    }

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
        <span class="card-sub">也可轻点 3D 虚线框或垫块</span>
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
    gripRow.style.gridTemplateColumns = `repeat(${Math.min(3, sc.grips.length)}, minmax(0, 1fr))`;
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
    this.atkInput!.addEventListener('input', () => {
      const val = Number(this.atkInput!.value);
      if (this.atkVal) this.atkVal.textContent = `${val} kg`;
      this.cb.onAttackerKg(val);
    });
    this.defInput!.addEventListener('input', () => {
      const val = Number(this.defInput!.value);
      if (this.defVal) this.defVal.textContent = `${val} kg`;
      this.cb.onDefenderKg(val);
    });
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

    // 4. 进阶：单关节精调（默认收起，绿区为常见成年人活动范围，红区超界）
    const advAcc = document.createElement('details');
    advAcc.className = 'accordion';
    advAcc.innerHTML = `<summary class="accordion-summary"><span>进阶：单关节精调</span><span>展开 ▾</span></summary>`;
    const advBody = document.createElement('div');
    advBody.className = 'accordion-body';
    const advNote = document.createElement('div');
    advNote.textContent = '绿色区间为一般成年人常见活动范围参考，红色为超界警示（非医学受伤阈值）。';
    advBody.appendChild(advNote);

    const partRow = document.createElement('div');
    partRow.className = 'adv-part-row';
    for (const pid of ADV_PARTS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'touch-btn adv-part-btn';
      btn.textContent = ADV_PART_SLIDERS[pid].label;
      btn.addEventListener('click', () => this.cb.onSelectAdvPart(pid));
      this.advPartBtns.set(pid, btn);
      partRow.appendChild(btn);
    }
    advBody.appendChild(partRow);

    this.advSlidersHost = document.createElement('div');
    this.advSlidersHost.className = 'adv-sliders-host';
    advBody.appendChild(this.advSlidersHost);

    const resetAdvBtn = document.createElement('button');
    resetAdvBtn.type = 'button';
    resetAdvBtn.className = 'touch-btn is-secondary action-btn';
    resetAdvBtn.textContent = '归零精调偏移';
    resetAdvBtn.addEventListener('click', () => this.cb.onResetAdvJoints());
    advBody.appendChild(resetAdvBtn);

    advAcc.appendChild(advBody);
    this.host.appendChild(advAcc);

    // 5. 解剖图层与筋膜链（默认收起，支持点击肌肉平滑拉近镜头）
    const anatAcc = document.createElement('details');
    anatAcc.className = 'accordion';
    anatAcc.innerHTML = `<summary class="accordion-summary"><span>解剖图层与筋膜链</span><span>展开 ▾</span></summary>`;
    const anatBody = document.createElement('div');
    anatBody.className = 'accordion-body';

    const curTarget = document.createElement('div');
    curTarget.innerHTML = `<strong>当前目标结构：</strong>${sc.targetStructureLabel}<br />${sc.targetStructureDesc}`;
    anatBody.appendChild(curTarget);

    const layerRow = document.createElement('div');
    layerRow.className = 'grip-row';
    const layerSpecs: Array<{ key: keyof AnatomyLayerState; label: string }> = [
      { key: 'primaryTissue', label: '目标韧带/血管' },
      { key: 'biArticularMuscles', label: '跨双关节肌肉' },
      { key: 'fasciaChains', label: '筋膜链(理论)' },
    ];
    for (const ls of layerSpecs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'touch-btn grip-btn';
      btn.textContent = ls.label;
      btn.addEventListener('click', () => this.cb.onToggleAnatomyLayer(ls.key));
      this.layerBtns.set(ls.key, btn);
      layerRow.appendChild(btn);
    }
    anatBody.appendChild(layerRow);

    const muscleTitle = document.createElement('div');
    muscleTitle.className = 'slider-label';
    muscleTitle.textContent = '点击跨双关节肌肉（镜头平滑移近）';
    anatBody.appendChild(muscleTitle);

    const muscleGrid = document.createElement('div');
    muscleGrid.className = 'muscle-grid';
    for (const m of BI_ARTICULAR_MUSCLES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'touch-btn muscle-btn';
      btn.innerHTML = `<span>${m.name}</span><small>${m.joints}</small>`;
      btn.addEventListener('click', () => this.cb.onFocusMuscle(m.id));
      this.muscleBtns.set(m.id, btn);
      muscleGrid.appendChild(btn);
    }
    anatBody.appendChild(muscleGrid);

    this.muscleInfoEl = document.createElement('div');
    this.muscleInfoEl.className = 'muscle-info-card';
    this.muscleInfoEl.hidden = true;
    anatBody.appendChild(this.muscleInfoEl);

    const fasciaNote = document.createElement('div');
    fasciaNote.className = 'fascia-note';
    fasciaNote.textContent = '注：筋膜链（琥珀金分段链条）属理论模型，力学证据不如骨骼、肌肉与韧带解剖结构扎实。';
    anatBody.appendChild(fasciaNote);

    anatAcc.appendChild(anatBody);
    this.host.appendChild(anatAcc);

    this.sync(sc, state);
  }

  private renderAdvSliders(state: AppState): void {
    if (!this.advSlidersHost) return;
    this.advSlidersHost.innerHTML = '';
    this.advInputs.clear();
    const spec = ADV_PART_SLIDERS[state.selectedAdvPart];

    for (const s of spec.sliders) {
      const curVal = state.dualPose.defender.pose[s.key] ?? 0;
      const span = s.max - s.min;
      const gStart = Math.max(0, Math.min(100, ((s.greenMin - s.min) / span) * 100));
      const gEnd = Math.max(0, Math.min(100, ((s.greenMax - s.min) / span) * 100));

      const block = document.createElement('div');
      block.className = 'slider-block';

      const top = document.createElement('div');
      top.className = 'slider-top';
      const lbl = document.createElement('label');
      lbl.className = 'slider-label';
      lbl.htmlFor = `adv-${s.key}`;
      lbl.textContent = s.label;
      const valEl = document.createElement('span');
      valEl.className = 'slider-value';
      top.append(lbl, valEl);

      const romBar = document.createElement('div');
      romBar.className = 'rom-bar';
      romBar.style.background = `linear-gradient(90deg, #dc2626 0%, #dc2626 ${gStart}%, #16a34a ${gStart}%, #16a34a ${gEnd}%, #dc2626 ${gEnd}%, #dc2626 100%)`;

      const track = document.createElement('div');
      track.className = 'slider-track-area';
      const input = document.createElement('input');
      input.type = 'range';
      input.id = `adv-${s.key}`;
      input.className = 'range-input';
      input.min = String(s.min);
      input.max = String(s.max);
      input.step = '1';
      input.value = String(Math.round(curVal));
      input.addEventListener('touchmove', (e) => e.stopPropagation(), { passive: true });
      input.addEventListener('input', () => {
        const cur = Number(input.value);
        const outOfRange = cur < s.greenMin || cur > s.greenMax;
        valEl.textContent = outOfRange ? `${cur}${s.unit}（超界）` : `${cur}${s.unit}`;
        valEl.style.color = outOfRange ? '#dc2626' : '#15803d';
        block.classList.toggle('is-overrange', outOfRange);
        this.cb.onAdvJointChange(s.key, cur);
      });
      track.appendChild(input);

      const hints = document.createElement('div');
      hints.className = 'slider-hints';
      hints.innerHTML = `<span>绿区：${s.greenMin}${s.unit} ～ ${s.greenMax}${s.unit}</span><span>超出为红区</span>`;

      block.append(top, romBar, track, hints);
      this.advSlidersHost.appendChild(block);
      this.advInputs.set(s.key, { input, valEl, block });
    }
  }

  /** rAF 节流轻刷新：跳过当前正在拖动的 input，仅更新说明文字与非焦点数值 */
  syncReadoutsOnly(sc: ScenarioConfig, state: AppState): void {
    const active = document.activeElement;
    for (const [id, input] of this.sliderInputs) {
      if (active === input) continue;
      const def = this.sliderDefs.get(id)!;
      const val = state.sliderValues[id] ?? def.defaultValue;
      if (Number(input.value) !== Math.round(val)) input.value = String(val);
      const lbl = this.sliderValues.get(id);
      if (lbl) lbl.textContent = this.formatVal(def, val);
    }
    if (active !== this.atkInput && this.atkVal) this.atkVal.textContent = `${state.body.attackerKg} kg`;
    if (active !== this.defInput && this.defVal) this.defVal.textContent = `${state.body.defenderKg} kg`;
    if (this.detailNoteEl) this.detailNoteEl.textContent = state.mechanics.detailNote;
    if (this.escapeMsgEl) {
      this.escapeMsgEl.textContent =
        state.escapeMessage || (state.mechanics.canEscape ? sc.escapeOpenDesc : sc.escapeBlockedDesc);
    }
    const advGroup = ADV_PART_SLIDERS[state.selectedAdvPart];
    for (const s of advGroup.sliders) {
      const entry = this.advInputs.get(s.key);
      if (!entry || active === entry.input) continue;
      const cur = Math.round(state.dualPose.defender.pose[s.key] ?? 0);
      if (Number(entry.input.value) !== cur) entry.input.value = String(cur);
      const outOfRange = cur < s.greenMin || cur > s.greenMax;
      entry.valEl.textContent = outOfRange ? `${cur}${s.unit}（超界）` : `${cur}${s.unit}`;
      entry.valEl.style.color = outOfRange ? '#dc2626' : '#15803d';
      entry.block.classList.toggle('is-overrange', outOfRange);
    }
  }

  sync(sc: ScenarioConfig, state: AppState): void {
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

    for (const [id, btn] of this.fulcrumBtns) {
      const on = state.enabledFulcrums.has(id);
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    }

    for (const [id, btn] of this.gripBtns) {
      const on = state.gripId === id;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    }
    const activeGrip = sc.grips.find((g) => g.id === state.gripId) ?? sc.grips[0];
    if (this.gripEffectEl) this.gripEffectEl.textContent = activeGrip.effectText;

    if (this.atkVal) this.atkVal.textContent = `${state.body.attackerKg} kg`;
    if (this.defVal) this.defVal.textContent = `${state.body.defenderKg} kg`;
    if (this.atkInput) this.atkInput.value = String(state.body.attackerKg);
    if (this.defInput) this.defInput.value = String(state.body.defenderKg);
    for (const [fid, btn] of this.flexBtns) {
      const on = state.body.flexibility === fid;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    }

    // 进阶单关节精调
    for (const [pid, btn] of this.advPartBtns) {
      const on = state.selectedAdvPart === pid;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    }
    if (this.lastAdvPart !== state.selectedAdvPart) {
      this.lastAdvPart = state.selectedAdvPart;
      this.renderAdvSliders(state);
    }
    const advGroup = ADV_PART_SLIDERS[state.selectedAdvPart];
    for (const s of advGroup.sliders) {
      const entry = this.advInputs.get(s.key);
      if (!entry) continue;
      const cur = Math.round(state.dualPose.defender.pose[s.key] ?? 0);
      if (Number(entry.input.value) !== cur) entry.input.value = String(cur);
      const outOfRange = cur < s.greenMin || cur > s.greenMax;
      entry.valEl.textContent = outOfRange ? `${cur}${s.unit}（超界）` : `${cur}${s.unit}`;
      entry.valEl.style.color = outOfRange ? '#dc2626' : '#15803d';
      entry.block.classList.toggle('is-overrange', outOfRange);
    }

    // 解剖图层与跨双关节肌肉卡
    for (const [layer, btn] of this.layerBtns) {
      const on = state.anatomyLayers[layer];
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    }
    for (const [mid, btn] of this.muscleBtns) {
      const on = state.focusedMuscle === mid;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    }
    if (this.muscleInfoEl) {
      const info = BI_ARTICULAR_MUSCLES.find((m) => m.id === state.focusedMuscle);
      if (info) {
        this.muscleInfoEl.hidden = false;
        this.muscleInfoEl.innerHTML = `<strong>${info.name}（${info.joints}）</strong><br />起点 → 止点：${info.originInsertion}<br />${info.note}`;
      } else {
        this.muscleInfoEl.hidden = true;
      }
    }

    if (this.detailNoteEl) this.detailNoteEl.textContent = state.mechanics.detailNote;
    if (this.escapeMsgEl) {
      this.escapeMsgEl.textContent =
        state.escapeMessage || (state.mechanics.canEscape ? sc.escapeOpenDesc : sc.escapeBlockedDesc);
    }
  }

  private formatVal(def: SliderDef, value: number): string {
    if (def.formatValue) return def.formatValue(value);
    return `${Math.round(value)}${def.unit}`;
  }
}
