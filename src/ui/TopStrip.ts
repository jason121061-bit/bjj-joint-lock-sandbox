import type { CameraPresetId, ScenarioConfig } from '../model/types';

export interface TopStripCallbacks {
  onSelectScenario: (id: string) => void;
  onSelectCamera: (id: CameraPresetId) => void;
  onToggleAttacker: () => void;
}

const CAMERA_BUTTONS: Array<{ id: CameraPresetId; label: string; isSecondary?: boolean }> = [
  { id: 'iso', label: '斜视' },
  { id: 'front', label: '正视' },
  { id: 'side', label: '侧视' },
  { id: 'top', label: '俯视' },
  { id: 'closeup', label: '特写' },
  { id: 'reset', label: '重置视角', isSecondary: true },
];

/**
 * 紧凑双行工具栏（手机竖屏保留充裕控制滚动高度）：
 * - 行 1：左侧固定「双人 / 支点」切换按钮 + 右侧可横滑的全部 11 个无道服场景（摔 -> 压 -> 锁 -> 绞）
 * - 行 2：斜视 / 正视 / 侧视 / 俯视 / 特写 / 重置视角（全部 >=44x44px 热区）
 */
export class TopStrip {
  private activeCam: CameraPresetId = 'iso';
  private camBtns = new Map<CameraPresetId, HTMLButtonElement>();
  private scenarioBtns = new Map<string, HTMLButtonElement>();
  private dualBtn: HTMLButtonElement;

  constructor(
    private readonly host: HTMLElement,
    scenarios: ScenarioConfig[],
    activeScenarioId: string,
    showAttacker: boolean,
    private readonly cb: TopStripCallbacks,
  ) {
    this.host.innerHTML = '';

    const row1 = document.createElement('div');
    row1.className = 'strip-row-top';

    this.dualBtn = document.createElement('button');
    this.dualBtn.type = 'button';
    this.dualBtn.className = 'touch-btn dual-toggle-btn';
    this.dualBtn.addEventListener('click', () => this.cb.onToggleAttacker());
    this.setShowAttacker(showAttacker);
    row1.appendChild(this.dualBtn);

    const scenarioRow = document.createElement('div');
    scenarioRow.className = 'strip-scenarios';
    for (const sc of scenarios) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'touch-btn scenario-pill' + (sc.id === activeScenarioId ? ' is-active' : '');
      btn.dataset.category = sc.category;
      btn.textContent = sc.shortLabel;
      btn.setAttribute('aria-pressed', String(sc.id === activeScenarioId));
      btn.addEventListener('click', () => this.cb.onSelectScenario(sc.id));
      this.scenarioBtns.set(sc.id, btn);
      scenarioRow.appendChild(btn);
    }
    row1.appendChild(scenarioRow);

    const cameraRow = document.createElement('div');
    cameraRow.className = 'strip-cameras';
    for (const cam of CAMERA_BUTTONS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'touch-btn cam-touch-btn' + (cam.isSecondary ? ' is-secondary' : '');
      if (cam.id === 'iso') btn.classList.add('is-active');
      btn.textContent = cam.label;
      btn.dataset.cam = cam.id;
      btn.addEventListener('click', () => {
        this.setActiveCamera(cam.id === 'reset' ? 'iso' : cam.id);
        this.cb.onSelectCamera(cam.id);
      });
      this.camBtns.set(cam.id, btn);
      cameraRow.appendChild(btn);
    }

    this.host.append(row1, cameraRow);
  }

  setShowAttacker(on: boolean): void {
    this.dualBtn.textContent = on ? '双人实体' : '仅看支点';
    this.dualBtn.classList.toggle('is-teal', on);
    this.dualBtn.setAttribute('aria-pressed', String(on));
  }

  setActiveScenario(id: string): void {
    for (const [sid, btn] of this.scenarioBtns) {
      const on = sid === id;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
      if (on) {
        btn.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      }
    }
  }

  setActiveCamera(id: CameraPresetId): void {
    this.activeCam = id;
    for (const [cid, btn] of this.camBtns) {
      if (cid === 'reset') continue;
      btn.classList.toggle('is-active', cid === this.activeCam);
    }
  }
}
