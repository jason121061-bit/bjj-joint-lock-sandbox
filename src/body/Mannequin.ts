import * as THREE from 'three';
import type { BlendedMannequinFrame, BoneKey, FighterProfile } from '../engine/tacticalTypes';
import { buildPelvisQuaternion } from '../model/kinematics';
import type {
  ActiveLimbId,
  AnchorName,
  BodyEnvelope,
  JointAngles,
  LimbName,
  MannequinPlacement,
  WorldLandmarks,
} from '../model/types';

const DEG = Math.PI / 180;

function clampNum(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export interface MannequinPalette {
  front: number;
  chestMarker: number;
  back: number;
  spineRidge: number;
  faceFront?: number;
  leftUpper: number;
  leftLower: number;
  rightUpper: number;
  rightLower: number;
  kneecapAccent: number;
  kneecapRightAccent: number;
  palmPad: number;
  soleDark: number;
  joint: number;
  thumbAccent: number;
  rotStripe: number;
  heelDark: number;
  subtleSeam: number;
  outlineColor: number;
  activeEmissive: number;
}

/** 我方（Defender / 用户）：亮雾面珊瑚橙 / 白 */
export const DEFENDER_PALETTE: MannequinPalette = {
  front: 0xfaf7f2,
  chestMarker: 0xf96342,
  back: 0x3b3f4c,
  spineRidge: 0x64748b,
  faceFront: 0xfdfaf5,
  leftUpper: 0xf4efe8,
  leftLower: 0xe6dfd4,
  rightUpper: 0xf96342,
  rightLower: 0xff8466,
  kneecapAccent: 0xf96342,
  kneecapRightAccent: 0xffffff,
  palmPad: 0x2a2f3a,
  soleDark: 0x1b2029,
  joint: 0x1e2430,
  thumbAccent: 0xfffbeb,
  rotStripe: 0x1e2430,
  heelDark: 0x1b2029,
  subtleSeam: 0xcbd5e1,
  outlineColor: 0x14121b,
  activeEmissive: 0xff6b35,
};

/** 对手（Attacker）：冷静雾面天蓝 / 深灰 */
export const ATTACKER_PALETTE: MannequinPalette = {
  front: 0x38bdf8,
  chestMarker: 0xe0f2fe,
  back: 0x1e293b,
  spineRidge: 0x475569,
  faceFront: 0xdbeafe,
  leftUpper: 0x3b4859,
  leftLower: 0x526277,
  rightUpper: 0x0ea5e9,
  rightLower: 0x38bdf8,
  kneecapAccent: 0x7dd3fc,
  kneecapRightAccent: 0xe0f2fe,
  palmPad: 0x0f172a,
  soleDark: 0x0b1220,
  joint: 0x111827,
  thumbAccent: 0xf0f9ff,
  rotStripe: 0x0f172a,
  heelDark: 0x0b1220,
  subtleSeam: 0x94a3b8,
  outlineColor: 0x07101f,
  activeEmissive: 0x38bdf8,
};

export const SOLID_COLORS = DEFENDER_PALETTE;

export function computeBodyMorph(kg: number): { lenScale: number; girthScale: number } {
  const safeKg = clampNum(kg, 45, 125);
  const t = (safeKg - 75) / 50; // -0.6 .. +1.0
  return {
    lenScale: 1.0 + t * 0.09,
    girthScale: 1.0 + t * 0.34,
  };
}

export function computeBodyMorphFromProfile(
  heightCm: number,
  weightKg: number,
  wingspanCm: number,
): { lenScale: number; girthScale: number; armLenScale: number } {
  const h = clampNum(heightCm, 150, 205);
  const kg = clampNum(weightKg, 45, 125);
  const w = clampNum(wingspanCm, 150, 215);
  const lenScale = clampNum(h / 175, 0.84, 1.18);
  const bmi = kg / Math.pow(h / 100, 2);
  const girthScale = clampNum(0.76 + (bmi - 18.5) * 0.032, 0.76, 1.38);
  const armLenScale = clampNum(w / h, 0.88, 1.14);
  return { lenScale, girthScale, armLenScale };
}

export function getBodyEnvelope(kg: number): BodyEnvelope {
  const { lenScale, girthScale } = computeBodyMorph(kg);
  return {
    kg,
    lenScale,
    girthScale,
    chestHalfDepth: 0.140 * girthScale * lenScale,
    chestHalfWidth: 0.216 * girthScale * lenScale,
    pelvisHalfDepth: 0.127 * girthScale * lenScale,
    pelvisHalfWidth: 0.186 * girthScale * lenScale,
    thighRadius: 0.102 * girthScale * lenScale,
    shinRadius: 0.076 * girthScale * lenScale,
    upperArmRadius: 0.070 * girthScale * lenScale,
    forearmRadius: 0.060 * girthScale * lenScale,
    headRadius: 0.105 * (0.68 + 0.32 * girthScale) * lenScale,
    upperArmLen: 0.285 * lenScale,
    forearmLen: 0.260 * lenScale,
    thighLen: 0.415 * lenScale,
    shinLen: 0.395 * lenScale,
  };
}

export function getBodyEnvelopeFromProfile(
  profile: Pick<FighterProfile, 'heightCm' | 'weightKg' | 'wingspanCm'>,
): BodyEnvelope {
  const { lenScale, girthScale, armLenScale } = computeBodyMorphFromProfile(
    profile.heightCm,
    profile.weightKg,
    profile.wingspanCm,
  );
  return {
    kg: profile.weightKg,
    lenScale,
    girthScale,
    chestHalfDepth: 0.140 * girthScale * lenScale,
    chestHalfWidth: 0.216 * girthScale * lenScale,
    pelvisHalfDepth: 0.127 * girthScale * lenScale,
    pelvisHalfWidth: 0.186 * girthScale * lenScale,
    thighRadius: 0.102 * girthScale * lenScale,
    shinRadius: 0.076 * girthScale * lenScale,
    upperArmRadius: 0.070 * girthScale * lenScale,
    forearmRadius: 0.060 * girthScale * lenScale,
    headRadius: 0.105 * (0.68 + 0.32 * girthScale) * lenScale,
    upperArmLen: 0.285 * lenScale * armLenScale,
    forearmLen: 0.260 * lenScale * armLenScale,
    thighLen: 0.415 * lenScale,
    shinLen: 0.395 * lenScale,
  };
}

type ProfilePoint = [number, number];

/** 战术哑光磨砂材质：高对比不反油光，贴身缠斗时层次锐利 */
function solidMat(color: number, roughness = 0.78, metalness = 0.03): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    emissive: 0x000000,
    emissiveIntensity: 0,
    transparent: false,
    opacity: 1,
  });
}

