import * as THREE from 'three';
import type { JointAngles } from '../model/types';

const DEG = Math.PI / 180;

/**
 * 用户确认的色弱友好配色方案（绝不使用琥珀/棕黄，避免与第2阶段起右肢黄→红受力高亮撞色）：
 * - 前胸 / 腹前 / 面部正面：浅暖白 #F2EEE5
 * - 后背 / 臀背 / 后脑勺：深石板灰 #323B48
 * - 左侧肢体（左臂、左腿）：天青蓝 #3898EC
 * - 右侧肢体（右臂、右腿）：低饱和中性雾灰/银灰 #9AA3AE
 * - 关节球铰分隔：深炭灰 #1E232B
 */
export const MANNEQUIN_COLORS = {
  front: 0xf2eee5,
  back: 0x323b48,
  leftLimb: 0x3898ec,
  rightLimb: 0x9aa3ae,
  joint: 0x1e232b,
  landmarkDark: 0x262d38,
  landmarkLight: 0xffffff,
} as const;

type ProfilePoint = [number, number]; // [heightY, radius]

function createMat(color: number, roughness = 0.56, metalness = 0.04): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

/**
 * 用 LatheGeometry 生成饱满雕塑轮廓（非直圆柱），并支持按前/后半弧拆分为两种材质
 */
