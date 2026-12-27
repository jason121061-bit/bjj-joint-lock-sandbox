import './styles/main.css';
import { getTechniqueById, TECHNIQUES_LIBRARY } from './data/techniquesLibrary';
import { AnimationPlayer } from './engine/AnimationPlayer';
import { evaluateTechniqueOptions } from './engine/TacticalEvaluator';
import {
  DEFAULT_MATCH_ENV,
  DEFAULT_OPPONENT_PROFILE,
  DEFAULT_USER_PROFILE,
} from './engine/tacticalTypes';
import { SCENARIOS } from './scenarios';
import { Stage3D } from './scene/Stage3D';
import { createLiveEngineRef } from './state/liveEngineRef';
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

  // === 状态与可变引用初始化（默认 No-Gi + 中汗 + 初阶白带） ===
  const initialTech = getTechniqueById('double_leg');
  const player = new AnimationPlayer(initialTech);
  player.setExternalClock(true); // 统一交由 Stage3D 单一 rAF 驱动，消除双时钟抢帧

  const store = new AppStore('double_leg');
  const initialScenario = store.getScenario();

  const liveRef = createLiveEngineRef({
    mode: 'tactical',
    userProfile: DEFAULT_USER_PROFILE,
    opponentProfile: DEFAULT_OPPONENT_PROFILE,
    matchEnv: DEFAULT_MATCH_ENV,
    sandboxSliders: store.getState().sliderValues,
    sandboxBody: store.getState().body,
  });

  const layout = createLayout(mount);
  const stage = new Stage3D(layout.stageRegion, initialTech.defaultCamera);
  const updateDebugBadge = (overlapCount: number, visible: boolean) => {
    const btn = layout.debugCapsulesBtn;
    btn.setAttribute('aria-pressed', String(visible));
    btn.classList.toggle('is-on-clear', visible && overlapCount === 0);
    btn.classList.toggle('is-on-alert', visible && overlapCount > 0);
    if (!visible) {
      btn.textContent = '胶囊除错: 关';
    } else if (overlapCount === 0) {
      btn.textContent = '胶囊除错: 开 · 0 穿透';
    } else {
      btn.textContent = `胶囊除错: 开 · ${overlapCount} 处红警`;
    }
  };
  stage.setOnDebugReportChange((report, visible) => {
    updateDebugBadge(report.overlapCount, visible);
  });
  layout.debugCapsulesBtn.addEventListener('click', () => {
    stage.setCapsuleDebugVisible(!stage.isCapsuleDebugVisible());
  });
  stage.setOnTapFulcrum((id) => {
    store.toggleFulcrum(id);
    liveRef.sandboxSliders = { ...store.getState().sliderValues };
    liveRef.dirty3D = true;
    liveRef.dirtyUI = true;
  });

  // === 中央精简工具栏 ===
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
      const active = btn.dataset.mode === liveRef.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  };

  // === 实战推演组件 ===
  let sidebar!: TechniqueSidebar;
  let playbackBar!: PlaybackBar;
  let tacticalPanel!: TacticalPanel;
  let profilePanel!: FighterProfilePanel;
  let lastTacticalPanelKey = '';

  const flushTactical3D = () => {
    const frame = player.evaluateFrame(liveRef.userProfile, liveRef.opponentProfile);
    stage.updateAnimatedFrame(
      frame.defenderFrame,
      frame.attackerFrame,
      liveRef.userProfile,
      liveRef.opponentProfile,
      frame.collisionMode,
      frame.postIK,
      frame.postIKT,
      true,
      frame.cameraTargetY,
      frame.activeLimbs,
      frame.computeForceArrows,
    );
    layout.legendAttackerItem.style.display = 'inline-flex';
  };

  const loadTacticalTechnique = (id: string, autoPlay = false) => {
    const entry = getTechniqueById(id);
    if (liveRef.mode !== 'tactical') {
      liveRef.mode = 'tactical';
      layout.setMode('tactical');
      syncModeButtons();
    }
    tacticalPanel.setSelectedOption(null);
    player.loadTechnique(entry, autoPlay);
    sidebar.setActive(entry.id);
    layout.tacticalScrollHost.scrollTop = 0;
    stage.moveCamera(entry.defaultCamera);
    lastTacticalPanelKey = '';
    liveRef.pendingSeekSec = null;
    liveRef.dirty3D = true;
    liveRef.dirtyUI = true;
    flushTactical3D();
    const pbState = player.getState();
    playbackBar.sync(pbState);
    const evalRes = evaluateTechniqueOptions(entry, liveRef.userProfile, liveRef.opponentProfile, liveRef.matchEnv);
    tacticalPanel.render(entry, evalRes, pbState);
    lastTacticalPanelKey = `${entry.id}|${pbState.activeBranchId ?? ''}|${pbState.waitingForDecision}|${pbState.branchCompleted}`;
  };

  sidebar = new TechniqueSidebar(layout.sidebarHost, TECHNIQUES_LIBRARY, initialTech.id, {
    onSelect: (id) => loadTacticalTechnique(id, false),
    onToggleBeginnerFilter: () => {},
    onCloseMobileDrawer: () => layout.setMobileDrawerOpen(false),
  });

  playbackBar = new PlaybackBar(layout.playbackBarHost, {
    onTogglePlay: () => {
      player.togglePlay();
      liveRef.dirty3D = true;
      liveRef.dirtyUI = true;
    },
    onStepBack: () => {
      player.stepBackward();
      liveRef.pendingSeekSec = null;
      liveRef.dirty3D = true;
      liveRef.dirtyUI = true;
    },
    onStepForward: () => {
      player.stepForward();
      liveRef.pendingSeekSec = null;
      liveRef.dirty3D = true;
      liveRef.dirtyUI = true;
    },
    // 高频进度条拖动：仅写 mutable ref，由 Stage3D rAF 同步驱动
    onSeek: (sec) => {
      liveRef.pendingSeekSec = sec;
      liveRef.dirty3D = true;
      liveRef.dirtyUI = true;
    },
    onSpeed: (spd) => {
      player.setSpeed(spd);
      liveRef.dirtyUI = true;
    },
  });

  tacticalPanel = new TacticalPanel(layout.tacticalPanelHost, {
    onChooseOption: (optionId) => {
      const started = player.selectDefenseBranch(optionId);
      liveRef.dirty3D = true;
      liveRef.dirtyUI = true;
      if (!started) {
        const entry = player.getEntry();
        const pbState = player.getState();
        const evalRes = evaluateTechniqueOptions(entry, liveRef.userProfile, liveRef.opponentProfile, liveRef.matchEnv);
        tacticalPanel.render(entry, evalRes, pbState);
      }
    },
    onRetryDecision: () => {
      player.resetToDecisionPoint();
      liveRef.dirty3D = true;
      liveRef.dirtyUI = true;
    },
    onJumpToTechnique: (id) => loadTacticalTechnique(id, false),
  });

  // 体格/体能/环境滑块：仅直写 liveRef 并置脏标，绝不在 input 事件内同步跑 3D 或重建 innerHTML
  profilePanel = new FighterProfilePanel(
    layout.profilePanelHost,
    liveRef.userProfile,
    liveRef.opponentProfile,
    liveRef.matchEnv,
    {
      onChangeUser: (patch) => {
        Object.assign(liveRef.userProfile, patch);
        liveRef.dirty3D = true;
        liveRef.dirtyUI = true;
      },
      onChangeOpponent: (patch) => {
        Object.assign(liveRef.opponentProfile, patch);
        liveRef.dirty3D = true;
        liveRef.dirtyUI = true;
      },
      onChangeEnv: (patch) => {
        Object.assign(liveRef.matchEnv, patch);
        liveRef.dirtyUI = true;
      },
    },
  );
  // 防止未使用警告并保持后续可扩展引用
  void profilePanel;

  player.subscribe((pbState) => {
    if (liveRef.mode !== 'tactical') return;
    liveRef.dirty3D = true;
    liveRef.dirtyUI = true;
    playbackBar.sync(pbState);
  });

  // === 自由调姿沙盒组件 ===
  const dashboard = new Dashboard(layout.dashboardHost);
  let topStrip!: TopStrip;
  let controlPanel!: ControlPanel;

  const syncSandboxFull = () => {
    const state = store.getState();
    const sc = store.getScenario();
    liveRef.sandboxSliders = { ...state.sliderValues };
    liveRef.sandboxBody = { ...state.body };
    liveRef.sandboxManualOffsets = { ...state.manualJointOffsets };
    liveRef.sandboxDirtySliders = false;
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

  const navigateScenario = (id: string) => {
    store.setScenario(id);
    const sc = store.getScenario();
    topStrip.setActiveScenario(sc.id);
    topStrip.setShowAttacker(store.getState().showAttacker);
    topStrip.setActiveCamera('iso');
    controlPanel.renderScenario(sc, store.getState());
    liveRef.sandboxSliders = { ...store.getState().sliderValues };
    liveRef.sandboxBody = { ...store.getState().body };
    liveRef.sandboxManualOffsets = { ...store.getState().manualJointOffsets };
    liveRef.sandboxDirtySliders = false;
    if (liveRef.mode === 'sandbox') {
      stage.moveCamera(sc.cameras.iso);
      liveRef.dirty3D = true;
      liveRef.dirtyUI = true;
    }
  };

  // 所有沙盒滑块（如拉头破姿力度、手腕往背后送、体重、进阶精调）直接写入 mutable liveRef，
  // 零同步 Three.js / IK / store.emit() 开销
  controlPanel = new ControlPanel(layout.controlPanelHost, {
    onSliderChange: (id, value) => {
      liveRef.sandboxSliders[id] = value;
      liveRef.sandboxDirtySliders = true;
      liveRef.dirty3D = true;
      liveRef.dirtyUI = true;
    },
    onToggleFulcrum: (id) => {
      if (liveRef.sandboxDirtySliders) {
        store.applyLiveMutationSilent({
          sliderValues: liveRef.sandboxSliders,
          body: liveRef.sandboxBody,
          manualJointOffsets: liveRef.sandboxManualOffsets,
        });
        liveRef.sandboxDirtySliders = false;
      }
      store.toggleFulcrum(id);
    },
    onSealFulcrums: () => store.sealAllFulcrums(),
    onPlayEscape: () => store.playEscapeDemo(),
    onSelectGrip: (id) => store.setGrip(id),
    onAttackerKg: (kg) => {
      liveRef.sandboxBody.attackerKg = kg;
      liveRef.sandboxDirtySliders = true;
      liveRef.dirty3D = true;
      liveRef.dirtyUI = true;
    },
    onDefenderKg: (kg) => {
      liveRef.sandboxBody.defenderKg = kg;
      liveRef.sandboxDirtySliders = true;
      liveRef.dirty3D = true;
      liveRef.dirtyUI = true;
    },
    onFlexibility: (flex) => store.setFlexibility(flex),
    onResetPose: () => store.resetPose(),
    onTransitionScenario: (targetId) => navigateScenario(targetId),
    onSelectAdvPart: (part) => store.setAdvancedPart(part),
    onAdvJointChange: (key, targetDeg) => {
      liveRef.sandboxManualOffsets[key] = store.computeManualOffsetDelta(key, targetDeg);
      liveRef.sandboxDirtySliders = true;
      liveRef.dirty3D = true;
      liveRef.dirtyUI = true;
    },
    onResetAdvJoints: () => store.resetManualJointOffsets(),
    onToggleAnatomyLayer: (layer) => store.toggleAnatomyLayer(layer),
    onFocusMuscle: (id) => {
      store.focusMuscle(id);
      if (id && liveRef.mode === 'sandbox') stage.focusMuscle(id);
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

  store.subscribe(() => {
    if (liveRef.mode === 'sandbox') {
      syncSandboxFull();
    }
  });

  // === 单一 requestAnimationFrame 帧驱动：消除滑块拖动与动画双时钟延迟 ===
  stage.setFrameDriver((now) => {
    if (liveRef.mode === 'tactical') {
      let needs3D = liveRef.dirty3D;
      let needsUI = liveRef.dirtyUI;

      if (liveRef.pendingSeekSec !== null) {
        player.seekToSilent(liveRef.pendingSeekSec);
        liveRef.pendingSeekSec = null;
        needs3D = true;
        needsUI = true;
      }

      if (player.isPlayingNow()) {
        if (player.tickExternal(now)) {
          needs3D = true;
          needsUI = true;
        }
      }

      if (needs3D) {
        liveRef.dirty3D = false;
        flushTactical3D();
      }

      if (needsUI) {
        const entry = player.getEntry();
        const pbState = player.getState();
        playbackBar.sync(pbState);

        const panelKey = `${entry.id}|${pbState.activeBranchId ?? ''}|${pbState.waitingForDecision}|${pbState.branchCompleted}`;
        if (panelKey !== lastTacticalPanelKey) {
          lastTacticalPanelKey = panelKey;
          liveRef.dirtyUI = false;
          liveRef.lastUISyncMs = now;
          const evalRes = evaluateTechniqueOptions(entry, liveRef.userProfile, liveRef.opponentProfile, liveRef.matchEnv);
          tacticalPanel.render(entry, evalRes, pbState);
        } else if (now - liveRef.lastUISyncMs >= 48) {
          liveRef.dirtyUI = false;
          liveRef.lastUISyncMs = now;
          const evalRes = evaluateTechniqueOptions(entry, liveRef.userProfile, liveRef.opponentProfile, liveRef.matchEnv);
          tacticalPanel.syncMetricsInPlace(entry, evalRes, pbState);
        }
      }
      return;
    }

    // === 沙盒模式帧驱动 ===
    if (liveRef.dirty3D) {
      liveRef.dirty3D = false;
      const sc = store.getScenario();
      const state = liveRef.sandboxDirtySliders
        ? store.applyLiveMutationSilent({
            sliderValues: liveRef.sandboxSliders,
            body: liveRef.sandboxBody,
            manualJointOffsets: liveRef.sandboxManualOffsets,
          })
        : store.getState();
      liveRef.sandboxDirtySliders = false;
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
    }

    if (liveRef.dirtyUI && now - liveRef.lastUISyncMs >= 32) {
      liveRef.dirtyUI = false;
      liveRef.lastUISyncMs = now;
      const sc = store.getScenario();
      const state = store.getState();
      dashboard.update(state.mechanics, sc.metricMode, sc.chokeSafetyNote);
      controlPanel.syncReadoutsOnly(sc, state);
    }
  });

  // === 中央工具栏事件 ===
  layout.centerToolbarHost.querySelector('[data-open-drawer]')?.addEventListener('click', () => {
    layout.setMobileDrawerOpen(true);
  });

  layout.centerToolbarHost.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.mode as 'tactical' | 'sandbox';
      if (next === liveRef.mode) return;
      liveRef.mode = next;
      layout.setMode(next);
      syncModeButtons();
      if (next === 'tactical') {
        lastTacticalPanelKey = '';
        liveRef.dirty3D = true;
        liveRef.dirtyUI = true;
        stage.moveCamera(player.getEntry().defaultCamera);
      } else {
        player.pause();
        const sc = store.getScenario();
        stage.moveCamera(sc.cameras.iso);
        syncSandboxFull();
      }
    });
  });

  layout.centerToolbarHost.querySelectorAll<HTMLButtonElement>('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.cam as 'iso' | 'side' | 'top';
      if (liveRef.mode === 'tactical') {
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

  // 初始同步渲染
  layout.setMode('tactical');
  syncModeButtons();
  flushTactical3D();
  const initPb = player.getState();
  playbackBar.sync(initPb);
  const initEval = evaluateTechniqueOptions(initialTech, liveRef.userProfile, liveRef.opponentProfile, liveRef.matchEnv);
  tacticalPanel.render(initialTech, initEval, initPb);
  lastTacticalPanelKey = `${initialTech.id}|${initPb.activeBranchId ?? ''}|${initPb.waitingForDecision}|${initPb.branchCompleted}`;
}

bootstrap();
