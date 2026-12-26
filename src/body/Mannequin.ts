import * as THREE from 'three';
import type { JointAngles, MannequinPlacement, WorldLandmarks } from '../model/types';

const DEG = Math.PI / 180;

export interface MannequinPalette {
  front: number;
  back: number;
  spineRidge: number;
  faceFront?: number;
  leftUpper: number;
  leftLower: number;
  rightUpper: number;
  rightLower: number;
  joint: number;
  thumbAccent: number;
  rotStripe: number;
  heelDark: number;
  subtleSeam: number;
}

/**
 * 受技者（Defender）高对比实体配色：100% 不透明
 */
export const DEFENDER_PALETTE: MannequinPalette = {
  front: 0xf7f4ec,
  back: 0x2c3545,
  spineRidge: 0x455268,
  faceFront: 0xf7f4ec,
  leftUpper: 0x2576d2,
  leftLower: 0x52a7fa,
  rightUpper: 0x8a96a6,
  rightLower: 0xc2cbd6,
  joint: 0x141820,
  thumbAccent: 0xffffff,
  rotStripe: 0x1b2432,
  heelDark: 0x1e2530,
  subtleSeam: 0xd0cbc1,
};

/**
 * 施技者（Attacker）无道服战术青绿实体配色：100% 不透明，与受技者及黄→红受力高亮均鲜明区分
 */
export const ATTACKER_PALETTE: MannequinPalette = {
  front: 0x0f766e,
  back: 0x134e4a,
  spineRidge: 0x2dd4bf,
  faceFront: 0xe8dec8,
  leftUpper: 0x0d9488,
  leftLower: 0x2dd4bf,
  rightUpper: 0x0f766e,
  rightLower: 0x5eead4,
  joint: 0x111827,
  thumbAccent: 0xf0fdfa,
  rotStripe: 0x134e4a,
  heelDark: 0x0f172a,
  subtleSeam: 0x99f6e4,
};

/** 向后兼容旧导出名 */
export const SOLID_COLORS = DEFENDER_PALETTE;

type ProfilePoint = [number, number];

function solidMat(color: number, roughness = 0.48, metalness = 0.05): THREE.MeshStandardMaterial {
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
  radialSegments = 26,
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
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 22, 16), mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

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
  return buildLathe(profile, scaleX, scaleZ, mat, 0, Math.PI * 2, 24);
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
  heelMarkR: THREE.Object3D;
  toeMarkR: THREE.Object3D;
  hipL: THREE.Group;
  kneeL: THREE.Group;
  tibiaTwistL: THREE.Group;
  ankleL: THREE.Group;
}

export interface MannequinLandmarks {
  pelvis: THREE.Vector3;
  chest: THREE.Vector3;
  neck: THREE.Vector3;
  head: THREE.Vector3;
  shoulderR: THREE.Vector3;
  elbowR: THREE.Vector3;
  wristR: THREE.Vector3;
  thumbTipR: THREE.Vector3;
  shoulderL: THREE.Vector3;
  elbowL: THREE.Vector3;
  wristL: THREE.Vector3;
  hipR: THREE.Vector3;
  kneeR: THREE.Vector3;
  ankleR: THREE.Vector3;
  heelR: THREE.Vector3;
  toeR: THREE.Vector3;
  hipL: THREE.Vector3;
  kneeL: THREE.Vector3;
  ankleL: THREE.Vector3;
  pelvisQuat: THREE.Quaternion;
  spineQuat: THREE.Quaternion;
  neckQuat: THREE.Quaternion;
  shoulderRQuat: THREE.Quaternion;
  elbowRQuat: THREE.Quaternion;
  kneeRQuat: THREE.Quaternion;
  upperArmMidR: THREE.Vector3;
  upperArmDirR: THREE.Vector3;
  forearmDirR: THREE.Vector3;
  thighDirR: THREE.Vector3;
  shinDirR: THREE.Vector3;
  thumbDirR: THREE.Vector3;
}

