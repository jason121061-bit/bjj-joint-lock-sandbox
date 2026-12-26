import './styles/main.css';
import { Stage3D } from './scene/Stage3D';
import { AppStore } from './state/store';
import { ControlPanel } from './ui/ControlPanel';
import { Dashboard } from './ui/Dashboard';
import { createLayout } from './ui/Layout';
import { TopStrip } from './ui/TopStrip';
import { SCENARIOS } from './scenarios';

function bootstrap(): void {
  const mount = document.getElementById('app');
  if (!mount) throw new Error('未找到 #app 根节点');

  // 禁止全页长按弹出系统上下文菜单（防止误触复制/翻译）
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  const store = new AppStore('stage1-foundation');
  const initialScenario = store.getScenario();
  const layout = createLayout(mount);

  const stage = new Stage3D(layout.stageRegion, initialScenario.cameras.iso);
  const dashboard = new Dashboard(layout.dashboardHost);
  const controlPanel = new ControlPanel(layout.controlPanelHost, {
    onSliderChange: (id, value) => store.setSliderValue(id, value),
    onResetPose: () => store.resetPose(),
  });

  const topStrip = new TopStrip(layout.topStripHost, SCENARIOS, initialScenario.id, {
    onSelectScenario: (id) => {
      store.setScenario(id);
      const sc = store.getScenario();
      topStrip.setActiveScenario(sc.id);
      topStrip.setActiveCamera('iso');
      controlPanel.renderScenario(sc, store.getState().sliderValues);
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

  // 初始化渲染控件
  controlPanel.renderScenario(initialScenario, store.getState().sliderValues);

  // 单一状态同时驱动 3D 人偶骨骼、常驻仪表与滑杆读数
  store.subscribe((state) => {
    stage.setPose(state.pose);
    dashboard.update(state.metrics);
    controlPanel.syncValues(state.sliderValues);
  });
}

bootstrap();
