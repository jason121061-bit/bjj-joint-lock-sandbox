import type { CameraPresetId, ScenarioConfig } from '../model/types';

export interface TopStripCallbacks {
  onSelectScenario: (id: string) => void;
  onSelectCamera: (id: CameraPresetId) => void;
}

const CAMERA_BUTTONS: Array<{ id: CameraPresetId; label: string; isSecondary?: boolean }> = [
  { id: 'iso', label: '斜视' },
  { id: 'front', label: '正视' },
  { id: 'side', label: '侧视' },
  { id: 'top', label: '俯视' },
  { id: 'closeup', label: '特写' },
  { id: 'reset', label: '重置视角', isSecondary: true },
];

export class TopStrip {
  private activeCam: CameraPresetId = 'iso';
  private camBtns = new Map<CameraPresetId, HTMLButtonElement>();
  private scenarioBtns = new Map<string, HTMLButtonElement>();

  constructor(
    private readonly host: HTMLElement,
    scenarios: ScenarioConfig[],
    activeScenarioId: string,
    private readonly cb: TopStripCallbacks,
  ) {
    this.host.innerHTML = '';

    const scenarioRow = document.createElement('div');
    scenarioRow.className = 'strip-scenarios';
    for (const sc of scenarios) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'touch-btn' + (sc.id === activeScenarioId ? ' is-active' : '');
      btn.textContent = sc.shortLabel;
      btn.setAttribute('aria-pressed', String(sc.id === activeScenarioId));
      btn.addEventListener('click', () => this.cb.onSelectScenario(sc.id));
      this.scenarioBtns.set(sc.id, btn);
      scenarioRow.appendChild(btn);
    }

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
        if (cam.id === 'reset') {
          this.setActiveCamera('iso');
        } else {
          this.setActiveCamera(cam.id);
        }
        this.cb.onSelectCamera(cam.id);
      });
      this.camBtns.set(cam.id, btn);
      cameraRow.appendChild(btn);
    }

    this.host.append(scenarioRow, cameraRow);
  }

  setActiveScenario(id: string): void {
    for (const [sid, btn] of this.scenarioBtns) {
      const on = sid === id;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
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
