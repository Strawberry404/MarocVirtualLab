import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createFlameShaderMaterial,
  createGlassMaterial,
  createLabTable,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createLabWoodTexture,
  createSoftContactShadow,
} from './realisticShaders';

const G_EARTH = 9.81;

function acoshExp(x: number): number {
  if (x > 20) return x + Math.LN2;
  return Math.acosh(Math.max(1, Math.exp(x)));
}

function logCosh(u: number): number {
  const a = Math.abs(u);
  if (a > 20) return a - Math.LN2;
  return Math.log(Math.cosh(a));
}

function computeFallDuration(heightM: number, vTerm: number): number {
  const x = (G_EARTH * heightM) / (vTerm * vTerm);
  return (vTerm / G_EARTH) * acoshExp(x);
}

function computeFallHeightAt(heightM: number, vTerm: number, t: number): number {
  const drop = ((vTerm * vTerm) / G_EARTH) * logCosh((G_EARTH * t) / vTerm);
  return Math.max(0, heightM - drop);
}

/** Deterministic triangle wave in [0, 1] for clean pause-freezable gas wall bounces */
function triWave(u: number): number {
  const m = ((u % 2) + 2) % 2;
  return m <= 1 ? m : 2 - m;
}

// ============================================================================
// SHARED BENCH & TEXTURE HELPERS
// ============================================================================

function createWoodBench(
  width: number,
  depth: number,
  isReal: boolean,
  textures: THREE.Texture[]
): THREE.Group {
  const group = new THREE.Group();
  group.add(createLabTable(width, depth));
  if (isReal) {
    const woodTex = createLabWoodTexture('#6b4226', '#422512');
    textures.push(woodTex);
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.08, 0.018, depth - 0.08),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.64, metalness: 0.04 })
    );
    slab.position.y = 0.162;
    slab.receiveShadow = true;
    group.add(slab);
  }
  return group;
}

function createHeightRulerTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, 160, 1024);

  ctx.strokeStyle = '#94a3b8';
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 26px Inter, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  // 0.0 m at y = 980, 3.0 m at y = 44
  const span = 936;
  for (let i = 0; i <= 30; i++) {
    const m = i * 0.1;
    const y = 980 - (m / 3.0) * span;
    const isHalf = i % 5 === 0;
    const isMeter = i % 10 === 0;
    ctx.strokeStyle = isMeter ? '#38bdf8' : isHalf ? '#fbbf24' : '#64748b';
    ctx.lineWidth = isMeter ? 5 : isHalf ? 3 : 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(isMeter ? 58 : isHalf ? 42 : 24, y);
    ctx.stroke();
    if (isHalf) {
      ctx.fillStyle = isMeter ? '#38bdf8' : '#e2e8f0';
      ctx.fillText(`${m.toFixed(1)}m`, 66, y);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createBinSignTexture(label: string, colorHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = colorHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 236, 236);

  // Recycling triangle icon
  ctx.strokeStyle = colorHex;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(128, 48);
  ctx.lineTo(186, 146);
  ctx.lineTo(70, 146);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 34px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 128, 204);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 8C (4 OFFICIAL MOROCCAN PRIMAIRE & COLLÈGE 3D LABS)
// ============================================================================

export function createWave8CScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  const disposeAll = () => {
    textures.forEach((t) => t.dispose());
    disposeScene(scene);
  };

  // ==========================================================================
  // 1. OBJECT-FALL-DISCOVERY — 1AP : Tour de lâcher graduée (Pomme / Balle / Plume)
  // ==========================================================================
  if (labId === 'object-fall-discovery') {
    const bench = createWoodBench(8.4, 4.4, isReal, textures);
    scene.add(bench);
    const tableY = 0.16;

    const metalTex = createBrushedMetalTexture('#cbd5e1');
    const woodBallTex = createLabWoodTexture('#b8834d', '#6e451e');
    const rulerTex = createHeightRulerTexture();
    textures.push(metalTex, woodBallTex, rulerTex);

    // Cushioned landing mat at x = 0.0
    const matBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 0.98, 0.1, 32),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85, metalness: 0.1 })
    );
    matBase.position.set(0, tableY + 0.05, 0);
    matBase.receiveShadow = true;
    matBase.castShadow = true;
    scene.add(matBase);

    const matRing = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.52, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
    );
    matRing.rotation.x = -Math.PI / 2;
    matRing.position.set(0, tableY + 0.103, 0);
    scene.add(matRing);

    const impactRingMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const impactRing = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.36, 32), impactRingMat);
    impactRing.rotation.x = -Math.PI / 2;
    impactRing.position.set(0, tableY + 0.106, 0);
    scene.add(impactRing);

    const dropBaseY = tableY + 0.12; // h = 0.0 m

    // Dynamic contact shadow directly under falling object
    const objShadow = createSoftContactShadow(0.32, 0.52);
    objShadow.position.set(0, tableY + 0.104, 0);
    scene.add(objShadow);

    // Graduated vertical drop tower at x = -1.25
    const towerBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.14, 0.75),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.65 })
    );
    towerBase.position.set(-1.25, tableY + 0.07, 0);
    towerBase.castShadow = true;
    towerBase.receiveShadow = true;
    scene.add(towerBase);

    const towerPost = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 3.25, 0.18),
      new THREE.MeshStandardMaterial({ map: metalTex, roughness: 0.38, metalness: 0.7 })
    );
    towerPost.position.set(-1.25, dropBaseY + 1.56, 0);
    towerPost.castShadow = true;
    scene.add(towerPost);

    const rulerFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.34, 3.12),
      new THREE.MeshBasicMaterial({ map: rulerTex })
    );
    rulerFace.position.set(-1.25, dropBaseY + 1.5, 0.095);
    scene.add(rulerFace);

    // Sliding release carriage & articulated clamp/hand
    const carriageGroup = new THREE.Group();
    const collar = new THREE.Mesh(
      new THREE.BoxGeometry(0.38, 0.22, 0.28),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35, metalness: 0.45 })
    );
    collar.position.set(-1.25, 0, 0);
    collar.castShadow = true;

    const arm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 1.22, 12),
      new THREE.MeshStandardMaterial({ map: metalTex, roughness: 0.3, metalness: 0.8 })
    );
    arm.rotation.z = Math.PI / 2;
    arm.position.set(-0.64, 0, 0);
    arm.castShadow = true;

    const clampHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.12, 16),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.7 })
    );
    clampHub.position.set(-0.08, 0.06, 0);

    // Two articulated jaws (close around object when held, open when released)
    const jawMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.38, metalness: 0.45 });
    const jawL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.08), jawMat);
    jawL.position.set(-0.18, -0.02, 0);
    jawL.castShadow = true;
    const jawR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.08), jawMat);
    jawR.position.set(0.18, -0.02, 0);
    jawR.castShadow = true;

    carriageGroup.add(collar, arm, clampHub, jawL, jawR);
    scene.add(carriageGroup);

    // Dashed vertical trajectory beads + downward gravity arrow
    const dotGeo = new THREE.SphereGeometry(0.026, 8, 8);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.55 });
    const trajDots: THREE.Mesh[] = [];
    for (let i = 0; i < 14; i++) {
      const d = new THREE.Mesh(dotGeo, dotMat);
      scene.add(d);
      trajDots.push(d);
    }

    // Downward direction arrow (Vers le bas ↓)
    const arrowGroup = new THREE.Group();
    const arrowShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.65, 12),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0x9f1239, emissiveIntensity: 0.45, roughness: 0.3 })
    );
    arrowShaft.position.y = 0.42;
    const arrowHead = new THREE.Mesh(
      new THREE.ConeGeometry(0.095, 0.24, 14),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0x9f1239, emissiveIntensity: 0.45, roughness: 0.3 })
    );
    arrowHead.rotation.x = Math.PI;
    arrowHead.position.y = 0.04;
    arrowGroup.add(arrowShaft, arrowHead);
    arrowGroup.position.set(0.58, dropBaseY + 0.65, 0);
    scene.add(arrowGroup);

    // --- 3 Falling Objects ---
    const objectHolder = new THREE.Group();
    scene.add(objectHolder);

    // 0: Pomme rouge (glossy clearcoat red apple + stem + green leaf)
    const appleGroup = new THREE.Group();
    const appleMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 24, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0xdc2626,
        roughness: 0.18,
        metalness: 0.04,
        clearcoat: 0.95,
        clearcoatRoughness: 0.1,
      })
    );
    appleMesh.scale.set(1.04, 0.94, 1.04);
    appleMesh.castShadow = true;
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.02, 0.11, 8),
      new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.85 })
    );
    stem.position.set(0, 0.19, 0);
    stem.rotation.z = -0.15;
    const leaf = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.55 })
    );
    leaf.scale.set(1.4, 0.3, 0.7);
    leaf.position.set(0.06, 0.2, 0);
    leaf.rotation.z = 0.35;
    appleGroup.add(appleMesh, stem, leaf);
    objectHolder.add(appleGroup);

    // 1: Balle en bois
    const woodBall = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 24, 24),
      new THREE.MeshStandardMaterial({ map: woodBallTex, roughness: 0.58, metalness: 0.05 })
    );
    woodBall.castShadow = true;
    objectHolder.add(woodBall);

    // 2: Plume légère (quill + delicate angled feather vanes)
    const featherGroup = new THREE.Group();
    const quill = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.008, 0.56, 8),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 })
    );
    quill.rotation.z = Math.PI / 2;
    quill.castShadow = true;
    featherGroup.add(quill);

    const barbMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.1,
      roughness: 0.65,
      side: THREE.DoubleSide,
    });
    for (let i = -2; i <= 2; i++) {
      const vane = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.22 - Math.abs(i) * 0.03), barbMat);
      vane.position.set(i * 0.085, 0.01, 0);
      vane.rotation.x = Math.PI / 2 - 0.18;
      vane.rotation.y = i * 0.08;
      vane.castShadow = true;
      featherGroup.add(vane);
    }
    objectHolder.add(featherGroup);

    // Right-side digital fall chronometer stand (x = 2.35)
    const chronoStand = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 1.35, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.55 })
    );
    chronoStand.position.set(2.35, tableY + 0.92, -0.2);
    chronoStand.castShadow = true;
    scene.add(chronoStand);

    const chronoLeg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.12, 0.35, 14),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.35 })
    );
    chronoLeg.position.set(2.35, tableY + 0.175, -0.2);
    scene.add(chronoLeg);

    const chronoCanvas = document.createElement('canvas');
    chronoCanvas.width = 320;
    chronoCanvas.height = 220;
    const chronoCtx = chronoCanvas.getContext('2d')!;
    const chronoTex = new THREE.CanvasTexture(chronoCanvas);
    textures.push(chronoTex);
    const chronoScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.56, 1.14),
      new THREE.MeshBasicMaterial({ map: chronoTex })
    );
    chronoScreen.position.set(2.35, tableY + 0.92, -0.085);
    scene.add(chronoScreen);

    let lastChronoKey = '';
    const drawChrono = (objName: string, h0: number, tVal: number, vImp: number, released: boolean) => {
      const key = `${objName}-${h0.toFixed(2)}-${tVal.toFixed(2)}-${released}`;
      if (key === lastChronoKey) return;
      lastChronoKey = key;
      chronoCtx.fillStyle = '#071222';
      chronoCtx.fillRect(0, 0, 320, 220);
      chronoCtx.strokeStyle = released ? '#f59e0b' : '#38bdf8';
      chronoCtx.lineWidth = 5;
      chronoCtx.strokeRect(4, 4, 312, 212);

      chronoCtx.fillStyle = '#94a3b8';
      chronoCtx.font = 'bold 20px Inter, sans-serif';
      chronoCtx.textAlign = 'center';
      chronoCtx.fillText('CHRONOMÈTRE CHUTE 1AP', 160, 30);

      chronoCtx.fillStyle = '#f8fafc';
      chronoCtx.font = 'bold 24px Inter, sans-serif';
      chronoCtx.fillText(`${objName} · h = ${h0.toFixed(2)} m`, 160, 68);

      chronoCtx.fillStyle = released ? '#fbbf24' : '#38bdf8';
      chronoCtx.font = 'bold 46px JetBrains Mono, monospace';
      chronoCtx.fillText(released ? `${tVal.toFixed(2)} s` : 'EN MAIN', 160, 126);

      chronoCtx.fillStyle = released ? '#fb7185' : '#cbd5e1';
      chronoCtx.font = 'bold 22px Inter, sans-serif';
      chronoCtx.fillText(
        released ? `↓ Vers le bas · v = ${vImp.toFixed(1)} m/s` : 'Maintenue immobile',
        160,
        182
      );
      chronoTex.needsUpdate = true;
    };

    const objLabel = createDynamicLabel('Pomme rouge · ↓ Vers le bas', '#fb7185');
    objLabel.sprite.position.set(0.0, tableY + 2.95, 0.25);
    objLabel.sprite.scale.set(2.35, 0.4, 1);
    scene.add(objLabel.sprite);

    const dirLabel = createDynamicLabel('Chute verticale ↓', '#f43f5e');
    dirLabel.sprite.position.set(0.92, dropBaseY + 0.55, 0.2);
    dirLabel.sprite.scale.set(1.65, 0.34, 1);
    scene.add(dirLabel.sprite);

    return {
      scene,
      cameraPos: [0.45, 2.3, 7.1] as [number, number, number],
      targetPos: [0.25, 1.55, 0.0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const objIdx = Math.max(0, Math.min(2, Math.round(params.objectType ?? 0)));
        const heightM = Math.max(0.5, Math.min(3.0, params.heightM ?? 2.0));
        const released = Math.round(params.released ?? 1) === 1;

        const vTerms = [32.0, 26.0, 1.55];
        const names = ['Pomme rouge', 'Balle en bois', 'Plume légère'];
        const colors = ['#fb7185', '#fbbf24', '#38bdf8'];
        const vTerm = vTerms[objIdx];
        const tFall = computeFallDuration(heightM, vTerm);
        const vImp = vTerm * Math.tanh((G_EARTH * tFall) / vTerm);

        // Select visible object
        appleGroup.visible = objIdx === 0;
        woodBall.visible = objIdx === 1;
        featherGroup.visible = objIdx === 2;

        // Position sliding release carriage at heightM
        const releaseY = dropBaseY + heightM;
        carriageGroup.position.y = releaseY + 0.16;

        // Jaws closed when held, open when released
        const jawSpread = released ? 0.32 : 0.17;
        jawL.position.x = -jawSpread;
        jawR.position.x = jawSpread;

        // Compute current vertical height strictly from elapsed (freezes cleanly on pause!)
        const pauseBefore = 0.45;
        const pauseGround = 0.75;
        const cycle = pauseBefore + tFall + pauseGround;
        const phase = released ? elapsed % cycle : 0;

        let curH = heightM;
        let tActive = 0;
        let onGroundAge = -1;
        if (released) {
          if (phase <= pauseBefore) {
            curH = heightM;
            tActive = 0;
          } else if (phase <= pauseBefore + tFall) {
            tActive = phase - pauseBefore;
            curH = computeFallHeightAt(heightM, vTerm, tActive);
          } else {
            tActive = tFall;
            curH = 0;
            onGroundAge = phase - (pauseBefore + tFall);
          }
        }

        const objRadius = objIdx === 2 ? 0.08 : 0.18;
        const swayX = objIdx === 2 && released && curH > 0.01 ? Math.sin(tActive * 5.2) * 0.24 : 0;
        objectHolder.position.set(swayX, dropBaseY + curH + objRadius, 0);

        if (objIdx === 2) {
          featherGroup.rotation.z = released && curH > 0.01 ? Math.cos(tActive * 5.2) * 0.34 : 0.05;
        } else {
          appleGroup.rotation.y = released ? tActive * 1.4 : 0.2;
          woodBall.rotation.z = released ? -tActive * 2.2 : 0;
        }

        // Dynamic contact shadow & impact ring
        const shadowScale = 0.42 + 0.68 * (1 - curH / 3.0);
        objShadow.position.x = swayX;
        objShadow.scale.set(shadowScale, shadowScale, 1);

        if (onGroundAge >= 0 && onGroundAge < 0.45) {
          const u = onGroundAge / 0.45;
          impactRing.scale.set(1 + u * 1.4, 1 + u * 1.4, 1);
          impactRingMat.opacity = (1 - u) * 0.75;
        } else {
          impactRingMat.opacity = 0;
        }

        // Update trajectory guide dots
        for (let i = 0; i < trajDots.length; i++) {
          const frac = (i + 1) / (trajDots.length + 1);
          trajDots[i].position.set(0, dropBaseY + frac * heightM, -0.05);
          trajDots[i].visible = heightM >= 0.5;
        }

        // Gravity arrow pulse
        arrowGroup.visible = released;
        arrowGroup.position.y = dropBaseY + Math.min(heightM * 0.5, 0.9) - (released ? Math.sin(elapsed * 4) * 0.06 : 0);
        dirLabel.sprite.visible = released;

        drawChrono(names[objIdx], heightM, released ? tActive : 0, vImp, released);
        objLabel.sprite.position.y = Math.min(tableY + 3.05, Math.max(tableY + 1.45, releaseY + 0.55));
        objLabel.setText(
          released
            ? `${names[objIdx]} · h = ${heightM.toFixed(1)} m · t = ${tFall.toFixed(2)} s`
            : `${names[objIdx]} · Tenue en main (h = ${heightM.toFixed(1)} m)`,
          colors[objIdx]
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 2. PARTICLE-MODEL-STATES — 1AC : Enceinte à piston + 27 particules 3D + Manomètre
  // ==========================================================================
  if (labId === 'particle-model-states') {
    const bench = createWoodBench(8.4, 4.4, isReal, textures);
    scene.add(bench);
    const tableY = 0.16;

    const metalTex = createBrushedMetalTexture('#cbd5e1');
    textures.push(metalTex);

    const cylX = -0.55;
    const cylRadius = 1.05;
    const cylHeight = 2.55;
    const chamberBottomY = tableY + 0.24;

    // Contact shadow & heavy brushed-metal base pedestal
    const shadow = createSoftContactShadow(1.35, 0.45);
    shadow.position.set(cylX, tableY + 0.01, 0);
    scene.add(shadow);

    const basePedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.22, 1.3, 0.24, 36),
      new THREE.MeshStandardMaterial({ map: metalTex, color: 0x475569, roughness: 0.4, metalness: 0.72 })
    );
    basePedestal.position.set(cylX, tableY + 0.12, 0);
    basePedestal.castShadow = true;
    basePedestal.receiveShadow = true;
    scene.add(basePedestal);

    // Borosilicate glass cylinder (ALWAYS 3 args: ior first!)
    const glassMat = createGlassMaterial(1.52, 0xdbeafe, 0.22);
    const glassWall = new THREE.Mesh(
      new THREE.CylinderGeometry(cylRadius, cylRadius, cylHeight, 40, 1, true),
      glassMat
    );
    glassWall.position.set(cylX, chamberBottomY + cylHeight / 2, 0);
    scene.add(glassWall);

    // Top metallic rim ring + volume graduation rings
    const topRim = new THREE.Mesh(
      new THREE.TorusGeometry(cylRadius + 0.02, 0.045, 14, 40),
      new THREE.MeshStandardMaterial({ map: metalTex, roughness: 0.3, metalness: 0.85 })
    );
    topRim.rotation.x = Math.PI / 2;
    topRim.position.set(cylX, chamberBottomY + cylHeight, 0);
    scene.add(topRim);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 });
    [0.25, 0.5, 0.75].forEach((f) => {
      const gradRing = new THREE.Mesh(new THREE.TorusGeometry(cylRadius + 0.008, 0.009, 8, 40), ringMat);
      gradRing.rotation.x = Math.PI / 2;
      gradRing.position.set(cylX, chamberBottomY + cylHeight * f, 0);
      scene.add(gradRing);
    });

    // Movable piston assembly
    const pistonGroup = new THREE.Group();
    const sealMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.78, metalness: 0.1 });
    const pistonSeal = new THREE.Mesh(
      new THREE.CylinderGeometry(cylRadius - 0.03, cylRadius - 0.03, 0.14, 32),
      sealMat
    );
    pistonSeal.position.y = 0.07;
    pistonSeal.castShadow = true;

    const pistonCap = new THREE.Mesh(
      new THREE.CylinderGeometry(cylRadius - 0.06, cylRadius - 0.06, 0.08, 32),
      new THREE.MeshStandardMaterial({ map: metalTex, roughness: 0.32, metalness: 0.82 })
    );
    pistonCap.position.y = 0.18;

    const pistonRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 1.35, 16),
      new THREE.MeshStandardMaterial({ map: metalTex, roughness: 0.25, metalness: 0.88 })
    );
    pistonRod.position.y = 0.88;
    pistonRod.castShadow = true;

    const pistonHandle = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.12, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.4, metalness: 0.35 })
    );
    pistonHandle.position.y = 1.56;
    pistonHandle.castShadow = true;

    // Resistance warning halo ring around piston when blocked
    const blockHaloMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0,
    });
    const blockHalo = new THREE.Mesh(new THREE.TorusGeometry(cylRadius - 0.02, 0.032, 10, 32), blockHaloMat);
    blockHalo.rotation.x = Math.PI / 2;
    blockHalo.position.y = 0.12;

    pistonGroup.add(pistonSeal, pistonCap, pistonRod, pistonHandle, blockHalo);
    pistonGroup.position.set(cylX, chamberBottomY + cylHeight - 0.2, 0);
    scene.add(pistonGroup);

    // 27 photorealistic PBR spherical particles
    const particleGeo = new THREE.SphereGeometry(0.145, 22, 22);
    const particleMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0369a1,
      emissiveIntensity: 0.22,
      roughness: 0.18,
      metalness: 0.08,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });

    interface ParticleSeed {
      ix: number;
      iy: number;
      iz: number;
      px: number;
      py: number;
      pz: number;
      vx: number;
      vy: number;
      vz: number;
      phase: number;
    }
    const particles: THREE.Mesh[] = [];
    const seeds: ParticleSeed[] = [];

    for (let i = 0; i < 27; i++) {
      const ix = (i % 3) - 1;
      const iy = Math.floor(i / 9);
      const iz = (Math.floor(i / 3) % 3) - 1;
      const m = new THREE.Mesh(particleGeo, particleMat);
      m.castShadow = true;
      scene.add(m);
      particles.push(m);

      // Deterministic pseudo-random velocities for gas & liquid motion
      const s1 = Math.sin(i * 12.9898 + 1.3) * 43758.5453;
      const s2 = Math.sin(i * 78.233 + 2.7) * 43758.5453;
      const s3 = Math.sin(i * 39.425 + 4.1) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      seeds.push({
        ix,
        iy,
        iz,
        px: r1 * 2,
        py: r2 * 2,
        pz: r3 * 2,
        vx: 0.65 + r1 * 0.95,
        vy: 0.72 + r2 * 0.95,
        vz: 0.62 + r3 * 0.95,
        phase: (r1 + r2) * Math.PI * 2,
      });
    }

    // Subtle solid crystalline lattice wireframe (visible only in Solid mode)
    const latticeEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.68, 0.68, 0.68)),
      new THREE.LineBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.45 })
    );
    latticeEdges.position.set(cylX, chamberBottomY + 0.52, 0);
    scene.add(latticeEdges);

    // Side tube + Manometer gauge on right (x = 2.05)
    const tube = createWire(
      [
        [cylX + cylRadius, tableY + 0.14, 0],
        [cylX + cylRadius + 0.55, tableY + 0.14, 0],
        [1.55, tableY + 0.35, 0],
        [2.05, tableY + 0.82, 0],
      ],
      0x64748b,
      0.045
    );
    scene.add(tube);

    const gaugeStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.14, 0.85, 16),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.35 })
    );
    gaugeStand.position.set(2.05, tableY + 0.425, 0);
    gaugeStand.castShadow = true;
    scene.add(gaugeStand);

    const gaugeCase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.76, 0.24, 32),
      new THREE.MeshStandardMaterial({ map: metalTex, color: 0x1e293b, roughness: 0.35, metalness: 0.75 })
    );
    gaugeCase.rotation.x = Math.PI / 2;
    gaugeCase.position.set(2.05, tableY + 1.35, 0);
    gaugeCase.castShadow = true;
    scene.add(gaugeCase);

    const gaugeCanvas = document.createElement('canvas');
    gaugeCanvas.width = 256;
    gaugeCanvas.height = 256;
    const gaugeCtx = gaugeCanvas.getContext('2d')!;
    const gaugeTex = new THREE.CanvasTexture(gaugeCanvas);
    textures.push(gaugeTex);
    const gaugeFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.68, 32),
      new THREE.MeshBasicMaterial({ map: gaugeTex })
    );
    gaugeFace.position.set(2.05, tableY + 1.35, 0.126);
    scene.add(gaugeFace);

    let lastGaugeKey = '';
    const drawManometer = (pBar: number, stateName: string, compLabel: string, colorHex: string) => {
      const key = `${pBar.toFixed(2)}-${stateName}-${compLabel}`;
      if (key === lastGaugeKey) return;
      lastGaugeKey = key;
      gaugeCtx.fillStyle = '#071426';
      gaugeCtx.fillRect(0, 0, 256, 256);

      // Dial arc
      gaugeCtx.strokeStyle = '#334155';
      gaugeCtx.lineWidth = 14;
      gaugeCtx.beginPath();
      gaugeCtx.arc(128, 128, 96, Math.PI * 0.78, Math.PI * 2.22);
      gaugeCtx.stroke();

      const frac = Math.max(0, Math.min(1, (pBar - 0.5) / 2.2));
      gaugeCtx.strokeStyle = colorHex;
      gaugeCtx.lineWidth = 14;
      gaugeCtx.beginPath();
      gaugeCtx.arc(128, 128, 96, Math.PI * 0.78, Math.PI * (0.78 + frac * 1.44));
      gaugeCtx.stroke();

      // Needle
      const ang = Math.PI * (0.78 + frac * 1.44);
      gaugeCtx.strokeStyle = '#f8fafc';
      gaugeCtx.lineWidth = 5;
      gaugeCtx.beginPath();
      gaugeCtx.moveTo(128, 128);
      gaugeCtx.lineTo(128 + Math.cos(ang) * 76, 128 + Math.sin(ang) * 76);
      gaugeCtx.stroke();

      gaugeCtx.fillStyle = '#94a3b8';
      gaugeCtx.font = 'bold 18px Inter, sans-serif';
      gaugeCtx.textAlign = 'center';
      gaugeCtx.fillText('MANOMÈTRE', 128, 76);

      gaugeCtx.fillStyle = colorHex;
      gaugeCtx.font = 'bold 34px JetBrains Mono, monospace';
      gaugeCtx.fillText(`${pBar.toFixed(2)} bar`, 128, 186);

      gaugeCtx.fillStyle = '#e2e8f0';
      gaugeCtx.font = 'bold 17px Inter, sans-serif';
      gaugeCtx.fillText(compLabel, 128, 220);
      gaugeTex.needsUpdate = true;
    };

    const stateLabel = createDynamicLabel('Solide · Compact & Ordonné', '#38bdf8');
    stateLabel.sprite.position.set(cylX, tableY + 3.02, 0.25);
    stateLabel.sprite.scale.set(2.45, 0.4, 1);
    scene.add(stateLabel.sprite);

    const compStatusLabel = createDynamicLabel('Incompressible (N = 27)', '#fb7185');
    compStatusLabel.sprite.position.set(2.05, tableY + 2.42, 0.2);
    compStatusLabel.sprite.scale.set(2.1, 0.38, 1);
    scene.add(compStatusLabel.sprite);

    return {
      scene,
      cameraPos: [0.35, 2.25, 6.45] as [number, number, number],
      targetPos: [0.3, 1.42, 0.0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const stateIdx = Math.max(0, Math.min(2, Math.round(params.state ?? 0)));
        const compReq = Math.max(0, Math.min(60, params.compression ?? 0));
        const isGas = stateIdx === 2;
        const effComp = isGas ? compReq : 0;

        // Piston vertical position
        const maxChamberH = cylHeight - 0.18;
        const activeChamberH = isGas ? maxChamberH * (1 - effComp / 100) : maxChamberH;
        const blockedShake = !isGas && compReq > 0 ? Math.sin(elapsed * 28) * 0.012 : 0;
        const pistonY = chamberBottomY + activeChamberH + blockedShake;
        pistonGroup.position.y = pistonY;

        blockHaloMat.opacity = !isGas && compReq > 0 ? 0.5 + 0.35 * Math.abs(Math.sin(elapsed * 8)) : 0;

        // Particle color & lattice visibility
        if (stateIdx === 0) {
          particleMat.color.setHex(0x38bdf8);
          particleMat.emissive.setHex(0x0369a1);
          latticeEdges.visible = true;
        } else if (stateIdx === 1) {
          particleMat.color.setHex(0x14b8a6);
          particleMat.emissive.setHex(0x0f766e);
          latticeEdges.visible = false;
        } else {
          particleMat.color.setHex(0xf97316);
          particleMat.emissive.setHex(0x9a3412);
          latticeEdges.visible = false;
        }

        // Update 27 particles deterministically from elapsed
        const innerR = cylRadius - 0.22;
        for (let i = 0; i < 27; i++) {
          const s = seeds[i];
          const p = particles[i];
          if (stateIdx === 0) {
            // Solid: compact 3x3x3 ordered crystal vibrating gently in place
            const spacing = 0.33;
            const vib = 0.018;
            const x = cylX + s.ix * spacing + Math.sin(elapsed * 11 + s.phase) * vib;
            const y = chamberBottomY + 0.19 + s.iy * spacing + Math.cos(elapsed * 13 + s.phase) * vib;
            const z = s.iz * spacing + Math.sin(elapsed * 9.5 - s.phase) * vib;
            p.position.set(x, y, z);
          } else if (stateIdx === 1) {
            // Liquid: compact in bottom ~42%, disordered smooth sliding flow
            const layer = Math.floor(i / 9);
            const idxInLayer = i % 9;
            const baseR = idxInLayer === 0 ? 0.18 : 0.42 + (idxInLayer % 3) * 0.18;
            const ang = (idxInLayer / 9) * Math.PI * 2 + elapsed * (0.55 + layer * 0.14) * (layer % 2 === 0 ? 1 : -1) + s.phase;
            const rad = Math.min(innerR, baseR + Math.sin(elapsed * 1.9 + s.phase) * 0.11);
            const x = cylX + Math.cos(ang) * rad;
            const z = Math.sin(ang) * rad;
            const y = chamberBottomY + 0.18 + layer * 0.3 + Math.sin(elapsed * 2.4 + s.phase * 1.5) * 0.07;
            p.position.set(x, Math.min(pistonY - 0.16, Math.max(chamberBottomY + 0.16, y)), z);
          } else {
            // Gas: dispersed, high-speed elastic bouncing across entire available cylinder volume
            const speedBoost = 1 + (effComp / 60) * 0.65;
            const tx = triWave(s.px + elapsed * s.vx * speedBoost);
            const ty = triWave(s.py + elapsed * s.vy * speedBoost);
            const tz = triWave(s.pz + elapsed * s.vz * speedBoost);

            let dx = (tx * 2 - 1) * innerR;
            let dz = (tz * 2 - 1) * innerR;
            const rLen = Math.hypot(dx, dz);
            if (rLen > innerR) {
              dx = (dx / rLen) * innerR;
              dz = (dz / rLen) * innerR;
            }
            const yMin = chamberBottomY + 0.16;
            const yMax = Math.max(yMin + 0.25, pistonY - 0.16);
            const y = yMin + ty * (yMax - yMin);
            p.position.set(cylX + dx, y, dz);
          }
        }

        const pBar = isGas ? 1.0 / (1 - effComp / 100) : 1.0;
        const stTitles = [
          'Solide · Compact & Ordonné',
          'Liquide · Compact & Désordonné',
          'Gaz · Dispersé & Agité',
        ];
        const stCols = ['#38bdf8', '#2dd4bf', '#fb923c'];
        const compText = isGas
          ? `Compressible (−${effComp.toFixed(0)}%)`
          : compReq > 0
            ? 'BLOQUÉ · Incompressible'
            : 'Incompressible (N = 27)';

        drawManometer(pBar, stTitles[stateIdx], isGas ? `V = ${(100 - effComp).toFixed(0)}%` : 'V = 100%', stCols[stateIdx]);
        stateLabel.setText(stTitles[stateIdx], stCols[stateIdx]);
        compStatusLabel.setText(compText, isGas ? '#34d399' : '#fb7185');
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 3. CHEMICAL-DANGERS-RECYCLING — 3AC : Incinération toxique vs Tri & Recyclage
  // ==========================================================================
  if (labId === 'chemical-dangers-recycling') {
    const bench = createWoodBench(9.0, 4.6, isReal, textures);
    scene.add(bench);
    const tableY = 0.16;

    const metalTex = createBrushedMetalTexture('#94a3b8');
    const binPlastTex = createBinSignTexture('PLASTIQUE', '#facc15');
    const binGlassTex = createBinSignTexture('VERRE', '#22c55e');
    const binMetalTex = createBinSignTexture('MÉTAL', '#38bdf8');
    textures.push(metalTex, binPlastTex, binGlassTex, binMetalTex);

    // --- LEFT ZONE: Wild Incineration Pit (x = -2.2) ---
    const burnX = -2.25;
    const burnSlab = new THREE.Mesh(
      new THREE.CylinderGeometry(1.38, 1.48, 0.14, 28),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.92, metalness: 0.1 })
    );
    burnSlab.position.set(burnX, tableY + 0.07, 0.15);
    burnSlab.receiveShadow = true;
    burnSlab.castShadow = true;
    scene.add(burnSlab);

    const emberMat = new THREE.MeshStandardMaterial({
      color: 0x7c2d12,
      emissive: 0xea580c,
      emissiveIntensity: 1.1,
      roughness: 0.85,
    });
    const emberBed = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.06, 20), emberMat);
    emberBed.position.set(burnX, tableY + 0.16, 0.15);
    scene.add(emberBed);

    // Volumetric GLSL flame
    const flameMat = createFlameShaderMaterial();
    flameMat.uniforms.uComplete.value = 0.08; // yellow/orange smoky incomplete combustion
    const flameMesh = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.45, 22, 10, true), flameMat);
    flameMesh.position.set(burnX, tableY + 0.86, 0.15);
    scene.add(flameMesh);

    // Build reusable waste sample meshes (one set at burn pit, one clean set at recycling station)
    const buildWasteSet = () => {
      const holder = new THREE.Group();

      // 0: PVC grey pipes
      const pvc = new THREE.Group();
      const pvcMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35, metalness: 0.15 });
      for (let i = 0; i < 3; i++) {
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.72, 16), pvcMat);
        pipe.rotation.z = Math.PI / 2;
        pipe.rotation.y = (i - 1) * 0.28;
        pipe.position.set(0, 0.12 + (i === 2 ? 0.14 : 0), (i - 1) * 0.16);
        pipe.castShadow = true;
        pvc.add(pipe);
      }

      // 1: Nylon / Polyamide coiled spool
      const nylon = new THREE.Group();
      const spoolCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.42, 20),
        new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.55 })
      );
      spoolCore.position.y = 0.24;
      spoolCore.castShadow = true;
      const flangeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45 });
      const flTop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.04, 20), flangeMat);
      flTop.position.y = 0.46;
      const flBot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.04, 20), flangeMat);
      flBot.position.y = 0.04;
      nylon.add(spoolCore, flTop, flBot);

      // 2: Polystyrene PS white foam blocks
      const ps = new THREE.Group();
      const psMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.88, metalness: 0.02 });
      const blk1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.24, 0.38), psMat);
      blk1.position.set(-0.08, 0.12, 0);
      blk1.castShadow = true;
      const blk2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.32), psMat);
      blk2.position.set(0.12, 0.34, 0.04);
      blk2.rotation.y = 0.35;
      blk2.castShadow = true;
      ps.add(blk1, blk2);

      // 3: Glass bottle (borosilicate green glass, 3 args!) + Aluminum can
      const glassAlu = new THREE.Group();
      const bottle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.13, 0.48, 20),
        createGlassMaterial(1.52, 0x4ade80, 0.42)
      );
      bottle.position.set(-0.2, 0.24, 0);
      bottle.castShadow = true;
      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.06, 0.18, 16),
        createGlassMaterial(1.52, 0x4ade80, 0.45)
      );
      neck.position.set(-0.2, 0.56, 0);
      const can = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.34, 20),
        new THREE.MeshStandardMaterial({ map: metalTex, color: 0xe2e8f0, roughness: 0.22, metalness: 0.88 })
      );
      can.position.set(0.2, 0.17, 0.06);
      can.castShadow = true;
      glassAlu.add(bottle, neck, can);

      holder.add(pvc, nylon, ps, glassAlu);
      return { holder, items: [pvc, nylon, ps, glassAlu] };
    };

    const burnWaste = buildWasteSet();
    burnWaste.holder.position.set(burnX, tableY + 0.18, 0.15);
    scene.add(burnWaste.holder);

    // Rising toxic smoke puffs (16 spheres)
    const smokePuffs: { mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; seed: number }[] = [];
    const puffGeo = new THREE.SphereGeometry(0.22, 12, 12);
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xa3e635,
        transparent: true,
        opacity: 0.45,
        roughness: 0.95,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(puffGeo, mat);
      scene.add(mesh);
      smokePuffs.push({ mesh, mat, seed: i / 16 });
    }

    // --- RIGHT ZONE: Tri & Recyclage Eco-Station (x = 2.1) ---
    const ecoX = 2.15;
    const ecoPad = new THREE.Mesh(
      new THREE.BoxGeometry(3.45, 0.12, 2.35),
      new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.78, metalness: 0.08 })
    );
    ecoPad.position.set(ecoX, tableY + 0.06, 0.05);
    ecoPad.receiveShadow = true;
    ecoPad.castShadow = true;
    scene.add(ecoPad);

    // 3 Color-coded sorting bins
    const binSpecs = [
      { x: ecoX - 0.95, color: 0xeab308, tex: binPlastTex },
      { x: ecoX, color: 0x22c55e, tex: binGlassTex },
      { x: ecoX + 0.95, color: 0x0ea5e9, tex: binMetalTex },
    ];
    const binLids: THREE.Mesh[] = [];
    binSpecs.forEach((b) => {
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.72, 1.05, 0.65),
        new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.45, metalness: 0.18 })
      );
      body.position.set(b.x, tableY + 0.64, -0.35);
      body.castShadow = true;
      body.receiveShadow = true;
      scene.add(body);

      const lid = new THREE.Mesh(
        new THREE.BoxGeometry(0.78, 0.14, 0.7),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.35 })
      );
      lid.position.set(b.x, tableY + 1.22, -0.35);
      lid.castShadow = true;
      scene.add(lid);
      binLids.push(lid);

      const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.56), new THREE.MeshBasicMaterial({ map: b.tex }));
      sign.position.set(b.x, tableY + 0.64, -0.018);
      scene.add(sign);
    });

    // Clean recycled material showcase pedestal in front of bins
    const cleanWaste = buildWasteSet();
    cleanWaste.holder.position.set(ecoX, tableY + 0.16, 0.62);
    scene.add(cleanWaste.holder);

    // Eco ring halo around clean recycled waste
    const ecoRingMat = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.85 });
    const ecoRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.032, 12, 32), ecoRingMat);
    ecoRing.rotation.x = Math.PI / 2;
    ecoRing.position.set(ecoX, tableY + 0.18, 0.62);
    scene.add(ecoRing);

    // Eco sapling tree showing environmental health (x = 3.65)
    const treeGroup = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.09, 0.72, 10),
      new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 })
    );
    trunk.position.y = 0.36;
    trunk.castShadow = true;
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.72 });
    const foliage1 = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 16), foliageMat);
    foliage1.position.y = 0.85;
    foliage1.castShadow = true;
    const foliage2 = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 14), foliageMat);
    foliage2.position.set(0.18, 1.05, 0.05);
    foliage2.castShadow = true;
    treeGroup.add(trunk, foliage1, foliage2);
    treeGroup.position.set(3.55, tableY + 0.12, 0.65);
    scene.add(treeGroup);

    // --- CENTER-BACK: Air Quality & Gas Monitor Station (x = -0.1, z = -1.25) ---
    const monitorPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.1, 1.45, 14),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.35 })
    );
    monitorPole.position.set(-0.15, tableY + 0.72, -1.2);
    monitorPole.castShadow = true;
    scene.add(monitorPole);

    const monitorBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 1.25, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.55 })
    );
    monitorBody.position.set(-0.15, tableY + 1.82, -1.2);
    monitorBody.castShadow = true;
    scene.add(monitorBody);

    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xef4444,
      emissiveIntensity: 1.4,
    });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), beaconMat);
    beacon.position.set(-0.15, tableY + 2.54, -1.2);
    scene.add(beacon);

    const airCanvas = document.createElement('canvas');
    airCanvas.width = 360;
    airCanvas.height = 220;
    const airCtx = airCanvas.getContext('2d')!;
    const airTex = new THREE.CanvasTexture(airCanvas);
    textures.push(airTex);
    const airScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.88, 1.08),
      new THREE.MeshBasicMaterial({ map: airTex })
    );
    airScreen.position.set(-0.15, tableY + 1.82, -1.075);
    scene.add(airScreen);

    let lastAirKey = '';
    const drawAirMonitor = (gasShort: string, dangerPct: number, ecoScore: number, isRecycled: boolean) => {
      const key = `${gasShort}-${dangerPct}-${ecoScore}-${isRecycled}`;
      if (key === lastAirKey) return;
      lastAirKey = key;
      const accent = isRecycled ? '#34d399' : dangerPct >= 70 ? '#fb7185' : '#fbbf24';
      airCtx.fillStyle = '#071222';
      airCtx.fillRect(0, 0, 360, 220);
      airCtx.strokeStyle = accent;
      airCtx.lineWidth = 6;
      airCtx.strokeRect(4, 4, 352, 212);

      airCtx.fillStyle = '#94a3b8';
      airCtx.font = 'bold 20px Inter, sans-serif';
      airCtx.textAlign = 'center';
      airCtx.fillText('CAPTEUR QUALITÉ AIR 3AC', 180, 30);

      airCtx.fillStyle = accent;
      airCtx.font = 'bold 42px JetBrains Mono, monospace';
      airCtx.fillText(isRecycled ? '0 GAZ TOXIQUE' : `GAZ : ${gasShort}`, 180, 92);

      airCtx.fillStyle = '#f8fafc';
      airCtx.font = 'bold 24px Inter, sans-serif';
      airCtx.fillText(`Danger air : ${dangerPct}%  ·  Éco : ${ecoScore}/100`, 180, 146);

      // Bar
      airCtx.fillStyle = '#1e293b';
      airCtx.fillRect(28, 174, 304, 22);
      airCtx.fillStyle = accent;
      airCtx.fillRect(28, 174, 304 * (dangerPct / 100), 22);
      airTex.needsUpdate = true;
    };

    const leftLabel = createDynamicLabel('Incinération : Gaz HCl (94%)', '#fb7185');
    leftLabel.sprite.position.set(burnX, tableY + 2.58, 0.2);
    leftLabel.sprite.scale.set(2.35, 0.38, 1);
    scene.add(leftLabel.sprite);

    const rightLabel = createDynamicLabel('Tri & Recyclage (0 gaz)', '#34d399');
    rightLabel.sprite.position.set(ecoX, tableY + 2.15, 0.2);
    rightLabel.sprite.scale.set(2.25, 0.38, 1);
    scene.add(rightLabel.sprite);

    return {
      scene,
      cameraPos: [0.0, 2.65, 7.25] as [number, number, number],
      targetPos: [0.0, 1.28, -0.15] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const wasteIdx = Math.max(0, Math.min(3, Math.round(params.wasteType ?? 0)));
        const isRecycled = Math.round(params.action ?? 0) === 1;

        const gasShorts = ['HCl', 'HCN', 'CO', '0 (Inerte)'];
        const smokeHexes = [0xa3e635, 0xe879f9, 0x475569, 0x94a3b8];
        const burnDangers = [94, 98, 84, 24];
        const recycleDangers = [6, 8, 10, 2];
        const burnEcos = [6, 2, 16, 42];
        const recycleEcos = [92, 90, 88, 98];

        const danger = isRecycled ? recycleDangers[wasteIdx] : burnDangers[wasteIdx];
        const eco = isRecycled ? recycleEcos[wasteIdx] : burnEcos[wasteIdx];

        // Show active waste on left (burning) or right (sorted/recycled)
        burnWaste.items.forEach((m, i) => {
          m.visible = !isRecycled && i === wasteIdx;
        });
        cleanWaste.items.forEach((m, i) => {
          m.visible = isRecycled && i === wasteIdx;
        });

        // Flame & embers
        flameMesh.visible = !isRecycled;
        flameMat.uniforms.uTime.value = elapsed;
        emberMat.emissiveIntensity = isRecycled ? 0.0 : 0.85 + 0.35 * Math.sin(elapsed * 7);

        // Rising toxic smoke plume driven purely by elapsed
        smokePuffs.forEach((p, idx) => {
          p.mesh.visible = !isRecycled;
          if (isRecycled) return;
          const u = (elapsed * 0.38 + p.seed) % 1;
          const swirlX = Math.sin(u * 5.5 + idx) * (0.12 + u * 0.48);
          const swirlZ = Math.cos(u * 4.2 + idx * 1.3) * (0.1 + u * 0.32);
          p.mesh.position.set(burnX + swirlX, tableY + 0.72 + u * 2.15, 0.15 + swirlZ);
          const sc = 0.45 + u * 1.55;
          p.mesh.scale.set(sc, sc * 0.85, sc);
          p.mat.color.setHex(smokeHexes[wasteIdx]);
          p.mat.opacity = Math.sin(u * Math.PI) * (wasteIdx === 3 ? 0.25 : 0.58);
        });

        // Clean recycling animations
        ecoRing.visible = isRecycled;
        ecoRing.rotation.z = elapsed * 1.4;
        cleanWaste.holder.rotation.y = isRecycled ? elapsed * 0.65 : 0;

        // Open active bin lid slightly when recycling
        const targetBinIdx = wasteIdx === 3 ? 1 : 0;
        binLids.forEach((lid, i) => {
          lid.rotation.x = isRecycled && i === targetBinIdx ? -0.42 : 0;
        });

        // Tree vitality & gentle breeze sway
        foliageMat.color.setHex(isRecycled ? 0x22c55e : danger >= 80 ? 0x78716c : 0x84cc16);
        treeGroup.rotation.z = Math.sin(elapsed * 1.8) * (isRecycled ? 0.04 : 0.012);

        // Beacon & Air Monitor LCD
        const beaconHex = isRecycled ? 0x22c55e : danger >= 70 ? 0xef4444 : 0xf59e0b;
        beaconMat.color.setHex(beaconHex);
        beaconMat.emissive.setHex(beaconHex);
        beaconMat.emissiveIntensity = isRecycled ? 0.9 : 0.9 + 1.1 * Math.abs(Math.sin(elapsed * 8));

        drawAirMonitor(gasShorts[wasteIdx], danger, eco, isRecycled);
        leftLabel.setText(
          isRecycled ? 'Foyer éteint (0 fumée)' : `Incinération : ${gasShorts[wasteIdx]} (${danger}%)`,
          isRecycled ? '#94a3b8' : '#fb7185'
        );
        rightLabel.setText(
          isRecycled ? `Recyclé · Score Éco ${eco}/100` : 'Station Tri & Recyclage',
          isRecycled ? '#34d399' : '#94a3b8'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 4. ELECTRIC-ENERGY-BILLING — 3AC : Compteur à disque + Charge chauffante + Facture
  // ==========================================================================
  const bench = createWoodBench(9.0, 4.6, isReal, textures);
  scene.add(bench);
  const tableY = 0.16;

  const metalTex = createBrushedMetalTexture('#cbd5e1');
  textures.push(metalTex);

  // Rear domestic wall panel behind meter
  const wallBoard = new THREE.Mesh(
    new THREE.BoxGeometry(8.2, 2.7, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x162033, roughness: 0.72, metalness: 0.18 })
  );
  wallBoard.position.set(0, tableY + 1.35, -1.25);
  wallBoard.receiveShadow = true;
  scene.add(wallBoard);

  // --- LEFT: Realistic Moroccan kWh Disk Meter (x = -2.35) ---
  const meterX = -2.35;
  const meterCase = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 2.15, 0.65),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.48 })
  );
  meterCase.position.set(meterX, tableY + 1.25, -0.82);
  meterCase.castShadow = true;
  meterCase.receiveShadow = true;
  scene.add(meterCase);

  // Meter recessed dark dial chamber
  const meterRecess = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 1.35, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x090f1d, roughness: 0.75 })
  );
  meterRecess.position.set(meterX, tableY + 1.38, -0.49);
  scene.add(meterRecess);

  // Rotating aluminum meter disk + bright red marker notch
  const diskGroup = new THREE.Group();
  const diskMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.52, 0.52, 0.055, 36),
    new THREE.MeshStandardMaterial({ map: metalTex, color: 0xe2e8f0, roughness: 0.22, metalness: 0.88 })
  );
  diskMesh.castShadow = true;
  const redMarker = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.068, 0.14),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.55, roughness: 0.3 })
  );
  redMarker.position.set(0, 0, 0.46);
  const axle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.36, 12),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.2 })
  );
  diskGroup.add(diskMesh, redMarker, axle);
  diskGroup.position.set(meterX, tableY + 1.05, -0.48);
  scene.add(diskGroup);

  // Meter mechanical counter drum & nameplate canvas
  const meterCanvas = document.createElement('canvas');
  meterCanvas.width = 320;
  meterCanvas.height = 170;
  const meterCtx = meterCanvas.getContext('2d')!;
  const meterTex = new THREE.CanvasTexture(meterCanvas);
  textures.push(meterTex);
  const meterPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(1.38, 0.72),
    new THREE.MeshBasicMaterial({ map: meterTex })
  );
  meterPlate.position.set(meterX, tableY + 1.66, -0.42);
  scene.add(meterPlate);

  // Borosilicate glass viewing cover (ALWAYS 3 args: ior first!)
  const meterGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.52, 1.44),
    createGlassMaterial(1.52, 0xeef8ff, 0.24)
  );
  meterGlass.position.set(meterX, tableY + 1.38, -0.34);
  scene.add(meterGlass);

  // --- CENTER: Variable Power Domestic Appliance / Radiant Heater (x = 0.25) ---
  const loadX = 0.25;
  const loadShadow = createSoftContactShadow(1.1, 0.42);
  loadShadow.position.set(loadX, tableY + 0.01, 0.1);
  scene.add(loadShadow);

  const heaterChassis = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 1.25, 0.72),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.55 })
  );
  heaterChassis.position.set(loadX, tableY + 0.64, 0.1);
  heaterChassis.castShadow = true;
  heaterChassis.receiveShadow = true;
  scene.add(heaterChassis);

  const heaterCavity = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, 0.88, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.75, metalness: 0.3 })
  );
  heaterCavity.position.set(loadX, tableY + 0.68, 0.42);
  scene.add(heaterCavity);

  // 3 Heating quartz tubes whose glow intensifies with powerW
  const tubeMats: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < 3; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xea580c,
      emissiveIntensity: 0.4,
      roughness: 0.25,
    });
    tubeMats.push(mat);
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.36, 16), mat);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(loadX, tableY + 0.42 + i * 0.26, 0.47);
    scene.add(tube);
  }

  // Protective glass front shield on appliance (3 args: ior first!)
  const heaterGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.54, 0.9),
    createGlassMaterial(1.52, 0xfef3c7, 0.18)
  );
  heaterGlass.position.set(loadX, tableY + 0.68, 0.53);
  scene.add(heaterGlass);

  // Insulated Phase (red) & Neutral (blue) power cables + animated current arrows
  const phasePts: [number, number, number][] = [
    [meterX + 0.35, tableY + 0.18, -0.58],
    [meterX + 0.35, tableY + 0.08, 0.1],
    [loadX - 0.92, tableY + 0.08, 0.1],
    [loadX - 0.92, tableY + 0.35, 0.1],
  ];
  const neutralPts: [number, number, number][] = [
    [loadX + 0.92, tableY + 0.35, 0.1],
    [loadX + 0.92, tableY + 0.08, 0.55],
    [meterX - 0.35, tableY + 0.08, 0.55],
    [meterX - 0.35, tableY + 0.18, -0.58],
  ];
  scene.add(createWire(phasePts, 0xef4444, 0.036));
  scene.add(createWire(neutralPts, 0x3b82f6, 0.036));

  const currentCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(meterX + 0.35, tableY + 0.14, -0.45),
    new THREE.Vector3(meterX + 0.35, tableY + 0.1, 0.1),
    new THREE.Vector3(loadX - 0.92, tableY + 0.1, 0.1),
    new THREE.Vector3(loadX + 0.92, tableY + 0.1, 0.55),
    new THREE.Vector3(meterX - 0.35, tableY + 0.1, 0.55),
    new THREE.Vector3(meterX - 0.35, tableY + 0.14, -0.45),
  ]);
  const currentArrows = createCurrentArrows(currentCurve, 8, 0xfacc15);
  scene.add(currentArrows.group);

  // --- RIGHT: ONEE Digital Billing & Energy Readout Terminal (x = 2.75) ---
  const billX = 2.75;
  const billBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 1.55, 0.28),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.55 })
  );
  billBody.position.set(billX, tableY + 1.05, -0.25);
  billBody.castShadow = true;
  scene.add(billBody);

  const billLeg = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.14, 0.3, 14),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.35 })
  );
  billLeg.position.set(billX, tableY + 0.15, -0.25);
  scene.add(billLeg);

  const billCanvas = document.createElement('canvas');
  billCanvas.width = 360;
  billCanvas.height = 260;
  const billCtx = billCanvas.getContext('2d')!;
  const billTex = new THREE.CanvasTexture(billCanvas);
  textures.push(billTex);
  const billScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.86, 1.36),
    new THREE.MeshBasicMaterial({ map: billTex })
  );
  billScreen.position.set(billX, tableY + 1.05, -0.105);
  scene.add(billScreen);

  let lastMeterKey = '';
  const drawMeterPlate = (eKwh: number, cVal: number, turns: number) => {
    const key = `${eKwh.toFixed(3)}-${cVal}-${turns.toFixed(1)}`;
    if (key === lastMeterKey) return;
    lastMeterKey = key;
    meterCtx.fillStyle = '#091220';
    meterCtx.fillRect(0, 0, 320, 170);
    meterCtx.strokeStyle = '#38bdf8';
    meterCtx.lineWidth = 4;
    meterCtx.strokeRect(4, 4, 312, 162);

    meterCtx.fillStyle = '#94a3b8';
    meterCtx.font = 'bold 18px Inter, sans-serif';
    meterCtx.textAlign = 'center';
    meterCtx.fillText('COMPTEUR ÉLECTRIQUE 220V', 160, 26);

    // Mechanical drum window
    meterCtx.fillStyle = '#020617';
    meterCtx.fillRect(28, 42, 264, 56);
    meterCtx.strokeStyle = '#475569';
    meterCtx.lineWidth = 3;
    meterCtx.strokeRect(28, 42, 264, 56);
    meterCtx.fillStyle = '#38bdf8';
    meterCtx.font = 'bold 34px JetBrains Mono, monospace';
    meterCtx.fillText(`${eKwh.toFixed(3)} kWh`, 160, 81);

    meterCtx.fillStyle = '#fbbf24';
    meterCtx.font = 'bold 21px Inter, sans-serif';
    meterCtx.fillText(`C = ${cVal} Wh/tr  ·  n = ${turns.toFixed(0)} tr`, 160, 138);
    meterTex.needsUpdate = true;
  };

  let lastBillKey = '';
  const drawBillScreen = (pW: number, tMin: number, eWh: number, eKwh: number, costDh: number) => {
    const key = `${pW}-${tMin}-${eWh.toFixed(0)}`;
    if (key === lastBillKey) return;
    lastBillKey = key;
    const col = costDh >= 2.0 ? '#fb7185' : costDh >= 1.0 ? '#fbbf24' : '#34d399';
    billCtx.fillStyle = '#071222';
    billCtx.fillRect(0, 0, 360, 260);
    billCtx.strokeStyle = col;
    billCtx.lineWidth = 5;
    billCtx.strokeRect(4, 4, 352, 252);

    billCtx.fillStyle = '#94a3b8';
    billCtx.font = 'bold 20px Inter, sans-serif';
    billCtx.textAlign = 'center';
    billCtx.fillText('BILAN ÉNERGÉTIQUE 3AC', 180, 32);

    billCtx.fillStyle = '#f8fafc';
    billCtx.font = 'bold 24px Inter, sans-serif';
    billCtx.fillText(`P = ${pW.toFixed(0)} W  ·  t = ${tMin.toFixed(0)} min`, 180, 74);

    billCtx.fillStyle = '#38bdf8';
    billCtx.font = 'bold 38px JetBrains Mono, monospace';
    billCtx.fillText(`${eWh.toFixed(0)} Wh`, 180, 128);

    billCtx.fillStyle = '#cbd5e1';
    billCtx.font = 'bold 22px Inter, sans-serif';
    billCtx.fillText(`${eKwh.toFixed(3)} kWh  (${((eWh * 3.6) / 1000).toFixed(2)} MJ)`, 180, 168);

    billCtx.fillStyle = col;
    billCtx.font = 'bold 32px JetBrains Mono, monospace';
    billCtx.fillText(`Coût ≈ ${costDh.toFixed(2)} DH`, 180, 224);
    billTex.needsUpdate = true;
  };

  const meterLabel = createDynamicLabel('Compteur · C = 2 Wh/tr', '#38bdf8');
  meterLabel.sprite.position.set(meterX, tableY + 2.62, -0.2);
  meterLabel.sprite.scale.set(2.15, 0.38, 1);
  scene.add(meterLabel.sprite);

  const loadLabel = createDynamicLabel('Charge : 1000 W', '#fb923c');
  loadLabel.sprite.position.set(loadX, tableY + 1.68, 0.25);
  loadLabel.sprite.scale.set(1.9, 0.36, 1);
  scene.add(loadLabel.sprite);

  return {
    scene,
    cameraPos: [0.15, 2.35, 6.9] as [number, number, number],
    targetPos: [0.15, 1.25, -0.2] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>) => {
      const powerW = Math.max(100, Math.min(2500, params.powerW ?? 1000));
      const durationMin = Math.max(5, Math.min(120, params.durationMin ?? 30));
      const cVal = Math.round(params.meterC ?? 0) === 1 ? 4 : 2;

      const eWh = (powerW * durationMin) / 60;
      const eKwh = eWh / 1000;
      const turns = eWh / cVal;
      const costDh = eKwh * 1.1;

      // Disk rotation strictly driven by elapsed (proportional to P / C)
      const revPerSecVisual = (powerW / 1000) * (2 / cVal) * 0.65;
      diskGroup.rotation.y = elapsed * revPerSecVisual * Math.PI * 2;

      // Heater elements glow progressively with powerW
      const powerFrac = (powerW - 100) / 2400;
      tubeMats.forEach((m, idx) => {
        const threshold = idx * 0.3;
        const active = Math.max(0, Math.min(1, (powerFrac - threshold + 0.35) / 0.65));
        m.emissiveIntensity = 0.15 + active * 2.2 + active * 0.15 * Math.sin(elapsed * 6 + idx);
        m.color.setHex(active > 0.45 ? 0xffedd5 : 0xf97316);
      });

      // Current arrows flow proportional to powerW
      const arrowPhase = elapsed * (0.12 + powerFrac * 0.48);
      currentArrows.update(arrowPhase, true, false);

      drawMeterPlate(eKwh, cVal, turns);
      drawBillScreen(powerW, durationMin, eWh, eKwh, costDh);

      meterLabel.setText(`Compteur · C = ${cVal} Wh/tr · ${turns.toFixed(0)} tr`, '#38bdf8');
      loadLabel.setText(`Appareil : ${powerW.toFixed(0)} W`, powerW >= 1800 ? '#fb7185' : '#fb923c');
    },
    dispose: disposeAll,
  };
}
