import './styles/main.css';
import { getTechniqueById, TECHNIQUES_LIBRARY } from './data/techniquesLibrary';
import { AnimationPlayer } from './engine/AnimationPlayer';
import { evaluateTechniqueOptions } from './engine/TacticalEvaluator';
import {
  DEFAULT_MATCH_ENV,
  DEFAULT_OPPONENT_PROFILE,
  DEFAULT_USER_PROFILE,
  type FighterProfile,
  type MatchEnvironment,
} from './engine/tacticalTypes';
import { SCENARIOS } from './scenarios';
import { Stage3D } from './scene/Stage3D';
import { AppStore } from './state/store';
import { ControlPanel } from './ui/ControlPanel';
import { Dashboard } from './ui/Dashboard';
import { FighterProfilePanel } from './ui/FighterProfilePanel';
import { createLayout } from './ui/Layout';
import { PlaybackBar } from './ui/PlaybackBar';
import { TacticalPanel } from './ui/TacticalPanel';
import { TechniqueSidebar } from './ui/TechniqueSidebar';
import { TopStrip } from './ui/TopStrip';

function bootstrap(): void {
  const mount = document.getElementById('app');
  if (!mount) throw new Error('未找到 #app 根节点');

  document.addEventListener('contextmenu', (e) => e.preventDefault());

  // === 状态初始化：默认进入「实战推演」场景 A（被双腿下潜摔倒） + No-Gi + 中汗 + 初阶白带 ===
  let appMode: 'tactical' | 'sandbox' = 'tactical';
  let userProfile: FighterProfile = { ...DEFAULT_USER_PROFILE };
  let opponentProfile: FighterProfile = { ...DEFAULT_OPPONENT_PROFILE };
  let matchEnv: MatchEnvironment = { ...DEFAULT_MATCH_ENV };

  const initialTech = getTechniqueById('double_leg');
  const player = new AnimationPlayer(initialTech);

  const store = new AppStore('double_leg');
  const initialScenario = store.getScenario();

  const layout = createLayout(mount);
  const stage = new Stage3D(layout.stageRegion, initialTech.defaultCamera);
  stage.setOnTapFulcrum((id) => store.toggleFulcrum(id));

  // === 中央精简工具栏（模式切换 + 手机动作库按钮 + 视角预设 + 视角居中） ===
  layout.centerToolbarHost.innerHTML = `
    <div class="ct-row">
      <button type="button" class="ct-drawer-btn" data-open-drawer aria-label="打开动作库清单">☰ 动作库</button>
      <div class="ct-mode-tabs" role="tablist" aria-label="应用模式切换">
        <button type="button" class="ct-mode-btn is-active" data-mode="tactical" role="tab" aria-selected="true">实战推演</button>
        <button type="button" class="ct-mode-btn" data-mode="sandbox" role="tab" aria-selected="false">自由调姿沙盒</button>
      </div>
      <div class="ct-cam-group">
        <button type="button" class="ct-cam-btn" data-cam="iso">斜视</button>
        <button type="button" class="ct-cam-btn" data-cam="side">侧视</button>
        <button type="button" class="ct-cam-btn" data-cam="top">俯视</button>
        <button type="button" class="ct-cam-btn is-accent" data-recenter>视角居中</button>
      </div>
    </div>
  `;

  const syncModeButtons = () => {
    layout.centerToolbarHost.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((btn) => {
      const active = btn.dataset.mode === appMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  };

  // === 实战推演模式组件 ===
  let sidebar!: TechniqueSidebar;
  let playbackBar!: PlaybackBar;
  let tacticalPanel!: TacticalPanel;
  let profilePanel!: FighterProfilePanel;

  const renderTacticalFrame = () => {
    if (appMode !== 'tactical') return;
    const entry = player.getEntry();
    const pbState = player.getState();
    const frame = player.evaluateFrame(userProfile, opponentProfile);
    stage.updateAnimatedFrame(
      frame.defenderFrame,
      frame.attackerFrame,
      userProfile,
      opponentProfile,
      frame.collisionMode,
      frame.postIK,
      frame.postIKT,
      true,
      frame.cameraTargetY,
    );
    layout.legendAttackerItem.style.display = 'inline-flex';
    playbackBar.sync(pbState);
    const evalRes = evaluateTechniqueOptions(entry, userProfile, opponentProfile, matchEnv);
    tacticalPanel.render(entry, evalRes, pbState);
  };

  const loadTacticalTechnique = (id: string, autoPlay = false) => {
    const entry = getTechniqueById(id);
    if (appMode !== 'tactical') {
      appMode = 'tactical';
      layout.setMode('tactical');
      syncModeButtons();
    }
    tacticalPanel.setSelectedOption(null);
    player.loadTechnique(entry, autoPlay);
    sidebar.setActive(entry.id);
    layout.tacticalScrollHost.scrollTop = 0;
    stage.moveCamera(entry.defaultCamera);
    renderTacticalFrame();
  };

  sidebar = new TechniqueSidebar(layout.sidebarHost, TECHNIQUES_LIBRARY, initialTech.id, {
    onSelect: (id) => loadTacticalTechnique(id, false),
    onToggleBeginnerFilter: () => {
      /* 仅筛选侧栏展示列表 */
    },
    onCloseMobileDrawer: () => layout.setMobileDrawerOpen(false),
  });

  playbackBar = new PlaybackBar(layout.playbackBarHost, {
    onTogglePlay: () => player.togglePlay(),
    onStepBack: () => player.stepBackward(),
    onStepForward: () => player.stepForward(),
    onSeek: (sec) => player.seekTo(sec),
    onSpeed: (spd) => player.setSpeed(spd),
  });

  tacticalPanel = new TacticalPanel(layout.tacticalPanelHost, {
    onChooseOption: (optionId) => {
      const started = player.selectDefenseBranch(optionId);
      if (!started) {
        // Phase 2 基础位姿仅有算分预览，立即重绘复盘卡片
        renderTacticalFrame();
      }
    },
    onRetryDecision: () => {
      player.resetToDecisionPoint();
    },
    onJumpToTechnique: (id) => loadTacticalTechnique(id, false),
  });

  profilePanel = new FighterProfilePanel(
    layout.profilePanelHost,
    userProfile,
    opponentProfile,
    matchEnv,
    {
      onChangeUser: (patch) => {
        userProfile = { ...userProfile, ...patch };
        profilePanel.update(userProfile, opponentProfile, matchEnv);
        renderTacticalFrame();
      },
      onChangeOpponent: (patch) => {
        opponentProfile = { ...opponentProfile, ...patch };
        profilePanel.update(userProfile, opponentProfile, matchEnv);
        renderTacticalFrame();
      },
      onChangeEnv: (patch) => {
        matchEnv = { ...matchEnv, ...patch };
        profilePanel.update(userProfile, opponentProfile, matchEnv);
        renderTacticalFrame();
      },
    },
  );

  // 高频动画播放只更新 3D 帧与播放条，避免反复重渲染整个右侧面板打断滚动/点击
  let lastPanelKey = '';
  player.subscribe((pbState) => {
    if (appMode !== 'tactical') return;
    const entry = player.getEntry();
    const frame = player.evaluateFrame(userProfile, opponentProfile);
    stage.updateAnimatedFrame(
      frame.defenderFrame,
      frame.attackerFrame,
      userProfile,
      opponentProfile,
      frame.collisionMode,
      frame.postIK,
      frame.postIKT,
      true,
      frame.cameraTargetY,
    );
    layout.legendAttackerItem.style.display = 'inline-flex';
    playbackBar.sync(pbState);

    const panelKey = `${entry.id}|${pbState.activeBranchId ?? ''}|${pbState.waitingForDecision}|${pbState.branchCompleted}`;
    if (panelKey !== lastPanelKey) {
      lastPanelKey = panelKey;
      const evalRes = evaluateTechniqueOptions(entry, userProfile, opponentProfile, matchEnv);
      tacticalPanel.render(entry, evalRes, pbState);
    }
  });

  // === 自由调姿沙盒（原有 11 招滑杆/支点/解剖层完全保留） ===
  const dashboard = new Dashboard(layout.dashboardHost);
  let topStrip!: TopStrip;
  let controlPanel!: ControlPanel;

  const navigateScenario = (id: string) => {
    store.setScenario(id);
    const sc = store.getScenario();
    topStrip.setActiveScenario(sc.id);
    topStrip.setShowAttacker(store.getState().showAttacker);
    topStrip.setActiveCamera('iso');
    controlPanel.renderScenario(sc, store.getState());
    if (appMode === 'sandbox') stage.moveCamera(sc.cameras.iso);
  };

  controlPanel = new ControlPanel(layout.controlPanelHost, {
    onSliderChange: (id, value) => store.setSliderValue(id, value),
    onToggleFulcrum: (id) => store.toggleFulcrum(id),
    onSealFulcrums: () => store.sealAllFulcrums(),
    onPlayEscape: () => store.playEscapeDemo(),
    onSelectGrip: (id) => store.setGrip(id),
    onAttackerKg: (kg) => store.setAttackerKg(kg),
    onDefenderKg: (kg) => store.setDefenderKg(kg),
    onFlexibility: (flex) => store.setFlexibility(flex),
    onResetPose: () => store.resetPose(),
    onTransitionScenario: (targetId) => navigateScenario(targetId),
    onSelectAdvPart: (part) => store.setAdvancedPart(part),
    onAdvJointChange: (key, deg) => store.setManualJointOffset(key, deg),
    onResetAdvJoints: () => store.resetManualJointOffsets(),
    onToggleAnatomyLayer: (layer) => store.toggleAnatomyLayer(layer),
    onFocusMuscle: (id) => {
      store.focusMuscle(id);
      if (id && appMode === 'sandbox') stage.focusMuscle(id);
    },
  });

  topStrip = new TopStrip(
    layout.topStripHost,
    SCENARIOS,
    initialScenario.id,
    store.getState().showAttacker,
    {
      onSelectScenario: navigateScenario,
      onToggleAttacker: () => store.toggleShowAttacker(),
      onSelectCamera: (camId) => {
        const sc = store.getScenario();
        if (camId === 'closeup') {
          stage.focusScenarioTarget(sc);
          return;
        }
        const targetPreset = camId === 'reset' ? sc.cameras.iso : sc.cameras[camId];
        stage.moveCamera(targetPreset);
      },
    },
  );

  controlPanel.renderScenario(initialScenario, store.getState());

  const syncSandboxToStage = () => {
    const state = store.getState();
    const sc = store.getScenario();
    topStrip.setShowAttacker(state.showAttacker);
    layout.legendAttackerItem.style.display = state.showAttacker ? 'inline-flex' : 'none';
    stage.updateSceneState(
      sc,
      state.dualPose,
      state.enabledFulcrums,
      state.sliderValues,
      state.mechanics,
      state.body,
      state.showAttacker,
      state.anatomyLayers,
      state.focusedMuscle,
      state.escapeProgress,
    );
    dashboard.update(state.mechanics, sc.metricMode, sc.chokeSafetyNote);
    controlPanel.sync(sc, state);
  };

  store.subscribe(() => {
    if (appMode === 'sandbox') syncSandboxToStage();
  });

  // === 绑定中央工具栏事件 ===
  layout.centerToolbarHost.querySelector('[data-open-drawer]')?.addEventListener('click', () => {
    layout.setMobileDrawerOpen(true);
  });

  layout.centerToolbarHost.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.mode as 'tactical' | 'sandbox';
      if (next === appMode) return;
      appMode = next;
      layout.setMode(next);
      syncModeButtons();
      if (next === 'tactical') {
        lastPanelKey = '';
        stage.moveCamera(player.getEntry().defaultCamera);
        renderTacticalFrame();
      } else {
        player.pause();
        const sc = store.getScenario();
        stage.moveCamera(sc.cameras.iso);
        syncSandboxToStage();
      }
    });
  });

  layout.centerToolbarHost.querySelectorAll<HTMLButtonElement>('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.cam as 'iso' | 'side' | 'top';
      if (appMode === 'tactical') {
        const base = player.getEntry().defaultCamera;
        if (kind === 'iso') stage.moveCamera(base);
        else if (kind === 'side') {
          stage.moveCamera({
            position: { x: -2.85, y: Math.max(0.85, base.target.y + 0.35), z: base.target.z },
            target: base.target,
          });
        } else {
          stage.moveCamera({
            position: { x: base.target.x, y: 2.95, z: base.target.z + 0.35 },
            target: base.target,
          });
        }
      } else {
        const sc = store.getScenario();
        stage.moveCamera(sc.cameras[kind]);
      }
    });
  });

  layout.centerToolbarHost.querySelector('[data-recenter]')?.addEventListener('click', () => {
    stage.recenterOnMannequins();
  });

  // 初始渲染
  layout.setMode('tactical');
  syncModeButtons();
  renderTacticalFrame();
}

bootstrap();