/** 视空间法线外扩轮廓描边材质：即使存在非均匀缩放，描边线宽依然均匀 */
function createOutlineMaterial(colorHex: number, width = 0.0046): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOutlineWidth: { value: width },
    },
    vertexShader: `
      uniform float uOutlineWidth;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalMatrix * normal;
        float nLen = length(n);
        vec3 mvNormal = nLen > 1e-5 ? (n / nLen) : vec3(0.0, 0.0, 1.0);
        mvPosition.xyz += mvNormal * uOutlineWidth;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: true,
    transparent: false,
  });
}

function attachOutline(mesh: THREE.Mesh, outlineMat: THREE.ShaderMaterial): THREE.Mesh {
  const hull = new THREE.Mesh(mesh.geometry, outlineMat);
  hull.castShadow = false;
  hull.receiveShadow = false;
  hull.frustumCulled = false;
  mesh.add(hull);
  return hull;
}

function buildLatheGeo(
  profile: ProfilePoint[],
  scaleX: number,
  scaleZ: number,
  phiStart = 0,
  phiLength = Math.PI * 2,
  radialSegments = 26,
): THREE.LatheGeometry {
  const pts = profile.map(([y, r]) => new THREE.Vector2(Math.max(0.0008, r), y));
  const geo = new THREE.LatheGeometry(pts, radialSegments, phiStart, phiLength);
  geo.scale(scaleX, 1, scaleZ);
  geo.computeVertexNormals();
  return geo;
}

function buildLathe(
  profile: ProfilePoint[],
  scaleX: number,
  scaleZ: number,
  material: THREE.Material,
  outlineMat?: THREE.ShaderMaterial,
  phiStart = 0,
  phiLength = Math.PI * 2,
  radialSegments = 26,
): THREE.Mesh {
  const geo = buildLatheGeo(profile, scaleX, scaleZ, phiStart, phiLength, radialSegments);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  if (outlineMat && phiLength >= Math.PI * 1.99) {
    attachOutline(mesh, outlineMat);
  }
  return mesh;
}

/** 前后分色躯干/头颅/骨盆 + 独立 360° 完整闭合描边壳（避免半壳中缝裂线） */
function buildSplitTorso(
  profile: ProfilePoint[],
  scaleX: number,
  scaleZ: number,
  frontMat: THREE.Material,
  backMat: THREE.Material,
  outlineMat: THREE.ShaderMaterial,
  radialSegments = 22,
): THREE.Group {
  const g = new THREE.Group();
  const frontMesh = new THREE.Mesh(
    buildLatheGeo(profile, scaleX, scaleZ, -Math.PI / 2, Math.PI, radialSegments),
    frontMat,
  );
  frontMesh.castShadow = true;
  frontMesh.receiveShadow = true;

  const backMesh = new THREE.Mesh(
    buildLatheGeo(profile, scaleX, scaleZ, Math.PI / 2, Math.PI, radialSegments),
    backMat,
  );
  backMesh.castShadow = true;
  backMesh.receiveShadow = true;

  const hullMesh = new THREE.Mesh(
    buildLatheGeo(profile, scaleX, scaleZ, 0, Math.PI * 2, radialSegments * 2),
    outlineMat,
  );
  hullMesh.castShadow = false;
  hullMesh.receiveShadow = false;

  g.add(frontMesh, backMesh, hullMesh);
  return g;
}

function buildJointBall(
  radius: number,
  mat: THREE.Material,
  outlineMat?: THREE.ShaderMaterial,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 22, 16), mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  if (outlineMat) attachOutline(mesh, outlineMat);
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
  outlineMat?: THREE.ShaderMaterial,
): THREE.Mesh {
  const startY = -gapTop;
  const endY = -length + gapBot;
  const span = startY - endY;
  const profile: ProfilePoint[] = [
    [endY, 0.002],
    [endY + 0.005, botR * 0.92],
    [endY + 0.020, botR],
    [startY - span * (1 - midAt * 0.5), (midR + botR) * 0.54],
    [startY - span * midAt, midR],
    [startY - span * (midAt * 0.45), (topR + midR) * 0.54],
    [startY - 0.020, topR],
    [startY - 0.005, topR * 0.92],
    [startY, 0.002],
  ];
  return buildLathe(profile, scaleX, scaleZ, mat, outlineMat, 0, Math.PI * 2, 24);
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

export interface LimbChainRefs {
  parent: THREE.Object3D;
  upper: THREE.Group;
  mid: THREE.Group;
  end: THREE.Group;
  L1: number;
  L2: number;
  isLeg: boolean;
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
 * 战术解剖 3D 人偶（100% 不透明磨砂实体 + 均匀视空间轮廓描边）：
 * - 我方（亮雾面珊瑚橙/白）vs 对手（冷静雾面天蓝/深灰）
 * - 清晰解剖朝向标记：胸前战术护盾、前侧髌骨标、扁平手掌+掌心垫+独立大拇指、前伸脚背/深色脚底/亮色脚尖
 * - 内置 11 个具名接触锚点（anchors）随体型缩放与骨骼旋转自动更新
 * - 支持独立肢体材质 emissive 发光高亮（setActiveLimbs）
 */
export class Mannequin {
  public readonly root = new THREE.Group();
  public readonly anchors: Record<AnchorName, THREE.Object3D>;
  private readonly joints: RigJoints;
  private readonly groundMarkers: THREE.Object3D[] = [];
  private readonly tmpVec = new THREE.Vector3();
  private readonly palette: MannequinPalette;
  private readonly limbMaterials: Record<ActiveLimbId, THREE.MeshStandardMaterial[]>;

  private readonly girthGroupsXZ: THREE.Object3D[] = [];
  private readonly upperArmVisGroups: THREE.Object3D[] = [];
  private readonly forearmVisGroups: THREE.Object3D[] = [];
  private readonly jointBalls: THREE.Object3D[] = [];
  private currentKg = 75;
  private profileKey = '';
  private envelope: BodyEnvelope = getBodyEnvelope(75);
  private lastActiveSig = '';

  constructor(palette: MannequinPalette = DEFENDER_PALETTE) {
    this.palette = palette;
    const outlineMat = createOutlineMaterial(palette.outlineColor, 0.0046);

    // 按部位独立创建材质，确保 setActiveLimbs 绝不连带误亮其他肢体
    const frontMat = solidMat(palette.front, 0.76, 0.02);
    const chestMarkMat = solidMat(palette.chestMarker, 0.70, 0.04);
    const backMat = solidMat(palette.back, 0.82, 0.03);
    const ridgeMat = solidMat(palette.spineRidge, 0.72, 0.05);
    const torsoJointMat = solidMat(palette.joint, 0.68, 0.08);
    const seamMat = solidMat(palette.subtleSeam, 0.80, 0.02);

    const faceMat = solidMat(palette.faceFront ?? palette.front, 0.74, 0.02);
    const headBackMat = solidMat(palette.back, 0.82, 0.03);
    const headJointMat = solidMat(palette.joint, 0.68, 0.08);

    const armRUpMat = solidMat(palette.rightUpper, 0.76, 0.03);
    const armRLowMat = solidMat(palette.rightLower, 0.74, 0.03);
    const armRJointMat = solidMat(palette.joint, 0.66, 0.08);

    const armLUpMat = solidMat(palette.leftUpper, 0.76, 0.03);
    const armLLowMat = solidMat(palette.leftLower, 0.74, 0.03);
    const armLJointMat = solidMat(palette.joint, 0.66, 0.08);

    const legRUpMat = solidMat(palette.rightUpper, 0.76, 0.03);
    const legRLowMat = solidMat(palette.rightLower, 0.74, 0.03);
    const legRJointMat = solidMat(palette.joint, 0.66, 0.08);
    const kneeRMarkMat = solidMat(palette.kneecapRightAccent, 0.62, 0.04);

    const legLUpMat = solidMat(palette.leftUpper, 0.76, 0.03);
    const legLLowMat = solidMat(palette.leftLower, 0.74, 0.03);
    const legLJointMat = solidMat(palette.joint, 0.66, 0.08);
    const kneeLMarkMat = solidMat(palette.kneecapAccent, 0.62, 0.04);

    const palmPadMat = solidMat(palette.palmPad, 0.86, 0.02);
    const thumbCapMat = solidMat(palette.thumbAccent, 0.60, 0.03);
    const rotStripeMat = solidMat(palette.rotStripe, 0.62, 0.06);
    const heelMat = solidMat(palette.heelDark, 0.82, 0.03);
    const soleMat = solidMat(palette.soleDark, 0.88, 0.02);

    this.limbMaterials = {
      torso: [frontMat, chestMarkMat, backMat, ridgeMat, torsoJointMat],
      head: [faceMat, headBackMat, headJointMat],
      armR: [armRUpMat, armRLowMat, armRJointMat],
      armL: [armLUpMat, armLLowMat, armLJointMat],
      legR: [legRUpMat, legRLowMat, legRJointMat, kneeRMarkMat],
      legL: [legLUpMat, legLLowMat, legLJointMat, kneeLMarkMat],
    };

    // === 1. 骨盆 ===
    const pelvis = new THREE.Group();
    this.root.add(pelvis);

    const pelvisVis = new THREE.Group();
    const pelvisProfile: ProfilePoint[] = [
      [-0.095, 0.01],
      [-0.080, 0.138],
      [-0.022, 0.174],
      [0.048, 0.168],
      [0.098, 0.146],
      [0.108, 0.01],
    ];
    pelvisVis.add(buildSplitTorso(pelvisProfile, 1.08, 0.74, frontMat, backMat, outlineMat));
    pelvis.add(pelvisVis);
    this.girthGroupsXZ.push(pelvisVis);

    for (const s of [-1, 1]) {
      const hipSocket = buildJointBall(0.074, torsoJointMat);
      hipSocket.position.set(s * 0.112, -0.028, 0);
      pelvisVis.add(hipSocket);
      this.jointBalls.push(hipSocket);
    }

    // === 2. 腰腹分隔环 + 健壮胸廓 + 高对比前胸护盾标记 ===
    const spine = new THREE.Group();
    spine.position.set(0, 0.088, 0);
    pelvis.add(spine);

    const torsoVis = new THREE.Group();
    spine.add(torsoVis);
    this.girthGroupsXZ.push(torsoVis);

    const waistRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.136, 0.136, 0.064, 26).scale(1.06, 1, 0.72),
      torsoJointMat,
    );
    waistRing.position.set(0, 0.008, 0);
    waistRing.castShadow = true;
    waistRing.receiveShadow = true;
    torsoVis.add(waistRing);

    const torsoProfile: ProfilePoint[] = [
      [0.028, 0.01],
      [0.040, 0.142],
      [0.125, 0.150],
      [0.220, 0.178],
      [0.318, 0.202],
      [0.386, 0.186],
      [0.418, 0.120],
      [0.428, 0.01],
    ];
    torsoVis.add(buildSplitTorso(torsoProfile, 1.08, 0.70, frontMat, backMat, outlineMat, 24));

    for (const s of [-1, 1]) {
      const pec = buildJointBall(0.078, frontMat);
      pec.scale.set(1.22, 0.72, 0.34);
      pec.position.set(s * 0.082, 0.314, 0.095);
      torsoVis.add(pec);
    }

    // 前胸高对比战术护盾色块（+Z，一眼区分正反）
    const chestShield = new THREE.Mesh(new THREE.BoxGeometry(0.168, 0.142, 0.022), chestMarkMat);
    chestShield.position.set(0, 0.292, 0.134);
    chestShield.castShadow = true;
    attachOutline(chestShield, outlineMat);
    torsoVis.add(chestShield);

    const sternum = new THREE.Mesh(new THREE.CapsuleGeometry(0.010, 0.13, 4, 8), seamMat);
    sternum.position.set(0, 0.286, 0.146);
    torsoVis.add(sternum);

    // 腹部下沿 V 型识别条（+Z）
    const absBand = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.036, 0.016), chestMarkMat);
    absBand.position.set(0, 0.142, 0.114);
    torsoVis.add(absBand);

    // 后背脊柱块（-Z）
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.056, 0.026), ridgeMat);
      seg.position.set(0, 0.11 + i * 0.078, -0.128);
      seg.castShadow = true;
      torsoVis.add(seg);
    }

    // === 3. 颈柱与头颅 ===
    const neck = new THREE.Group();
    neck.position.set(0, 0.424, 0);
    spine.add(neck);

    const neckBall = buildJointBall(0.066, headJointMat);
    neck.add(neckBall);
    this.jointBalls.push(neckBall);

    const neckCyl = new THREE.Group();
    neckCyl.add(buildLathe([[0.004, 0.066], [0.055, 0.060], [0.104, 0.062]], 1.0, 1.02, faceMat, outlineMat));
    neckCyl.add(buildLathe([[0.004, 0.067], [0.055, 0.061], [0.104, 0.063]], 1.0, 1.03, headBackMat, undefined, Math.PI / 2, Math.PI, 18));
    neck.add(neckCyl);
    this.girthGroupsXZ.push(neckCyl);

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
    head.add(buildSplitTorso(headProfile, 0.96, 1.12, faceMat, headBackMat, outlineMat, 24));

    const noseBridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.044, 6, 12), faceMat);
    noseBridge.position.set(0, 0.004, 0.105);
    noseBridge.rotation.x = -0.30;
    noseBridge.castShadow = true;
    const noseTip = buildJointBall(0.018, faceMat);
    noseTip.scale.set(0.95, 0.80, 1.28);
    noseTip.position.set(0, -0.016, 0.126);
    const chin = buildJointBall(0.036, faceMat);
    chin.scale.set(1.18, 0.82, 0.96);
    chin.position.set(0, -0.080, 0.048);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.024, 0.022), chestMarkMat);
    visor.position.set(0, 0.030, 0.094);
    head.add(noseBridge, noseTip, chin, visor);

    const earL = buildJointBall(0.025, armLUpMat);
    earL.scale.set(0.46, 1.18, 0.78);
    earL.position.set(0.092, 0.002, -0.006);
    const earR = buildJointBall(0.025, armRUpMat);
    earR.scale.set(0.46, 1.18, 0.78);
    earR.position.set(-0.092, 0.002, -0.006);
    head.add(earL, earR);

    // === 4. 双臂（扁平手掌 + 掌心垫 + 双侧独立凸出大拇指） ===
    const buildArm = (side: 'R' | 'L') => {
      const sgn = side === 'L' ? 1 : -1;
      const upMat = side === 'L' ? armLUpMat : armRUpMat;
      const lowMat = side === 'L' ? armLLowMat : armRLowMat;
      const jMat = side === 'L' ? armLJointMat : armRJointMat;

      const shoulder = new THREE.Group();
      shoulder.position.set(sgn * 0.236, 0.346, 0);
      spine.add(shoulder);

      const sBall = buildJointBall(0.070, jMat, outlineMat);
      shoulder.add(sBall);
      this.jointBalls.push(sBall);

      const upperVis = new THREE.Group();
      const deltoid = buildJointBall(0.074, upMat, outlineMat);
      deltoid.scale.set(0.95, 1.12, 0.94);
      deltoid.position.set(sgn * 0.010, -0.044, 0);
      upperVis.add(deltoid);
      upperVis.add(buildSolidSegment(0.285, 0.010, 0.010, 0.066, 0.072, 0.44, 0.056, 0.96, 1.06, upMat, outlineMat));
      shoulder.add(upperVis);
      this.upperArmVisGroups.push(upperVis);

      const elbow = new THREE.Group();
      elbow.position.set(0, -0.285, 0);
      shoulder.add(elbow);
      const eBall = buildJointBall(0.056, jMat, outlineMat);
      elbow.add(eBall);
      this.jointBalls.push(eBall);

      const forearmTwist = new THREE.Group();
      elbow.add(forearmTwist);

      const foreVis = new THREE.Group();
      foreVis.add(buildSolidSegment(0.260, 0.008, 0.008, 0.055, 0.061, 0.32, 0.046, 0.96, 1.06, lowMat, outlineMat));
      // 旋前/旋后参照条（+Z 与大拇指同侧）
      const rotStripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.024, 0.210, 0.020),
        side === 'R' ? rotStripeMat : seamMat,
      );
      rotStripe.position.set(0, -0.130, 0.055);
      rotStripe.castShadow = true;
      foreVis.add(rotStripe);
      forearmTwist.add(foreVis);
      this.forearmVisGroups.push(foreVis);

      const wrist = new THREE.Group();
      wrist.position.set(0, -0.260, 0);
      forearmTwist.add(wrist);
      const wBall = buildJointBall(0.041, jMat, outlineMat);
      wrist.add(wBall);
      this.jointBalls.push(wBall);

      // 扁平手掌主体（X 轴扁平，一眼分清手背与掌心）
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.088, 0.082), lowMat);
      palm.position.set(0, -0.052, 0);
      palm.castShadow = true;
      palm.receiveShadow = true;
      attachOutline(palm, outlineMat);
      wrist.add(palm);

      // 深色掌心面垫（朝内侧 -sgn * X）
      const palmPad = new THREE.Mesh(new THREE.BoxGeometry(0.007, 0.074, 0.068), palmPadMat);
      palmPad.position.set(-sgn * 0.013, -0.052, 0);
      wrist.add(palmPad);

      // 略向掌心微曲的延展四指块
      const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.020, 0.058, 0.078), lowMat);
      fingers.position.set(-sgn * 0.007, -0.118, -0.002);
      fingers.rotation.z = sgn * 0.20;
      fingers.castShadow = true;
      attachOutline(fingers, outlineMat);
      wrist.add(fingers);

      // 双侧清晰独立凸出大拇指（留出明显虎口夹角）
      const thumbGroup = new THREE.Group();
      thumbGroup.position.set(-sgn * 0.008, -0.022, 0.044);
      thumbGroup.rotation.x = 0.92;
      const thumbBase = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.015, 0.036, 8, 12),
        side === 'R' ? rotStripeMat : lowMat,
      );
      thumbBase.position.set(0, -0.024, 0.022);
      thumbBase.rotation.x = 0.42;
      thumbBase.castShadow = true;
      attachOutline(thumbBase, outlineMat);

      const thumbTip = new THREE.Mesh(new THREE.SphereGeometry(0.019, 16, 12), thumbCapMat);
      thumbTip.position.set(0, -0.048, 0.048);
      thumbTip.castShadow = true;
      attachOutline(thumbTip, outlineMat);
      thumbGroup.add(thumbBase, thumbTip);
      wrist.add(thumbGroup);

      return { shoulder, elbow, forearmTwist, wrist, thumbTipR: thumbTip };
    };

    const armR = buildArm('R');
    const armL = buildArm('L');

    // === 5. 双腿（前侧髌骨护膝色块 + 前伸脚掌/深色脚底/高对比脚尖） ===
    const buildLeg = (side: 'R' | 'L') => {
      const sgn = side === 'L' ? 1 : -1;
      const upMat = side === 'L' ? legLUpMat : legRUpMat;
      const lowMat = side === 'L' ? legLLowMat : legRLowMat;
      const jMat = side === 'L' ? legLJointMat : legRJointMat;
      const patellaMat = side === 'L' ? kneeLMarkMat : kneeRMarkMat;

      const hip = new THREE.Group();
      hip.position.set(sgn * 0.112, -0.028, 0);
      pelvis.add(hip);

      const thighVis = new THREE.Group();
      thighVis.add(buildSolidSegment(0.415, 0.012, 0.012, 0.098, 0.104, 0.36, 0.074, 0.96, 1.07, upMat, outlineMat));
      hip.add(thighVis);
      this.girthGroupsXZ.push(thighVis);

      const knee = new THREE.Group();
      knee.position.set(0, -0.415, 0);
      hip.add(knee);
      const kBall = buildJointBall(0.070, jMat, outlineMat);
      knee.add(kBall);
      this.jointBalls.push(kBall);

      // 膝盖前侧高对比髌骨标（+Z）
      const patella = new THREE.Mesh(new THREE.SphereGeometry(0.044, 16, 12), patellaMat);
      patella.scale.set(0.92, 1.06, 0.44);
      patella.position.set(0, -0.008, 0.068);
      patella.castShadow = true;
      attachOutline(patella, outlineMat);
      knee.add(patella);

      const tibiaTwist = new THREE.Group();
      knee.add(tibiaTwist);

      const shinVis = new THREE.Group();
      shinVis.add(buildSolidSegment(0.395, 0.010, 0.010, 0.070, 0.078, 0.28, 0.052, 0.94, 1.08, lowMat, outlineMat));
      const calfBelly = buildJointBall(0.065, lowMat, outlineMat);
      calfBelly.scale.set(0.88, 1.62, 0.98);
      calfBelly.position.set(0, -0.132, -0.026);
      shinVis.add(calfBelly);

      if (side === 'R') {
        const shinStripe = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.285, 0.022), rotStripeMat);
        shinStripe.position.set(0, -0.20, 0.062);
        shinStripe.castShadow = true;
        shinVis.add(shinStripe);
      }
      tibiaTwist.add(shinVis);
      this.girthGroupsXZ.push(shinVis);

      const ankle = new THREE.Group();
      ankle.position.set(0, -0.395, 0);
      tibiaTwist.add(ankle);
      const aBall = buildJointBall(0.048, jMat, outlineMat);
      ankle.add(aBall);
      this.jointBalls.push(aBall);

      // 深色平面脚底板（明确区分脚底与脚背）
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.018, 0.254), soleMat);
      sole.position.set(0, -0.059, 0.056);
      sole.castShadow = true;
      sole.receiveShadow = true;
      attachOutline(sole, outlineMat);
      ankle.add(sole);

      // 圆润深色脚跟（-Z）
      const heelBlock = new THREE.Mesh(new THREE.SphereGeometry(0.044, 18, 14), heelMat);
      heelBlock.scale.set(0.92, 0.86, 1.24);
      heelBlock.position.set(0, -0.032, -0.054);
      heelBlock.castShadow = true;
      attachOutline(heelBlock, outlineMat);
      ankle.add(heelBlock);

      const heelMark = new THREE.Object3D();
      heelMark.position.set(0, -0.032, -0.095);
      ankle.add(heelMark);

      // 明显向前延伸的脚背拱（+Z）
      const instep = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.038, 0.175), lowMat);
      instep.position.set(0, -0.034, 0.052);
      instep.rotation.x = 0.12;
      instep.castShadow = true;
      instep.receiveShadow = true;
      attachOutline(instep, outlineMat);
      ankle.add(instep);

      // 前脚掌与高对比独立脚尖（+Z 前端至 +0.195）
      const forefoot = new THREE.Mesh(new THREE.SphereGeometry(0.042, 18, 12), lowMat);
      forefoot.scale.set(1.02, 0.56, 1.28);
      forefoot.position.set(0, -0.042, 0.138);
      forefoot.castShadow = true;
      attachOutline(forefoot, outlineMat);

      const toeTip = new THREE.Mesh(new THREE.BoxGeometry(0.074, 0.030, 0.048), thumbCapMat);
      toeTip.position.set(0, -0.042, 0.174);
      toeTip.castShadow = true;
      attachOutline(toeTip, outlineMat);
      ankle.add(forefoot, toeTip);

      const toeMark = new THREE.Object3D();
      toeMark.position.set(0, -0.036, 0.196);
      ankle.add(toeMark);

      return { hip, knee, tibiaTwist, ankle, heelMark, toeMark };
    };

    const legR = buildLeg('R');
    const legL = buildLeg('L');

    // === 6. 11 个具名接触锚点（随体型缩放与骨骼旋转自动更新） ===
    const makeAnchor = (parent: THREE.Object3D, name: AnchorName, x: number, y: number, z: number): THREE.Object3D => {
      const a = new THREE.Object3D();
      a.name = `anchor_${name}`;
      a.position.set(x, y, z);
      parent.add(a);
      return a;
    };

    this.anchors = {
      leftRibs: makeAnchor(torsoVis, 'leftRibs', 0.185, 0.185, 0.015),
      rightRibs: makeAnchor(torsoVis, 'rightRibs', -0.185, 0.185, 0.015),
      lowerBackCenter: makeAnchor(torsoVis, 'lowerBackCenter', 0, 0.065, -0.142),
      neckLeft: makeAnchor(neckCyl, 'neckLeft', 0.068, 0.055, 0.005),
      neckRight: makeAnchor(neckCyl, 'neckRight', -0.068, 0.055, 0.005),
      hipLeft: makeAnchor(pelvisVis, 'hipLeft', 0.185, 0.015, 0.0),
      hipRight: makeAnchor(pelvisVis, 'hipRight', -0.185, 0.015, 0.0),
      leftKneePit: makeAnchor(legL.knee, 'leftKneePit', 0, -0.015, -0.078),
      rightKneePit: makeAnchor(legR.knee, 'rightKneePit', 0, -0.015, -0.078),
      leftWrist: makeAnchor(armL.wrist, 'leftWrist', 0, -0.010, 0),
      rightWrist: makeAnchor(armR.wrist, 'rightWrist', 0, -0.010, 0),
    };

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
    addMarker(armR.wrist, 0, -0.075, 0);
    addMarker(armL.wrist, 0, -0.075, 0);
    addMarker(legR.knee, 0, -0.02, 0.072);
    addMarker(legL.knee, 0, -0.02, 0.072);
    addMarker(legR.knee, 0, -0.14, -0.088);
    addMarker(legL.knee, 0, -0.14, -0.088);
    addMarker(legR.ankle, 0, -0.068, -0.056);
    addMarker(legR.ankle, 0, -0.068, 0.172);
    addMarker(legL.ankle, 0, -0.068, -0.056);
    addMarker(legL.ankle, 0, -0.068, 0.172);
  }

  /** 高亮当前招式/步骤的发力肢体（独立材质，仅亮指定部位） */
  setActiveLimbs(limbs: ReadonlyArray<ActiveLimbId>, intensity = 0.55): void {
    const safeInt = clampNum(intensity, 0, 1);
    const sig = `${limbs.join(',')}|${safeInt.toFixed(2)}`;
    if (sig === this.lastActiveSig) return;
    this.lastActiveSig = sig;

    const activeSet = new Set(limbs);
    const emisInt = 0.16 + safeInt * 0.28;
    const keys: ActiveLimbId[] = ['torso', 'head', 'armR', 'armL', 'legR', 'legL'];
    for (const k of keys) {
      const on = activeSet.has(k);
      for (const mat of this.limbMaterials[k]) {
        if (on) {
          mat.emissive.setHex(this.palette.activeEmissive);
          mat.emissiveIntensity = emisInt;
        } else {
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
        }
      }
    }
  }

  /** 获取具名接触锚点的世界坐标 */
  getAnchorWorldPosition(
    name: AnchorName,
    out = new THREE.Vector3(),
    updateWorld = true,
  ): THREE.Vector3 {
    if (updateWorld) this.root.updateMatrixWorld(true);
    return this.anchors[name].getWorldPosition(out);
  }

  /** 一次性返回全部 11 个具名锚点世界坐标 */
  getAllAnchorWorldPositions(): Record<AnchorName, THREE.Vector3> {
    this.root.updateMatrixWorld(true);
    const out = {} as Record<AnchorName, THREE.Vector3>;
    const names = Object.keys(this.anchors) as AnchorName[];
    for (const name of names) {
      out[name] = this.anchors[name].getWorldPosition(new THREE.Vector3());
    }
    return out;
  }

  /** 获取指定肢体中点世界坐标（用于 3D 受力箭头起点） */
  getLimbMidpointWorld(limb: ActiveLimbId, out = new THREE.Vector3()): THREE.Vector3 {
    this.root.updateMatrixWorld(true);
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    switch (limb) {
      case 'torso':
        this.joints.pelvis.getWorldPosition(a);
        this.joints.neck.getWorldPosition(b);
        return out.copy(a).lerp(b, 0.55);
      case 'head':
        return this.joints.head.getWorldPosition(out);
      case 'armR':
        this.joints.elbowR.getWorldPosition(a);
        this.joints.wristR.getWorldPosition(b);
        return out.copy(a).lerp(b, 0.65);
      case 'armL':
        this.joints.elbowL.getWorldPosition(a);
        this.joints.wristL.getWorldPosition(b);
        return out.copy(a).lerp(b, 0.65);
      case 'legR':
        this.joints.kneeR.getWorldPosition(a);
        this.joints.ankleR.getWorldPosition(b);
        return out.copy(a).lerp(b, 0.5);
      case 'legL':
        this.joints.kneeL.getWorldPosition(a);
        this.joints.ankleL.getWorldPosition(b);
        return out.copy(a).lerp(b, 0.5);
    }
  }

  /** 根据真实体重缩放身高、肩宽、髋宽、躯干厚度和四肢围度 */
  setBodyWeight(kg: number): void {
    const safe = Math.max(45, Math.min(125, kg));
    if (!this.profileKey && Math.abs(safe - this.currentKg) < 0.05) return;
    this.profileKey = '';
    this.currentKg = safe;
    this.envelope = getBodyEnvelope(safe);
    const { lenScale, girthScale } = this.envelope;

    this.root.scale.setScalar(lenScale);

    for (const g of this.girthGroupsXZ) {
      g.scale.set(girthScale, 1, girthScale);
    }
    for (const g of this.upperArmVisGroups) {
      g.scale.set(girthScale, 1, girthScale);
    }
    for (const g of this.forearmVisGroups) {
      g.scale.set(girthScale, 1, girthScale);
    }
    this.joints.elbowR.position.y = -0.285;
    this.joints.elbowL.position.y = -0.285;
    this.joints.wristR.position.y = -0.260;
    this.joints.wristL.position.y = -0.260;

    const wScale = 0.45 + 0.55 * girthScale;
    this.joints.shoulderR.position.x = -0.236 * wScale;
    this.joints.shoulderL.position.x = 0.236 * wScale;
    this.joints.hipR.position.x = -0.112 * wScale;
    this.joints.hipL.position.x = 0.112 * wScale;

    const jScale = 0.78 + 0.22 * girthScale;
    for (const b of this.jointBalls) {
      b.scale.setScalar(jScale);
    }
    this.root.updateMatrixWorld(true);
  }

  /** 根据真实身高、体重（BMI 围度）、臂展比例完整变形（实战推演模式） */
  setBodyProfile(profile: Pick<FighterProfile, 'heightCm' | 'weightKg' | 'wingspanCm'>): void {
    const key = `${Math.round(profile.heightCm)}_${Math.round(profile.weightKg)}_${Math.round(profile.wingspanCm)}`;
    if (this.profileKey === key) return;
    this.profileKey = key;
    this.currentKg = -1;

    const { lenScale, girthScale, armLenScale } = computeBodyMorphFromProfile(
      profile.heightCm,
      profile.weightKg,
      profile.wingspanCm,
    );
    this.envelope = getBodyEnvelopeFromProfile(profile);

    this.root.scale.setScalar(lenScale);
    for (const g of this.girthGroupsXZ) {
      g.scale.set(girthScale, 1, girthScale);
    }
    for (const g of this.upperArmVisGroups) {
      g.scale.set(girthScale, armLenScale, girthScale);
    }
    for (const g of this.forearmVisGroups) {
      g.scale.set(girthScale, armLenScale, girthScale);
    }
    this.joints.elbowR.position.y = -0.285 * armLenScale;
    this.joints.elbowL.position.y = -0.285 * armLenScale;
    this.joints.wristR.position.y = -0.260 * armLenScale;
    this.joints.wristL.position.y = -0.260 * armLenScale;

    const wScale = 0.45 + 0.55 * girthScale;
    this.joints.shoulderR.position.x = -0.236 * wScale;
    this.joints.shoulderL.position.x = 0.236 * wScale;
    this.joints.hipR.position.x = -0.112 * wScale;
    this.joints.hipL.position.x = 0.112 * wScale;

    const jScale = 0.78 + 0.22 * girthScale;
    for (const b of this.jointBalls) {
      b.scale.setScalar(jScale);
    }
    this.root.updateMatrixWorld(true);
  }

  /** 直接消费 PoseInterpolator 四元数 Slerp 帧 */
  applyBlendedFrame(frame: BlendedMannequinFrame): void {
    const invLen = 1 / this.envelope.lenScale;
    this.root.position.set(frame.position.x, 0, frame.position.z);
    this.joints.pelvis.position.set(0, frame.position.y * invLen, 0);

    const setQ = (key: BoneKey, obj: THREE.Object3D) => {
      const q = frame.quaternions[key];
      obj.quaternion.set(q[0], q[1], q[2], q[3]);
    };
    const j = this.joints;
    setQ('pelvis', j.pelvis);
    setQ('spine', j.spine);
    setQ('neck', j.neck);
    setQ('shoulderR', j.shoulderR);
    setQ('elbowR', j.elbowR);
    setQ('forearmTwistR', j.forearmTwistR);
    setQ('wristR', j.wristR);
    setQ('shoulderL', j.shoulderL);
    setQ('elbowL', j.elbowL);
    setQ('forearmTwistL', j.forearmTwistL);
    setQ('wristL', j.wristL);
    setQ('hipR', j.hipR);
    setQ('kneeR', j.kneeR);
    setQ('tibiaTwistR', j.tibiaTwistR);
    setQ('ankleR', j.ankleR);
    setQ('hipL', j.hipL);
    setQ('kneeL', j.kneeL);
    setQ('tibiaTwistL', j.tibiaTwistL);
    setQ('ankleL', j.ankleL);

    this.root.updateMatrixWorld(true);
  }

  getEnvelope(): BodyEnvelope {
    return this.envelope;
  }

  getLimbChain(limb: LimbName): LimbChainRefs {
    const e = this.envelope;
    switch (limb) {
      case 'armR':
        return {
          parent: this.joints.spine,
          upper: this.joints.shoulderR,
          mid: this.joints.elbowR,
          end: this.joints.wristR,
          L1: e.upperArmLen,
          L2: e.forearmLen,
          isLeg: false,
        };
      case 'armL':
        return {
          parent: this.joints.spine,
          upper: this.joints.shoulderL,
          mid: this.joints.elbowL,
          end: this.joints.wristL,
          L1: e.upperArmLen,
          L2: e.forearmLen,
          isLeg: false,
        };
      case 'legR':
        return {
          parent: this.joints.pelvis,
          upper: this.joints.hipR,
          mid: this.joints.kneeR,
          end: this.joints.ankleR,
          L1: e.thighLen,
          L2: e.shinLen,
          isLeg: true,
        };
      case 'legL':
        return {
          parent: this.joints.pelvis,
          upper: this.joints.hipL,
          mid: this.joints.kneeL,
          end: this.joints.ankleL,
          L1: e.thighLen,
          L2: e.shinLen,
          isLeg: true,
        };
    }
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
    const invLen = 1 / this.envelope.lenScale;

    this.root.position.set(placement.offset.x, 0, placement.offset.z);
    j.pelvis.position.set(0, 0, 0);

    j.pelvis.quaternion.copy(buildPelvisQuaternion(p.pelvisTilt, p.pelvisTurn, p.pelvisSide));
    j.spine.rotation.set(p.spineFlex * DEG, (p.spineTurn ?? 0) * DEG, 0, 'YXZ');
    j.neck.rotation.set(p.neckFlex * DEG, (p.neckTurn ?? 0) * DEG, 0, 'YXZ');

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
    j.tibiaTwistR.rotation.set(0, -p.tibiaTwistR * DEG, 0);
    j.ankleR.rotation.set(p.ankleFlexR * DEG, 0, 0);

    j.hipL.rotation.set(-p.hipFlexL * DEG, p.hipTwistL * DEG, p.hipAbductL * DEG, 'XZY');
    j.kneeL.rotation.set(p.kneeFlexL * DEG, 0, 0);
    j.tibiaTwistL.rotation.set(0, p.tibiaTwistL * DEG, 0);
    j.ankleL.rotation.set(p.ankleFlexL * DEG, 0, 0);

    this.root.updateMatrixWorld(true);

    if (placement.groundMode === 'mat') {
      const minY = this.getMinGroundY();
      if (Number.isFinite(minY)) {
        j.pelvis.position.y = (0.002 - minY + placement.offset.y) * invLen;
      }
      this.root.updateMatrixWorld(true);
    } else if (placement.groundMode === 'pin_contact') {
      j.pelvis.position.y = placement.offset.y * invLen;
      this.root.updateMatrixWorld(true);
    } else {
      j.pelvis.position.y = placement.offset.y * invLen;
      this.root.updateMatrixWorld(true);
      this.clampToMat(0.002);
    }
  }

  translateWorld(dx: number, dy: number, dz: number): void {
    this.root.position.x += dx;
    this.root.position.z += dz;
    this.joints.pelvis.position.y += dy / this.envelope.lenScale;
    this.root.updateMatrixWorld(true);
  }

  getMinGroundY(): number {
    this.root.updateMatrixWorld(true);
    let minY = Infinity;
    for (const marker of this.groundMarkers) {
      marker.getWorldPosition(this.tmpVec);
      if (this.tmpVec.y < minY) minY = this.tmpVec.y;
    }
    return minY;
  }

  clampToMat(minAllowedY = 0.002): void {
    const minY = this.getMinGroundY();
    if (Number.isFinite(minY) && minY < minAllowedY) {
      this.joints.pelvis.position.y += (minAllowedY - minY) / this.envelope.lenScale;
      this.root.updateMatrixWorld(true);
    }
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

    const upChestOffset = new THREE.Vector3(0, 0.24, 0)
      .applyQuaternion(wq(this.joints.spine))
      .multiplyScalar(this.envelope.lenScale);

    return {
      pelvis: wp(this.joints.pelvis),
      chest: wp(this.joints.spine).add(upChestOffset),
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
