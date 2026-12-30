import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createWire,
  disposeScene,
} from './sceneHelpers';

const UP_VEC = new THREE.Vector3(0, 1, 0);
const E_CHARGE = 1.602e-19;
const M_ELECTRON = 9.109e-31;
const L_PLATES = 0.08;
const OSC_XM = 0.15;
const G_ACCEL = 9.81;

// ============================================================================
// SHARED HELPERS
// ============================================================================

function createVectorArrow(
  color: number,
  shaftRadius = 0.036,
  headRadius = 0.095,
  headLength = 0.22
): {
  group: THREE.Group;
  material: THREE.MeshStandardMaterial;
  setVector: (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => void;
} {
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    metalness: 0.15,
  });

  const shaftGeo = new THREE.CylinderGeometry(shaftRadius, shaftRadius, 1, 10);
  shaftGeo.translate(0, 0.5, 0);
  const shaft = new THREE.Mesh(shaftGeo, material);
  shaft.castShadow = true;

  const headGeo = new THREE.ConeGeometry(headRadius, headLength, 12);
  headGeo.translate(0, headLength / 2, 0);
  const head = new THREE.Mesh(headGeo, material);
  head.castShadow = true;

  group.add(shaft, head);
  addHiddenArrowGhost(group);

  const tmpDir = new THREE.Vector3();
  const setVector = (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => {
    if (!Number.isFinite(length) || length < 0.05 || dir.lengthSq() < 1e-8) {
      group.visible = false;
      return;
    }
    group.visible = true;
    group.position.copy(origin);
    tmpDir.copy(dir).normalize();
    group.quaternion.setFromUnitVectors(UP_VEC, tmpDir);

    const effHead = Math.min(headLength, length * 0.45);
    const shaftLen = Math.max(0.02, length - effHead);
    shaft.scale.set(1, shaftLen, 1);
    head.scale.set(1, effHead / headLength, 1);
    head.position.set(0, shaftLen, 0);
  };

  return { group, material, setVector };
}

function createPhosphorScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#052e16';
  ctx.fillRect(0, 0, 256, 512);

  const grad = ctx.createRadialGradient(128, 256, 16, 128, 256, 220);
  grad.addColorStop(0, 'rgba(34, 197, 94, 0.25)');
  grad.addColorStop(1, 'rgba(5, 46, 22, 0.05)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 512);

  ctx.strokeStyle = 'rgba(74, 222, 128, 0.42)';
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= 256; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(134, 239, 172, 0.85)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 256);
  ctx.lineTo(256, 256);
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 512);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function evalOscillatorState(k: number, m: number, h: number, t: number) {
  const w0 = Math.sqrt(k / m);
  const gamma = h / (2 * m);
  let x = 0;
  let v = 0;

  if (gamma < w0 - 1e-4) {
    const wp = Math.sqrt(w0 * w0 - gamma * gamma);
    const decay = Math.exp(-gamma * t);
    x = OSC_XM * decay * (Math.cos(wp * t) + (gamma / wp) * Math.sin(wp * t));
    v = -OSC_XM * ((w0 * w0) / wp) * decay * Math.sin(wp * t);
  } else if (Math.abs(gamma - w0) <= 1e-4) {
    const decay = Math.exp(-gamma * t);
    x = OSC_XM * (1 + gamma * t) * decay;
    v = -OSC_XM * gamma * gamma * t * decay;
  } else {
    const s = Math.sqrt(gamma * gamma - w0 * w0);
    const r1 = -gamma + s;
    const r2 = -gamma - s;
    const c1 = (OSC_XM * r2) / (r2 - r1);
    const c2 = (-OSC_XM * r1) / (r2 - r1);
    x = c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
    v = c1 * r1 * Math.exp(r1 * t) + c2 * r2 * Math.exp(r2 * t);
  }

  const Ec = 0.5 * m * v * v;
  const Epe = 0.5 * k * x * x;
  const Em = Ec + Epe;
  return { x, v, Ec, Epe, Em };
}

function buildHelixGeometry(xStart: number, xEnd: number, radius: number, coils: number): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const segs = coils * 14;
  const len = Math.max(0.25, xEnd - xStart);
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const angle = u * coils * Math.PI * 2;
    const x = xStart + u * len;
    const r = u < 0.05 || u > 0.95 ? radius * 0.35 : radius;
    pts.push(new THREE.Vector3(x, Math.sin(angle) * r, Math.cos(angle) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, segs, 0.028, 8, false);
}

// ============================================================================
// MAIN SCENE FACTORY
// ============================================================================