export function toWorldLandmarks(lm: MannequinLandmarks): WorldLandmarks {
  const t = (v: THREE.Vector3) => ({ x: v.x, y: v.y, z: v.z });
  return {
    pelvis: t(lm.pelvis),
    chest: t(lm.chest),
    neck: t(lm.neck),
    head: t(lm.head),
    shoulderR: t(lm.shoulderR),
    elbowR: t(lm.elbowR),
    wristR: t(lm.wristR),
    thumbTipR: t(lm.thumbTipR),
    shoulderL: t(lm.shoulderL),
    elbowL: t(lm.elbowL),
    wristL: t(lm.wristL),
    hipR: t(lm.hipR),
    kneeR: t(lm.kneeR),
    ankleR: t(lm.ankleR),
    heelR: t(lm.heelR),
    toeR: t(lm.toeR),
    hipL: t(lm.hipL),
    kneeL: t(lm.kneeL),
    ankleL: t(lm.ankleL),
  };
}

/**
 * 100% 不透明实体分段加粗 3D 人偶（支持 Defender 与 Attacker 两套配色）：
 * 站立解剖零位：+Y 向上，+Z 朝前（胸/鼻/脚尖），+X 左侧，-X 右侧。
 */
export class Mannequin {
  public readonly root = new THREE.Group();
  private readonly joints: RigJoints;
  private readonly groundMarkers: THREE.Object3D[] = [];
  private readonly tmpVec = new THREE.Vector3();