function buildSculptedLathe(
  profile: ProfilePoint[],
  scaleX: number,
  scaleZ: number,
  material: THREE.Material,
  phiStart = 0,
  phiLength = Math.PI * 2,
  radialSegments = 28,
): THREE.Mesh {
  const pts = profile.map(([y, r]) => new THREE.Vector2(Math.max(0.0005, r), y));
  const geo = new THREE.LatheGeometry(pts, radialSegments, phiStart, phiLength);
  geo.scale(scaleX, 1, scaleZ);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * 生成沿 Y 轴对称的前后分色雕塑体：
 * Three.js LatheGeometry 在 phi = 0 处顶点位于 (0, y, +r) [朝向 +Z]：
 *   - 前半弧 (+Z)：phiStart = -PI/2, phiLength = PI
 *   - 后半弧 (-Z)：phiStart =  PI/2, phiLength = PI
 */
function buildSplitFrontBackSculpt(
  profile: ProfilePoint[],
  scaleX: number,
  scaleZ: number,
  frontMat: THREE.Material,
  backMat: THREE.Material,
  radialSegments = 20,
): THREE.Group {
  const g = new THREE.Group();
  const frontMesh = buildSculptedLathe(
    profile,
    scaleX,
    scaleZ,
    frontMat,
    -Math.PI / 2,
    Math.PI,
    radialSegments,
  );
  const backMesh = buildSculptedLathe(
    profile,
    scaleX,
    scaleZ,
    backMat,
    Math.PI / 2,
    Math.PI,
    radialSegments,
  );
  g.add(frontMesh, backMesh);
  return g;
}

function buildJointBall(radius: number, mat: THREE.Material): THREE.Mesh {
  const geo = new THREE.SphereGeometry(radius, 22, 16);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** 构建带肌肉饱满弧度与前后略扁解剖比例的圆润肢体段（自 y = 0 向下延伸到 y = -length） */
function buildLimbSegment(
  length: number,
  topR: number,
  midR: number,
  midAt: number,
  botR: number,
  scaleX: number,
  scaleZ: number,
  mat: THREE.Material,
): THREE.Mesh {
  const profile: ProfilePoint[] = [
    [-length, 0.002],
    [-length + botR * 0.16, botR * 0.85],
    [-length + botR * 0.55, botR],
    [-length * (1 - midAt * 0.55), (midR + botR) * 0.52],
    [-length * midAt, midR],
    [-length * (midAt * 0.45), (topR + midR) * 0.52],
    [-topR * 0.45, topR],
    [-topR * 0.12, topR * 0.86],
    [0, 0.002],
  ];
  return buildSculptedLathe(profile, scaleX, scaleZ, mat, 0, Math.PI * 2, 24);
}

interface RigJoints {
  pelvis: THREE.Group;
  spine: THREE.Group;
  neck: THREE.Group;
  shoulderR: THREE.Group;
  elbowR: THREE.Group;
  forearmTwistR: THREE.Group;
  wristR: THREE.Group;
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

/**
 * 受技者 3D 雕塑人偶：
 * 站立解剖零位：+Y 向上，+Z 为前胸/面部/脚尖朝向，+X 为受技者左侧，-X 为受技者右侧。
 */
export class Mannequin {
  public readonly root = new THREE.Group();
  private readonly joints: RigJoints;
  private readonly groundMarkers: THREE.Object3D[] = [];
  private readonly tmpVec = new THREE.Vector3();

  constructor() {
    const frontMat = createMat(MANNEQUIN_COLORS.front, 0.54, 0.03);
    const backMat = createMat(MANNEQUIN_COLORS.back, 0.62, 0.06);
    const leftMat = createMat(MANNEQUIN_COLORS.leftLimb, 0.48, 0.04);
    const rightMat = createMat(MANNEQUIN_COLORS.rightLimb, 0.50, 0.05);
    const jointMat = createMat(MANNEQUIN_COLORS.joint, 0.44, 0.14);
    const landmarkDarkMat = createMat(MANNEQUIN_COLORS.landmarkDark, 0.46, 0.08);
    const landmarkLightMat = createMat(MANNEQUIN_COLORS.landmarkLight, 0.35, 0.02);

    // === 1. 骨盆（根关节） ===
    const pelvis = new THREE.Group();
    this.root.add(pelvis);

    const pelvisProfile: ProfilePoint[] = [
      [-0.088, 0.01],
      [-0.072, 0.118],
      [-0.020, 0.150],
      [0.045, 0.145],
      [0.095, 0.128],
      [0.105, 0.01],
    ];
    pelvis.add(buildSplitFrontBackSculpt(pelvisProfile, 1.06, 0.72, frontMat, backMat));
    // 两侧髋骨衔接装饰球铰基座
    const hipBaseR = buildJointBall(0.058, jointMat);
    hipBaseR.position.set(-0.098, -0.028, 0.0);
    const hipBaseL = buildJointBall(0.058, jointMat);
    hipBaseL.position.set(0.098, -0.028, 0.0);
    pelvis.add(hipBaseR, hipBaseL);

    // === 2. 腰胸脊柱 ===
    const spine = new THREE.Group();
    spine.position.set(0, 0.085, 0);
    pelvis.add(spine);

    // 腰部深炭灰过渡环，清晰体现脊柱屈折
    const waistJoint = new THREE.Mesh(
      new THREE.SphereGeometry(0.112, 24, 14).scale(1.04, 0.48, 0.72),
      jointMat,
    );
    waistJoint.castShadow = true;
    waistJoint.receiveShadow = true;
    spine.add(waistJoint);

    // 雕塑倒三角胸廓与腰腹
    const torsoProfile: ProfilePoint[] = [
      [0.01, 0.01],
      [0.025, 0.122],
      [0.115, 0.130], // 收腰
      [0.215, 0.158], // 肋弓展开
      [0.315, 0.180], // 宽阔胸肌/背阔肌
      [0.382, 0.168], // 肩带上方
      [0.415, 0.105], // 斜方肌上缘
      [0.425, 0.01],
    ];
    const torso = buildSplitFrontBackSculpt(torsoProfile, 1.06, 0.68, frontMat, backMat, 22);
    spine.add(torso);

    // 前胸胸肌自然扁宽微凸（提升雕塑立体感，避免半球贴片感）
    for (const s of [-1, 1]) {
      const pec = buildJointBall(0.070, frontMat);
      pec.scale.set(1.20, 0.72, 0.36);
      pec.position.set(s * 0.074, 0.312, 0.082);
      spine.add(pec);
    }
    const subtleSeamMat = createMat(0xd5d0c6, 0.65, 0.02);
    // 胸骨正中极细浅色中线（柔和提示正前方，不抢眼）
    const sternum = new THREE.Mesh(new THREE.CapsuleGeometry(0.006, 0.11, 4, 8), subtleSeamMat);
    sternum.position.set(0, 0.305, 0.116);
    spine.add(sternum);

    // 后背肩胛微隆起轮廓（背面立体感）
    for (const s of [-1, 1]) {
      const scap = buildJointBall(0.068, backMat);
      scap.scale.set(0.95, 1.15, 0.42);
      scap.position.set(s * 0.082, 0.315, -0.092);
      spine.add(scap);
    }

    // === 3. 颈部与头部（立体鼻子、下巴、双耳、前后分色） ===
    const neck = new THREE.Group();
    neck.position.set(0, 0.42, 0.0);
    spine.add(neck);

    const neckBall = buildJointBall(0.056, jointMat);
    neckBall.position.set(0, 0.008, 0);
    neck.add(neckBall);

    const neckCyl = buildSculptedLathe(
      [
        [0.01, 0.056],
        [0.055, 0.050],
        [0.095, 0.052],
      ],
      1.0,
      1.02,
      frontMat,
    );
    // 颈后侧弧面改为深石板灰，连贯后背色块
    const neckBack = buildSculptedLathe(
      [
        [0.01, 0.057],
        [0.055, 0.051],
        [0.095, 0.053],
      ],
      1.0,
      1.03,
      backMat,
      Math.PI / 2,
      Math.PI,
      18,
    );
    neck.add(neckCyl, neckBack);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.165, 0.01);
    neck.add(headGroup);

    // 雕塑头颅轮廓（额头饱满、下颌收窄）
    const headProfile: ProfilePoint[] = [
      [-0.098, 0.004], // 下巴底
      [-0.082, 0.052], // 下颌角收窄
      [-0.035, 0.078], // 颧骨与脸颊
      [0.025, 0.088],  // 太阳穴
      [0.080, 0.084],  // 额头
      [0.115, 0.058],
      [0.128, 0.004],
    ];
    headGroup.add(buildSplitFrontBackSculpt(headProfile, 0.96, 1.12, frontMat, backMat, 22));

    // 立体雕塑鼻子（同色暖白鼻梁与圆润鼻尖，利落不突兀，侧/俯视朝向一清二楚）
    const noseBridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.036, 6, 12), frontMat);
    noseBridge.position.set(0, 0.002, 0.095);
    noseBridge.rotation.x = -0.32;
    noseBridge.castShadow = true;
    const noseTip = buildJointBall(0.014, frontMat);
    noseTip.scale.set(0.96, 0.80, 1.18);
    noseTip.position.set(0, -0.016, 0.112);
    headGroup.add(noseBridge, noseTip);

    // 清晰下巴前端突出标记（方便看“收下巴”动作）
    const chin = buildJointBall(0.032, frontMat);
    chin.scale.set(1.16, 0.80, 0.95);
    chin.position.set(0, -0.076, 0.044);
    headGroup.add(chin);

    // 柔和眉弓棱线（浅暖灰雕塑高光过渡，替代黑方块）
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.072, 6, 12), subtleSeamMat);
    brow.rotation.z = Math.PI / 2;
    brow.position.set(0, 0.026, 0.088);
    brow.scale.set(1, 1, 0.72);
    headGroup.add(brow);

    // 双耳（左耳天青蓝小点、右耳雾灰小点，转头也能瞬间分辨左右）
    const earL = buildJointBall(0.022, leftMat);
    earL.scale.set(0.48, 1.18, 0.78);
    earL.position.set(0.086, 0.002, -0.005);
    const earR = buildJointBall(0.022, rightMat);
    earR.scale.set(0.48, 1.18, 0.78);
    earR.position.set(-0.086, 0.002, -0.005);
    headGroup.add(earL, earR);

    // === 4. 双臂（含独立前臂旋前/旋后轴 + 清晰立体大拇指） ===
    const buildArm = (side: 'R' | 'L') => {
      const sgn = side === 'L' ? 1 : -1;
      const limbMat = side === 'L' ? leftMat : rightMat;

      const shoulder = new THREE.Group();
      shoulder.position.set(sgn * 0.212, 0.345, 0);
      spine.add(shoulder);

      // 深炭灰肩球铰 + 三角肌外罩
      shoulder.add(buildJointBall(0.056, jointMat));
      const deltoid = buildJointBall(0.062, limbMat);
      deltoid.scale.set(0.95, 1.12, 0.94);
      deltoid.position.set(sgn * 0.010, -0.036, 0);
      shoulder.add(deltoid);

      // 上臂（肱二头肌/肱三头肌饱满弧度）
      const upperArm = buildLimbSegment(0.285, 0.054, 0.058, 0.42, 0.044, 0.94, 1.06, limbMat);
      shoulder.add(upperArm);

      // 肘部铰链（仅负责屈伸）
      const elbow = new THREE.Group();
      elbow.position.set(0, -0.285, 0);
      shoulder.add(elbow);
      elbow.add(buildJointBall(0.044, jointMat));

      // 前臂旋前/旋后独立旋转子轴（转拇指只动这里）
      const forearmTwist = new THREE.Group();
      elbow.add(forearmTwist);

      const forearm = buildLimbSegment(0.255, 0.043, 0.047, 0.30, 0.033, 0.96, 1.05, limbMat);
      forearmTwist.add(forearm);

      // 手腕球铰
      const wrist = new THREE.Group();
      wrist.position.set(0, -0.255, 0);
      forearmTwist.add(wrist);
      wrist.add(buildJointBall(0.031, jointMat));

      // 立体手掌（扁平微弧，中立位时掌心朝身体内侧，拇指朝前 +Z）
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.088, 0.072), limbMat);
      palm.position.set(0, -0.048, 0);
      palm.castShadow = true;
      palm.receiveShadow = true;
      wrist.add(palm);

      // 并拢四指圆润指尖端
      const fingers = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.046, 6, 12), limbMat);
      fingers.rotation.x = Math.PI / 2;
      fingers.scale.set(0.95, 1.0, 1.15);
      fingers.position.set(0, -0.102, 0);
      fingers.castShadow = true;
      wrist.add(fingers);

      // 清晰立体的两节大拇指（十字固关键！指端用高对比白色帽一眼锁定朝向）
      const thumbGroup = new THREE.Group();
      thumbGroup.position.set(-sgn * 0.008, -0.026, 0.034);
      thumbGroup.rotation.x = 0.72; // 自然向前外展约 41°
      const thumbBase = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.032, 6, 12), limbMat);
      thumbBase.position.set(0, -0.022, 0.016);
      thumbBase.rotation.x = 0.35;
      thumbBase.castShadow = true;
      const thumbTip = new THREE.Mesh(new THREE.SphereGeometry(0.0145, 16, 12), landmarkLightMat);
      thumbTip.position.set(0, -0.044, 0.030);
      thumbTip.castShadow = true;
      thumbGroup.add(thumbBase, thumbTip);
      wrist.add(thumbGroup);

      return { shoulder, elbow, forearmTwist, wrist };
    };

    const armR = buildArm('R');
    const armL = buildArm('L');

    // === 5. 双腿（含屈膝独立小腿旋转轴 + 突出立体脚跟与脚尖） ===
    const buildLeg = (side: 'R' | 'L') => {
      const sgn = side === 'L' ? 1 : -1;
      const limbMat = side === 'L' ? leftMat : rightMat;

      const hip = new THREE.Group();
      hip.position.set(sgn * 0.102, -0.030, 0);
      pelvis.add(hip);
      hip.add(buildJointBall(0.068, jointMat));

      // 大腿（股四头肌与腘绳肌弧度）
      const thigh = buildLimbSegment(0.415, 0.082, 0.086, 0.36, 0.060, 0.96, 1.07, limbMat);
      hip.add(thigh);

      // 膝部铰链（仅负责屈伸）
      const knee = new THREE.Group();
      knee.position.set(0, -0.415, 0);
      hip.add(knee);
      knee.add(buildJointBall(0.056, jointMat));

      // 小腿旋转独立子轴（为第 3 阶段内侧足跟勾预留）
      const tibiaTwist = new THREE.Group();
      knee.add(tibiaTwist);

      // 小腿（腓肠肌肚微微向后突出）
      const shin = buildLimbSegment(0.395, 0.054, 0.063, 0.28, 0.040, 0.92, 1.08, limbMat);
      tibiaTwist.add(shin);
      const calfBelly = buildJointBall(0.054, limbMat);
      calfBelly.scale.set(0.88, 1.65, 0.96);
      calfBelly.position.set(0, -0.125, -0.022);
      tibiaTwist.add(calfBelly);

      // 脚踝与清晰立体脚跟(跟骨) + 前脚掌(脚尖)
      const ankle = new THREE.Group();
      ankle.position.set(0, -0.395, 0);
      tibiaTwist.add(ankle);
      ankle.add(buildJointBall(0.039, jointMat));

      // 立体突出脚跟（跟骨）：向后明显隆起，强化足跟勾抓握识别
      const heelBlock = new THREE.Mesh(new THREE.SphereGeometry(0.041, 18, 14), limbMat);
      heelBlock.scale.set(0.90, 0.86, 1.24);
      heelBlock.position.set(0, -0.026, -0.042);
      heelBlock.castShadow = true;
      const heelCap = new THREE.Mesh(new THREE.SphereGeometry(0.027, 16, 12), landmarkDarkMat);
      heelCap.scale.set(0.92, 0.80, 0.82);
      heelCap.position.set(0, -0.028, -0.078);
      ankle.add(heelBlock, heelCap);

      // 圆润足弓过渡
      const arch = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.115, 8, 14), limbMat);
      arch.rotation.x = Math.PI / 2;
      arch.scale.set(1.08, 0.72, 1.0);
      arch.position.set(0, -0.034, 0.042);
      arch.castShadow = true;
      arch.receiveShadow = true;
      ankle.add(arch);

      // 圆润微翘前脚掌与浅白脚尖（清晰区分脚跟与脚尖）
      const forefoot = new THREE.Mesh(new THREE.SphereGeometry(0.041, 18, 12), limbMat);
      forefoot.scale.set(1.04, 0.50, 1.28);
      forefoot.position.set(0, -0.035, 0.122);
      forefoot.castShadow = true;
      const toeTip = new THREE.Mesh(new THREE.CapsuleGeometry(0.015, 0.048, 8, 12), landmarkLightMat);
      toeTip.rotation.z = Math.PI / 2;
      toeTip.scale.set(0.88, 1.0, 1.22);
      toeTip.position.set(0, -0.030, 0.160);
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
      shoulderR: armR.shoulder,
      elbowR: armR.elbow,
      forearmTwistR: armR.forearmTwist,
      wristR: armR.wrist,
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

    // 注册贴地检测关键点（确保任意躺/坐/弯曲姿态不穿地、不悬空飞天）
    const addMarker = (parent: THREE.Object3D, x: number, y: number, z: number) => {
      const m = new THREE.Object3D();
      m.position.set(x, y, z);
      parent.add(m);
      this.groundMarkers.push(m);
    };
    addMarker(pelvis, 0, -0.02, -0.112);   // 臀后背
    addMarker(pelvis, 0, -0.095, 0);       // 坐骨底
    addMarker(spine, 0, 0.30, -0.128);     // 上背肩胛
    addMarker(headGroup, 0, 0.02, -0.105); // 后脑勺
    addMarker(armR.elbow, 0, -0.04, -0.04);
    addMarker(armL.elbow, 0, -0.04, -0.04);
    addMarker(legR.knee, 0, -0.14, -0.075);
    addMarker(legL.knee, 0, -0.14, -0.075);
    addMarker(legR.ankle, 0, -0.062, -0.045); // 右脚跟底
    addMarker(legR.ankle, 0, -0.056, 0.145);  // 右脚尖底
    addMarker(legL.ankle, 0, -0.062, -0.045); // 左脚跟底
    addMarker(legL.ankle, 0, -0.056, 0.145);  // 左脚尖底
  }

  /** 应用受限关节角并自动贴合 y=0 垫面 */
  applyPose(p: JointAngles): void {
    const j = this.joints;

    // 骨盆俯仰：pelvisTilt=0 => 仰卧平躺(-90°)，90 => 端坐(0°)
    j.pelvis.rotation.set(
      (p.pelvisTilt - 90) * DEG,
      p.pelvisTurn * DEG,
      p.pelvisSide * DEG,
      'YXZ',
    );
    j.spine.rotation.set(p.spineFlex * DEG, 0, 0);
    j.neck.rotation.set(p.neckFlex * DEG, 0, 0);

    // 右臂（负 X 侧）
    j.shoulderR.rotation.set(
      -p.shoulderFlexR * DEG,
      p.shoulderTwistR * DEG,
      p.shoulderAbductR * DEG,
      'YXZ',
    );
    j.elbowR.rotation.set(-p.elbowFlexR * DEG, 0, 0);
    // 右前臂：用户滑杆 -80°(朝内/旋前) => +Y 旋转把 +Z 拇指转向 +X(内侧)；+80°(朝外/旋后) => -Y 转向 -X(外侧)
    j.forearmTwistR.rotation.set(0, -p.forearmTwistR * DEG, 0);
    j.wristR.rotation.set(-p.wristFlexR * DEG, 0, 0);

    // 左臂（正 X 侧）
    j.shoulderL.rotation.set(
      -p.shoulderFlexL * DEG,
      p.shoulderTwistL * DEG,
      p.shoulderAbductL * DEG,
      'YXZ',
    );
    j.elbowL.rotation.set(-p.elbowFlexL * DEG, 0, 0);
    j.forearmTwistL.rotation.set(0, p.forearmTwistL * DEG, 0);
    j.wristL.rotation.set(-p.wristFlexL * DEG, 0, 0);

    // 右腿
    j.hipR.rotation.set(
      -p.hipFlexR * DEG,
      p.hipTwistR * DEG,
      p.hipAbductR * DEG,
      'YXZ',
    );
    j.kneeR.rotation.set(p.kneeFlexR * DEG, 0, 0);
    j.tibiaTwistR.rotation.set(0, p.tibiaTwistR * DEG, 0);
    j.ankleR.rotation.set(p.ankleFlexR * DEG, 0, 0);

    // 左腿
    j.hipL.rotation.set(
      -p.hipFlexL * DEG,
      p.hipTwistL * DEG,
      p.hipAbductL * DEG,
      'YXZ',
    );
    j.kneeL.rotation.set(p.kneeFlexL * DEG, 0, 0);
    j.tibiaTwistL.rotation.set(0, p.tibiaTwistL * DEG, 0);
    j.ankleL.rotation.set(p.ankleFlexL * DEG, 0, 0);

    // 自动贴合垫面 y = 0（保证最低接触点落在垫面上，不飞天也不穿地）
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

  /** 返回右肘与右前臂中点的当前世界坐标，供“特写”镜头动态追踪 */
  getRightArmFocusTarget(): THREE.Vector3 {
    this.root.updateMatrixWorld(true);
    const e = new THREE.Vector3();
    const w = new THREE.Vector3();
    this.joints.elbowR.getWorldPosition(e);
    this.joints.wristR.getWorldPosition(w);
    return e.lerp(w, 0.38);
  }
}