export function createWave5LyceeBScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  // ==========================================================================
  // 1. UNIFORM ELECTRIC CAPACITOR — Plaques parallèles, champ E & faisceau e⁻
  // ==========================================================================
  if (labId === 'uniform-electric-capacitor') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.4, 4.8);
    scene.add(table);

    const tableY = 0.16;
    const axisY = 1.95;
    const plateLen = 2.8; // represents L = 8 cm
    const plateXStart = -1.4;
    const plateXEnd = 1.4;
    const screenX = 3.55;

    // Insulating support pillars for capacitor assembly
    const ceramicMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.35,
      metalness: 0.1,
    });
    const basePlate = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.14, 1.8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.35 })
    );
    basePlate.position.set(0, tableY + 0.07, 0);
    basePlate.receiveShadow = true;
    basePlate.castShadow = true;
    scene.add(basePlate);

    // Upper (+) plate: crimson anodized copper/aluminum
    const posPlateGroup = new THREE.Group();
    const posPlateMesh = new THREE.Mesh(
      new THREE.BoxGeometry(plateLen, 0.09, 1.3),
      new THREE.MeshStandardMaterial({
        color: 0xdc2626,
        metalness: 0.72,
        roughness: 0.28,
        emissive: 0x7f1d1d,
        emissiveIntensity: 0.25,
      })
    );
    posPlateMesh.castShadow = true;
    posPlateMesh.receiveShadow = true;
    posPlateGroup.add(posPlateMesh);

    const posTrim = new THREE.Mesh(
      new THREE.BoxGeometry(plateLen + 0.04, 0.03, 1.34),
      new THREE.MeshStandardMaterial({ color: 0xfca5a5, metalness: 0.85, roughness: 0.2 })
    );
    posTrim.position.y = 0.045;
    posPlateGroup.add(posTrim);
    scene.add(posPlateGroup);

    // Lower (-) plate: cobalt anodized copper/aluminum
    const negPlateGroup = new THREE.Group();
    const negPlateMesh = new THREE.Mesh(
      new THREE.BoxGeometry(plateLen, 0.09, 1.3),
      new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        metalness: 0.72,
        roughness: 0.28,
        emissive: 0x1e3a8a,
        emissiveIntensity: 0.25,
      })
    );
    negPlateMesh.castShadow = true;
    negPlateMesh.receiveShadow = true;
    negPlateGroup.add(negPlateMesh);

    const negTrim = new THREE.Mesh(
      new THREE.BoxGeometry(plateLen + 0.04, 0.03, 1.34),
      new THREE.MeshStandardMaterial({ color: 0x93c5fd, metalness: 0.85, roughness: 0.2 })
    );
    negTrim.position.y = -0.045;
    negPlateGroup.add(negTrim);
    scene.add(negPlateGroup);

    // Telescopic ceramic insulator posts holding the plates
    const pillarGeo = new THREE.CylinderGeometry(0.055, 0.065, 1, 12);
    const posPillarL = new THREE.Mesh(pillarGeo, ceramicMat);
    const posPillarR = new THREE.Mesh(pillarGeo, ceramicMat);
    const negPillarL = new THREE.Mesh(pillarGeo, ceramicMat);
    const negPillarR = new THREE.Mesh(pillarGeo, ceramicMat);
    [posPillarL, posPillarR, negPillarL, negPillarR].forEach((p) => {
      p.castShadow = true;
      scene.add(p);
    });

    // Electron gun assembly on the left
    const gunGroup = new THREE.Group();
    const gunStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.22, axisY - tableY, 16),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.35 })
    );
    gunStand.position.set(-3.1, tableY + (axisY - tableY) / 2, 0);
    gunStand.castShadow = true;
    gunGroup.add(gunStand);

    const gunBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.32, 1.25, 20),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.82, roughness: 0.24 })
    );
    gunBarrel.rotation.z = Math.PI / 2;
    gunBarrel.position.set(-2.95, axisY, 0);
    gunBarrel.castShadow = true;
    gunGroup.add(gunBarrel);

    const gunNozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.18, 0.38, 16),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 })
    );
    gunNozzle.rotation.z = Math.PI / 2;
    gunNozzle.position.set(-2.15, axisY, 0);
    gunNozzle.castShadow = true;
    gunGroup.add(gunNozzle);

    const cathodeGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 14, 14),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.4,
      })
    );
    cathodeGlow.position.set(-1.96, axisY, 0);
    gunGroup.add(cathodeGlow);
    scene.add(gunGroup);

    // High-voltage power supply block & leads
    const psu = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.75, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.5 })
    );
    psu.position.set(-2.9, tableY + 0.375, -1.55);
    psu.castShadow = true;
    psu.receiveShadow = true;
    scene.add(psu);

    const wireRed = createWire(
      [
        [-2.35, tableY + 0.55, -1.35],
        [-1.6, tableY + 1.3, -1.1],
        [-1.1, axisY + 0.75, -0.65],
      ],
      0xef4444
    );
    const wireBlue = createWire(
      [
        [-2.35, tableY + 0.32, -1.35],
        [-1.5, tableY + 0.55, -1.05],
        [-1.1, axisY - 0.75, -0.65],
      ],
      0x3b82f6
    );
    scene.add(wireRed, wireBlue);

    // Phosphor screen on the right
    const phosphorTex = createPhosphorScreenTexture();
    textures.push(phosphorTex);

    const screenFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 2.75, 1.85),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.35 })
    );
    screenFrame.position.set(screenX + 0.06, axisY, 0);
    screenFrame.castShadow = true;
    scene.add(screenFrame);

    const screenStand = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, axisY - 1.35 - tableY + 0.1, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 })
    );
    screenStand.position.set(screenX + 0.06, tableY + (axisY - 1.35 - tableY) / 2, 0);
    screenStand.castShadow = true;
    scene.add(screenStand);

    const screenFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.68, 2.58),
      new THREE.MeshStandardMaterial({
        map: phosphorTex,
        emissive: 0x14532d,
        emissiveIntensity: 0.55,
        roughness: 0.25,
      })
    );
    screenFace.rotation.y = -Math.PI / 2;
    screenFace.position.set(screenX - 0.015, axisY, 0);
    scene.add(screenFace);

    // Target zone band on screen in real mode
    const targetBandMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.45,
    });
    const targetBand = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 1.55), targetBandMat);
    targetBand.visible = isReal;
    scene.add(targetBand);

    // Impact glow spot on phosphor screen
    const impactSpot = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 16, 16),
      new THREE.MeshStandardMaterial({
        color: 0x4ade80,
        emissive: 0x22c55e,
        emissiveIntensity: 1.8,
      })
    );
    scene.add(impactSpot);

    // Uniform vertical electric field E arrows (pointing down from + to -)
    const eArrows: { arrow: ReturnType<typeof createVectorArrow>; x: number; z: number }[] = [];
    for (const x of [-1.05, -0.35, 0.35, 1.05]) {
      for (const z of [-0.36, 0.36]) {
        const arrow = createVectorArrow(0x38bdf8, 0.02, 0.058, 0.14);
        scene.add(arrow.group);
        eArrows.push({ arrow, x, z });
      }
    }

    // Dynamic electron beam tube + animated electron beads
    const beamMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.5,
      roughness: 0.15,
    });
    let beamMesh: THREE.Mesh | null = null;
    let beamCurve: THREE.CatmullRomCurve3 | null = null;
    let lastBeamKey = '';

    const beadCount = 6;
    const beadGeo = new THREE.SphereGeometry(0.055, 12, 12);
    const beadMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0x38bdf8,
      emissiveIntensity: 2.0,
    });
    const beads: THREE.Mesh[] = [];
    for (let i = 0; i < beadCount; i++) {
      const b = new THREE.Mesh(beadGeo, beadMat);
      scene.add(b);
      beads.push(b);
    }

    // Crisp labels (scale.x >= 1.1)
    const lblPos = createDynamicLabel('+ Armature (+U)', '#f87171');
    lblPos.sprite.scale.set(1.65, 0.34, 1);
    const lblNeg = createDynamicLabel('− Armature (0 V)', '#60a5fa');
    lblNeg.sprite.scale.set(1.65, 0.34, 1);
    const lblField = createDynamicLabel('E = 8.00 kV/m', '#38bdf8');
    lblField.sprite.scale.set(1.75, 0.36, 1);
    lblField.sprite.position.set(0, 3.65, 0);
    const lblYs = createDynamicLabel('y_S = 0.72 cm', '#34d399');
    lblYs.sprite.scale.set(1.75, 0.36, 1);
    scene.add(lblPos.sprite, lblNeg.sprite, lblField.sprite, lblYs.sprite);

    const downDir = new THREE.Vector3(0, -1, 0);
    let animPhase = 0;

    return {
      scene,
      cameraPos: [0.3, 2.75, 7.2] as [number, number, number],
      targetPos: [0.25, 1.85, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const U = Math.max(100, params.voltage ?? 400);
        const dCm = Math.max(2, params.plateDist ?? 5);
        const v0Scale = Math.max(1, params.v0 ?? 2.5);

        const dSI = dCm / 100;
        const v0SI = v0Scale * 1e7;
        const E = U / dSI;
        const coeff = (E_CHARGE * E) / (2 * M_ELECTRON * v0SI * v0SI);
        const yS_cm = coeff * L_PLATES * L_PLATES * 100;
        const halfD_cm = dCm / 2;
        const hitsPlate = yS_cm >= halfD_cm;

        // Visual plate half-separation in world units (0.50 to 1.25)
        const halfGapVis = 0.42 + ((dCm - 2) / 8) * 0.83;
        const cmToWorld = halfGapVis / halfD_cm;

        const posY = axisY + halfGapVis;
        const negY = axisY - halfGapVis;
        posPlateGroup.position.set(0, posY, 0);
        negPlateGroup.position.set(0, negY, 0);

        // Update ceramic pillars
        const negH = Math.max(0.15, negY - 0.04 - (tableY + 0.14));
        negPillarL.scale.set(1, negH, 1);
        negPillarR.scale.set(1, negH, 1);
        negPillarL.position.set(-1.1, tableY + 0.14 + negH / 2, -0.52);
        negPillarR.position.set(1.1, tableY + 0.14 + negH / 2, -0.52);

        const posH = Math.max(0.3, posY - 0.04 - (tableY + 0.14));
        posPillarL.scale.set(1, posH, 1);
        posPillarR.scale.set(1, posH, 1);
        posPillarL.position.set(-1.1, tableY + 0.14 + posH / 2, 0.52);
        posPillarR.position.set(1.1, tableY + 0.14 + posH / 2, 0.52);

        // Update uniform E arrows
        const arrowLen = Math.max(0.28, halfGapVis * 1.62);
        const eStartY = posY - 0.08 - (halfGapVis * 2 - 0.16 - arrowLen) / 2;
        eArrows.forEach(({ arrow, x, z }) => {
          arrow.setVector(new THREE.Vector3(x, eStartY, z), downDir, arrowLen);
          arrow.material.emissiveIntensity = 0.25 + Math.min(1.0, E / 35000) * 0.75;
        });

        // Rebuild parabolic electron beam when parameters change
        const beamKey = `${U}_${dCm}_${v0Scale}`;
        if (beamKey !== lastBeamKey) {
          lastBeamKey = beamKey;
          const pts: THREE.Vector3[] = [];
          pts.push(new THREE.Vector3(-1.95, axisY, 0));
          pts.push(new THREE.Vector3(plateXStart, axisY, 0));

          let hitX = plateXEnd;
          let hitY = axisY;
          let slopeVis = 0;

          for (let i = 1; i <= 24; i++) {
            const u = i / 24;
            const xM = u * L_PLATES;
            const yCm = coeff * xM * xM * 100;
            const xVis = plateXStart + u * plateLen;
            if (yCm >= halfD_cm) {
              hitX = xVis;
              hitY = posY - 0.05;
              pts.push(new THREE.Vector3(hitX, hitY, 0));
              break;
            }
            hitX = xVis;
            hitY = axisY + yCm * cmToWorld;
            pts.push(new THREE.Vector3(hitX, hitY, 0));
          }

          if (!hitsPlate) {
            // Tangent slope at exit x = L: dy/dx = 2 * coeff * L (dimensionless)
            const dyDxPhys = 2 * coeff * L_PLATES;
            slopeVis = (dyDxPhys * (L_PLATES * 100) * cmToWorld) / plateLen;
            const dxScreen = screenX - plateXEnd;
            const yScreen = Math.min(axisY + 1.2, hitY + slopeVis * dxScreen);
            pts.push(new THREE.Vector3(screenX - 0.02, yScreen, 0));
          }

          beamCurve = new THREE.CatmullRomCurve3(pts);
          if (beamMesh) {
            scene.remove(beamMesh);
            beamMesh.geometry.dispose();
          }
          beamMesh = new THREE.Mesh(new THREE.TubeGeometry(beamCurve, 44, 0.03, 8, false), beamMat);
          scene.add(beamMesh);
        }

        // Animate electron beads along beam
        if (playing) {
          animPhase = (animPhase + dt * (0.45 + v0Scale * 0.14)) % 1;
        }
        if (beamCurve) {
          for (let i = 0; i < beadCount; i++) {
            const u = (animPhase + i / beadCount) % 1;
            beamCurve.getPointAt(u, beads[i].position);
          }
          const endPt = beamCurve.getPointAt(1);
          impactSpot.position.copy(endPt);
          impactSpot.visible = !hitsPlate;
          const pulse = 1 + 0.18 * Math.sin(elapsed * 7);
          impactSpot.scale.setScalar(pulse);
        }

        // Real mode calibration window on screen
        if (isReal) {
          const inGoal = !hitsPlate && yS_cm >= 1.4 && yS_cm <= 1.8;
          targetBandMat.color.setHex(inGoal ? 0x22c55e : 0xf59e0b);
          targetBandMat.emissive.setHex(inGoal ? 0x16a34a : 0xd97706);
          const yMidVis = axisY + 1.6 * cmToWorld;
          const slopeMid = (2 * (1.6 / (L_PLATES * 100)) * cmToWorld) / plateLen;
          const screenTargetY = Math.min(axisY + 1.05, yMidVis + slopeMid * (screenX - plateXEnd));
          targetBand.position.set(screenX - 0.03, screenTargetY, 0);
        }

        lblPos.sprite.position.set(0, posY + 0.34, 0);
        lblNeg.sprite.position.set(0, negY - 0.34, 0);
        lblField.setText(`E = ${(E / 1000).toFixed(2)} kV/m · U = ${U} V`, '#38bdf8');
        lblYs.sprite.position.set(screenX - 0.3, axisY + 1.55, 0);
        lblYs.setText(
          hitsPlate ? 'IMPACT PLAQUE (+)' : `y_S = ${yS_cm.toFixed(2)} cm`,
          hitsPlate ? '#fbbf24' : '#34d399'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. OSCILLATION ENERGY DIAGRAM — Ressort sur rail + 3 colonnes Ec, Epe, Em
  // ==========================================================================
  if (labId === 'oscillation-energy-diagram') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.4, 5.0);
    scene.add(table);

    const tableY = 0.16;
    const trackZ = 0.95;
    const trackY = tableY + 0.38;

    // Brushed aluminum horizontal air-track rail
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.22, 0.56),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.26 })
    );
    rail.position.set(0, tableY + 0.27, trackZ);
    rail.castShadow = true;
    rail.receiveShadow = true;
    scene.add(rail);

    // Rail support feet
    const footMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 });
    [-2.8, 2.8].forEach((x) => {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.72), footMat);
      foot.position.set(x, tableY + 0.09, trackZ);
      foot.castShadow = true;
      scene.add(foot);
    });

    // Left fixed anchor wall
    const wallX = -3.15;
    const anchorWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 1.15, 0.78),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.4 })
    );
    anchorWall.position.set(wallX, trackY + 0.45, trackZ);
    anchorWall.castShadow = true;
    scene.add(anchorWall);

    // Center equilibrium marker x = 0
    const eqLine = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.04, 0.62),
      new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.9 })
    );
    eqLine.position.set(0.2, trackY + 0.02, trackZ);
    scene.add(eqLine);

    // Glider cart
    const gliderGroup = new THREE.Group();
    const gliderBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 0.52, 0.66),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.65, roughness: 0.28 })
    );
    gliderBody.castShadow = true;
    gliderBody.receiveShadow = true;
    gliderGroup.add(gliderBody);

    const gliderCap = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.1, 0.54),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.75, roughness: 0.22 })
    );
    gliderCap.position.y = 0.31;
    gliderGroup.add(gliderCap);
    scene.add(gliderGroup);

    // Dynamic helical 3D spring mesh
    const springMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.88,
      roughness: 0.2,
    });
    const springMesh = new THREE.Mesh(buildHelixGeometry(wallX + 0.12, -0.23, 0.16, 12), springMat);
    springMesh.position.set(0, trackY + 0.32, trackZ);
    springMesh.castShadow = true;
    scene.add(springMesh);

    // Viscous fluid damper indicator on the right end
    const damperMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.45,
    });
    const damperHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.0, 16), damperMat);
    damperHousing.rotation.z = Math.PI / 2;
    damperHousing.position.set(2.65, trackY + 0.32, trackZ);
    scene.add(damperHousing);

    // 3D Live Energy Bar Pedestal behind the rail (z = -0.95)
    const barZ = -0.95;
    const barBaseY = tableY + 0.24;
    const maxBarHeight = 2.45;

    const pedestal = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.24, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.45 })
    );
    pedestal.position.set(0, tableY + 0.12, barZ);
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const makeEnergyColumn = (x: number, color: number) => {
      const geo = new THREE.BoxGeometry(0.72, 1, 0.72);
      geo.translate(0, 0.5, 0);
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.55,
        roughness: 0.22,
        metalness: 0.25,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, barBaseY, barZ);
      mesh.castShadow = true;
      scene.add(mesh);
      return mesh;
    };

    const barEc = makeEnergyColumn(-1.35, 0x38bdf8); // Cyan
    const barEpe = makeEnergyColumn(0, 0xf59e0b); // Amber
    const barEm = makeEnergyColumn(1.35, 0x34d399); // Emerald

    // Translucent reference wireframe/ghost for Em0 above Em bar (shows dissipated energy)
    const ghostGeo = new THREE.BoxGeometry(0.76, maxBarHeight, 0.76);
    ghostGeo.translate(0, maxBarHeight / 2, 0);
    const ghostEm0 = new THREE.Mesh(
      ghostGeo,
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0.14,
        roughness: 0.3,
      })
    );
    ghostEm0.position.set(1.35, barBaseY, barZ);
    scene.add(ghostEm0);

    // Crisp labels (scale.x >= 1.1)
    const lblEc = createDynamicLabel('Ec = 0.00 J', '#38bdf8');
    lblEc.sprite.scale.set(1.45, 0.32, 1);
    const lblEpe = createDynamicLabel('Epe = 0.45 J', '#fbbf24');
    lblEpe.sprite.scale.set(1.45, 0.32, 1);
    const lblEm = createDynamicLabel('Em = 0.45 J', '#34d399');
    lblEm.sprite.scale.set(1.45, 0.32, 1);
    const lblMain = createDynamicLabel('Em0 = 0.450 J · T0 = 0.63 s', '#e2e8f0');
    lblMain.sprite.scale.set(2.35, 0.38, 1);
    lblMain.sprite.position.set(0, 3.65, barZ);
    scene.add(lblEc.sprite, lblEpe.sprite, lblEm.sprite, lblMain.sprite);

    let simT = 0;

    return {
      scene,
      cameraPos: [0.2, 2.9, 7.2] as [number, number, number],
      targetPos: [0, 1.45, 0] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const k = Math.max(10, params.k ?? 40);
        const m = Math.max(0.1, params.mass ?? 0.4);
        const h = Math.max(0, params.damping ?? 0.15);

        if (playing) {
          simT = (simT + dt) % 4.0;
        }
        const st = evalOscillatorState(k, m, h, simT);
        const Em0 = 0.5 * k * OSC_XM * OSC_XM;
        const T0 = 2 * Math.PI * Math.sqrt(m / k);

        // Map physical displacement x in [-0.15, +0.15] m to world offset around x = 0.2
        const xVis = 0.2 + (st.x / OSC_XM) * 1.45;
        const massScale = 0.8 + (m / 1.0) * 0.42;
        gliderGroup.scale.set(massScale, 0.85 + m * 0.25, 0.9 + m * 0.18);
        gliderGroup.position.set(xVis, trackY + 0.27 * (0.85 + m * 0.25), trackZ);

        // Stretch spring smoothly without rebuilding geometry every frame
        const baseLen = -0.23 - (wallX + 0.12);
        const curLen = Math.max(0.35, xVis - 0.43 * massScale - (wallX + 0.12));
        springMesh.scale.set(curLen / baseLen, 1, 1);
        springMesh.position.x = (wallX + 0.12) * (1 - curLen / baseLen);

        damperHousing.visible = h > 0.01;
        damperMat.opacity = 0.22 + (h / 0.8) * 0.55;

        // Animate 3D energy bar columns
        const hEc = Math.max(0.04, (st.Ec / Em0) * maxBarHeight);
        const hEpe = Math.max(0.04, (st.Epe / Em0) * maxBarHeight);
        const hEm = Math.max(0.04, (st.Em / Em0) * maxBarHeight);

        barEc.scale.y = hEc;
        barEpe.scale.y = hEpe;
        barEm.scale.y = hEm;

        lblEc.sprite.position.set(-1.35, barBaseY + hEc + 0.3, barZ);
        lblEpe.sprite.position.set(0, barBaseY + hEpe + 0.3, barZ);
        lblEm.sprite.position.set(1.35, barBaseY + hEm + 0.3, barZ);

        lblEc.setText(`Ec ${st.Ec.toFixed(2)} J`, '#38bdf8');
        lblEpe.setText(`Epe ${st.Epe.toFixed(2)} J`, '#fbbf24');
        lblEm.setText(`Em ${st.Em.toFixed(2)} J`, '#34d399');

        const inGoal = isReal && h <= 0.01 && Em0 >= 0.65 && Em0 <= 0.75 && T0 >= 0.45 && T0 <= 0.55;
        lblMain.setText(
          inGoal
            ? `ACCORDE ! Em0 = ${Em0.toFixed(3)} J · T0 = ${T0.toFixed(2)} s`
            : `Em0 = ${Em0.toFixed(3)} J · T0 = ${T0.toFixed(2)} s · h = ${h.toFixed(2)}`,
          inGoal ? '#4ade80' : '#e2e8f0'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. SPONTANEOUS EVOLUTION Qr vs K — Double réacteur & balance chimique
  // ==========================================================================
  if (labId === 'spontaneous-evolution-qr') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.0, 4.8);
    scene.add(table);

    const tableY = 0.16;

    // Central balance fulcrum & tilting beam
    const fulcrum = new THREE.Mesh(
      new THREE.ConeGeometry(0.45, 0.9, 4),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.75, roughness: 0.3 })
    );
    fulcrum.rotation.y = Math.PI / 4;
    fulcrum.position.set(0, tableY + 0.45, 0);
    fulcrum.castShadow = true;
    scene.add(fulcrum);

    const beamGroup = new THREE.Group();
    beamGroup.position.set(0, tableY + 0.92, 0);
    scene.add(beamGroup);

    const beamBar = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.14, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.24 })
    );
    beamBar.castShadow = true;
    beamGroup.add(beamBar);

    const panMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.32 });
    const leftPan = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.88, 0.12, 24), panMat);
    leftPan.position.set(-2.1, 0.12, 0);
    leftPan.castShadow = true;
    leftPan.receiveShadow = true;

    const rightPan = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.88, 0.12, 24), panMat);
    rightPan.position.set(2.1, 0.12, 0);
    rightPan.castShadow = true;
    rightPan.receiveShadow = true;
    beamGroup.add(leftPan, rightPan);

    // Borosilicate glass reaction vessels (Left = Reactants, Right = Products)
    const glassMat = createGlassMaterial();
    const vesselGeo = new THREE.CylinderGeometry(0.72, 0.72, 2.0, 28, 1, true);
    const rimGeo = new THREE.TorusGeometry(0.72, 0.035, 10, 28);

    const leftVessel = new THREE.Mesh(vesselGeo, glassMat);
    leftVessel.position.set(-2.1, 1.18, 0);
    const leftRim = new THREE.Mesh(rimGeo, glassMat);
    leftRim.rotation.x = Math.PI / 2;
    leftRim.position.set(-2.1, 2.18, 0);

    const rightVessel = new THREE.Mesh(vesselGeo, glassMat);
    rightVessel.position.set(2.1, 1.18, 0);
    const rightRim = new THREE.Mesh(rimGeo, glassMat);
    rightRim.rotation.x = Math.PI / 2;
    rightRim.position.set(2.1, 2.18, 0);
    beamGroup.add(leftVessel, leftRim, rightVessel, rightRim);

    // Liquid columns inside vessels
    const liqGeo = new THREE.CylinderGeometry(0.67, 0.67, 1, 24);
    liqGeo.translate(0, 0.5, 0);
    const reactMat = createLiquidMaterial(0x0284c7, 0.82);
    const prodMat = createLiquidMaterial(0x10b981, 0.82);

    const reactLiquid = new THREE.Mesh(liqGeo, reactMat);
    reactLiquid.position.set(-2.1, 0.2, 0);
    const prodLiquid = new THREE.Mesh(liqGeo, prodMat);
    prodLiquid.position.set(2.1, 0.2, 0);
    beamGroup.add(reactLiquid, prodLiquid);

    // Overhead glass reaction bridge tube + flowing glowing reaction particles
    const bridgeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.1, 2.85, 0),
      new THREE.Vector3(-1.1, 3.35, 0),
      new THREE.Vector3(1.1, 3.35, 0),
      new THREE.Vector3(2.1, 2.85, 0),
    ]);
    const bridgeMesh = new THREE.Mesh(new THREE.TubeGeometry(bridgeCurve, 32, 0.08, 12, false), glassMat);
    scene.add(bridgeMesh);

    const flowCount = 8;
    const flowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.6,
    });
    const flowSpheres: THREE.Mesh[] = [];
    const flowGeo = new THREE.SphereGeometry(0.068, 12, 12);
    for (let i = 0; i < flowCount; i++) {
      const s = new THREE.Mesh(flowGeo, flowMat);
      scene.add(s);
      flowSpheres.push(s);
    }

    // Prominent glowing 3D direction arrow above the bridge
    const dirArrow = createVectorArrow(0x38bdf8, 0.06, 0.16, 0.36);
    scene.add(dirArrow.group);
    const eqArrowR = createVectorArrow(0x34d399, 0.045, 0.12, 0.26);
    const eqArrowL = createVectorArrow(0x34d399, 0.045, 0.12, 0.26);
    scene.add(eqArrowR.group, eqArrowL.group);

    // Crisp labels (scale.x >= 1.1)
    const lblReact = createDynamicLabel('Réactifs (A, B)', '#38bdf8');
    lblReact.sprite.scale.set(1.7, 0.35, 1);
    lblReact.sprite.position.set(-2.1, 0.65, 1.15);

    const lblProd = createDynamicLabel('Produits (C, D)', '#34d399');
    lblProd.sprite.scale.set(1.7, 0.35, 1);
    lblProd.sprite.position.set(2.1, 0.65, 1.15);

    const lblSens = createDynamicLabel('Sens direct (Qr,i < K)', '#38bdf8');
    lblSens.sprite.scale.set(2.35, 0.4, 1);
    lblSens.sprite.position.set(0, 4.15, 0);

    const lblQr = createDynamicLabel('Qr(t) = 0.40 → K = 2.5', '#fbbf24');
    lblQr.sprite.scale.set(2.25, 0.38, 1);
    lblQr.sprite.position.set(0, 2.25, 0.8);

    scene.add(lblReact.sprite, lblProd.sprite, lblSens.sprite, lblQr.sprite);

    let simT = 0;
    const rightVec = new THREE.Vector3(1, 0, 0);
    const leftVec = new THREE.Vector3(-1, 0, 0);

    return {
      scene,
      cameraPos: [0, 2.8, 7.2] as [number, number, number],
      targetPos: [0, 1.9, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const qri = Math.max(0.1, params.qri ?? 0.4);
        const kEq = Math.max(0.5, params.kEq ?? 2.5);
        const tau = 2.0;

        if (playing) {
          simT = (simT + dt) % 10.0;
        }

        const qrNow = kEq + (qri - kEq) * Math.exp(-simT / tau);
        const isEq = Math.abs(qri - kEq) <= Math.max(0.08, 0.03 * kEq);
        const isDirect = !isEq && qri < kEq;

        // Liquid heights reflect reactant vs product ratio
        const prodFrac = qrNow / (1 + qrNow);
        const reactFrac = 1 - prodFrac;
        reactLiquid.scale.y = Math.max(0.18, reactFrac * 1.75);
        prodLiquid.scale.y = Math.max(0.18, prodFrac * 1.75);

        // Balance beam tilts according to ln(Qr(t) / K) and levels at equilibrium
        const logRatio = Math.log(Math.max(0.05, qrNow / kEq));
        const targetTilt = Math.max(-0.22, Math.min(0.22, -logRatio * 0.095));
        beamGroup.rotation.z = targetTilt;

        // Direction arrows & flowing particles
        if (isEq) {
          dirArrow.group.visible = false;
          eqArrowR.setVector(new THREE.Vector3(-0.65, 3.68, 0), rightVec, 1.3);
          eqArrowL.setVector(new THREE.Vector3(0.65, 3.5, 0), leftVec, 1.3);
          flowMat.color.setHex(0x34d399);
          flowMat.emissive.setHex(0x10b981);
        } else if (isDirect) {
          eqArrowR.group.visible = false;
          eqArrowL.group.visible = false;
          dirArrow.material.color.setHex(0x38bdf8);
          dirArrow.material.emissive.setHex(0x0ea5e9);
          dirArrow.setVector(new THREE.Vector3(-0.85, 3.62, 0), rightVec, 1.7);
          flowMat.color.setHex(0x38bdf8);
          flowMat.emissive.setHex(0x0ea5e9);
        } else {
          eqArrowR.group.visible = false;
          eqArrowL.group.visible = false;
          dirArrow.material.color.setHex(0xf43f5e);
          dirArrow.material.emissive.setHex(0xe11d48);
          dirArrow.setVector(new THREE.Vector3(0.85, 3.62, 0), leftVec, 1.7);
          flowMat.color.setHex(0xf43f5e);
          flowMat.emissive.setHex(0xe11d48);
        }

        for (let i = 0; i < flowCount; i++) {
          let u: number;
          if (isEq) {
            const half = i % 2 === 0 ? 1 : -1;
            u = ((elapsed * 0.25 * half + i / flowCount) % 1 + 1) % 1;
          } else if (isDirect) {
            u = (elapsed * 0.38 + i / flowCount) % 1;
          } else {
            u = ((1 - ((elapsed * 0.38 + i / flowCount) % 1)) + 1) % 1;
          }
          bridgeCurve.getPointAt(u, flowSpheres[i].position);
        }

        const inGoal = isReal && Math.abs(kEq - 4.0) <= 0.05 && Math.abs(qri - kEq) <= 0.11;
        lblSens.setText(
          inGoal
            ? 'EQUILIBRE REACTEUR OK (K = 4.0)'
            : isEq
            ? 'EQUILIBRE DYNAMIQUE (Qr,i = K)'
            : isDirect
            ? 'SENS DIRECT (1) · Qr,i < K'
            : 'SENS INVERSE (2) · Qr,i > K',
          inGoal || isEq ? '#4ade80' : isDirect ? '#38bdf8' : '#fb7185'
        );
        lblQr.setText(`Qr(t) = ${qrNow.toFixed(2)}  →  K = ${kEq.toFixed(1)}`, '#fbbf24');
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. NEWTON'S SECOND LAW CART — Plan incliné, photogates & vecteurs forces
  // ==========================================================================
  const scene = createBaseLabScene();
  // Translucent bench: at the bottom of the rail the weight vector P goes through it
  const table = createLabTable(9.6, 4.8, 0.4);
  scene.add(table);

  const tableY = 0.16;
  const pivotX = 3.2;
  const pivotY = tableY + 0.26;
  const railLength = 6.2;

  // Hinge block at bottom-right of incline
  const hingeBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.28, 0.9),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.32 })
  );
  hingeBase.position.set(pivotX, tableY + 0.14, 0);
  hingeBase.castShadow = true;
  scene.add(hingeBase);

  // Telescopic elevation jack under the left end of the rail
  const jackMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.28 });
  const jackGeo = new THREE.CylinderGeometry(0.11, 0.13, 1, 14);
  jackGeo.translate(0, 0.5, 0);
  const jackPillar = new THREE.Mesh(jackGeo, jackMat);
  jackPillar.castShadow = true;
  scene.add(jackPillar);

  // Pivoting inclined rail group (local -X goes UP the incline, +X goes DOWN toward pivot)
  const inclineGroup = new THREE.Group();
  inclineGroup.position.set(pivotX, pivotY, 0);
  scene.add(inclineGroup);

  const railMesh = new THREE.Mesh(
    new THREE.BoxGeometry(railLength, 0.18, 0.68),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.25 })
  );
  railMesh.position.set(-railLength / 2, 0, 0);
  railMesh.castShadow = true;
  railMesh.receiveShadow = true;
  inclineGroup.add(railMesh);

  // End bumper at bottom of rail
  const bumper = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.38, 0.68),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.5, metalness: 0.2 })
  );
  bumper.position.set(-0.08, 0.2, 0);
  bumper.castShadow = true;
  inclineGroup.add(bumper);

  // Two optical photogate arches along the rail
  const makePhotogate = (localX: number) => {
    const g = new THREE.Group();
    g.position.set(localX, 0.09, 0);
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.35 });
    const postL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.88, 0.1), frameMat);
    postL.position.set(0, 0.44, 0.42);
    postL.castShadow = true;
    const postR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.88, 0.1), frameMat);
    postR.position.set(0, 0.44, -0.42);
    postR.castShadow = true;
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.94), frameMat);
    topBar.position.set(0, 0.88, 0);
    topBar.castShadow = true;

    const ledMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 1.2,
    });
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), ledMat);
    led.position.set(0, 0.96, 0);

    g.add(postL, postR, topBar, led);
    inclineGroup.add(g);
    return { ledMat, localX };
  };

  const gate1 = makePhotogate(-4.1);
  const gate2 = makePhotogate(-1.8);

  // Sliding metallic glider cart on the rail
  const cartGroup = new THREE.Group();
  const cartBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.42, 0.56),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.68, roughness: 0.25 })
  );
  cartBody.castShadow = true;
  cartBody.receiveShadow = true;
  cartGroup.add(cartBody);

  const cartStripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.88, 0.08, 0.58),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35 })
  );
  cartStripe.position.y = 0.12;
  cartGroup.add(cartStripe);
  inclineGroup.add(cartGroup);

  // Live 3D Force & Acceleration Vectors in world space
  const vecP = createVectorArrow(0xf59e0b, 0.032, 0.085, 0.2); // Weight P (amber)
  const vecRn = createVectorArrow(0x34d399, 0.032, 0.085, 0.2); // Normal Rn (emerald)
  const vecF = createVectorArrow(0xf43f5e, 0.03, 0.08, 0.18); // Friction f (rose)
  const vecA = createVectorArrow(0x38bdf8, 0.034, 0.09, 0.22); // Acceleration a (cyan)
  scene.add(vecP.group, vecRn.group, vecF.group, vecA.group);

  // Crisp labels (scale.x >= 1.1)
  const lblMain = createDynamicLabel('a = 2.76 m/s² · α = 20°', '#38bdf8');
  lblMain.sprite.scale.set(2.35, 0.4, 1);
  lblMain.sprite.position.set(1.9, 4.9, 0);

  const lblP = createDynamicLabel('P', '#fbbf24');
  lblP.sprite.scale.set(1.15, 0.3, 1);
  const lblRn = createDynamicLabel('R_N', '#34d399');
  lblRn.sprite.scale.set(1.2, 0.3, 1);
  const lblF = createDynamicLabel('f', '#fb7185');
  lblF.sprite.scale.set(1.15, 0.3, 1);
  const lblA = createDynamicLabel('a', '#38bdf8');
  lblA.sprite.scale.set(1.15, 0.3, 1);

  scene.add(lblMain.sprite, lblP.sprite, lblRn.sprite, lblF.sprite, lblA.sprite);

  let slideT = 0;
  const cartWorldPos = new THREE.Vector3();
  const downVert = new THREE.Vector3(0, -1, 0);
  const normalDir = new THREE.Vector3();
  const slopeDownDir = new THREE.Vector3();
  const slopeUpDir = new THREE.Vector3();

  return {
    scene,
    cameraPos: [0.2, 3.6, 9.3] as [number, number, number],
    targetPos: [0.1, 2.4, 0] as [number, number, number],
    update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
      const alphaDeg = Math.max(5, params.angle ?? 20);
      const m = Math.max(0.2, params.mass ?? 0.5);
      const f = Math.max(0, params.friction ?? 0.3);

      const alphaRad = (alphaDeg * Math.PI) / 180;
      const P = m * G_ACCEL;
      const Rn = P * Math.cos(alphaRad);
      const aRaw = G_ACCEL * Math.sin(alphaRad) - f / m;
      const isStuck = aRaw <= 0;
      const a = isStuck ? 0 : aRaw;

      // Tilt rail upward to the left (rotation.z = -alphaRad lifts -X end)
      inclineGroup.rotation.z = -alphaRad;

      // Position telescopic support jack under left end of rail
      const jackLocalX = -railLength + 0.55;
      const jackWorldX = pivotX + jackLocalX * Math.cos(alphaRad);
      const jackTopY = pivotY - jackLocalX * Math.sin(alphaRad) - 0.09;
      jackPillar.position.set(jackWorldX, tableY, 0);
      jackPillar.scale.y = Math.max(0.12, jackTopY - tableY);

      // Update cart slide position along the rail
      const startLocalX = -railLength + 0.65;
      const maxSlideDist = railLength - 1.25;
      if (playing && !isStuck) {
        slideT += dt;
        if (0.5 * a * slideT * slideT > maxSlideDist) {
          slideT = 0;
        }
      } else if (isStuck) {
        slideT = 0;
      }

      const curLocalX = startLocalX + Math.min(maxSlideDist, 0.5 * a * slideT * slideT);
      const mScale = 0.8 + (m / 2.0) * 0.4;
      cartGroup.scale.set(mScale, 0.85 + m * 0.16, 0.9 + m * 0.12);
      cartGroup.position.set(curLocalX, 0.09 + 0.21 * (0.85 + m * 0.16), 0);

      // Photogate LED triggers when cart passes through
      [gate1, gate2].forEach((g) => {
        const triggered = Math.abs(curLocalX - g.localX) < 0.45;
        g.ledMat.color.setHex(triggered ? 0x22c55e : 0xf43f5e);
        g.ledMat.emissive.setHex(triggered ? 0x16a34a : 0xe11d48);
      });

      // Compute world-space cart center & update 3D vectors
      cartGroup.updateWorldMatrix(true, false);
      cartGroup.getWorldPosition(cartWorldPos);
      // Drawn in front of the cart, the rail and the photogate posts, never inside them
      cartWorldPos.z = 0.52;

      normalDir.set(Math.sin(alphaRad), Math.cos(alphaRad), 0).normalize();
      slopeDownDir.set(Math.cos(alphaRad), -Math.sin(alphaRad), 0).normalize();
      slopeUpDir.copy(slopeDownDir).negate();

      const forceScale = 0.11; // up to 20 N: P and R_N keep their true ratio and stay in view
      const lenP = Math.min(2.1, Math.max(0.55, P * forceScale));
      const lenRn = lenP * Math.cos(alphaRad);
      const lenF = f > 0.02 ? Math.min(1.6, Math.max(0.35, f * 0.65)) : 0;
      const lenA = a > 0.02 ? Math.min(1.85, Math.max(0.4, a * 0.3)) : 0;

      vecP.setVector(cartWorldPos, downVert, lenP);
      vecRn.setVector(cartWorldPos, normalDir, lenRn);
      vecF.setVector(cartWorldPos, slopeUpDir, lenF);
      vecA.setVector(
        new THREE.Vector3().copy(cartWorldPos).addScaledVector(normalDir, 0.35),
        slopeDownDir,
        lenA
      );

      // Position vector labels cleanly near arrow tips
      lblP.sprite.position.copy(cartWorldPos).addScaledVector(downVert, lenP + 0.22);
      lblRn.sprite.position.copy(cartWorldPos).addScaledVector(normalDir, lenRn + 0.24);
      lblF.sprite.visible = lenF > 0;
      lblF.sprite.position.copy(cartWorldPos).addScaledVector(slopeUpDir, lenF + 0.25);
      lblA.sprite.visible = lenA > 0;
      lblA.sprite.position
        .copy(cartWorldPos)
        .addScaledVector(normalDir, 0.35)
        .addScaledVector(slopeDownDir, lenA + 0.26);

      const inGoal =
        isReal && Math.abs(alphaDeg - 30) <= 0.5 && Math.abs(m - 1.0) <= 0.05 && a >= 3.3 && a <= 3.6;

      lblMain.setText(
        inGoal
          ? `FREINAGE OK ! a = ${a.toFixed(2)} m/s²`
          : isStuck
          ? `IMMOBILE (a = 0) · f ≥ mg·sin(${alphaDeg}°)`
          : `a = ${a.toFixed(2)} m/s² · R_N = ${Rn.toFixed(2)} N · α = ${alphaDeg}°`,
        inGoal ? '#4ade80' : isStuck ? '#fb7185' : '#38bdf8'
      );
    },
    dispose: () => {
      textures.forEach((t) => t.dispose());
      disposeScene(scene);
    },
  };
}
