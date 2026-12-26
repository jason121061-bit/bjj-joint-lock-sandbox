import * as THREE from 'three';
import type { JointAngles } from '../model/types';

const DEG = Math.PI / 180;

/**
 * 实体分段高对比配色（100% 不透明 Solid Material，绝无半透明糊团）：
 * - 前胸 / 腹前 / 正脸：亮暖象牙白 #F7F4EC
 * - 后背 / 臀背 / 后脑：深石板藏青灰 #2C3545（配脊柱中线凸棱）
 * - 关节球铰分隔：加粗深曜石黑 #141820（每节肢体清楚分开）
 * - 左侧肢体（参考侧）：宝蓝上段 #2576D2 / 亮天蓝下段 #52A7FA
 * - 右侧肢体（受攻侧）：钢银灰上段 #8A96A6 / 亮银白下段 #C2CBD6（低饱和中性色，黄→红受力高亮极醒目）
 */
export const SOLID_COLORS = {
  front: 0xf7f4ec,
  back: 0x2c3545,
  spineRidge: 0x455268,
  leftUpper: 0x2576d2,
  leftLower: 0x52a7fa,
  rightUpper: 0x8a96a6,
  rightLower: 0xc2cbd6,
  joint: 0x141820,
  thumbAccent: 0xffffff,
  rotStripe: 0x1b2432,
  heelDark: 0x1e2530,
  subtleSeam: 0xd0cbc1,
} as const;

type ProfilePoint = [number, number];

function solidMat(color: number, roughness = 0.50, metalness = 0.05): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    transparent: false,
    opacity: 1,
  });
}

function buildLathe(
  profile: ProfilePoint[],
  scaleX: number,
  scaleZ: number,
  material: THREE.Material,
  phiStart = 0,
  phiLength = Math.PI * 2,
  radialSegments = 28,
): THREE.Mesh {
  const pts = profile.map(([y, r]) => new THREE.Vector2(Math.max(0.0008, r), y));
  const geo = new THREE.LatheGeometry(pts, radialSegments, phiStart, phiLength);
  geo.scale(scaleX, 1, scaleZ);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function buildSplitTorso(
  profile: ProfilePoint[],
  scaleX: number,
  scaleZ: number,
  frontMat: THREE.Material,
  backMat: THREE.Material,
  radialSegments = 22,
): THREE.Group {
  const g = new THREE.Group();
  g.add(buildLathe(profile, scaleX, scaleZ, frontMat, -Math.PI / 2, Math.PI, radialSegments));
  g.add(buildLathe(profile, scaleX, scaleZ, backMat, Math.PI / 2, Math.PI, radialSegments));
  return g;
}

function buildJointBall(radius: number, mat: THREE.Material): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 16), mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** 健壮饱满、两端利落收口进深色球铰的实体肢体段（绝非细杆火柴人） */
function buildSolidSegment(
  length: number,
  gapTop: number,
  gapBot: number,
  topR: number,
  midR: number,
  midAt: number,
  botR: number,
  scaleX: number,
  scaleZ: number,
  mat: THREE.Material,
): THREE.Mesh {
  const startY = -gapTop;
  const endY = -length + gapBot;
  const span = startY - endY;
  const profile: ProfilePoint[] = [
    [endY, 0.002],
    [endY + 0.006, botR * 0.86],
    [endY + 0.022, botR],
    [startY - span * (1 - midAt * 0.5), (midR + botR) * 0.54],
    [startY - span * midAt, midR],
    [startY - span * (midAt * 0.45), (topR + midR) * 0.54],
    [startY - 0.022, topR],
    [startY - 0.006, topR * 0.86],
    [startY, 0.002],
  ];
  return buildLathe(profile, scaleX, scaleZ, mat, 0, Math.PI * 2, 26);
}

