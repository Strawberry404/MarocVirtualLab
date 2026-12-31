import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createDynamicLabel,
  createLabTable,
  disposeScene,
  makeSeeThrough,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createGlowingBeamMaterial,
  createLabWoodTexture,
  createSoftContactShadow,
} from './realisticShaders';

const UP_VEC = new THREE.Vector3(0, 1, 0);
const G_ACCEL = 9.81;

/** Reusable 3D vector arrow with un-distorted cone head */
function createVectorArrow(
  color: number,
  shaftRadius = 0.04,
  headRadius = 0.11,
  headLength = 0.26
): {
  group: THREE.Group;
  setVector: (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => void;
} {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    metalness: 0.15,
  });

  const shaftGeo = new THREE.CylinderGeometry(shaftRadius, shaftRadius, 1, 12);
  shaftGeo.translate(0, 0.5, 0);
  const shaft = new THREE.Mesh(shaftGeo, mat);

  const headGeo = new THREE.ConeGeometry(headRadius, headLength, 14);
  headGeo.translate(0, headLength / 2, 0);
  const head = new THREE.Mesh(headGeo, mat);

  group.add(shaft, head);
  addHiddenArrowGhost(group);

  const tmpDir = new THREE.Vector3();
  const setVector = (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => {
    if (!Number.isFinite(length) || length < 0.06 || dir.lengthSq() < 1e-8) {
      group.visible = false;
      return;
    }
    group.visible = true;
    group.position.copy(origin);
    tmpDir.copy(dir).normalize();
    group.quaternion.setFromUnitVectors(UP_VEC, tmpDir);

    const shaftLen = Math.max(0.04, length - headLength);
    shaft.scale.set(1, shaftLen, 1);
    head.position.set(0, shaftLen, 0);
  };

  return { group, setVector };
}

/** Helper to orient and stretch a cylinder mesh between two 3D points */
function setCylinderBetween(mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) {
  const diff = new THREE.Vector3().subVectors(b, a);
  const len = diff.length();
  if (!Number.isFinite(len) || len < 1e-4) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.scale.set(1, len, 1);
  mesh.quaternion.setFromUnitVectors(UP_VEC, diff.normalize());
}

/** Procedural grooved brass/steel pulley wheel with visible spokes */
function createPulleyWheel(radius = 0.28, brushedMetalTex?: THREE.CanvasTexture): THREE.Group {
  const wheel = new THREE.Group();
  const rimMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    map: brushedMetalTex,
    metalness: 0.82,
    roughness: 0.24,
  });
  const hubMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    map: brushedMetalTex,
    metalness: 0.88,
    roughness: 0.2,
  });

  const flangeGeo = new THREE.CylinderGeometry(radius, radius, 0.03, 28);
  flangeGeo.rotateX(Math.PI / 2);
  const f1 = new THREE.Mesh(flangeGeo, rimMat);
  f1.position.z = 0.045;
  f1.castShadow = true;
  const f2 = new THREE.Mesh(flangeGeo, rimMat);
  f2.position.z = -0.045;
  f2.castShadow = true;

  const grooveGeo = new THREE.CylinderGeometry(radius * 0.84, radius * 0.84, 0.08, 24);
  grooveGeo.rotateX(Math.PI / 2);
  const groove = new THREE.Mesh(grooveGeo, hubMat);

  const hubGeo = new THREE.CylinderGeometry(radius * 0.25, radius * 0.25, 0.14, 16);
  hubGeo.rotateX(Math.PI / 2);
  const hub = new THREE.Mesh(hubGeo, hubMat);

  wheel.add(f1, f2, groove, hub);

  // 4 visible spokes to make rotation obvious
  const spokeGeo = new THREE.BoxGeometry(radius * 1.65, 0.045, 0.105);
  for (let i = 0; i < 2; i++) {
    const spoke = new THREE.Mesh(spokeGeo, hubMat);
    spoke.rotation.z = (i * Math.PI) / 2;
    wheel.add(spoke);
  }
  return wheel;
}

/** Procedural graduated disc texture (used for torque-equilibrium and fixed-axis-rotation) */
function createGraduatedDiscTexture(maxRadiusMeters: number, stroboscopic = false): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const cx = 256;
  const cy = 256;
  const R = 244;

  ctx.fillStyle = stroboscopic ? '#111827' : '#1e293b';
  ctx.fillRect(0, 0, 512, 512);

  // Outer disc circle
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = stroboscopic ? '#172554' : '#1e293b';
  ctx.fill();

  if (stroboscopic) {
    // Alternating stroboscopic sectors
    const sectors = 12;
    for (let i = 0; i < sectors; i++) {
      if (i % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, R, (i * Math.PI * 2) / sectors, ((i + 1) * Math.PI * 2) / sectors);
        ctx.closePath();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.fill();
      }
    }
  }

  // Radial spokes every 30 deg
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.lineWidth = 2;
  for (let deg = 0; deg < 360; deg += 30) {
    const rad = (deg * Math.PI) / 180;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(rad) * R, cy + Math.sin(rad) * R);
    ctx.stroke();
  }

  // Concentric radius circles
  const steps = Math.round(maxRadiusMeters * 10);
  ctx.font = 'bold 16px JetBrains Mono, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 1; i <= steps; i++) {
    const rMeters = i * 0.1;
    const rPx = (rMeters / maxRadiusMeters) * R;
    ctx.beginPath();
    ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
    ctx.strokeStyle = i === steps ? '#38bdf8' : 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = i === steps ? 4 : 2;
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(`${rMeters.toFixed(1)}m`, cx, cy - rPx + 14);
  }

  // Highlight reference spoke
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx + R, cy);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

