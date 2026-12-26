import './styles/main.css';
import { SCENARIOS } from './scenarios';
import { Stage3D } from './scene/Stage3D';
import { AppStore } from './state/store';
import { ControlPanel } from './ui/ControlPanel';
import { Dashboard } from './ui/Dashboard';
import { createLayout } from './ui/Layout';
import { TopStrip } from './ui/TopStrip';

function bootstrap(): void {
  const mount = document.getElementById('app');
  if (!mount) throw new Error('未找到 #app 根节点');

  document.addEventListener('contextmenu', (e) => e.preventDefault());

  // 默认从站立摔跤「下潜抱腿摔」开始，顺势过渡到压制困人与全部 7 招降服
  const store = new AppStore('double_leg');
  const initialScenario = store.getScenario();
  const layout = createLayout(mount);

  const stage = new Stage3D(layout.stageRegion, initialScenario.cameras.iso);
  stage.setOnTapFulcrum((id) => store.toggleFulcrum(id));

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
    stage.moveCamera(sc.cameras.iso);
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
      if (id) stage.focusMuscle(id);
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

  store.subscribe((state) => {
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
  });
}

bootstrap();
