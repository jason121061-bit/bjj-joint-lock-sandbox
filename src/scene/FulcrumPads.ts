import * as THREE from 'three';
import type { MannequinLandmarks } from '../body/Mannequin';
import type { MechanicsOutput } from '../model/types';

function makePadLabelTexture(
  text: string,
  bg: string,
  fg: string,
  planeW: number,
  planeH: number,
): THREE.CanvasTexture {
  const aspect = Math.max(0.5, planeW / Math.max(0.01, planeH));
  const c = document.createElement('canvas');
  c.height = 128;
  c.width = Math.max(128, Math.round(128 * aspect));
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, c.width - 8, c.height - 8);
  ctx.fillStyle = fg;
  // 自适应字号，确保文字清晰且绝不拉扁或溢出
  const maxFont = Math.floor(c.height * 0.56);
  const fitFont = Math.floor(((c.width - 28) / Math.max(1, text.length)) * 0.96);
  const fontSize = Math.max(24, Math.min(maxFont, fitFont));
  ctx.font = `bold ${fontSize}px "PingFang SC", "Microsoft YaHei", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, c.height / 2 + 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface PadEntry {
  id: string;
  solidGroup: THREE.Group;
  wireGroup: THREE.Group;
  hitMeshes: THREE.Object3D[];
}

/**
 * 支点垫块 + 色弱友好 3D 逃脱/封堵箭头：
 * - 不画施技者全身，只画紧贴接触面外侧的实体感软垫卡块（移除后变为虚线线框轮廓）
 * - 绿实线粗箭头 = 可逃（附泄力百分比标牌）；红虚线杆 + 立体十字叉号 ✕ = 已封堵
 * - 支援纯轻点点击塞入/移除支点（拖动绝对只转视角）
 */
export class FulcrumPads {
  public readonly group = new THREE.Group();
  private readonly pads = new Map<string, PadEntry>();
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();

  // 逃脱（绿实线粗箭头）与封堵（红虚线 + 叉号）
  private readonly openArrowGroup = new THREE.Group();
  private readonly blockedGroup = new THREE.Group();
  private readonly openSprite: THREE.Sprite;
  private openSpriteCanvas: HTMLCanvasElement;
  private openSpriteTex: THREE.CanvasTexture;
  private lastReliefText = '';

  constructor() {
    this.buildHipWedgePad();
    this.buildKneesPinchPad();
    this.buildLegChestPad();

    // 绿色实心逃脱箭头
    const greenMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.35, metalness: 0.08 });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.28, 16), greenMat);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.set(0.14, 0, 0);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.11, 18), greenMat);
    cone.rotation.z = -Math.PI / 2;
    cone.position.set(0.32, 0, 0);
    this.openArrowGroup.add(shaft, cone);

    // 绿色逃脱标签精灵（简洁短标）
    this.openSpriteCanvas = document.createElement('canvas');
    this.openSpriteCanvas.width = 320;
    this.openSpriteCanvas.height = 76;
    this.openSpriteTex = new THREE.CanvasTexture(this.openSpriteCanvas);
    this.openSpriteTex.colorSpace = THREE.SRGBColorSpace;
    this.openSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: this.openSpriteTex, depthTest: false }),
    );
    this.openSprite.scale.set(0.46, 0.11, 1);
    this.openSprite.position.set(0.28, 0.11, 0);
    this.openArrowGroup.add(this.openSprite);
    this.group.add(this.openArrowGroup);

    // 红色虚线封堵杆 + 立体 ✕ 叉号端头（形状区分，彻底照顾色弱用户）
    const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.08 });
    for (let i = 0; i < 4; i++) {
      const dash = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.052, 12), redMat);
      dash.rotation.z = Math.PI / 2;
      dash.position.set(0.04 + i * 0.082, 0, 0);
      this.blockedGroup.add(dash);
    }
    const crossA = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.125, 0.022), redMat);
    crossA.rotation.x = Math.PI / 4;
    crossA.position.set(0.37, 0, 0);
    const crossB = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.125, 0.022), redMat);
    crossB.rotation.x = -Math.PI / 4;
    crossB.position.set(0.37, 0, 0);
    this.blockedGroup.add(crossA, crossB);
    this.group.add(this.blockedGroup);
  }

  private createLabeledBlock(
    w: number,
    h: number,
    d: number,
    fillHex: number,
    labelText: string,
    labelBg: string,
    id: string,
  ): { solid: THREE.Mesh; wire: THREE.LineSegments; hit: THREE.Mesh } {
    const geo = new THREE.BoxGeometry(w, h, d);
    const solid = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({
        color: fillHex,
        roughness: 0.45,
        metalness: 0.06,
        transparent: false,
      }),
    );
    solid.castShadow = true;
    solid.receiveShadow = true;

    // 醒目名称铭牌贴在垫块前/后外侧面（与面比例严格一致，绝不拉扁）
    const pW = w * 0.92;
    const pH = h * 0.84;
    const plateTex = makePadLabelTexture(labelText, labelBg, '#ffffff', pW, pH);
    const plateMat = new THREE.MeshBasicMaterial({ map: plateTex, side: THREE.DoubleSide });
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(pW, pH), plateMat);
    plate.position.set(0, 0, d / 2 + 0.003);
    solid.add(plate);
    const plateBack = new THREE.Mesh(new THREE.PlaneGeometry(pW, pH), plateMat);
    plateBack.rotation.y = Math.PI;
    plateBack.position.set(0, 0, -d / 2 - 0.003);
    solid.add(plateBack);
    // 顶部也贴一张铭牌（俯视与斜视均清晰可读）
    const tW = w * 0.90;
    const tH = d * 0.82;
    const topTex = makePadLabelTexture(labelText, labelBg, '#ffffff', tW, tH);
    const topPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(tW, tH),
      new THREE.MeshBasicMaterial({ map: topTex, side: THREE.DoubleSide }),
    );
    topPlate.rotation.x = -Math.PI / 2;
    topPlate.position.set(0, h / 2 + 0.003, 0);
    solid.add(topPlate);

    const edges = new THREE.EdgesGeometry(geo);
    const wire = new THREE.LineSegments(
      edges,
      new THREE.LineDashedMaterial({
        color: fillHex,
        dashSize: 0.026,
        gapSize: 0.018,
      }),
    );
    wire.computeLineDistances();

    // 隐形加宽点击碰撞体（确保手机 >=48px 轻松点中）
    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.08, h + 0.08, d + 0.08),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    hit.userData.fulcrumId = id;
    return { solid, wire, hit };
  }

  private buildHipWedgePad(): void {
    const solidGroup = new THREE.Group();
    const wireGroup = new THREE.Group();
    const { solid, wire, hit } = this.createLabeledBlock(
      0.16,
      0.085,
      0.13,
      0x0f766e, // 深青绿实体垫块，清晰区分黄→红受力条
      '髋顶肘后',
      '#0b554f',
      'hip_wedge',
    );
    solidGroup.add(solid);
    wireGroup.add(wire);
    this.group.add(solidGroup, wireGroup, hit);
    this.pads.set('hip_wedge', { id: 'hip_wedge', solidGroup, wireGroup, hitMeshes: [hit] });
  }

  private buildKneesPinchPad(): void {
    const solidGroup = new THREE.Group();
    const wireGroup = new THREE.Group();
    // 分列上臂两侧的一对夹持块，中间完全敞开绝不遮挡肘部！
    const a = this.createLabeledBlock(0.068, 0.115, 0.13, 0x0284c7, '夹臂', '#0369a1', 'knees_pinch');
    const b = this.createLabeledBlock(0.068, 0.115, 0.13, 0x0284c7, '夹臂', '#0369a1', 'knees_pinch');
    a.solid.position.x = -0.115;
    a.wire.position.x = -0.115;
    a.hit.position.x = -0.115;
    b.solid.position.x = 0.115;
    b.wire.position.x = 0.115;
    b.hit.position.x = 0.115;
    solidGroup.add(a.solid, b.solid);
    wireGroup.add(a.wire, b.wire);
    this.group.add(solidGroup, wireGroup, a.hit, b.hit);
    this.pads.set('knees_pinch', { id: 'knees_pinch', solidGroup, wireGroup, hitMeshes: [a.hit, b.hit] });
  }

  private buildLegChestPad(): void {
    const solidGroup = new THREE.Group();
    const wireGroup = new THREE.Group();
    const { solid, wire, hit } = this.createLabeledBlock(
      0.38,
      0.082,
      0.105,
      0x4338ca, // 沉稳靛蓝横垫（非紫色暗黑）
      '腿压头胸',
      '#312e81',
      'leg_chest',
    );
    solidGroup.add(solid);
    wireGroup.add(wire);
    this.group.add(solidGroup, wireGroup, hit);
    this.pads.set('leg_chest', { id: 'leg_chest', solidGroup, wireGroup, hitMeshes: [hit] });
  }

  private setReliefLabel(text: string): void {
    if (text === this.lastReliefText) return;
    this.lastReliefText = text;
    const ctx = this.openSpriteCanvas.getContext('2d')!;
    ctx.clearRect(0, 0, this.openSpriteCanvas.width, this.openSpriteCanvas.height);
    ctx.fillStyle = '#14532d';
    ctx.beginPath();
    ctx.roundRect(8, 8, 304, 60, 14);
    ctx.fill();
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 30px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 160, 39);
    this.openSpriteTex.needsUpdate = true;
  }

  update(
    lm: MannequinLandmarks,
    enabledFulcrums: ReadonlySet<string>,
    sliderValues: Record<string, number>,
    mech: MechanicsOutput,
  ): void {
    const tightness = (sliderValues.tightness ?? 80) / 100;
    const hipPush = (sliderValues.hipPush ?? 68) / 100;

    // 1. 髋顶肘后：紧贴右肘后下方，随髋部顶推真实上下移动，不遮挡肘内前侧 UCL
    const hipPad = this.pads.get('hip_wedge')!;
    const hipOn = enabledFulcrums.has('hip_wedge');
    const hipPos = lm.elbowR.clone().add(new THREE.Vector3(-0.04, -0.075 + (hipOn ? hipPush * 0.042 : -0.03), -0.115));
    hipPad.solidGroup.position.copy(hipPos);
    hipPad.wireGroup.position.copy(hipPos);
    hipPad.hitMeshes[0].position.copy(hipPos);
    hipPad.solidGroup.visible = hipOn;
    hipPad.wireGroup.visible = !hipOn;

    // 2. 双膝夹臂：靠近右上臂中下段两侧，留足上方肘关节与韧带完全敞开
    const kneePad = this.pads.get('knees_pinch')!;
    const kneeOn = enabledFulcrums.has('knees_pinch');
    const pinchAnchor = lm.shoulderR.clone().lerp(lm.elbowR, 0.36);
    const spread = 0.172 - tightness * 0.048;
    kneePad.solidGroup.position.copy(pinchAnchor);
    kneePad.wireGroup.position.copy(pinchAnchor);
    kneePad.solidGroup.children[0].position.x = -spread;
    kneePad.solidGroup.children[1].position.x = spread;
    kneePad.wireGroup.children[0].position.x = -spread;
    kneePad.wireGroup.children[1].position.x = spread;
    kneePad.hitMeshes[0].position.copy(pinchAnchor).add(new THREE.Vector3(-spread, 0, 0));
    kneePad.hitMeshes[1].position.copy(pinchAnchor).add(new THREE.Vector3(spread, 0, 0));
    kneePad.solidGroup.visible = kneeOn;
    kneePad.wireGroup.visible = !kneeOn;

    // 3. 腿压头胸：横压胸口锁骨正上方，贴近度随紧密度变化
    const chestPad = this.pads.get('leg_chest')!;
    const chestOn = enabledFulcrums.has('leg_chest');
    const chestPos = lm.chest.clone().add(new THREE.Vector3(0.02, 0.23 - tightness * 0.045, -0.14));
    chestPad.solidGroup.position.copy(chestPos);
    chestPad.wireGroup.position.copy(chestPos);
    chestPad.hitMeshes[0].position.copy(chestPos);
    chestPad.solidGroup.visible = chestOn;
    chestPad.wireGroup.visible = !chestOn;

    // 4. 逃脱箭头 vs 封堵虚线叉号（从右手腕附近外侧伸出，绝不压在肘关节上）
    const arrowAnchor = lm.wristR.clone().add(new THREE.Vector3(0.04, 0.02, 0));
    this.openArrowGroup.position.copy(arrowAnchor);
    this.blockedGroup.position.copy(arrowAnchor);

    if (mech.canEscape) {
      this.openArrowGroup.visible = true;
      this.blockedGroup.visible = false;
      this.setReliefLabel(`可逃（泄力 -${mech.escapeReliefPct}%）`);
    } else {
      this.openArrowGroup.visible = false;
      this.blockedGroup.visible = true;
    }
  }

  /** 纯轻点拾取支点 ID（用于点一下虚线轮廓塞回 / 点一下垫块拔出） */
  pick(clientX: number, clientY: number, camera: THREE.Camera, domElement: HTMLElement): string | null {
    const rect = domElement.getBoundingClientRect();
    this.ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, camera);
    const targets: THREE.Object3D[] = [];
    for (const entry of this.pads.values()) targets.push(...entry.hitMeshes);
    const hits = this.raycaster.intersectObjects(targets, false);
    if (hits.length > 0 && typeof hits[0].object.userData.fulcrumId === 'string') {
      return hits[0].object.userData.fulcrumId;
    }
    return null;
  }
}