interface RigJoints {
  pelvis: THREE.Group;
  spine: THREE.Group;
  neck: THREE.Group;
  head: THREE.Group;
  shoulderR: THREE.Group;
  elbowR: THREE.Group;
  forearmTwistR: THREE.Group;
  wristR: THREE.Group;
  thumbTipR: THREE.Object3D;
  shoulderL: THREE.Group;
  elbowL: THREE.Group;
  forearmTwistL: THREE.Group;
  wristL: THREE.Group;
  hipR: THREE.Group;
  kneeR: THREE.Group;
  tibiaTwistR: THREE.Group;
  ankleR: THREE.Group;
  hipL: THREE.Group;
  kneeL: THREE.Group;
  tibiaTwistL: THREE.Group;
  ankleL: THREE.Group;
}

export interface MannequinLandmarks {
  pelvis: THREE.Vector3;
  chest: THREE.Vector3;
  head: THREE.Vector3;
  shoulderR: THREE.Vector3;
  elbowR: THREE.Vector3;
  wristR: THREE.Vector3;
  thumbTipR: THREE.Vector3;
  elbowRQuat: THREE.Quaternion;
  upperArmMidR: THREE.Vector3;
  shoulderRQuat: THREE.Quaternion;
  forearmDirR: THREE.Vector3;
  upperArmDirR: THREE.Vector3;
  thumbDirR: THREE.Vector3;
}

/**
 * 实体分段加粗受技者 3D 人偶：
 * 站立解剖零位：+Y 向上，+Z 朝前（胸/鼻/脚尖），+X 左侧，-X 右侧。
 */
export class Mannequin {
  public readonly root = new THREE.Group();
  private readonly joints: RigJoints;
  private readonly groundMarkers: THREE.Object3D[] = [];
  private readonly tmpVec = new THREE.Vector3();

