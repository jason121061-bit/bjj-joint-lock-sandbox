import * as THREE from 'three';
import type { MannequinLandmarks } from './Mannequin';

/**
 * 单一招式局部解剖高亮（十字固：右肘 UCL 尺侧副韧带与前关节囊 + 肱二头肌远端止点带）
 * 采用不透明实体材质（绝不半透明糊成一团），颜色随净受力 0→1 从浅黄过渡到橙黄再到鲜红。
 */
export class AnatomyOverlay {
  public readonly group = new THREE.Group();
  private readonly uclBand: THREE.Mesh;
  private readonly capsuleBand: THREE.Mesh;
  private readonly mat: THREE.MeshStandardMaterial;

  private readonly cLow = new THREE.Color(0xfde047);   // 浅黄
  private readonly cMid = new THREE.Color(0xf97316);   // 橙黄
  private readonly cHigh = new THREE.Color(0xdc2626);  // 鲜红
  private readonly curColor = new THREE.Color();

  constructor() {
    this.mat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0x3b2a00,
      emissiveIntensity: 0.25,
      roughness: 0.36,
      metalness: 0.08,
      transparent: false,
      opacity: 1,
    });

    // 跨过右肘内侧的 UCL 韧带实体条
    this.uclBand = new THREE.Mesh(new THREE.CapsuleGeometry(0.015, 0.115, 8, 12), this.mat);
    this.uclBand.castShadow = true;

    // 跨过右肘前囊/肱二头肌远端止点的实体条
    this.capsuleBand = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.105, 8, 12), this.mat);
    this.capsuleBand.castShadow = true;

    this.group.add(this.uclBand, this.capsuleBand);
  }

  update(lm: MannequinLandmarks, stress: number): void {
    const s = Math.max(0, Math.min(1, stress));
    // 受力极低时不抢镜，中低受力亮黄，高受力变橙红
    if (s < 0.08) {
      this.group.visible = false;
      return;
    }
    this.group.visible = true;

    if (s < 0.52) {
      this.curColor.copy(this.cLow).lerp(this.cMid, s / 0.52);
    } else {
      this.curColor.copy(this.cMid).lerp(this.cHigh, (s - 0.52) / 0.48);
    }
    this.mat.color.copy(this.curColor);
    this.mat.emissive.copy(this.curColor);
    this.mat.emissiveIntensity = 0.18 + s * 0.42;

    const up = new THREE.Vector3(0, 1, 0);
    // 放在肘前侧与内侧外缘，保证实体可见且不穿进黑球里面
    const uclDir = lm.forearmDirR.clone().lerp(lm.upperArmDirR.clone().negate(), 0.5).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(up, uclDir.lengthSq() > 0.001 ? uclDir : up);

    // 内侧（朝向 +X 身体中线方向）
    const medialOffset = new THREE.Vector3(0.062, 0.004, 0.010).applyQuaternion(lm.elbowRQuat);
    this.uclBand.position.copy(lm.elbowR).add(medialOffset);
    this.uclBand.quaternion.copy(q);
    this.uclBand.scale.set(1 + s * 0.28, 1, 1 + s * 0.28);

    // 前囊（朝向 +Z 肘窝前侧）
    const frontOffset = new THREE.Vector3(0.010, 0.006, 0.060).applyQuaternion(lm.elbowRQuat);
    this.capsuleBand.position.copy(lm.elbowR).add(frontOffset);
    this.capsuleBand.quaternion.copy(q);
    this.capsuleBand.scale.set(1 + s * 0.28, 1, 1 + s * 0.28);
  }
}
