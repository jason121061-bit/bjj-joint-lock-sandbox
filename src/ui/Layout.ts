export interface LayoutElements {
  root: HTMLElement;
  stageRegion: HTMLElement;
  sideColumn: HTMLElement;
  topStripHost: HTMLElement;
  dashboardHost: HTMLElement;
  controlPanelHost: HTMLElement;
}

/**
 * 构建响应式固定骨架：
 * - 手机竖屏：上画布(46%固定不滚) -> 细栏 -> 常驻仪表 -> 独立滚动控制区
 * - 电脑版/手机横屏：左画布、右面板，功能完全一致
 */
export function createLayout(mount: HTMLElement): LayoutElements {
  const root = document.createElement('div');
  root.className = 'app-shell';

  const stageRegion = document.createElement('div');
  stageRegion.className = 'stage-region';

  // 画布内唯一极简图例标注（无交互，不压住关键关节）
  const legend = document.createElement('div');
  legend.className = 'stage-legend';
  legend.setAttribute('aria-hidden', 'true');
  legend.innerHTML = `
    <span class="legend-item"><span class="swatch" style="background:#f2eee5"></span>前胸</span>
    <span class="legend-item"><span class="swatch" style="background:#323b48"></span>后背</span>
    <span class="legend-item"><span class="swatch" style="background:#3898ec"></span>左肢</span>
    <span class="legend-item"><span class="swatch" style="background:#9aa3ae"></span>右肢</span>
  `;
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
  controlPanelHost.setAttribute('aria-label', '控制与验收面板');

  sideColumn.append(topStripHost, dashboardHost, controlPanelHost);
  root.append(stageRegion, sideColumn);
  mount.innerHTML = '';
  mount.appendChild(root);

  return { root, stageRegion, sideColumn, topStripHost, dashboardHost, controlPanelHost };
}