  constructor() {
    const frontMat = solidMat(SOLID_COLORS.front, 0.48, 0.03);
    const backMat = solidMat(SOLID_COLORS.back, 0.56, 0.06);
    const ridgeMat = solidMat(SOLID_COLORS.spineRidge, 0.48, 0.08);
    const leftUpMat = solidMat(SOLID_COLORS.leftUpper, 0.46, 0.06);
    const leftLowMat = solidMat(SOLID_COLORS.leftLower, 0.44, 0.05);
    const rightUpMat = solidMat(SOLID_COLORS.rightUpper, 0.46, 0.08);
    const rightLowMat = solidMat(SOLID_COLORS.rightLower, 0.42, 0.06);
    const jointMat = solidMat(SOLID_COLORS.joint, 0.40, 0.16);
    const thumbCapMat = solidMat(SOLID_COLORS.thumbAccent, 0.34, 0.04);
    const rotStripeMat = solidMat(SOLID_COLORS.rotStripe, 0.38, 0.14);
    const heelMat = solidMat(SOLID_COLORS.heelDark, 0.46, 0.10);
    const seamMat = solidMat(SOLID_COLORS.subtleSeam, 0.58, 0.02);

    // === 1. 加粗实体骨盆 ===
    const pelvis = new THREE.Group();
    this.root.add(pelvis);

    const pelvisProfile: ProfilePoint[] = [
      [-0.095, 0.01],
      [-0.080, 0.136],
      [-0.022, 0.172],
      [0.048, 0.166],
      [0.098, 0.144],
      [0.108, 0.01],
    ];
    pelvis.add(buildSplitTorso(pelvisProfile, 1.08, 0.74, frontMat, backMat));

    // 加粗深黑髋球铰座
    for (const s of [-1, 1]) {
      const hipSocket = buildJointBall(0.072, jointMat);
      hipSocket.position.set(s * 0.112, -0.028, 0);
      pelvis.add(hipSocket);
    }

    // === 2. 腰腹深黑分隔环 + 健壮胸廓 ===
    const spine = new THREE.Group();
    spine.position.set(0, 0.088, 0);
    pelvis.add(spine);

    const waistRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.134, 0.134, 0.056, 26).scale(1.06, 1, 0.72),
      jointMat,
    );
    waistRing.position.set(0, 0.008, 0);
    waistRing.castShadow = true;
    waistRing.receiveShadow = true;
    spine.add(waistRing);

    const torsoProfile: ProfilePoint[] = [
      [0.032, 0.01],
      [0.044, 0.140],
      [0.125, 0.148],
      [0.220, 0.176],
      [0.318, 0.200],
      [0.386, 0.184],
      [0.418, 0.118],
      [0.428, 0.01],
    ];
    spine.add(buildSplitTorso(torsoProfile, 1.08, 0.70, frontMat, backMat, 24));

    // 前胸胸肌块（利落微凸，正反一秒分清）
    for (const s of [-1, 1]) {
      const pec = buildJointBall(0.076, frontMat);
      pec.scale.set(1.22, 0.72, 0.34);
      pec.position.set(s * 0.082, 0.314, 0.095);
      spine.add(pec);
    }
    const sternum = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.12, 4, 8), seamMat);
    sternum.position.set(0, 0.306, 0.128);
    spine.add(sternum);

    // 后背脊柱凸棱块（俯卧/背面同样一眼认出）
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.054, 0.022), ridgeMat);
      seg.position.set(0, 0.11 + i * 0.078, -0.126);
      seg.castShadow = true;
      spine.add(seg);
    }

    // === 3. 加粗颈柱与高辨识度雕塑头颅 ===
    const neck = new THREE.Group();
    neck.position.set(0, 0.424, 0);
    spine.add(neck);

    neck.add(buildJointBall(0.064, jointMat));
    neck.add(buildLathe([[0.01, 0.064], [0.055, 0.058], [0.098, 0.060]], 1.0, 1.02, frontMat));
    neck.add(buildLathe([[0.01, 0.065], [0.055, 0.059], [0.098, 0.061]], 1.0, 1.03, backMat, Math.PI / 2, Math.PI, 18));

    const head = new THREE.Group();
    head.position.set(0, 0.168, 0.012);
    neck.add(head);

    const headProfile: ProfilePoint[] = [
      [-0.102, 0.004],
      [-0.086, 0.058],
      [-0.036, 0.086],
      [0.026, 0.096],
      [0.086, 0.092],
      [0.122, 0.064],
      [0.136, 0.004],
    ];
    head.add(buildSplitTorso(headProfile, 0.96, 1.12, frontMat, backMat, 24));

    // 立体鼻子与下巴
    const noseBridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.042, 6, 12), frontMat);
    noseBridge.position.set(0, 0.004, 0.104);
    noseBridge.rotation.x = -0.30;
    noseBridge.castShadow = true;
    const noseTip = buildJointBall(0.017, frontMat);
    noseTip.scale.set(0.95, 0.80, 1.24);
    noseTip.position.set(0, -0.016, 0.124);
    const chin = buildJointBall(0.036, frontMat);
    chin.scale.set(1.18, 0.82, 0.96);
    chin.position.set(0, -0.080, 0.048);
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.010, 0.080, 6, 12), seamMat);
    brow.rotation.z = Math.PI / 2;
    brow.position.set(0, 0.028, 0.095);
    brow.scale.set(1, 1, 0.68);
    head.add(noseBridge, noseTip, chin, brow);

    // 左右耳同步左右肢色（头部旋转也能秒判左右）
    const earL = buildJointBall(0.025, leftUpMat);
    earL.scale.set(0.46, 1.18, 0.78);
    earL.position.set(0.092, 0.002, -0.006);
    const earR = buildJointBall(0.025, rightUpMat);
    earR.scale.set(0.46, 1.18, 0.78);
    earR.position.set(-0.092, 0.002, -0.006);
    head.add(earL, earR);

    // === 4. 加粗分段双臂（上段/肘黑球/下段/腕黑球/手掌/大拇指 + 旋转方向条） ===
    const buildArm = (side: 'R' | 'L') => {
      const sgn = side === 'L' ? 1 : -1;
      const upMat = side === 'L' ? leftUpMat : rightUpMat;
      const lowMat = side === 'L' ? leftLowMat : rightLowMat;

      const shoulder = new THREE.Group();
      shoulder.position.set(sgn * 0.236, 0.346, 0);
      spine.add(shoulder);

      // 加粗深黑肩球铰
      shoulder.add(buildJointBall(0.068, jointMat));
      const deltoid = buildJointBall(0.072, upMat);
      deltoid.scale.set(0.95, 1.10, 0.94);
      deltoid.position.set(sgn * 0.012, -0.052, 0);
      shoulder.add(deltoid);

      // 健壮上臂（留出清晰肩球与肘球分隔）
      shoulder.add(buildSolidSegment(0.285, 0.026, 0.026, 0.064, 0.070, 0.44, 0.055, 0.96, 1.06, upMat));

      // 肘部加粗深黑球铰
      const elbow = new THREE.Group();
      elbow.position.set(0, -0.285, 0);
      shoulder.add(elbow);
      elbow.add(buildJointBall(0.056, jointMat));

      // 前臂旋前/旋后独立子轴
      const forearmTwist = new THREE.Group();
      elbow.add(forearmTwist);

      // 健壮前臂（浅一阶色块，清晰区分上臂与前臂！）
      forearmTwist.add(buildSolidSegment(0.260, 0.024, 0.022, 0.054, 0.060, 0.32, 0.044, 0.96, 1.06, lowMat));

      // 右前臂桡侧（拇指侧 +Z）纵向旋转指示棱条：拧转拇指时肉眼一眼看出旋转方向！
      if (side === 'R') {
        const rotStripe = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.210, 0.024), rotStripeMat);
        rotStripe.position.set(0, -0.132, 0.056);
        rotStripe.castShadow = true;
        forearmTwist.add(rotStripe);
      }

      // 手腕加粗深黑球铰
      const wrist = new THREE.Group();
      wrist.position.set(0, -0.260, 0);
      forearmTwist.add(wrist);
      wrist.add(buildJointBall(0.040, jointMat));

      // 立体手掌（加厚）
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.096, 0.084), lowMat);
      palm.position.set(0, -0.058, 0);
      palm.castShadow = true;
      palm.receiveShadow = true;
      wrist.add(palm);

      // 四指并拢圆润前端
      const fingers = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.052, 6, 12), lowMat);
      fingers.rotation.x = Math.PI / 2;
      fingers.scale.set(0.96, 1.0, 1.15);
      fingers.position.set(0, -0.114, 0);
      fingers.castShadow = true;
      wrist.add(fingers);

      // 加粗醒目两节立体大拇指（十字固核心指标，白色指帽 + 深色旋转条相连）
      const thumbGroup = new THREE.Group();
      thumbGroup.position.set(-sgn * 0.006, -0.030, 0.044);
      thumbGroup.rotation.x = 0.72;
      const thumbBase = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.038, 8, 12), side === 'R' ? rotStripeMat : lowMat);
      thumbBase.position.set(0, -0.026, 0.020);
      thumbBase.rotation.x = 0.35;
      thumbBase.castShadow = true;
      const thumbTip = new THREE.Mesh(new THREE.SphereGeometry(0.021, 18, 14), thumbCapMat);
      thumbTip.position.set(0, -0.052, 0.038);
      thumbTip.castShadow = true;
      thumbGroup.add(thumbBase, thumbTip);
      wrist.add(thumbGroup);

      return { shoulder, elbow, forearmTwist, wrist, thumbTipR: thumbTip };
    };

    const armR = buildArm('R');
    const armL = buildArm('L');

    // === 5. 加粗分段双腿（大腿 / 深黑膝球 / 小腿 / 深黑踝球 / 突出跟骨与脚尖） ===
    const buildLeg = (side: 'R' | 'L') => {
      const sgn = side === 'L' ? 1 : -1;
      const upMat = side === 'L' ? leftUpMat : rightUpMat;
      const lowMat = side === 'L' ? leftLowMat : rightLowMat;

      const hip = new THREE.Group();
      hip.position.set(sgn * 0.112, -0.028, 0);
      pelvis.add(hip);

      // 健壮大腿
      hip.add(buildSolidSegment(0.415, 0.034, 0.032, 0.096, 0.102, 0.36, 0.072, 0.96, 1.07, upMat));

      // 膝部加粗深黑球铰
      const knee = new THREE.Group();
      knee.position.set(0, -0.415, 0);
      hip.add(knee);
      knee.add(buildJointBall(0.068, jointMat));

      // 屈膝独立小腿旋转子轴（为第 3 阶段内侧足跟勾预留）
      const tibiaTwist = new THREE.Group();
      knee.add(tibiaTwist);

      // 健壮小腿 + 腓肠肌肚
      tibiaTwist.add(buildSolidSegment(0.395, 0.028, 0.024, 0.068, 0.076, 0.28, 0.050, 0.94, 1.08, lowMat));
      const calfBelly = buildJointBall(0.064, lowMat);
      calfBelly.scale.set(0.88, 1.62, 0.98);
      calfBelly.position.set(0, -0.132, -0.026);
      tibiaTwist.add(calfBelly);

      // 脚踝加粗深黑球铰
      const ankle = new THREE.Group();
      ankle.position.set(0, -0.395, 0);
      tibiaTwist.add(ankle);
      ankle.add(buildJointBall(0.048, jointMat));

      // 突出深色跟骨块（脚跟）
      const heelBlock = new THREE.Mesh(new THREE.SphereGeometry(0.046, 18, 14), heelMat);
      heelBlock.scale.set(0.94, 0.88, 1.32);
      heelBlock.position.set(0, -0.030, -0.048);
      heelBlock.castShadow = true;
      ankle.add(heelBlock);

      // 圆润足弓与前脚掌
      const arch = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.120, 8, 14), lowMat);
      arch.rotation.x = Math.PI / 2;
      arch.scale.set(1.08, 0.72, 1.0);
      arch.position.set(0, -0.036, 0.044);
      arch.castShadow = true;
      arch.receiveShadow = true;
      ankle.add(arch);

      const forefoot = new THREE.Mesh(new THREE.SphereGeometry(0.046, 18, 12), lowMat);
      forefoot.scale.set(1.06, 0.52, 1.32);
      forefoot.position.set(0, -0.038, 0.126);
      forefoot.castShadow = true;
      const toeTip = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.056, 8, 12), thumbCapMat);
      toeTip.rotation.z = Math.PI / 2;
      toeTip.scale.set(0.92, 1.0, 1.22);
      toeTip.position.set(0, -0.032, 0.166);
      toeTip.castShadow = true;
      ankle.add(forefoot, toeTip);

      return { hip, knee, tibiaTwist, ankle };
    };

    const legR = buildLeg('R');
    const legL = buildLeg('L');

    this.joints = {
      pelvis,
      spine,
      neck,
      head,
      shoulderR: armR.shoulder,
      elbowR: armR.elbow,
      forearmTwistR: armR.forearmTwist,
      wristR: armR.wrist,
      thumbTipR: armR.thumbTipR,
      shoulderL: armL.shoulder,
      elbowL: armL.elbow,
      forearmTwistL: armL.forearmTwist,
      wristL: armL.wrist,
      hipR: legR.hip,
      kneeR: legR.knee,
      tibiaTwistR: legR.tibiaTwist,
      ankleR: legR.ankle,
      hipL: legL.hip,
      kneeL: legL.knee,
      tibiaTwistL: legL.tibiaTwist,
      ankleL: legL.ankle,
    };

    const addMarker = (parent: THREE.Object3D, x: number, y: number, z: number) => {
      const m = new THREE.Object3D();
      m.position.set(x, y, z);
      parent.add(m);
      this.groundMarkers.push(m);
    };
    addMarker(pelvis, 0, -0.02, -0.130);
    addMarker(pelvis, 0, -0.105, 0);
    addMarker(spine, 0, 0.30, -0.145);
    addMarker(head, 0, 0.02, -0.112);
    addMarker(legR.knee, 0, -0.14, -0.088);
    addMarker(legL.knee, 0, -0.14, -0.088);
    addMarker(legR.ankle, 0, -0.068, -0.052);
    addMarker(legR.ankle, 0, -0.060, 0.145);
    addMarker(legL.ankle, 0, -0.068, -0.052);
    addMarker(legL.ankle, 0, -0.060, 0.145);
  }

  applyPose(p: JointAngles): void {
    const j = this.joints;

    j.pelvis.rotation.set((p.pelvisTilt - 90) * DEG, p.pelvisTurn * DEG, p.pelvisSide * DEG, 'YXZ');
    j.spine.rotation.set(p.spineFlex * DEG, 0, 0);
    j.neck.rotation.set(p.neckFlex * DEG, 0, 0);

    j.shoulderR.rotation.set(-p.shoulderFlexR * DEG, p.shoulderTwistR * DEG, p.shoulderAbductR * DEG, 'YXZ');
    j.elbowR.rotation.set(-p.elbowFlexR * DEG, 0, 0);
    j.forearmTwistR.rotation.set(0, -p.forearmTwistR * DEG, 0);
    j.wristR.rotation.set(-p.wristFlexR * DEG, 0, 0);

    j.shoulderL.rotation.set(-p.shoulderFlexL * DEG, p.shoulderTwistL * DEG, p.shoulderAbductL * DEG, 'YXZ');
    j.elbowL.rotation.set(-p.elbowFlexL * DEG, 0, 0);
    j.forearmTwistL.rotation.set(0, p.forearmTwistL * DEG, 0);
    j.wristL.rotation.set(-p.wristFlexL * DEG, 0, 0);

    j.hipR.rotation.set(-p.hipFlexR * DEG, p.hipTwistR * DEG, p.hipAbductR * DEG, 'YXZ');
    j.kneeR.rotation.set(p.kneeFlexR * DEG, 0, 0);
    j.tibiaTwistR.rotation.set(0, p.tibiaTwistR * DEG, 0);
    j.ankleR.rotation.set(p.ankleFlexR * DEG, 0, 0);

    j.hipL.rotation.set(-p.hipFlexL * DEG, p.hipTwistL * DEG, p.hipAbductL * DEG, 'YXZ');
    j.kneeL.rotation.set(p.kneeFlexL * DEG, 0, 0);
    j.tibiaTwistL.rotation.set(0, p.tibiaTwistL * DEG, 0);
    j.ankleL.rotation.set(p.ankleFlexL * DEG, 0, 0);

    this.root.updateMatrixWorld(true);
    let minY = Infinity;
    for (const marker of this.groundMarkers) {
      marker.getWorldPosition(this.tmpVec);
      if (this.tmpVec.y < minY) minY = this.tmpVec.y;
    }
    if (Number.isFinite(minY)) {
      this.joints.pelvis.position.y += 0.002 - minY;
    }
    this.root.updateMatrixWorld(true);
  }

  getLandmarks(): MannequinLandmarks {
    this.root.updateMatrixWorld(true);
    const wp = (o: THREE.Object3D) => o.getWorldPosition(new THREE.Vector3());
    const wq = (o: THREE.Object3D) => o.getWorldQuaternion(new THREE.Quaternion());

    const shoulderR = wp(this.joints.shoulderR);
    const elbowR = wp(this.joints.elbowR);
    const wristR = wp(this.joints.wristR);
    const thumbTipR = wp(this.joints.thumbTipR);
    const upperArmMidR = shoulderR.clone().lerp(elbowR, 0.56);

    const upperArmDirR = elbowR.clone().sub(shoulderR).normalize();
    const forearmDirR = wristR.clone().sub(elbowR).normalize();
    const thumbDirR = thumbTipR.clone().sub(wristR).normalize();

    return {
      pelvis: wp(this.joints.pelvis),
      chest: wp(this.joints.spine).add(new THREE.Vector3(0, 0.08, 0)),
      head: wp(this.joints.head),
      shoulderR,
      elbowR,
      wristR,
      thumbTipR,
      elbowRQuat: wq(this.joints.elbowR),
      upperArmMidR,
      shoulderRQuat: wq(this.joints.shoulderR),
      forearmDirR,
      upperArmDirR,
      thumbDirR,
    };
  }

  getRightArmFocusTarget(): THREE.Vector3 {
    const lm = this.getLandmarks();
    return lm.elbowR.clone().lerp(lm.wristR, 0.34);
  }
}