export function createCompleteDScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';

  // ==========================================================================
  // 1. FORCES-MACHINES — Potence + Poulies rotatives + Caisse de chantier
  // ==========================================================================
  if (labId === 'forces-machines') {
    const disposableTextures: THREE.Texture[] = [];
    const metalTex = createBrushedMetalTexture('#cbd5e1');
    const crateWoodTex = createLabWoodTexture('#8a5a2b', '#5c3a1a');
    disposableTextures.push(metalTex, crateWoodTex);

    if (!isReal) {
      scene.add(createLabTable(8.4, 4.4, 0.4));
      const benchWoodTex = createLabWoodTexture('#443020', '#2b1c12');
      disposableTextures.push(benchWoodTex);
      const woodTop = new THREE.Mesh(
        new THREE.BoxGeometry(8.16, 0.015, 4.16),
        new THREE.MeshStandardMaterial({ map: benchWoodTex, roughness: 0.56, metalness: 0.06 })
      );
      woodTop.position.set(0, 0.164, 0);
      woodTop.receiveShadow = true;
      makeSeeThrough(woodTop, 0.38);
      scene.add(woodTop);
    }
    const baseY = isReal ? 0.0 : 0.16;

    const steelMat = new THREE.MeshStandardMaterial({
      color: isReal ? 0xd97706 : 0x64748b,
      map: metalTex,
      metalness: 0.72,
      roughness: 0.3,
    });
    const darkSteelMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: metalTex,
      metalness: 0.76,
      roughness: 0.28,
    });
    const ropeMat = new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      roughness: 0.82,
      metalness: 0.05,
    });

    // Gantry / Potence + soft contact shadow
    const gantryShadow = createSoftContactShadow(2.4, 0.42);
    gantryShadow.position.set(0, baseY + 0.014, 0);
    scene.add(gantryShadow);

    const gantry = new THREE.Group();
    gantry.position.y = baseY;
    const foot = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 1.8), darkSteelMat.clone());
    makeSeeThrough(foot, 0.45);
    foot.position.set(0, 0.08, 0);
    foot.castShadow = true;
    foot.receiveShadow = true;
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.2, 0.24), steelMat);
    mast.position.set(-1.75, 2.18, 0);
    mast.castShadow = true;
    mast.receiveShadow = true;
    const jib = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.22, 0.24), steelMat);
    jib.position.set(0.0, 4.18, 0);
    jib.castShadow = true;
    jib.receiveShadow = true;
    const brace = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.16), steelMat);
    brace.position.set(-1.25, 3.65, 0);
    brace.rotation.z = Math.PI / 4;
    brace.castShadow = true;
    gantry.add(foot, mast, jib, brace);
    scene.add(gantry);

    // Top pulley block (fixed to jib)
    const topY = baseY + 3.82;
    const loadX = -0.25;
    const pullX = 1.45;

    const topWheel1 = createPulleyWheel(0.28, metalTex);
    topWheel1.position.set(loadX, topY, 0.06);
    const topWheel2 = createPulleyWheel(0.28, metalTex);
    topWheel2.position.set(loadX, topY, -0.14);
    const guideWheel = createPulleyWheel(0.24, metalTex);
    guideWheel.position.set(pullX, topY, 0.06);

    const topClevis = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.38), darkSteelMat);
    topClevis.position.set(loadX, topY + 0.16, -0.04);
    const guideClevis = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.34, 0.2), darkSteelMat);
    guideClevis.position.set(pullX, topY + 0.16, 0.06);
    scene.add(topWheel1, topWheel2, guideWheel, topClevis, guideClevis);

    // Dynamic soft shadow under suspended crate
    const crateShadow = createSoftContactShadow(0.75, 0.44);
    crateShadow.position.set(loadX, baseY + 0.168, 0);
    scene.add(crateShadow);

    // Mobile lower block + Wooden/Brass Crate
    const crateGroup = new THREE.Group();
    const crateBodyMat = new THREE.MeshStandardMaterial({
      color: 0xd99b52,
      map: crateWoodTex,
      roughness: 0.68,
      metalness: 0.06,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      map: metalTex,
      metalness: 0.85,
      roughness: 0.22,
    });
    const crateMesh = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.85, 0.85), crateBodyMat);
    crateMesh.castShadow = true;
    crateMesh.receiveShadow = true;
    crateGroup.add(crateMesh);

    // Brass corner straps on crate
    const strapH = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.1, 0.88), brassMat);
    strapH.position.y = 0.34;
    const strapB = strapH.clone();
    strapB.position.y = -0.34;
    const hookRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.03, 10, 18), darkSteelMat);
    hookRing.position.y = 0.54;
    crateGroup.add(strapH, strapB, hookRing);

    // Mobile pulley wheels attached above crate (shown for palan 2 or 4)
    const botWheel1 = createPulleyWheel(0.25, metalTex);
    botWheel1.position.set(0, 0.86, 0.06);
    const botWheel2 = createPulleyWheel(0.25, metalTex);
    botWheel2.position.set(0, 0.86, -0.14);
    const botClevis = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.34), darkSteelMat);
    botClevis.position.set(0, 0.72, -0.04);
    crateGroup.add(botWheel1, botWheel2, botClevis);
    scene.add(crateGroup);

    // Traction handle / dynamometer on right
    const handleGroup = new THREE.Group();
    const dynaBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 0.55, 16),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.45, roughness: 0.35 })
    );
    const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.46, 12), brassMat);
    handleBar.rotation.z = Math.PI / 2;
    handleBar.position.y = -0.32;
    handleGroup.add(dynaBody, handleBar);
    scene.add(handleGroup);

    // Rope strands (4 vertical load strands + 1 top horizontal + 1 traction strand)
    const strandGeo = new THREE.CylinderGeometry(0.024, 0.024, 1, 10);
    const loadStrands = [0, 1, 2, 3].map(() => {
      const m = new THREE.Mesh(strandGeo, ropeMat);
      scene.add(m);
      return m;
    });
    const topHorizRope = new THREE.Mesh(strandGeo, ropeMat);
    const pullRope = new THREE.Mesh(strandGeo, ropeMat);
    scene.add(topHorizRope, pullRope);

    // Force vectors
    const weightArrow = createVectorArrow(0xf43f5e, 0.045, 0.12, 0.28);
    const forceArrow = createVectorArrow(0x10b981, 0.045, 0.12, 0.28);
    scene.add(weightArrow.group, forceArrow.group);

    // Dynamic labels (scale.x >= 1.4)
    const weightLbl = createDynamicLabel('P = 98.1 N', '#fb7185');
    weightLbl.sprite.scale.set(1.65, 0.36, 1);
    const forceLbl = createDynamicLabel('F = 98.1 N', '#34d399');
    forceLbl.sprite.scale.set(1.65, 0.36, 1);
    const titleLbl = createDynamicLabel('Poulie fixe (1 brin)', '#38bdf8');
    titleLbl.sprite.scale.set(2.15, 0.38, 1);
    titleLbl.sprite.position.set(0.25, baseY + 4.65, 0);
    scene.add(weightLbl.sprite, forceLbl.sprite, titleLbl.sprite);

    let liftPhase = 0;

    return {
      scene,
      cameraPos: [0.3, 3.0, 8.6] as [number, number, number],
      targetPos: [0.0, 1.95, 0.0] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const m = Math.max(2, params.m ?? 10);
        const pulleyType = params.pulleyType === 4 ? 4 : params.pulleyType === 2 ? 2 : 1;
        const P = m * G_ACCEL;
        const F = P / pulleyType;

        if (playing) {
          liftPhase += dt * 0.9;
        }
        // Crate vertical oscillation + soft contact shadow scaling with lift height
        const liftOffset = 0.55 * (1 - Math.cos(liftPhase)); // 0 .. 1.1
        const crateY = baseY + 0.78 + liftOffset;
        const crateScale = 0.82 + (m / 20) * 0.36;
        crateMesh.scale.set(crateScale, crateScale, crateScale);
        crateGroup.position.set(loadX, crateY, 0);
        const shadowShrink = Math.max(0.55, 1.0 - liftOffset * 0.28) * crateScale;
        crateShadow.scale.set(shadowShrink, shadowShrink, 1);

        // Toggle visible wheels for 1 / 2 / 4 brins
        topWheel2.visible = pulleyType === 4;
        botWheel1.visible = pulleyType >= 2;
        botWheel2.visible = pulleyType === 4;
        botClevis.visible = pulleyType >= 2;

        // Rotate pulleys proportionally to rope motion
        const wheelAngle = liftOffset * pulleyType * 2.4;
        topWheel1.rotation.z = -wheelAngle;
        topWheel2.rotation.z = -wheelAngle;
        guideWheel.rotation.z = -wheelAngle;
        botWheel1.rotation.z = wheelAngle;
        botWheel2.rotation.z = wheelAngle;

        // Position traction handle (moves down as crate rises)
        const handleY = baseY + 2.6 - liftOffset * Math.min(1.3, 0.65 + pulleyType * 0.16);
        handleGroup.position.set(pullX + 0.24, handleY, 0.06);

        // Update rope strands
        const botAttachY = pulleyType === 1 ? crateY + 0.54 : crateY + 0.86;
        const strandConfigs: [number, number][] =
          pulleyType === 1
            ? [[loadX - 0.26, 0.06]]
            : pulleyType === 2
              ? [
                  [loadX - 0.24, 0.06],
                  [loadX + 0.24, 0.06],
                ]
              : [
                  [loadX - 0.24, 0.06],
                  [loadX + 0.24, 0.06],
                  [loadX - 0.24, -0.14],
                  [loadX + 0.24, -0.14],
                ];

        loadStrands.forEach((strand, idx) => {
          if (idx < strandConfigs.length) {
            const [sx, sz] = strandConfigs[idx];
            setCylinderBetween(strand, new THREE.Vector3(sx, botAttachY, sz), new THREE.Vector3(sx, topY, sz));
          } else {
            strand.visible = false;
          }
        });

        setCylinderBetween(
          topHorizRope,
          new THREE.Vector3(loadX, topY + 0.25, 0.06),
          new THREE.Vector3(pullX, topY + 0.22, 0.06)
        );
        setCylinderBetween(
          pullRope,
          new THREE.Vector3(pullX + 0.24, topY, 0.06),
          new THREE.Vector3(pullX + 0.24, handleY + 0.25, 0.06)
        );

        // Force arrows
        const pLen = 0.5 + (P / 200) * 1.1;
        const fLen = 0.45 + (F / 200) * 1.1;
        weightArrow.setVector(
          new THREE.Vector3(loadX, crateY - 0.45 * crateScale, 0.35),
          new THREE.Vector3(0, -1, 0),
          pLen
        );
        forceArrow.setVector(
          new THREE.Vector3(pullX + 0.24, handleY - 0.35, 0.2),
          new THREE.Vector3(0, -1, 0),
          fLen
        );

        weightLbl.setText(`P = ${P.toFixed(1)} N (${m} kg)`, '#fb7185');
        weightLbl.sprite.position.set(loadX - 1.15, crateY, 0.4);

        const fColor = F <= 45 ? '#34d399' : '#38bdf8';
        forceLbl.setText(`F = ${F.toFixed(1)} N`, fColor);
        forceLbl.sprite.position.set(pullX + 1.15, handleY, 0.3);

        const modeName =
          pulleyType === 1
            ? 'Poulie fixe · A_m = ×1'
            : pulleyType === 2
              ? 'Palan 2 brins · A_m = ×2'
              : 'Palan 4 brins · A_m = ×4';
        titleLbl.setText(modeName, pulleyType === 4 ? '#34d399' : '#38bdf8');
      },
      dispose: () => {
        disposableTextures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. AVERAGE-SPEED — Voiture 3D sur route graduée + Freinage + Panneau STOP
  // ==========================================================================
  if (labId === 'average-speed') {
    const disposableTextures: THREE.Texture[] = [];
    const disposableShaders: THREE.ShaderMaterial[] = [];

    const roadLen = 12.0; // represents 60 m -> 0.20 units per meter
    const metersToX = (meters: number) => -5.5 + (meters / 60) * roadLen;
    const obstacleM = 50;
    const obstacleX = metersToX(obstacleM);

    const metalTex = createBrushedMetalTexture('#cbd5e1');
    disposableTextures.push(metalTex);

    // Procedural graduated asphalt texture
    const roadCanvas = document.createElement('canvas');
    roadCanvas.width = 1024;
    roadCanvas.height = 256;
    const rCtx = roadCanvas.getContext('2d')!;
    rCtx.fillStyle = '#1e293b';
    rCtx.fillRect(0, 0, 1024, 256);

    // Side white lines
    rCtx.fillStyle = '#e2e8f0';
    rCtx.fillRect(0, 14, 1024, 8);
    rCtx.fillRect(0, 234, 1024, 8);

    // Dashed center line
    rCtx.fillStyle = '#cbd5e1';
    for (let x = 16; x < 1024; x += 64) {
      rCtx.fillRect(x, 124, 34, 8);
    }

    // Distance graduation marks every 10 m
    rCtx.font = 'bold 26px JetBrains Mono, monospace';
    rCtx.textAlign = 'center';
    for (let m = 0; m <= 60; m += 10) {
      const px = (m / 60) * 1024;
      rCtx.fillStyle = m === 50 ? '#ef4444' : '#94a3b8';
      rCtx.fillRect(px - 2, 180, 4, 52);
      rCtx.fillText(`${m}m`, Math.min(990, Math.max(30, px)), 212);
    }
    const roadTex = new THREE.CanvasTexture(roadCanvas);
    roadTex.anisotropy = 4;
    disposableTextures.push(roadTex);

    const roadMat = new THREE.MeshStandardMaterial({
      map: roadTex,
      roughness: 0.85,
      metalness: 0.08,
    });
    const road = new THREE.Mesh(new THREE.BoxGeometry(roadLen + 0.8, 0.14, 3.0), roadMat);
    road.position.set(0.5, 0.07, 0);
    road.receiveShadow = true;
    scene.add(road);

    // Colored ground strips for d_R (amber) and d_F (rose/blue)
    const drStripMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.55,
    });
    const dfStripMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.55,
    });
    const drStrip = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.34), drStripMat);
    drStrip.rotation.x = -Math.PI / 2;
    drStrip.position.set(0, 0.152, 0.82);
    const dfStrip = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.34), dfStripMat);
    dfStrip.rotation.x = -Math.PI / 2;
    dfStrip.position.set(0, 0.152, 0.82);
    scene.add(drStrip, dfStrip);

    // Obstacle barrier & STOP sign at 50 m
    const obsGroup = new THREE.Group();
    obsGroup.position.set(obstacleX, 0.14, 0);
    const barrierMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 });
    const postMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      map: metalTex,
      metalness: 0.78,
      roughness: 0.24,
    });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.55, 2.2), barrierMat);
    bar.position.y = 0.45;
    bar.castShadow = true;
    bar.receiveShadow = true;
    const stopPost = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.1, 12), postMat);
    stopPost.position.set(0.25, 1.05, -1.15);
    stopPost.castShadow = true;
    const stopSign = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.06, 8),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
    );
    stopSign.rotation.z = Math.PI / 2;
    stopSign.rotation.y = Math.PI / 8;
    stopSign.position.set(0.22, 1.95, -1.15);
    stopSign.castShadow = true;

    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x22c55e,
      emissiveIntensity: 1.4,
    });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), beaconMat);
    beacon.position.set(0.25, 2.55, -1.15);
    const obsShadow = createSoftContactShadow(1.15, 0.36);
    obsShadow.position.set(0, 0.012, 0);
    obsGroup.add(bar, stopPost, stopSign, beacon, obsShadow);
    scene.add(obsGroup);

    // Volumetric glowing radar/headlight beam projecting ahead of car
    const headBeamMat = createGlowingBeamMaterial(0xfef08a, 0.48);
    disposableShaders.push(headBeamMat);
    const headBeamGeo = new THREE.CylinderGeometry(0.06, 0.32, 1.85, 14, 1, true);
    headBeamGeo.rotateZ(-Math.PI / 2);
    headBeamGeo.translate(0.92, 0, 0);

    // 3D Car + soft moving contact shadow
    const carShadow = createSoftContactShadow(1.05, 0.46);
    carShadow.position.set(0, 0.156, 0);
    scene.add(carShadow);

    const car = new THREE.Group();
    const headBeam = new THREE.Mesh(headBeamGeo, headBeamMat);
    headBeam.position.set(0.72, 0.34, 0);
    car.add(headBeam);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      metalness: 0.55,
      roughness: 0.25,
    });
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.38, 0.76), bodyMat);
    chassis.position.y = 0.34;
    chassis.castShadow = true;
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.32, 0.66),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.15, metalness: 0.85 })
    );
    cabin.position.set(-0.08, 0.66, 0);
    cabin.castShadow = true;

    const brakeLightMat = new THREE.MeshStandardMaterial({
      color: 0x991b1b,
      emissive: 0xef4444,
      emissiveIntensity: 0.1,
    });
    const tailL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.18), brakeLightMat);
    tailL.position.set(-0.7, 0.38, 0.24);
    const tailR = tailL.clone();
    tailR.position.z = -0.24;

    const headMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfef08a,
      emissiveIntensity: 1.1,
    });
    const headL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.11, 0.16), headMat);
    headL.position.set(0.7, 0.36, 0.24);
    const headR = headL.clone();
    headR.position.z = -0.24;

    const wheelGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.12, 18);
    wheelGeo.rotateX(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.8 });
    const wheels: THREE.Mesh[] = [];
    [
      [0.42, 0.18, 0.39],
      [0.42, 0.18, -0.39],
      [-0.42, 0.18, 0.39],
      [-0.42, 0.18, -0.39],
    ].forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.position.set(wx, wy, wz);
      car.add(w);
      wheels.push(w);
    });

    car.add(chassis, cabin, tailL, tailR, headL, headR);
    scene.add(car);

    const carLbl = createDynamicLabel('d_A = 41.0 m', '#38bdf8');
    carLbl.sprite.scale.set(2.05, 0.38, 1);
    const obsLbl = createDynamicLabel('STOP · 50 m', '#ef4444');
    obsLbl.sprite.scale.set(1.75, 0.36, 1);
    obsLbl.sprite.position.set(obstacleX, 3.05, -0.6);
    scene.add(carLbl.sprite, obsLbl.sprite);

    let cycleT = 0;

    return {
      scene,
      cameraPos: [0.2, 4.3, 8.6] as [number, number, number],
      targetPos: [0.2, 0.8, 0.0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const vKmh = Math.max(20, params.vKmh ?? 60);
        const tReact = Math.max(0.5, params.tReact ?? 1.0);
        const wet = params.wet === 1 ? 1 : 0;
        const mu = wet === 1 ? 0.35 : 0.75;

        const vMs = vKmh / 3.6;
        const decel = mu * G_ACCEL;
        const dR = vMs * tReact;
        const dF = (vMs * vMs) / (2 * decel);
        const dA = dR + dF;
        const tBrake = vMs / decel;
        const totalCycle = Math.max(4.5, tReact + tBrake + 2.0);

        if (playing) {
          cycleT = (cycleT + dt) % totalCycle;
        }

        // Road surface wet vs dry
        roadMat.roughness = wet === 1 ? 0.14 : 0.85;
        roadMat.metalness = wet === 1 ? 0.38 : 0.08;
        roadMat.color.setHex(wet === 1 ? 0x94a3b8 : 0xffffff);

        // Compute current car distance along road
        let distM = 0;
        let isBraking = false;
        let vNow = vMs;
        if (cycleT <= tReact) {
          distM = vMs * cycleT;
        } else if (cycleT <= tReact + tBrake) {
          isBraking = true;
          const tb = cycleT - tReact;
          distM = dR + vMs * tb - 0.5 * decel * tb * tb;
          vNow = Math.max(0, vMs - decel * tb);
        } else {
          distM = dA;
          vNow = 0;
        }

        const safe = dA <= obstacleM;
        // Clamp visual position so car stops right at barrier on collision
        const displayDist = Math.min(distM, safe ? dA : obstacleM - 1.2);
        const carX = metersToX(displayDist) - 0.7; // front bumper aligns with distance
        car.position.set(carX, 0.14, 0);
        carShadow.position.x = carX;
        headBeamMat.uniforms.uTime.value = elapsed;
        headBeamMat.uniforms.uColor.value.setHex(isBraking && !safe ? 0xf43f5e : 0xfef08a);

        // Spin wheels while moving
        if (playing && vNow > 0.1 && displayDist < obstacleM - 1.25) {
          wheels.forEach((w) => {
            w.rotation.z -= dt * vNow * 1.4;
          });
        }
        brakeLightMat.emissiveIntensity = isBraking ? 2.4 : 0.12;

        // Update d_R and d_F strips
        const x0 = metersToX(0);
        const xR = metersToX(Math.min(60, dR));
        const xA = metersToX(Math.min(60, dA));
        const lenR = Math.max(0.05, xR - x0);
        const lenF = Math.max(0.05, xA - xR);
        drStrip.scale.set(lenR, 1, 1);
        drStrip.position.x = (x0 + xR) / 2;
        dfStrip.scale.set(lenF, 1, 1);
        dfStrip.position.x = (xR + xA) / 2;
        dfStripMat.color.setHex(safe ? 0x38bdf8 : 0xf43f5e);

        // Beacon & barrier color
        const flash = 0.6 + 0.4 * Math.sin(elapsed * 8);
        if (safe) {
          beaconMat.color.setHex(0x22c55e);
          beaconMat.emissive.setHex(0x22c55e);
          beaconMat.emissiveIntensity = 1.2;
          barrierMat.color.setHex(0x10b981);
        } else {
          beaconMat.color.setHex(0xef4444);
          beaconMat.emissive.setHex(0xef4444);
          beaconMat.emissiveIntensity = 2.0 * flash;
          barrierMat.color.setHex(0xef4444);
        }

        carLbl.setText(
          `d_A = ${dA.toFixed(1)} m (${safe ? 'ARRÊT OK' : 'COLLISION !'})`,
          safe ? '#34d399' : '#fb7185'
        );
        carLbl.sprite.position.set(carX + 0.2, 1.55, 0);
        obsLbl.setText(
          wet === 1 ? 'STOP 50 m · Route mouillée' : 'STOP 50 m · Route sèche',
          safe ? '#34d399' : '#fb7185'
        );
      },
      dispose: () => {
        disposableTextures.forEach((t) => t.dispose());
        disposableShaders.forEach((s) => s.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. INERTIA-PRINCIPLE — Table à coussin d'air + Palet + Chronophotographie
  // ==========================================================================
  if (labId === 'inertia-principle') {
    const disposableTextures: THREE.Texture[] = [];
    const disposableShaders: THREE.ShaderMaterial[] = [];

    scene.add(createLabTable(9.2, 4.4));
    const woodTex = createLabWoodTexture('#443020', '#2b1c12');
    const metalTex = createBrushedMetalTexture('#cbd5e1');
    disposableTextures.push(woodTex, metalTex);

    const woodTop = new THREE.Mesh(
      new THREE.BoxGeometry(8.96, 0.015, 4.16),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.56, metalness: 0.06 })
    );
    woodTop.position.set(0, 0.164, 0);
    woodTop.receiveShadow = true;
    scene.add(woodTop);

    // Air-cushion perforated deck
    const deckCanvas = document.createElement('canvas');
    deckCanvas.width = 512;
    deckCanvas.height = 256;
    const dCtx = deckCanvas.getContext('2d')!;
    dCtx.fillStyle = '#0f172a';
    dCtx.fillRect(0, 0, 512, 256);
    dCtx.fillStyle = '#38bdf8';
    for (let x = 16; x < 512; x += 24) {
      for (let y = 16; y < 256; y += 24) {
        dCtx.beginPath();
        dCtx.arc(x, y, 2.2, 0, Math.PI * 2);
        dCtx.fill();
      }
    }
    const deckTex = new THREE.CanvasTexture(deckCanvas);
    disposableTextures.push(deckTex);
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 0.14, 2.8),
      new THREE.MeshStandardMaterial({ map: deckTex, roughness: 0.32, metalness: 0.55 })
    );
    deck.position.set(0, 0.23, 0);
    deck.castShadow = true;
    deck.receiveShadow = true;
    scene.add(deck);

    // Side brushed aluminum rails
    const railMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      map: metalTex,
      metalness: 0.84,
      roughness: 0.22,
    });
    [-1.44, 1.44].forEach((rz) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(8.3, 0.24, 0.1), railMat);
      rail.position.set(0, 0.3, rz);
      rail.castShadow = true;
      rail.receiveShadow = true;
      scene.add(rail);
    });

    // Blower / Air compressor unit on left + soft contact shadow
    const blowerShadow = createSoftContactShadow(0.65, 0.4);
    blowerShadow.position.set(-4.35, 0.174, -0.9);
    scene.add(blowerShadow);

    const blower = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.65, 0.9),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        map: metalTex,
        metalness: 0.6,
        roughness: 0.34,
      })
    );
    blower.position.set(-4.35, 0.48, -0.9);
    blower.castShadow = true;
    blower.receiveShadow = true;
    const blowerLedMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.5,
    });
    const blowerLed = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.08, 18), blowerLedMat);
    blowerLed.position.set(-4.35, 0.83, -0.9);
    scene.add(blower, blowerLed);

    // Self-propelled puck (Palet autoporteur) + moving soft contact shadow & glowing air-cushion halo
    const puckShadow = createSoftContactShadow(0.46, 0.42);
    puckShadow.position.set(0, 0.305, 0);
    scene.add(puckShadow);

    const airHaloMat = createGlowingBeamMaterial(0x38bdf8, 0.72);
    disposableShaders.push(airHaloMat);
    const airHalo = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.44, 0.09, 28, 1, true), airHaloMat);
    airHalo.position.y = 0.01;

    const puck = new THREE.Group();
    const puckBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.38, 0.16, 28),
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        map: metalTex,
        metalness: 0.88,
        roughness: 0.18,
      })
    );
    puckBase.position.y = 0.08;
    puckBase.castShadow = true;
    puckBase.receiveShadow = true;
    const puckCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.24, 0.18, 20),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.35 })
    );
    puckCap.position.y = 0.24;
    puckCap.castShadow = true;
    const puckLedMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 1.6,
    });
    const puckLed = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), puckLedMat);
    puckLed.position.y = 0.38;
    puck.add(airHalo, puckBase, puckCap, puckLed);
    scene.add(puck);

    // Chronophotography luminous dots (18 dots)
    const chronoCount = 18;
    const chronoMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.4,
    });
    const chronoDots: THREE.Mesh[] = [];
    for (let i = 0; i < chronoCount; i++) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), chronoMat);
      dot.visible = false;
      scene.add(dot);
      chronoDots.push(dot);
    }

    const velArrow = createVectorArrow(0x38bdf8, 0.04, 0.11, 0.25);
    scene.add(velArrow.group);

    const statusLbl = createDynamicLabel('Coussin d’air ACTIF · MRU', '#34d399');
    statusLbl.sprite.scale.set(2.3, 0.38, 1);
    statusLbl.sprite.position.set(0, 2.35, 0);
    const speedLbl = createDynamicLabel('v(t) = 3.00 m/s', '#38bdf8');
    speedLbl.sprite.scale.set(1.8, 0.36, 1);
    scene.add(statusLbl.sprite, speedLbl.sprite);

    let simT = 0;

    return {
      scene,
      cameraPos: [0.0, 3.8, 7.6] as [number, number, number],
      targetPos: [0.0, 0.6, 0.0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const v0 = Math.max(1, params.v0 ?? 3);
        const airCushion = params.airCushion === 0 ? 0 : 1;
        const a = airCushion === 1 ? 0 : -1.5;
        const tStop = airCushion === 1 ? Infinity : v0 / 1.5;

        // Track length in physical meters mapped onto [-3.7, +3.7] (7.4 units = 12 m)
        const trackMeters = 12.0;
        const mToX = (dist: number) => -3.7 + (dist / trackMeters) * 7.4;
        const maxCycleT = airCushion === 1 ? trackMeters / v0 : Math.min(4.8, tStop + 1.4);

        if (playing) {
          simT = (simT + dt) % maxCycleT;
        }

        const tEff = airCushion === 1 ? simT : Math.min(simT, tStop);
        const xMeters = Math.min(trackMeters, v0 * tEff + 0.5 * a * tEff * tEff);
        const vNow = Math.max(0, v0 + a * tEff);
        const puckX = mToX(xMeters);
        const hoverY = airCushion === 1 ? 0.35 : 0.31;
        puck.position.set(puckX, hoverY, 0);
        puckShadow.position.x = puckX;
        airHalo.visible = airCushion === 1;
        airHaloMat.uniforms.uTime.value = elapsed;

        // Colors & LEDs
        const colorHex = airCushion === 1 ? 0x10b981 : 0xf43f5e;
        puckLedMat.color.setHex(colorHex);
        puckLedMat.emissive.setHex(colorHex);
        chronoMat.color.setHex(airCushion === 1 ? 0x38bdf8 : 0xfbbf24);
        chronoMat.emissive.setHex(airCushion === 1 ? 0x38bdf8 : 0xfbbf24);
        blowerLedMat.emissiveIntensity = airCushion === 1 ? 1.8 : 0.05;

        // Place chronophotography dots at tau = 0.25 s intervals up to current simT
        const tau = 0.25;
        for (let i = 0; i < chronoCount; i++) {
          const ti = i * tau;
          const te = airCushion === 1 ? ti : Math.min(ti, tStop);
          const dotX = mToX(v0 * te + 0.5 * a * te * te);
          // Left on the puck's own path, and only once the puck has moved clear of the spot
          chronoDots[i].visible = ti <= simT + 1e-4 && dotX < puckX - 0.42;
          chronoDots[i].position.set(dotX, 0.33, 0);
        }

        // Velocity vector arrow
        velArrow.setVector(
          new THREE.Vector3(puckX, hoverY + 0.52, 0),
          new THREE.Vector3(1, 0, 0),
          vNow * 0.32
        );

        statusLbl.setText(
          airCushion === 1 ? 'Coussin d’air ACTIF (f = 0) · MRU' : 'Sans coussin d’air (a = −1.5 m/s²)',
          airCushion === 1 ? '#34d399' : '#fb7185'
        );
        speedLbl.setText(`v(t) = ${vNow.toFixed(2)} m/s`, airCushion === 1 ? '#38bdf8' : '#fbbf24');
        speedLbl.sprite.position.set(puckX, hoverY + 1.05, 0);
      },
      dispose: () => {
        disposableTextures.forEach((t) => t.dispose());
        disposableShaders.forEach((s) => s.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. TORQUE-EQUILIBRIUM — Disque gradué sur axe Δ + 2 masses suspendues
  // ==========================================================================
  if (labId === 'torque-equilibrium') {
    const disposableTextures: THREE.Texture[] = [];
    scene.add(createLabTable(8.4, 4.4, 0.4));

    const woodTex = createLabWoodTexture('#443020', '#2b1c12');
    const metalTex = createBrushedMetalTexture('#cbd5e1');
    disposableTextures.push(woodTex, metalTex);

    const woodTop = new THREE.Mesh(
      new THREE.BoxGeometry(8.16, 0.015, 4.16),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.56, metalness: 0.06 })
    );
    woodTop.position.set(0, 0.164, 0);
    woodTop.receiveShadow = true;
    makeSeeThrough(woodTop, 0.38);
    scene.add(woodTop);

    // High enough for the force vectors of the heaviest masses (20 N) to end above the bench
    const hubY = 3.05;
    const scaleM = 3.0; // 0.5 m -> 1.5 units

    // Stand behind disc + soft contact shadow
    const standShadow = createSoftContactShadow(1.55, 0.42);
    standShadow.position.set(0, 0.174, -0.45);
    scene.add(standShadow);

    const standMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      map: metalTex,
      metalness: 0.78,
      roughness: 0.26,
    });
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 1.5), standMat.clone());
    basePlate.position.set(0, 0.23, -0.45);
    basePlate.castShadow = true;
    basePlate.receiveShadow = true;
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.15, 18), standMat);
    column.position.set(0, 1.8, -0.55);
    column.castShadow = true;
    makeSeeThrough(basePlate, 0.5);
    const axle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.95, 18),
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        map: metalTex,
        metalness: 0.92,
        roughness: 0.14,
      })
    );
    axle.rotation.x = Math.PI / 2;
    axle.position.set(0, hubY, -0.15);
    axle.castShadow = true;
    scene.add(basePlate, column, axle);

    // Graduated rotating disc
    const discGroup = new THREE.Group();
    discGroup.position.set(0, hubY, 0.15);
    const discTex = createGraduatedDiscTexture(0.55, false);
    disposableTextures.push(discTex);
    const discFaceMat = new THREE.MeshStandardMaterial({ map: discTex, roughness: 0.35, metalness: 0.25 });
    const discSideMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      map: metalTex,
      metalness: 0.82,
      roughness: 0.25,
    });
    const discMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.65, 0.12, 48), [
      discSideMat,
      discFaceMat,
      discFaceMat,
    ]);
    discMesh.rotation.x = Math.PI / 2;
    discMesh.castShadow = true;
    discMesh.receiveShadow = true;
    discGroup.add(discMesh);

    // Outer glowing status ring
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x10b981,
      emissiveIntensity: 0.8,
      roughness: 0.3,
    });
    const statusRing = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.055, 12, 56), ringMat);
    discGroup.add(statusRing);
    scene.add(discGroup);

    // Two hanging brass weights (left = F1 at -r1, right = F2 at +r2)
    const cordGeo = new THREE.CylinderGeometry(0.018, 0.018, 1, 8);
    const cordMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.7 });
    const cord1 = new THREE.Mesh(cordGeo, cordMat);
    const cord2 = new THREE.Mesh(cordGeo, cordMat);

    const brassMat1 = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.65, roughness: 0.25 });
    const brassMat2 = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.65, roughness: 0.25 });
    const mass1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.44, 22), brassMat1);
    const mass2 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.44, 22), brassMat2);
    mass1.castShadow = true;
    mass2.castShadow = true;

    const pinGeo = new THREE.SphereGeometry(0.075, 14, 14);
    const pin1 = new THREE.Mesh(pinGeo, brassMat1);
    const pin2 = new THREE.Mesh(pinGeo, brassMat2);
    scene.add(cord1, cord2, mass1, mass2, pin1, pin2);

    const arrow1 = createVectorArrow(0x38bdf8, 0.038, 0.1, 0.24);
    const arrow2 = createVectorArrow(0xf59e0b, 0.038, 0.1, 0.24);
    scene.add(arrow1.group, arrow2.group);

    const lbl1 = createDynamicLabel('M₁ = +3.00 N·m', '#38bdf8');
    lbl1.sprite.scale.set(1.85, 0.36, 1);
    const lbl2 = createDynamicLabel('M₂ = -2.40 N·m', '#fbbf24');
    lbl2.sprite.scale.set(1.85, 0.36, 1);
    const sumLbl = createDynamicLabel('ΣM = +0.60 N·m', '#34d399');
    sumLbl.sprite.scale.set(2.2, 0.4, 1);
    sumLbl.sprite.position.set(0, hubY + 2.05, 0.25);
    scene.add(lbl1.sprite, lbl2.sprite, sumLbl.sprite);

    let discAngle = 0;

    return {
      scene,
      cameraPos: [0.0, 3.1, 8.3] as [number, number, number],
      targetPos: [0.0, 2.6, 0.0] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const F1 = Math.max(2, params.F1 ?? 10);
        const r1 = Math.max(0.1, params.r1 ?? 0.3);
        const F2 = Math.max(2, params.F2 ?? 6);
        const r2 = Math.max(0.1, params.r2 ?? 0.4);

        const M1 = F1 * r1;
        const M2 = -F2 * r2;
        const sumM = M1 + M2;
        const balanced = Math.abs(sumM) <= 0.15;

        if (playing) {
          if (balanced) {
            // Smoothly settle to rest
            discAngle *= Math.max(0, 1 - dt * 4);
          } else {
            // Rotate in direction of dominant torque (+ = CCW, - = CW)
            const omegaVis = THREE.MathUtils.clamp(sumM * 0.55, -3.2, 3.2);
            discAngle += omegaVis * dt;
          }
        }
        discGroup.rotation.z = discAngle;

        // Ring feedback
        const ringColor = balanced ? 0x10b981 : 0xf43f5e;
        ringMat.color.setHex(ringColor);
        ringMat.emissive.setHex(ringColor);
        ringMat.emissiveIntensity = balanced ? 1.15 : 0.75;

        // Left & right tangent attachment points & hanging weights
        const x1 = -r1 * scaleM;
        const x2 = r2 * scaleM;
        const zCord = 0.26;
        const yMass1 = 1.55;
        const yMass2 = 1.55;

        pin1.position.set(x1, hubY, zCord);
        pin2.position.set(x2, hubY, zCord);
        setCylinderBetween(cord1, new THREE.Vector3(x1, hubY, zCord), new THREE.Vector3(x1, yMass1 + 0.2, zCord));
        setCylinderBetween(cord2, new THREE.Vector3(x2, hubY, zCord), new THREE.Vector3(x2, yMass2 + 0.2, zCord));

        const s1 = 0.7 + (F1 / 20) * 0.65;
        const s2 = 0.7 + (F2 / 20) * 0.65;
        mass1.scale.set(s1, s1, s1);
        mass2.scale.set(s2, s2, s2);
        mass1.position.set(x1, yMass1, zCord);
        mass2.position.set(x2, yMass2, zCord);

        arrow1.setVector(
          new THREE.Vector3(x1, yMass1 - 0.22 * s1, zCord + 0.12),
          new THREE.Vector3(0, -1, 0),
          0.35 + (F1 / 20) * 0.75
        );
        arrow2.setVector(
          new THREE.Vector3(x2, yMass2 - 0.22 * s2, zCord + 0.12),
          new THREE.Vector3(0, -1, 0),
          0.35 + (F2 / 20) * 0.75
        );

        lbl1.setText(`M₁ = +${M1.toFixed(2)} N·m`, '#38bdf8');
        lbl1.sprite.position.set(x1 - 0.95, 2.05, 0.35);
        lbl2.setText(`M₂ = ${M2.toFixed(2)} N·m`, '#fbbf24');
        lbl2.sprite.position.set(x2 + 0.95, 2.05, 0.35);

        sumLbl.setText(
          balanced
            ? `ÉQUILIBRE · ΣM = ${sumM >= 0 ? '+' : ''}${sumM.toFixed(2)} N·m`
            : `ΣM = ${sumM >= 0 ? '+' : ''}${sumM.toFixed(2)} N·m (${sumM > 0 ? 'Sens +' : 'Sens −'})`,
          balanced ? '#34d399' : '#fb7185'
        );
      },
      dispose: () => {
        disposableTextures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 5. FIXED-AXIS-ROTATION — Disque stroboscopique + Point M + Vecteur v
  // ==========================================================================
  if (labId === 'fixed-axis-rotation') {
    const disposableTextures: THREE.Texture[] = [];
    const disposableShaders: THREE.ShaderMaterial[] = [];

    scene.add(createLabTable(8.4, 4.4));
    const woodTex = createLabWoodTexture('#443020', '#2b1c12');
    const metalTex = createBrushedMetalTexture('#cbd5e1');
    disposableTextures.push(woodTex, metalTex);

    const woodTop = new THREE.Mesh(
      new THREE.BoxGeometry(8.16, 0.015, 4.16),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.56, metalness: 0.06 })
    );
    woodTop.position.set(0, 0.164, 0);
    woodTop.receiveShadow = true;
    scene.add(woodTop);

    const scaleR = 3.0; // 0.6 m -> 1.8 units
    const discY = 0.85;

    // Electric motor pedestal beneath disc + soft contact shadow
    const motorShadow = createSoftContactShadow(0.95, 0.44);
    motorShadow.position.set(0, 0.174, 0);
    scene.add(motorShadow);

    const motor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.65, 0.56, 24),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        map: metalTex,
        metalness: 0.72,
        roughness: 0.28,
      })
    );
    motor.position.set(0, 0.44, 0);
    motor.castShadow = true;
    motor.receiveShadow = true;
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 0.55, 16),
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        map: metalTex,
        metalness: 0.92,
        roughness: 0.14,
      })
    );
    shaft.position.set(0, 0.88, 0);
    shaft.castShadow = true;
    scene.add(motor, shaft);

    // Rotating stroboscopic disc (horizontal in XZ plane for clear top-3/4 view)
    const rotorGroup = new THREE.Group();
    rotorGroup.position.set(0, discY, 0);
    const discTex = createGraduatedDiscTexture(0.65, true);
    disposableTextures.push(discTex);
    const discFaceMat = new THREE.MeshStandardMaterial({ map: discTex, roughness: 0.3, metalness: 0.28 });
    const discRimMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      map: metalTex,
      metalness: 0.72,
      roughness: 0.22,
    });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 1.95, 0.12, 56), [
      discRimMat,
      discFaceMat,
      discFaceMat,
    ]);
    disc.castShadow = true;
    disc.receiveShadow = true;
    rotorGroup.add(disc);

    // Axis Δ vertical rod indicator + glowing coaxial laser beam
    const deltaAxis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.75, 12),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xfacc15, emissiveIntensity: 0.5 })
    );
    deltaAxis.position.set(0, 0.85, 0);
    const axisBeamMat = createGlowingBeamMaterial(0xfacc15, 0.76);
    disposableShaders.push(axisBeamMat);
    const axisBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.85, 14, 1, true), axisBeamMat);
    axisBeam.position.set(0, 0.88, 0);
    rotorGroup.add(deltaAxis, axisBeam);

    // Trajectory circle ring at radius R (unit radius scaled dynamically)
    const orbitRing = new THREE.Mesh(
      new THREE.RingGeometry(0.97, 1.03, 64),
      new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
    );
    orbitRing.rotation.x = -Math.PI / 2;
    orbitRing.position.y = 0.072;
    rotorGroup.add(orbitRing);

    // Mobile red point M + radial bar OM
    const pointM = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.9 })
    );
    const radialBar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 1, 10),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xfbbf24, emissiveIntensity: 0.4 })
    );
    rotorGroup.add(pointM, radialBar);
    scene.add(rotorGroup);

    // Tangent velocity vector arrow (in world space, updated each frame)
    const velArrow = createVectorArrow(0x34d399, 0.048, 0.125, 0.28);
    scene.add(velArrow.group);

    const deltaLbl = createDynamicLabel('Axe Δ', '#facc15');
    deltaLbl.sprite.scale.set(1.25, 0.34, 1);
    deltaLbl.sprite.position.set(0, discY + 1.95, 0);

    const velLbl = createDynamicLabel('v = 1.20 m/s', '#34d399');
    velLbl.sprite.scale.set(1.85, 0.36, 1);

    const rpmLbl = createDynamicLabel('ω = 4.0 rad/s · 38.2 tr/min', '#38bdf8');
    rpmLbl.sprite.scale.set(2.35, 0.38, 1);
    rpmLbl.sprite.position.set(0, discY + 2.45, 0);

    scene.add(deltaLbl.sprite, velLbl.sprite, rpmLbl.sprite);

    let theta = 0;

    return {
      scene,
      cameraPos: [0.0, 5.2, 5.6] as [number, number, number],
      targetPos: [0.0, 1.0, 0.0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const omega = Math.max(1, params.omega ?? 4);
        const R = Math.max(0.1, params.R ?? 0.3);
        const v = R * omega;
        const N = (omega / (2 * Math.PI)) * 60;

        axisBeamMat.uniforms.uTime.value = elapsed;

        if (playing) {
          theta += omega * dt;
        }
        rotorGroup.rotation.y = theta;

        const rUnits = R * scaleR;
        orbitRing.scale.set(rUnits, rUnits, 1);
        pointM.position.set(rUnits, 0.14, 0);
        setCylinderBetween(
          radialBar,
          new THREE.Vector3(0, 0.14, 0),
          new THREE.Vector3(rUnits, 0.14, 0)
        );

        // World position of M and tangent direction for CCW rotation around +Y
        // In Three.js, rotating (r, 0, 0) by +theta around +Y gives (r cos theta, 0, -r sin theta)
        // Derivative wrt theta: (-sin theta, 0, -cos theta)
        const mx = rUnits * Math.cos(theta);
        const mz = -rUnits * Math.sin(theta);
        const tx = -Math.sin(theta);
        const tz = -Math.cos(theta);

        const arrowLen = Math.min(2.6, 0.4 + v * 0.34);
        velArrow.setVector(
          new THREE.Vector3(mx, discY + 0.18, mz),
          new THREE.Vector3(tx, 0, tz),
          arrowLen
        );

        velLbl.setText(`v = ${v.toFixed(2)} m/s`, v >= 2.8 && v <= 3.2 ? '#34d399' : '#38bdf8');
        velLbl.sprite.position.set(mx + tx * (arrowLen * 0.65), discY + 0.72, mz + tz * (arrowLen * 0.65));

        rpmLbl.setText(`ω = ${omega.toFixed(1)} rad/s · ${N.toFixed(1)} tr/min`, '#38bdf8');
      },
      dispose: () => {
        disposableTextures.forEach((t) => t.dispose());
        disposableShaders.forEach((s) => s.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 6. MECHANICAL-ENERGY — Piste parabolique en U + Bille + 3 barres Ec/Epp/Em
  // ==========================================================================
  const disposableMechTextures: THREE.Texture[] = [];
  const disposableMechShaders: THREE.ShaderMaterial[] = [];

  scene.add(createLabTable(9.4, 4.4));
  const mechWoodTex = createLabWoodTexture('#443020', '#2b1c12');
  const mechMetalTex = createBrushedMetalTexture('#cbd5e1');
  disposableMechTextures.push(mechWoodTex, mechMetalTex);

  const mechWoodTop = new THREE.Mesh(
    new THREE.BoxGeometry(9.16, 0.015, 4.16),
    new THREE.MeshStandardMaterial({ map: mechWoodTex, roughness: 0.56, metalness: 0.06 })
  );
  mechWoodTop.position.set(0, 0.164, 0);
  mechWoodTop.receiveShadow = true;
  scene.add(mechWoodTop);

  const trackBaseY = 0.45;
  const maxHeightM = 10.0;
  const heightScale = 0.28; // 10 m -> 2.8 units
  const xSpan = 3.1; // x from -3.1 to +3.1 (centered at x = -0.75 to leave space for energy bars on right)
  const trackCenterX = -0.95;

  // Soft contact shadows under track & chart stand
  const trackShadow = createSoftContactShadow(2.8, 0.36);
  trackShadow.scale.set(1.25, 0.45, 1);
  trackShadow.position.set(trackCenterX, 0.174, 0);
  scene.add(trackShadow);

  // Parabolic curve: z(u) = maxHeightM * (u / xSpan)^2  =>  y = trackBaseY + z * heightScale
  const buildRailCurve = (zOff: number) => {
    const pts: THREE.Vector3[] = [];
    for (let i = -24; i <= 24; i++) {
      const u = (i / 24) * xSpan;
      const zM = maxHeightM * Math.pow(u / xSpan, 2);
      pts.push(new THREE.Vector3(trackCenterX + u, trackBaseY + zM * heightScale, zOff));
    }
    return new THREE.CatmullRomCurve3(pts);
  };

  const railMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    map: mechMetalTex,
    metalness: 0.9,
    roughness: 0.16,
  });
  const railFront = new THREE.Mesh(new THREE.TubeGeometry(buildRailCurve(0.24), 56, 0.045, 10, false), railMat);
  const railBack = new THREE.Mesh(new THREE.TubeGeometry(buildRailCurve(-0.24), 56, 0.045, 10, false), railMat);
  railFront.castShadow = true;
  railFront.receiveShadow = true;
  railBack.castShadow = true;
  railBack.receiveShadow = true;
  scene.add(railFront, railBack);

  // Support pillars & cross-ties
  const pillarMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    map: mechMetalTex,
    metalness: 0.65,
    roughness: 0.34,
  });
  [-3.0, -2.0, -1.0, 0, 1.0, 2.0, 3.0].forEach((u) => {
    const zM = maxHeightM * Math.pow(u / xSpan, 2);
    const yTop = trackBaseY + zM * heightScale;
    const h = Math.max(0.18, yTop - 0.16);
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, h, 0.56), pillarMat);
    p.position.set(trackCenterX + u, 0.16 + h / 2, 0);
    p.castShadow = true;
    p.receiveShadow = true;
    scene.add(p);
  });

  // Metallic rolling sphere + thermal friction glow
  const ballMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    map: mechMetalTex,
    metalness: 0.94,
    roughness: 0.1,
  });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), ballMat);
  ball.castShadow = true;
  ball.receiveShadow = true;
  const heatMat = new THREE.MeshBasicMaterial({
    color: 0xf97316,
    transparent: true,
    opacity: 0,
  });
  const heatGlow = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), heatMat);
  ball.add(heatGlow);
  scene.add(ball);

  // Reference height marker ring + glowing horizontal laser level beam at h0
  const h0Marker = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.06, 0.62),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xfbbf24, emissiveIntensity: 0.8 })
  );
  const h0LaserMat = createGlowingBeamMaterial(0xfbbf24, 0.52);
  disposableMechShaders.push(h0LaserMat);
  const h0Laser = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 12, 1, true), h0LaserMat);
  h0Laser.rotation.z = Math.PI / 2;
  scene.add(h0Marker, h0Laser);

  // Live 3D Energy Bar Chart on the right (Ec, Epp, Em)
  const chartX = 3.15;
  const chartBaseY = 0.25;
  const barMaxH = 2.6;
  const chartShadow = createSoftContactShadow(1.15, 0.4);
  chartShadow.position.set(chartX, 0.174, 0);
  scene.add(chartShadow);

  const chartStand = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.16, 0.85),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: mechMetalTex,
      roughness: 0.4,
      metalness: 0.55,
    })
  );
  chartStand.position.set(chartX, chartBaseY, 0);
  chartStand.castShadow = true;
  chartStand.receiveShadow = true;
  scene.add(chartStand);

  const makeBar = (xOff: number, color: number) => {
    const geo = new THREE.BoxGeometry(0.36, 1, 0.36);
    geo.translate(0, 0.5, 0);
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.3,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(chartX + xOff, chartBaseY + 0.08, 0);
    mesh.castShadow = true;
    scene.add(mesh);
    return mesh;
  };
  const barEc = makeBar(-0.52, 0x38bdf8);
  const barEpp = makeBar(0.0, 0xfbbf24);
  const barEm = makeBar(0.52, 0x10b981);

  const ecLbl = createDynamicLabel('Ec', '#38bdf8');
  ecLbl.sprite.scale.set(1.15, 0.32, 1);
  ecLbl.sprite.position.set(chartX - 0.52, chartBaseY + 3.1, 0);

  const eppLbl = createDynamicLabel('Epp', '#fbbf24');
  eppLbl.sprite.scale.set(1.15, 0.32, 1);
  eppLbl.sprite.position.set(chartX, chartBaseY + 3.45, 0);

  const emLbl = createDynamicLabel('Em', '#34d399');
  emLbl.sprite.scale.set(1.15, 0.32, 1);
  emLbl.sprite.position.set(chartX + 0.52, chartBaseY + 3.1, 0);

  const infoLbl = createDynamicLabel('v_max = 10.85 m/s', '#34d399');
  infoLbl.sprite.scale.set(2.25, 0.38, 1);
  infoLbl.sprite.position.set(trackCenterX, 3.65, 0);

  scene.add(ecLbl.sprite, eppLbl.sprite, emLbl.sprite, infoLbl.sprite);

  let oscT = 0;

  return {
    scene,
    cameraPos: [0.3, 3.3, 8.6] as [number, number, number],
    targetPos: [0.2, 1.75, 0.0] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const m = Math.max(0.5, params.m ?? 2);
      const h0 = Math.max(1, params.h0 ?? 6);
      const friction = params.friction === 1 ? 1 : 0;

      const Epp0 = m * G_ACCEL * h0;
      const effFactor = friction === 0 ? 1.0 : 0.72;
      const vMax = Math.sqrt(2 * G_ACCEL * h0 * effFactor);

      if (playing) {
        oscT += dt;
      }
      // Loop damped run cleanly every 11 s when friction is active
      const tRun = friction === 1 ? oscT % 11.0 : oscT;
      const decay = friction === 1 ? Math.exp(-0.26 * tRun) : 1.0;
      const ampRoot = Math.sqrt(h0) * decay;
      const omegaOsc = 1.75;
      const q = ampRoot * Math.cos(omegaOsc * tRun); // q^2 = z in [0, h0]
      const zNow = q * q;
      const u = (q / Math.sqrt(maxHeightM)) * xSpan;

      const ballScale = 0.75 + (m / 5) * 0.45;
      ball.scale.setScalar(ballScale);
      const ballY = trackBaseY + zNow * heightScale + 0.24 * ballScale;
      ball.position.set(trackCenterX + u, ballY, 0);

      // Marker & horizontal glowing level beam at initial release height h0
      const uStart = -Math.sqrt(h0 / maxHeightM) * xSpan;
      const h0Y = trackBaseY + h0 * heightScale;
      h0Marker.position.set(trackCenterX + uStart, h0Y, 0);
      h0Laser.position.set(trackCenterX, h0Y, 0);
      h0Laser.scale.set(1, Math.max(0.4, Math.abs(uStart) * 2), 1);
      h0LaserMat.uniforms.uTime.value = elapsed;

      // Instantaneous energies
      const EmNow = m * G_ACCEL * (ampRoot * ampRoot);
      const EppNow = m * G_ACCEL * zNow;
      const EcNow = Math.max(0, EmNow - EppNow);

      // Friction thermal glow proportional to speed when friction === 1
      heatMat.opacity = friction === 1 ? Math.min(0.65, (EcNow / Math.max(Epp0, 1)) * 0.7) : 0;

      // Update 3D energy bars normalized to Epp0
      const norm = Math.max(Epp0, 1e-3);
      barEc.scale.y = Math.max(0.03, (EcNow / norm) * barMaxH);
      barEpp.scale.y = Math.max(0.03, (EppNow / norm) * barMaxH);
      barEm.scale.y = Math.max(0.03, (EmNow / norm) * barMaxH);

      ecLbl.setText(`Ec ${EcNow.toFixed(0)}J`, '#38bdf8');
      eppLbl.setText(`Epp ${EppNow.toFixed(0)}J`, '#fbbf24');
      emLbl.setText(`Em ${EmNow.toFixed(0)}J`, '#34d399');

      infoLbl.setText(
        friction === 0
          ? `Em cte · v_max = ${vMax.toFixed(2)} m/s`
          : `Frottements · v_max = ${vMax.toFixed(2)} m/s`,
        friction === 0 ? '#34d399' : '#fb7185'
      );
    },
    dispose: () => {
      disposableMechTextures.forEach((t) => t.dispose());
      disposableMechShaders.forEach((s) => s.dispose());
      disposeScene(scene);
    },
  };
}
