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

  const store = new AppStore('armbar');
  const initialScenario = store.getScenario();
  const layout = createLayout(mount);

  const stage = new Stage3D(layout.stageRegion, initialScenario.cameras.iso);
  stage.setOnTapFulcrum((id) => store.toggleFulcrum(id));

  const dashboard = new Dashboard(layout.dashboardHost);
  const controlPanel = new ControlPanel(layout.controlPanelHost, {
    onSliderChange: (id, value) => store.setSliderValue(id, value),
    onToggleFulcrum: (id) => store.toggleFulcrum(id),
    onSealFulcrums: () => store.sealAllFulcrums(),
    onPlayEscape: () => store.playEscapeDemo(),
    onSelectGrip: (id) => store.setGrip(id),
    onAttackerKg: (kg) => store.setAttackerKg(kg),
    onDefenderKg: (kg) => store.setDefenderKg(kg),
    onFlexibility: (flex) => store.setFlexibility(flex),
    onResetPose: () => store.resetPose(),
  });

  const topStrip = new TopStrip(layout.topStripHost, SCENARIOS, initialScenario.id, {
    onSelectScenario: (id) => {
      store.setScenario(id);
      const sc = store.getScenario();
      topStrip.setActiveScenario(sc.id);
      topStrip.setActiveCamera('iso');
      controlPanel.renderScenario(sc, store.getState());
      stage.moveCamera(sc.cameras.iso);
    },
    onSelectCamera: (camId) => {
      const sc = store.getScenario();
      if (camId === 'closeup') {
        stage.focusRightArm();
        return;
      }
      const targetPreset = camId === 'reset' ? sc.cameras.iso : sc.cameras[camId];
      stage.moveCamera(targetPreset);
    },
  });

  controlPanel.renderScenario(initialScenario, store.getState());

  // 单一状态同时驱动实体 3D 人偶、支点垫块、逃脱箭头、局部韧带和仪表数字
  store.subscribe((state) => {
    const sc = store.getScenario();
    stage.updateSceneState(state.pose, state.enabledFulcrums, state.sliderValues, state.mechanics);
    dashboard.update(state.mechanics);
    controlPanel.sync(sc, state);
  });
}

bootstrap();