  constructor(palette: MannequinPalette = DEFENDER_PALETTE) {
    const frontMat = solidMat(palette.front, 0.48, 0.03);
    const backMat = solidMat(palette.back, 0.56, 0.06);
    const faceMat = solidMat(palette.faceFront ?? palette.front, 0.46, 0.03);
    const ridgeMat = solidMat(palette.spineRidge, 0.46, 0.08);
    const leftUpMat = solidMat(palette.leftUpper, 0.46, 0.06);
    const leftLowMat = solidMat(palette.leftLower, 0.44, 0.05);
    const rightUpMat = solidMat(palette.rightUpper, 0.46, 0.08);
    const rightLowMat = solidMat(palette.rightLower, 0.42, 0.06);
    const jointMat = solidMat(palette.joint, 0.40, 0.16);
    const thumbCapMat = solidMat(palette.thumbAccent, 0.34, 0.04);
    const rotStripeMat = solidMat(palette.rotStripe, 0.38, 0.14);
    const heelMat = solidMat(palette.heelDark, 0.46, 0.10);
    const seamMat = solidMat(palette.subtleSeam, 0.58, 0.02);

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

    for (const s of [-1, 1]) {
      const pec = buildJointBall(0.076, frontMat);
      pec.scale.set(1.22, 0.72, 0.34);
      pec.position.set(s * 0.082, 0.314, 0.095);
      spine.add(pec);
    }
    const sternum = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.12, 4, 8), seamMat);
    sternum.position.set(0, 0.306, 0.128);
    spine.add(sternum);

    // 后背脊柱凸棱块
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
    neck.add(buildLathe([[0.01, 0.064], [0.055, 0.058], [0.098, 0.060]], 1.0, 1.02, faceMat));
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
    head.add(buildSplitTorso(headProfile, 0.96, 1.12, faceMat, backMat, 24));

    const noseBridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.042, 6, 12), faceMat);
    noseBridge.position.set(0, 0.004, 0.104);
    noseBridge.rotation.x = -0.30;
    noseBridge.castShadow = true;
    const noseTip = buildJointBall(0.017, faceMat);
    noseTip.scale.set(0.95, 0.80, 1.24);
    noseTip.position.set(0, -0.016, 0.124);
    const chin = buildJointBall(0.036, faceMat);
    chin.scale.set(1.18, 0.82, 0.96);
    chin.position.set(0, -0.080, 0.048);
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.010, 0.080, 6, 12), seamMat);
    brow.rotation.z = Math.PI / 2;
    brow.position.set(0, 0.028, 0.095);
    brow.scale.set(1, 1, 0.68);
    head.add(noseBridge, noseTip, chin, brow);

    const earL = buildJointBall(0.025, leftUpMat);
    earL.scale.set(0.46, 1.18, 0.78);
    earL.position.set(0.092, 0.002, -0.006);
    const earR = buildJointBall(0.025, rightUpMat);
    earR.scale.set(0.46, 1.18, 0.78);
    earR.position.set(-0.092, 0.002, -0.006);
    head.add(earL, earR);

    // === 4. 加粗分段双臂 ===
    const buildArm = (side: 'R' | 'L') => {
      const sgn = side === 'L' ? 1 : -1;
      const upMat = side === 'L' ? leftUpMat : rightUpMat;
      const lowMat = side === 'L' ? leftLowMat : rightLowMat;

      const shoulder = new THREE.Group();
      shoulder.position.set(sgn * 0.236, 0.346, 0);
      spine.add(shoulder);

      shoulder.add(buildJointBall(0.068, jointMat));
      const deltoid = buildJointBall(0.072, upMat);
      deltoid.scale.set(0.95, 1.10, 0.94);
      deltoid.position.set(sgn * 0.012, -0.052, 0);
      shoulder.add(deltoid);

      shoulder.add(buildSolidSegment(0.285, 0.026, 0.026, 0.064, 0.070, 0.44, 0.055, 0.96, 1.06, upMat));

      const elbow = new THREE.Group();
      elbow.position.set(0, -0.285, 0);
      shoulder.add(elbow);
      elbow.add(buildJointBall(0.056, jointMat));

      const forearmTwist = new THREE.Group();
      elbow.add(forearmTwist);

      forearmTwist.add(buildSolidSegment(0.260, 0.024, 0.022, 0.054, 0.060, 0.32, 0.044, 0.96, 1.06, lowMat));

      if (side === 'R') {
        const rotStripe = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.210, 0.024), rotStripeMat);
        rotStripe.position.set(0, -0.132, 0.056);
        rotStripe.castShadow = true;
        forearmTwist.add(rotStripe);
      }

      const wrist = new THREE.Group();
      wrist.position.set(0, -0.260, 0);
      forearmTwist.add(wrist);
      wrist.add(buildJointBall(0.040, jointMat));

      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.096, 0.084), lowMat);
      palm.position.set(0, -0.058, 0);
      palm.castShadow = true;
      palm.receiveShadow = true;
      wrist.add(palm);

      const fingers = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.052, 6, 12), lowMat);
      fingers.rotation.x = Math.PI / 2;
      fingers.scale.set(0.96, 1.0, 1.15);
      fingers.position.set(0, -0.114, 0);
      fingers.castShadow = true;
      wrist.add(fingers);

      const thumbGroup = new THREE.Group();
      thumbGroup.position.set(-sgn * 0.006, -0.030, 0.044);
      thumbGroup.rotation.x = 0.72;
      const thumbBase = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.038, 8, 12), side === 'R' ? rotStripeMat : lowMat);
      thumbBase.position.set(0, -0.026, 0.020);
      thumbBase.rotation.x = 0.35;
      thumbBase.castShadow = true;
      const thumbTip = new THREE.Mesh(new THREE.SphereGeometry(0.021, 16, 12), thumbCapMat);
      thumbTip.position.set(0, -0.052, 0.038);
      thumbTip.castShadow = true;
      thumbGroup.add(thumbBase, thumbTip);
      wrist.add(thumbGroup);

      return { shoulder, elbow, forearmTwist, wrist, thumbTipR: thumbTip };
    };

    const armR = buildArm('R');
    const armL = buildArm('L');

    // === 5. 加粗分段双腿（含右侧胫骨前缘旋转指示条） ===
    const buildLeg = (side: 'R' | 'L') => {
      const sgn = side === 'L' ? 1 : -1;
      const upMat = side === 'L' ? leftUpMat : rightUpMat;
      const lowMat = side === 'L' ? leftLowMat : rightLowMat;

      const hip = new THREE.Group();
      hip.position.set(sgn * 0.112, -0.028, 0);
      pelvis.add(hip);

      hip.add(buildSolidSegment(0.415, 0.034, 0.032, 0.096, 0.102, 0.36, 0.072, 0.96, 1.07, upMat));

      const knee = new THREE.Group();
      knee.position.set(0, -0.415, 0);
      hip.add(knee);
      knee.add(buildJointBall(0.068, jointMat));

      const tibiaTwist = new THREE.Group();
      knee.add(tibiaTwist);

      tibiaTwist.add(buildSolidSegment(0.395, 0.028, 0.024, 0.068, 0.076, 0.28, 0.050, 0.94, 1.08, lowMat));
      const calfBelly = buildJointBall(0.064, lowMat);
      calfBelly.scale.set(0.88, 1.62, 0.98);
      calfBelly.position.set(0, -0.132, -0.026);
      tibiaTwist.add(calfBelly);

      // 右小腿胫骨前棱旋转指示条（足跟勾外旋角度肉眼一眼分明！）
      if (side === 'R') {
        const shinStripe = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.285, 0.022), rotStripeMat);
        shinStripe.position.set(0, -0.20, 0.062);
        shinStripe.castShadow = true;
        tibiaTwist.add(shinStripe);
      }

      const ankle = new THREE.Group();
      ankle.position.set(0, -0.395, 0);
      tibiaTwist.add(ankle);
      ankle.add(buildJointBall(0.048, jointMat));

      const heelBlock = new THREE.Mesh(new THREE.SphereGeometry(0.046, 18, 14), heelMat);
      heelBlock.scale.set(0.94, 0.88, 1.32);
      heelBlock.position.set(0, -0.030, -0.048);
      heelBlock.castShadow = true;
      ankle.add(heelBlock);

      const heelMark = new THREE.Object3D();
      heelMark.position.set(0, -0.032, -0.095);
      ankle.add(heelMark);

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

      const toeMark = new THREE.Object3D();
      toeMark.position.set(0, -0.032, 0.185);
      ankle.add(toeMark);

      return { hip, knee, tibiaTwist, ankle, heelMark, toeMark };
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
      heelMarkR: legR.heelMark,
      toeMarkR: legR.toeMark,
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
    addMarker(spine, 0, 0.30, 0.145);
    addMarker(head, 0, 0.02, -0.112);
    addMarker(head, 0, 0.02, 0.112);
    addMarker(armR.elbow, 0, -0.02, -0.056);
    addMarker(armL.elbow, 0, -0.02, -0.056);
    addMarker(armR.wrist, 0, -0.08, 0);
    addMarker(armL.wrist, 0, -0.08, 0);
    addMarker(legR.knee, 0, -0.02, 0.072);
    addMarker(legL.knee, 0, -0.02, 0.072);
    addMarker(legR.knee, 0, -0.14, -0.088);
    addMarker(legL.knee, 0, -0.14, -0.088);
    addMarker(legR.ankle, 0, -0.068, -0.052);
    addMarker(legR.ankle, 0, -0.060, 0.145);
    addMarker(legL.ankle, 0, -0.068, -0.052);
    addMarker(legL.ankle, 0, -0.060, 0.145);
  }

  applyPose(p: JointAngles): void {
    this.applyPlacement({
      pose: p,
      offset: { x: 0, y: 0, z: 0 },
      groundMode: 'mat',
    });
  }

  applyPlacement(placement: MannequinPlacement): void {
    const p = placement.pose;
    const j = this.joints;

    this.root.position.set(placement.offset.x, 0, placement.offset.z);
    j.pelvis.position.set(0, 0, 0);

    j.pelvis.rotation.set((p.pelvisTilt - 90) * DEG, p.pelvisTurn * DEG, p.pelvisSide * DEG, 'YXZ');
    j.spine.rotation.set(p.spineFlex * DEG, (p.spineTurn ?? 0) * DEG, 0, 'YXZ');
    j.neck.rotation.set(p.neckFlex * DEG, (p.neckTurn ?? 0) * DEG, 0, 'YXZ');

    // 使用 XZY 顺序，确保肩与髋的轴向旋拧在屈曲 90° 时依然绕长骨自身轴转动无万向锁！
    j.shoulderR.rotation.set(-p.shoulderFlexR * DEG, p.shoulderTwistR * DEG, p.shoulderAbductR * DEG, 'XZY');
    j.elbowR.rotation.set(-p.elbowFlexR * DEG, 0, 0);
    j.forearmTwistR.rotation.set(0, -p.forearmTwistR * DEG, 0);
    j.wristR.rotation.set(-p.wristFlexR * DEG, 0, 0);

    j.shoulderL.rotation.set(-p.shoulderFlexL * DEG, p.shoulderTwistL * DEG, p.shoulderAbductL * DEG, 'XZY');
    j.elbowL.rotation.set(-p.elbowFlexL * DEG, 0, 0);
    j.forearmTwistL.rotation.set(0, p.forearmTwistL * DEG, 0);
    j.wristL.rotation.set(-p.wristFlexL * DEG, 0, 0);

    j.hipR.rotation.set(-p.hipFlexR * DEG, p.hipTwistR * DEG, p.hipAbductR * DEG, 'XZY');
    j.kneeR.rotation.set(p.kneeFlexR * DEG, 0, 0);
    // 右小腿正值 => 外旋（脚尖朝 -X 外翻、脚跟朝 +X 内收）
    j.tibiaTwistR.rotation.set(0, -p.tibiaTwistR * DEG, 0);
    j.ankleR.rotation.set(p.ankleFlexR * DEG, 0, 0);

    j.hipL.rotation.set(-p.hipFlexL * DEG, p.hipTwistL * DEG, p.hipAbductL * DEG, 'XZY');
    j.kneeL.rotation.set(p.kneeFlexL * DEG, 0, 0);
    j.tibiaTwistL.rotation.set(0, p.tibiaTwistL * DEG, 0);
    j.ankleL.rotation.set(p.ankleFlexL * DEG, 0, 0);

    this.root.updateMatrixWorld(true);
    let minY = Infinity;
    for (const marker of this.groundMarkers) {
      marker.getWorldPosition(this.tmpVec);
      if (this.tmpVec.y < minY) minY = this.tmpVec.y;
    }

    if (placement.groundMode === 'mat') {
      if (Number.isFinite(minY)) {
        j.pelvis.position.y = 0.002 - minY + placement.offset.y;
      }
    } else {
      j.pelvis.position.y = placement.offset.y;
      this.root.updateMatrixWorld(true);
      let adjMinY = Infinity;
      for (const marker of this.groundMarkers) {
        marker.getWorldPosition(this.tmpVec);
        if (this.tmpVec.y < adjMinY) adjMinY = this.tmpVec.y;
      }
      if (Number.isFinite(adjMinY) && adjMinY < 0.002) {
        j.pelvis.position.y += 0.002 - adjMinY;
      }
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
    const hipR = wp(this.joints.hipR);
    const kneeR = wp(this.joints.kneeR);
    const ankleR = wp(this.joints.ankleR);
    const heelR = wp(this.joints.heelMarkR);
    const toeR = wp(this.joints.toeMarkR);

    const safeDir = (a: THREE.Vector3, b: THREE.Vector3) => {
      const d = a.clone().sub(b);
      return d.lengthSq() > 1e-6 ? d.normalize() : new THREE.Vector3(0, 1, 0);
    };

    return {
      pelvis: wp(this.joints.pelvis),
      chest: wp(this.joints.spine).add(new THREE.Vector3(0, 0.08, 0)),
      neck: wp(this.joints.neck),
      head: wp(this.joints.head),
      shoulderR,
      elbowR,
      wristR,
      thumbTipR,
      shoulderL: wp(this.joints.shoulderL),
      elbowL: wp(this.joints.elbowL),
      wristL: wp(this.joints.wristL),
      hipR,
      kneeR,
      ankleR,
      heelR,
      toeR,
      hipL: wp(this.joints.hipL),
      kneeL: wp(this.joints.kneeL),
      ankleL: wp(this.joints.ankleL),
      pelvisQuat: wq(this.joints.pelvis),
      spineQuat: wq(this.joints.spine),
      neckQuat: wq(this.joints.neck),
      shoulderRQuat: wq(this.joints.shoulderR),
      elbowRQuat: wq(this.joints.elbowR),
      kneeRQuat: wq(this.joints.kneeR),
      upperArmMidR: shoulderR.clone().lerp(elbowR, 0.56),
      upperArmDirR: safeDir(elbowR, shoulderR),
      forearmDirR: safeDir(wristR, elbowR),
      thighDirR: safeDir(kneeR, hipR),
      shinDirR: safeDir(ankleR, kneeR),
      thumbDirR: safeDir(thumbTipR, wristR),
    };
  }
}
