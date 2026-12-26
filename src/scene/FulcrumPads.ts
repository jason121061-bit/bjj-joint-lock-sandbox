import * as THREE from 'three';
import type { MechanicsOutput, PadLayoutSpec, Vec3Tuple } from '../model/types';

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
  const maxFont = Math.floor(c.height * 0.56);
  const fitFont = Math.floor(((c.width - 28) / Math.max(1, text.length)) * 0.96);
  const fontSize = Math.max(22, Math.min(maxFont, fitFont));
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
  keySig: string;
  solidGroup: THREE.Group;
  wireGroup: THREE.Group;
  hitMeshes: THREE.Mesh[];
}

/**
 * 动态支点垫块 + 色弱友好 3D 逃脱/封堵箭头：
 * - 「仅支点」模式：塞入显示实心带名垫块，移除显示虚线轮廓（均可轻点切换）
 * - 「双人实体」模式：塞入时隐藏实心垫块避免与战术青绿施技者躯干重叠，移除缺口仍显示虚线轮廓！
 * - 绿实线粗箭头 = 可逃（附泄力百分比标牌）；红虚线杆 + 立体 ✕ = 已封堵
 */
export class FulcrumPads {
  public readonly group = new THREE.Group();
  private readonly pads = new Map<string, PadEntry>();
  private readonly padContainer = new THREE.Group();
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();

  private readonly openArrowGroup = new THREE.Group();
  private readonly blockedGroup = new THREE.Group();
  private readonly openSprite: THREE.Sprite;
  private readonly openSpriteCanvas: HTMLCanvasElement;
  private readonly openSpriteTex: THREE.CanvasTexture;
  private lastReliefText = '';
  private currentScenarioId = '';

