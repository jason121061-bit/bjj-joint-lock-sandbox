export interface LayoutElements {
  root: HTMLElement;
  sidebarHost: HTMLElement;
  drawerBackdrop: HTMLElement;
  centerColumn: HTMLElement;
  centerToolbarHost: HTMLElement;
  stageRegion: HTMLElement;
  legendAttackerItem: HTMLElement;
  debugCapsulesBtn: HTMLButtonElement;
  playbackBarHost: HTMLElement;
  sideColumn: HTMLElement;
  tacticalScrollHost: HTMLElement;
  tacticalPanelHost: HTMLElement;
  profilePanelHost: HTMLElement;
  sandboxHost: HTMLElement;
  topStripHost: HTMLElement;
  dashboardHost: HTMLElement;
  controlPanelHost: HTMLElement;
  setMode: (mode: 'tactical' | 'sandbox') => void;
  setMobileDrawerOpen: (open: boolean) => void;
}

export function createLayout(mount: HTMLElement): LayoutElements {
  const root = document.createElement('div');
  root.className = 'app-shell mode-tactical';

  // === 左侧栏：20 项动作库清单（桌面常驻，手机抽屉） ===
  const drawerBackdrop = document.createElement('div');
  drawerBackdrop.className = 'drawer-backdrop';

  const sidebarHost = document.createElement('nav');
  sidebarHost.className = 'lib-sidebar';
  sidebarHost.setAttribute('aria-label', '柔术动作库清单');

  // === 中央区：模式/视角栏 + 3D 画布 + 底部播放栏 ===
  const centerColumn = document.createElement('main');
  centerColumn.className = 'center-column';

  const centerToolbarHost = document.createElement('div');
  centerToolbarHost.className = 'center-toolbar';

  const stageRegion = document.createElement('div');
  stageRegion.className = 'stage-region';

  const legend = document.createElement('div');
  legend.className = 'stage-legend';
  legend.setAttribute('aria-hidden', 'true');
  legend.innerHTML = `
    <span class="legend-item"><span class="swatch" style="background:linear-gradient(135deg,#f96342 50%,#faf7f2 50%)"></span>我方(珊瑚橙/白)</span>
    <span class="legend-item" data-legend="attacker"><span class="swatch" style="background:linear-gradient(135deg,#38bdf8 50%,#3b4859 50%)"></span>对手(天蓝/深灰)</span>
    <span class="legend-item"><span class="swatch" style="background:#3b3f4c"></span>背</span>
    <span class="legend-item"><span class="swatch" style="background:#1e2430"></span>关节</span>
  `;
  const legendAttackerItem = legend.querySelector('[data-legend="attacker"]') as HTMLElement;

  const debugCapsulesBtn = document.createElement('button');
  debugCapsulesBtn.type = 'button';
  debugCapsulesBtn.className = 'stage-debug-toggle';
  debugCapsulesBtn.dataset.debugCapsulesToggle = 'true';
  debugCapsulesBtn.setAttribute('aria-pressed', 'false');
  debugCapsulesBtn.textContent = '胶囊除错: 关';
  debugCapsulesBtn.addEventListener('pointerdown', (e) => e.stopPropagation());

  stageRegion.append(legend, debugCapsulesBtn);

  const playbackBarHost = document.createElement('div');
  playbackBarHost.className = 'playback-bar';
  playbackBarHost.setAttribute('aria-label', '关键帧动画播放栏');

  centerColumn.append(centerToolbarHost, stageRegion, playbackBarHost);

  // === 右侧栏：实战推演面板 vs 自由调姿沙盒 ===
  const sideColumn = document.createElement('aside');
  sideColumn.className = 'side-column';

  const tacticalScrollHost = document.createElement('div');
  tacticalScrollHost.className = 'tactical-scroll';
  tacticalScrollHost.setAttribute('aria-label', '实战推演与体格参数面板');

  const tacticalPanelHost = document.createElement('div');
  tacticalPanelHost.className = 'tactical-panel-host';

  const profilePanelHost = document.createElement('div');
  profilePanelHost.className = 'profile-panel-host';

  tacticalScrollHost.append(tacticalPanelHost, profilePanelHost);

  const sandboxHost = document.createElement('div');
  sandboxHost.className = 'sandbox-host';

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

  sandboxHost.append(topStripHost, dashboardHost, controlPanelHost);
  sideColumn.append(tacticalScrollHost, sandboxHost);

  root.append(drawerBackdrop, sidebarHost, centerColumn, sideColumn);
  mount.innerHTML = '';
  mount.appendChild(root);

  const setMobileDrawerOpen = (open: boolean) => {
    root.classList.toggle('drawer-open', open);
  };
  drawerBackdrop.addEventListener('click', () => setMobileDrawerOpen(false));

  const setMode = (mode: 'tactical' | 'sandbox') => {
    root.classList.toggle('mode-tactical', mode === 'tactical');
    root.classList.toggle('mode-sandbox', mode === 'sandbox');
    if (mode === 'sandbox') setMobileDrawerOpen(false);
  };

  return {
    root,
    sidebarHost,
    drawerBackdrop,
    centerColumn,
    centerToolbarHost,
    stageRegion,
    legendAttackerItem,
    debugCapsulesBtn,
    playbackBarHost,
    sideColumn,
    tacticalScrollHost,
    tacticalPanelHost,
    profilePanelHost,
    sandboxHost,
    topStripHost,
    dashboardHost,
    controlPanelHost,
    setMode,
    setMobileDrawerOpen,
  };
}
