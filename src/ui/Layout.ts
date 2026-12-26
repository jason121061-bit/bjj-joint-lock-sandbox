export interface LayoutElements {
  root: HTMLElement;
  stageRegion: HTMLElement;
  legendAttackerItem: HTMLElement;
  sideColumn: HTMLElement;
  topStripHost: HTMLElement;
  dashboardHost: HTMLElement;
  controlPanelHost: HTMLElement;
}

export function createLayout(mount: HTMLElement): LayoutElements {
  const root = document.createElement('div');
  root.className = 'app-shell';

  const stageRegion = document.createElement('div');
  stageRegion.className = 'stage-region';

  const legend = document.createElement('div');
  legend.className = 'stage-legend';
  legend.setAttribute('aria-hidden', 'true');
  legend.innerHTML = `
    <span class="legend-item"><span class="swatch" style="background:#f7f4ec"></span>前</span>
    <span class="legend-item"><span class="swatch" style="background:#2c3545"></span>背</span>
    <span class="legend-item"><span class="swatch" style="background:#2576d2"></span>左</span>
    <span class="legend-item"><span class="swatch" style="background:#8a96a6"></span>右(受攻)</span>
    <span class="legend-item" data-legend="attacker"><span class="swatch" style="background:#0f766e"></span>施技者</span>
    <span class="legend-item"><span class="swatch" style="background:#141820"></span>关节</span>
  `;
  const legendAttackerItem = legend.querySelector('[data-legend="attacker"]') as HTMLElement;
  stageRegion.appendChild(legend);

  const sideColumn = document.createElement('aside');
  sideColumn.className = 'side-column';

  const topStripHost = document.createElement('div');
  topStripHost.className = 'top-strip';
  topStripHost.setAttribute('role', 'toolbar');
  topStripHost.setAttribute('aria-label', '场景与视角栏');

  const dashboardHost = document.createElement('section');
  dashboardHost.className = 'dashboard';
  dashboardHost.setAttribute('aria-label', '常驻仪表');

  const controlPanelHost = document.createElement('div');
  controlPanelHost.className = 'panel-scroll';
  controlPanelHost.setAttribute('aria-label', '控制面板');

  sideColumn.append(topStripHost, dashboardHost, controlPanelHost);
  root.append(stageRegion, sideColumn);
  mount.innerHTML = '';
  mount.appendChild(root);

  return {
    root,
    stageRegion,
    legendAttackerItem,
    sideColumn,
    topStripHost,
    dashboardHost,
    controlPanelHost,
  };
}