  constructor() {
    this.group.add(this.padContainer);

    const greenMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.35, metalness: 0.08 });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.28, 16), greenMat);
    shaft.rotation.z = Math.PI / 2;
    shaft.position.set(0.14, 0, 0);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.11, 18), greenMat);
    cone.rotation.z = -Math.PI / 2;
    cone.position.set(0.32, 0, 0);
    this.openArrowGroup.add(shaft, cone);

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

  private clearPads(): void {
    for (const entry of this.pads.values()) {
      this.padContainer.remove(entry.solidGroup, entry.wireGroup, ...entry.hitMeshes);
    }
    this.pads.clear();
  }

  private createBlock(
    spec: PadLayoutSpec,
    offsetX = 0,
  ): { solid: THREE.Mesh; wire: THREE.LineSegments; hit: THREE.Mesh } {
    const { x: w, y: h, z: d } = spec.size;
    const geo = new THREE.BoxGeometry(w, h, d);
    const solid = new THREE.Mesh(
      geo,
      new THREE.MeshStandardMaterial({
        color: spec.colorHex,
        roughness: 0.45,
        metalness: 0.06,
        transparent: false,
      }),
    );
    solid.castShadow = true;
    solid.receiveShadow = true;
    solid.position.x = offsetX;

    const pW = w * 0.92;
    const pH = h * 0.84;
    const plateTex = makePadLabelTexture(spec.label, spec.labelBg, '#ffffff', pW, pH);
    const plateMat = new THREE.MeshBasicMaterial({ map: plateTex, side: THREE.DoubleSide });
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(pW, pH), plateMat);
    plate.position.set(0, 0, d / 2 + 0.003);
    solid.add(plate);
    const plateBack = new THREE.Mesh(new THREE.PlaneGeometry(pW, pH), plateMat);
    plateBack.rotation.y = Math.PI;
    plateBack.position.set(0, 0, -d / 2 - 0.003);
    solid.add(plateBack);

    const tW = w * 0.90;
    const tH = d * 0.82;
    const topTex = makePadLabelTexture(spec.label, spec.labelBg, '#ffffff', tW, tH);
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
        color: spec.colorHex,
        dashSize: 0.028,
        gapSize: 0.018,
      }),
    );
    wire.computeLineDistances();
    wire.position.x = offsetX;

    const hit = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.09, h + 0.09, d + 0.09),
      new THREE.MeshBasicMaterial({ visible: false }),
    );
    hit.userData.fulcrumId = spec.id;
    hit.position.x = offsetX;

    return { solid, wire, hit };
  }

  private ensurePad(spec: PadLayoutSpec): PadEntry {
    const keySig = `${spec.id}|${spec.label}|${spec.colorHex}|${spec.size.x.toFixed(2)}|${spec.size.y.toFixed(2)}|${spec.size.z.toFixed(2)}|${Boolean(spec.pairSpreadX)}`;
    const existing = this.pads.get(spec.id);
    if (existing && existing.keySig === keySig) return existing;

    if (existing) {
      this.padContainer.remove(existing.solidGroup, existing.wireGroup, ...existing.hitMeshes);
    }

    const solidGroup = new THREE.Group();
    const wireGroup = new THREE.Group();
    const hitMeshes: THREE.Mesh[] = [];

    if (spec.pairSpreadX && spec.pairSpreadX > 0) {
      const a = this.createBlock(spec, -spec.pairSpreadX);
      const b = this.createBlock(spec, spec.pairSpreadX);
      solidGroup.add(a.solid, b.solid);
      wireGroup.add(a.wire, b.wire);
      hitMeshes.push(a.hit, b.hit);
      this.padContainer.add(solidGroup, wireGroup, a.hit, b.hit);
    } else {
      const b = this.createBlock(spec, 0);
      solidGroup.add(b.solid);
      wireGroup.add(b.wire);
      hitMeshes.push(b.hit);
      this.padContainer.add(solidGroup, wireGroup, b.hit);
    }

    const entry: PadEntry = { id: spec.id, keySig, solidGroup, wireGroup, hitMeshes };
    this.pads.set(spec.id, entry);
    return entry;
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
    scenarioId: string,
    specs: PadLayoutSpec[],
    enabledFulcrums: ReadonlySet<string>,
    showAttacker: boolean,
    arrowAnchor: Vec3Tuple,
    mech: MechanicsOutput,
  ): void {
    if (scenarioId !== this.currentScenarioId) {
      this.clearPads();
      this.currentScenarioId = scenarioId;
    }

    for (const spec of specs) {
      const entry = this.ensurePad(spec);
      const isOn = enabledFulcrums.has(spec.id);
      entry.solidGroup.position.set(spec.position.x, spec.position.y, spec.position.z);
      entry.wireGroup.position.set(spec.position.x, spec.position.y, spec.position.z);

      if (spec.pairSpreadX && spec.pairSpreadX > 0 && entry.solidGroup.children.length === 2) {
        entry.solidGroup.children[0].position.x = -spec.pairSpreadX;
        entry.solidGroup.children[1].position.x = spec.pairSpreadX;
        entry.wireGroup.children[0].position.x = -spec.pairSpreadX;
        entry.wireGroup.children[1].position.x = spec.pairSpreadX;
        entry.hitMeshes[0].position.set(spec.position.x - spec.pairSpreadX, spec.position.y, spec.position.z);
        entry.hitMeshes[1].position.set(spec.position.x + spec.pairSpreadX, spec.position.y, spec.position.z);
      } else {
        entry.hitMeshes[0].position.set(spec.position.x, spec.position.y, spec.position.z);
      }

      // 双人实体模式下：已塞入支点由施技者真实身体替代不遮挡，缺失缺口仍保留虚线框可轻点补回！
      entry.solidGroup.visible = isOn && !showAttacker;
      entry.wireGroup.visible = !isOn;
    }

    this.openArrowGroup.position.set(arrowAnchor.x, arrowAnchor.y, arrowAnchor.z);
    this.blockedGroup.position.set(arrowAnchor.x, arrowAnchor.y, arrowAnchor.z);

    if (mech.canEscape) {
      this.openArrowGroup.visible = true;
      this.blockedGroup.visible = false;
      this.setReliefLabel(`可逃（泄力 -${mech.escapeReliefPct}%）`);
    } else {
      this.openArrowGroup.visible = false;
      this.blockedGroup.visible = true;
    }
  }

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
