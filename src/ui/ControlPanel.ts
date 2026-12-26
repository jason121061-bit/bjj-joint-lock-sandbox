import type { ScenarioConfig, SliderDef } from '../model/types';

export interface ControlPanelCallbacks {
  onSliderChange: (id: string, value: number) => void;
  onResetPose: () => void;
}

/**
 * 独立滚动控制区：
 * - 第一阶段提供 3 根白话滑杆（带横向拖拽方向锁定，彻底避免横拉滑杆时带动页面上下晃动）；
 * - 补足足够长的阶段占位区块，供真手机 iPhone Safari 实测「滚面板时画布不动、长按不弹系统菜单」。
 */
export class ControlPanel {
  private sliderInputs = new Map<string, HTMLInputElement>();
  private sliderValues = new Map<string, HTMLElement>();
  private sliderDefs = new Map<string, SliderDef>();

  constructor(
    private readonly host: HTMLElement,
    private readonly cb: ControlPanelCallbacks,
  ) {}

  renderScenario(scenario: ScenarioConfig, values: Record<string, number>): void {
    this.host.innerHTML = '';
    this.sliderInputs.clear();
    this.sliderValues.clear();
    this.sliderDefs.clear();

    // 卡片 1：基础姿态测试滑杆（第 1 阶段）
    const sliderCard = document.createElement('section');
    sliderCard.className = 'panel-card';

    const head = document.createElement('div');
    head.className = 'card-head';
    head.innerHTML = `
      <div>
        <h2 class="card-title">${scenario.name}</h2>
        <p class="card-sub">${scenario.subtitle}</p>
      </div>
    `;
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'touch-btn is-secondary';
    resetBtn.textContent = '恢复默认姿势';
    resetBtn.addEventListener('click', () => this.cb.onResetPose());
    head.appendChild(resetBtn);
    sliderCard.appendChild(head);

    for (const def of scenario.sliders) {
      this.sliderDefs.set(def.id, def);
      const val = values[def.id] ?? def.defaultValue;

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

      // 阻止横向拉动滑杆时事件穿透导致控制区纵向晃动
      input.addEventListener(
        'touchmove',
        (e) => {
          e.stopPropagation();
        },
        { passive: true },
      );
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
    }

    this.host.appendChild(sliderCard);

    // 卡片 2：受技者配色与关键标志图例（便于真机 10 秒内核对正反/左右）
    const colorCard = document.createElement('section');
    colorCard.className = 'panel-card';
    colorCard.innerHTML = `
      <h2 class="card-title">人偶朝向与色弱友好配色</h2>
      <div class="color-key-row">
        <div class="color-key-item"><span class="swatch" style="background:#f2eee5"></span>前胸 / 正脸：浅暖白</div>
        <div class="color-key-item"><span class="swatch" style="background:#323b48"></span>后背 / 后脑：深石板灰</div>
        <div class="color-key-item"><span class="swatch" style="background:#3898ec"></span>左侧肢体：天青蓝</div>
        <div class="color-key-item"><span class="swatch" style="background:#9aa3ae"></span>右侧肢体：中性雾灰</div>
      </div>
      <p class="card-sub">
        右侧主受攻区采用低饱和雾灰与深炭灰球铰分隔，不会与后续阶段的“黄 → 红”受力高亮撞色。已立体做出：<strong>鼻子与下巴</strong>（判朝向）、<strong>大拇指</strong>（十字固关键）、<strong>跟骨脚跟与脚尖</strong>（足跟勾关键）。
      </p>
    `;
    this.host.appendChild(colorCard);

    // 卡片 3：真机手势验收自检清单（提供充足滚动高度）
    const checkCard = document.createElement('section');
    checkCard.className = 'panel-card';
    checkCard.innerHTML = `
      <h2 class="card-title">真手机验收自检清单（请上下滚动测试）</h2>
      <p class="card-sub">向下滑动本区域时，顶部 3D 画布应稳稳固定不动，页面整体不出现弹性乱跳。</p>
      <ul class="checklist">
        <li class="checklist-item"><span class="check-num">1</span><span><strong>单指拖动 3D 画布</strong>：只旋转观察视角，绝不扯动四肢。</span></li>
        <li class="checklist-item"><span class="check-num">2</span><span><strong>双指捏合 3D 画布</strong>：只缩放 3D 镜头，Safari 网页本身不会放大缩小。</span></li>
        <li class="checklist-item"><span class="check-num">3</span><span><strong>长按任意按钮或文字</strong>：不弹出 iOS 复制 / 查询 / 翻译系统菜单。</span></li>
        <li class="checklist-item"><span class="check-num">4</span><span><strong>横向拖动上方 3 根滑杆</strong>：人偶姿态实时跟随变化，下方滚动区不跟着上下晃动。</span></li>
        <li class="checklist-item"><span class="check-num">5</span><span><strong>点击顶部视角按钮与「重置视角」</strong>：镜头平滑切换并回到初始斜视构图。</span></li>
        <li class="checklist-item"><span class="check-num">6</span><span><strong>刘海与底部横条避让</strong>：安全区内按钮完整可见，可点区域均不小于 44×44px。</span></li>
      </ul>
    `;
    this.host.appendChild(checkCard);

    // 卡片 4：后续阶段模块占位（保持第一阶段边界清晰，不偷跑）
    const nextCard = document.createElement('section');
    nextCard.className = 'panel-card';
    nextCard.innerHTML = `
      <h2 class="card-title">后续阶段模块预留位（本阶段未启用）</h2>
      <p class="card-sub">当前仅开放第 1 阶段地基，等你在真机验收通过后再按阶段逐个启用：</p>
      <div class="placeholder-grid">
        <div class="placeholder-tile"><strong>第 2 阶段：十字固</strong><span>情境滑杆 + 支点垫块 + 逃脱演示</span></div>
        <div class="placeholder-tile"><strong>第 3 阶段：内侧足跟勾</strong><span>膝线锁死 + 静默撕裂风险曲线</span></div>
        <div class="placeholder-tile"><strong>第 4 阶段：其余五招</strong><span>美式 / 木村 / 膝十字 / 裸绞 / 三角</span></div>
        <div class="placeholder-tile"><strong>第 5 阶段：进阶与解剖</strong><span>单关节精调 + 肌肉韧带 + 筋膜链</span></div>
      </div>
    `;
    this.host.appendChild(nextCard);

    // 默认收起的折叠区外壳（符合第 3 节布局规范）
    const advAcc = document.createElement('details');
    advAcc.className = 'accordion';
    advAcc.innerHTML = `
      <summary class="accordion-summary"><span>进阶精调（第 5 阶段启用）</span><span>展开 ▾</span></summary>
      <div class="accordion-body">
        <div>此处将放置单关节精调滑杆，并用绿色标出成人常见活动范围、红色标出超界区间。界面绝不暴露专业动画术语（如三轴欧拉角）。</div>
      </div>
    `;
    this.host.appendChild(advAcc);

    const anatAcc = document.createElement('details');
    anatAcc.className = 'accordion';
    anatAcc.innerHTML = `
      <summary class="accordion-summary"><span>解剖图层与筋膜链（第 5 阶段启用）</span><span>展开 ▾</span></summary>
      <div class="accordion-body">
        <div>此处将放置骨骼、主要双关节肌肉（肱二头肌、腘绳肌、股直肌、腓肠肌）、韧带关节囊与颈部血管的分层开关。</div>
        <div>筋膜链将明确标注为“理论模型，证据不如解剖结构扎实”。</div>
      </div>
    `;
    this.host.appendChild(anatAcc);

    // 底部留白缓冲卡：确保在各种尺寸手机竖屏上都能顺畅上下滚动数百像素
    const bufferCard = document.createElement('section');
    bufferCard.className = 'panel-card';
    bufferCard.innerHTML = `
      <h2 class="card-title">滚动到底部边界标识</h2>
      <p class="card-sub">
        如果你已经看到这里，说明独立滚动区正常工作！此时请向上看一眼：<strong>顶部 3D 画布和常驻仪表应该始终停在原位没有跟着滚走。</strong>
        确认完第 1 阶段所有手感后，告诉我“通过”即可进入第 2 阶段（完整十字固）。
      </p>
    `;
    this.host.appendChild(bufferCard);
  }

  syncValues(values: Record<string, number>): void {
    for (const [id, input] of this.sliderInputs) {
      const def = this.sliderDefs.get(id);
      const val = values[id];
      if (def === undefined || val === undefined) continue;
      if (Number(input.value) !== val) input.value = String(val);
      const lbl = this.sliderValues.get(id);
      if (lbl) lbl.textContent = this.formatVal(def, val);
    }
  }

  private formatVal(def: SliderDef, value: number): string {
    if (def.formatValue) return def.formatValue(value);
    return `${Math.round(value)}${def.unit}`;
  }
}
