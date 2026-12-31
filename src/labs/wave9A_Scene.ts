import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createMultimeter,
  createRealisticGenerator,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createLabWoodTexture,
  createSoftContactShadow,
} from './realisticShaders';
import {
  computeConductivityBench,
  computeDissolution,
  computeMixtureState,
  computeThreePhysicalStates,
  computeTwoForcesEquilibrium,
} from './wave9A_Labs';

/** Deterministic triangle wave in [0, 1] for pause-freezable gas/particle motion */
function triWave(u: number): number {
  const m = ((u % 2) + 2) % 2;
  return m <= 1 ? m : 2 - m;
}

function createBench(
  width: number,
  depth: number,
  isReal: boolean,
  textures: THREE.Texture[]
): THREE.Group {
  const group = new THREE.Group();
  group.add(createLabTable(width, depth));
  if (isReal) {
    const woodTex = createLabWoodTexture('#7c4d2b', '#4b2a14');
    textures.push(woodTex);
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.08, 0.02, depth - 0.08),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.62, metalness: 0.04 })
    );
    slab.position.y = 0.165;
    slab.receiveShadow = true;
    group.add(slab);
  }
  return group;
}

function create3DVectorArrow(colorHex: number): {
  group: THREE.Group;
  setVector: (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => void;
  setColor: (hex: number) => void;
} {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.15,
  });

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 1, 12), mat);
  shaft.position.y = 0.5;
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 14), mat);
  head.position.y = 1.14;
  group.add(shaft, head);
  addHiddenArrowGhost(group, 0.38);

  const up = new THREE.Vector3(0, 1, 0);
  const normDir = new THREE.Vector3();

  const setVector = (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => {
    if (!Number.isFinite(length) || length < 0.05) {
      group.visible = false;
      return;
    }
    group.visible = true;
    group.position.copy(origin);
    normDir.copy(dir).normalize();
    if (normDir.lengthSq() < 1e-6) {
      group.visible = false;
      return;
    }
    group.quaternion.setFromUnitVectors(up, normDir);
    const shaftLen = Math.max(0.08, length - 0.26);
    shaft.scale.set(1, shaftLen, 1);
    shaft.position.y = shaftLen / 2;
    head.position.y = shaftLen + 0.13;
  };

  const setColor = (hex: number) => {
    mat.color.setHex(hex);
    mat.emissive.setHex(hex);
  };

  return { group, setVector, setColor };
}

function createHelixSpringGeometry(turns: number, radius: number, length: number): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const segs = turns * 14;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const ang = t * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(ang) * radius, t * length, Math.sin(ang) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, segs, 0.022, 8, false);
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 9A (5 OFFICIAL MOROCCAN 1AC & 3AC 3D LABS)
// ============================================================================

export function createWave9AScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  const disposeAll = () => {
    textures.forEach((t) => t.dispose());
    disposeScene(scene);
  };

  // ==========================================================================
  // 1. THREE-PHYSICAL-STATES — 1AC S1 : Solide / Liquide horizontal / Gaz
  // ==========================================================================
  if (labId === 'three-physical-states') {
    const tableY = 0.17;
    scene.add(createBench(9.2, 4.8, isReal, textures));

    const metalTex = createBrushedMetalTexture('#94a3b8');
    textures.push(metalTex);
    const metalMat = new THREE.MeshStandardMaterial({
      map: metalTex,
      roughness: 0.34,
      metalness: 0.8,
    });

    // --- LEFT STATION: Tilting Beaker (or Water Bottle in real mode) + Plumb Line ---
    const beakerX = -1.45;
    const pivotY = tableY + 1.15;

    // Cradle base & twin pivot arms
    const cradleBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.1, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.35 })
    );
    cradleBase.position.set(beakerX, tableY + 0.05, 0);
    cradleBase.receiveShadow = true;
    scene.add(cradleBase);

    const shadowL = createSoftContactShadow(2.2, 0.36);
    shadowL.position.set(beakerX, tableY + 0.008, 0);
    scene.add(shadowL);

    [-0.58, 0.58].forEach((zOff) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.12, 0.12), metalMat);
      arm.position.set(beakerX, tableY + 0.62, zOff);
      arm.castShadow = true;
      scene.add(arm);
    });

    // Protractor arc behind cradle
    const arcGeo = new THREE.RingGeometry(0.95, 1.04, 36, 1, Math.PI * 0.25, Math.PI * 0.5);
    const arcMesh = new THREE.Mesh(
      arcGeo,
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    arcMesh.position.set(beakerX, pivotY, -0.62);
    scene.add(arcMesh);

    // Tilting vessel assembly
    const tiltGroup = new THREE.Group();
    tiltGroup.position.set(beakerX, pivotY, 0);
    scene.add(tiltGroup);

    const beakerRadius = 0.68;
    const beakerHeight = 1.72;
    const glassMat = createGlassMaterial(1.52, isReal ? 0xdbeafe : 0xeef8ff, 0.28);

    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerRadius, beakerRadius, beakerHeight, 36, 1, true),
      glassMat
    );
    beakerWall.renderOrder = 4;
    tiltGroup.add(beakerWall);

    const beakerBottom = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerRadius, beakerRadius, 0.05, 36),
      glassMat
    );
    beakerBottom.position.y = -beakerHeight / 2 + 0.025;
    tiltGroup.add(beakerBottom);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(beakerRadius, 0.026, 12, 36),
      glassMat
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = beakerHeight / 2;
    tiltGroup.add(rim);

    // Real-mode bottle neck cap detail on top of vessel
    if (isReal) {
      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, beakerRadius, 0.35, 32, 1, true),
        glassMat
      );
      neck.position.y = beakerHeight / 2 + 0.175;
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.25, 0.12, 24),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 })
      );
      cap.position.y = beakerHeight / 2 + 0.39;
      tiltGroup.add(neck, cap);
    }

    // Graduations on glass wall
    for (let i = 1; i <= 4; i++) {
      const mark = new THREE.Mesh(
        new THREE.TorusGeometry(beakerRadius + 0.005, 0.006, 6, 24, Math.PI * 0.35),
        new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.65 })
      );
      mark.rotation.x = Math.PI / 2;
      mark.rotation.z = -Math.PI * 0.67;
      mark.position.y = -beakerHeight / 2 + 0.22 + i * 0.3;
      tiltGroup.add(mark);
    }

    // 1A: SOLID COMPACT BLOCK (tilts WITH the beaker)
    const woodCubeTex = createLabWoodTexture('#d97706', '#92400e');
    textures.push(woodCubeTex);
    const solidBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.76, 0.76),
      new THREE.MeshStandardMaterial({
        map: woodCubeTex,
        color: 0xfbbf24,
        roughness: 0.48,
        metalness: 0.12,
      })
    );
    solidBlock.position.y = -beakerHeight / 2 + 0.43;
    solidBlock.castShadow = true;
    tiltGroup.add(solidBlock);

    // 1B: LIQUID VOLUME WITH EXACT DYNAMIC HORIZONTAL TOP SURFACE
    const liqR = beakerRadius - 0.04;
    const liqBottomY = -beakerHeight / 2 + 0.055;
    const liqRestTopY = 0.08; // height = 0.885 -> plenty of clearance for ±35° tilt!
    const liqGeo = new THREE.CylinderGeometry(liqR, liqR, 1, 40, 1, false);
    const liqPosAttr = liqGeo.attributes.position as THREE.BufferAttribute;
    const liqOrigY = new Float32Array(liqPosAttr.count);
    for (let i = 0; i < liqPosAttr.count; i++) {
      liqOrigY[i] = liqPosAttr.getY(i);
    }
    const liqMat = createLiquidMaterial(isReal ? 0x0ea5e9 : 0x0284c7, 0.78, 0.08);
    const liquidMesh = new THREE.Mesh(liqGeo, liqMat);
    liquidMesh.renderOrder = 2;
    tiltGroup.add(liquidMesh);

    // Crisp horizontal reference line through liquid surface (world-horizontal!)
    const horizLine = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 0.018, 0.018),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
    );
    horizLine.position.set(beakerX, pivotY + liqRestTopY, 0.74);
    scene.add(horizLine);

    // Vertical plumb line (fil à plomb) right next to the beaker
    const plumbX = beakerX - 1.25;
    const plumbStand = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 12), metalMat);
    plumbStand.position.set(plumbX - 0.35, tableY + 1.1, 0);
    const plumbArm = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.04), metalMat);
    plumbArm.position.set(plumbX - 0.14, tableY + 2.16, 0);
    const plumbThread = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 1.55, 8),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    plumbThread.position.set(plumbX + 0.05, tableY + 1.38, 0);
    const plumbBob = new THREE.Mesh(
      new THREE.ConeGeometry(0.09, 0.22, 16),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.22 })
    );
    plumbBob.rotation.x = Math.PI;
    plumbBob.position.set(plumbX + 0.05, tableY + 0.56, 0);
    scene.add(plumbStand, plumbArm, plumbThread, plumbBob);

    // --- RIGHT STATION: Graduated Syringe (or Bicycle Pump) + Gas Particles + Pressure Gauge ---
    const syrX = 1.85;
    const syrBaseY = tableY + 0.25;
    const syrRadius = 0.48;
    const syrLen = 1.75;

    const syrStandBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.12, 1.25),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 })
    );
    syrStandBase.position.set(syrX, tableY + 0.06, 0);
    scene.add(syrStandBase);

    const syrGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(syrRadius, syrRadius, syrLen, 32, 1, true),
      createGlassMaterial(1.52, isReal ? 0xfef3c7 : 0xe0f2fe, 0.26)
    );
    syrGlass.position.set(syrX, syrBaseY + syrLen / 2, 0);
    syrGlass.renderOrder = 4;
    scene.add(syrGlass);

    const syrFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(syrRadius + 0.04, syrRadius + 0.06, 0.12, 32),
      metalMat
    );
    syrFloor.position.set(syrX, syrBaseY, 0);
    scene.add(syrFloor);

    // Moving piston head + rod + handle
    const pistonGroup = new THREE.Group();
    const pistonSeal = new THREE.Mesh(
      new THREE.CylinderGeometry(syrRadius - 0.025, syrRadius - 0.025, 0.14, 28),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65 })
    );
    const pistonRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 1.05, 16),
      metalMat
    );
    pistonRod.position.y = 0.55;
    const pistonHandle = new THREE.Mesh(
      isReal ? new THREE.CylinderGeometry(0.06, 0.06, 0.95, 14) : new THREE.CylinderGeometry(0.32, 0.32, 0.08, 24),
      new THREE.MeshStandardMaterial({ color: isReal ? 0xdc2626 : 0x38bdf8, roughness: 0.4, metalness: 0.25 })
    );
    if (isReal) pistonHandle.rotation.z = Math.PI / 2;
    pistonHandle.position.y = 1.08;
    pistonGroup.add(pistonSeal, pistonRod, pistonHandle);
    pistonGroup.position.set(syrX, syrBaseY + 1.5, 0);
    scene.add(pistonGroup);

    // 36 Gas particles inside syringe chamber
    const gasCount = 36;
    const gasSpheres: THREE.Mesh[] = [];
    const gasSeeds: { rx: number; rz: number; fx: number; fy: number; fz: number; p0: number }[] = [];
    const gasMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.55,
      roughness: 0.25,
    });
    const gasGeo = new THREE.SphereGeometry(0.045, 10, 10);
    for (let i = 0; i < gasCount; i++) {
      const m = new THREE.Mesh(gasGeo, gasMat);
      scene.add(m);
      gasSpheres.push(m);
      gasSeeds.push({
        rx: ((i * 37) % 100) / 100,
        rz: ((i * 61) % 100) / 100,
        fx: 0.7 + ((i * 19) % 10) * 0.14,
        fy: 0.9 + ((i * 29) % 10) * 0.16,
        fz: 0.8 + ((i * 43) % 10) * 0.13,
        p0: (i * 0.73) % 2,
      });
    }

    // Boyle-Mariotte Pressure Gauge (connected by hose to syringe base)
    const gaugeX = 3.1;
    const gaugeY = tableY + 0.98;
    const hose = createWire(
      [
        [syrX + syrRadius, syrBaseY + 0.08, 0],
        [syrX + 0.95, syrBaseY + 0.12, 0.12],
        [gaugeX, gaugeY - 0.5, 0.05],
      ],
      0x334155,
      0.035
    );
    scene.add(hose);

    const gaugeCase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 0.16, 32),
      metalMat
    );
    gaugeCase.rotation.x = Math.PI / 2;
    gaugeCase.position.set(gaugeX, gaugeY, 0);
    scene.add(gaugeCase);

    const gaugeCanvas = document.createElement('canvas');
    gaugeCanvas.width = 256;
    gaugeCanvas.height = 256;
    const gaugeCtx = gaugeCanvas.getContext('2d')!;
    const gaugeTex = new THREE.CanvasTexture(gaugeCanvas);
    textures.push(gaugeTex);
    const gaugeFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.5, 32),
      new THREE.MeshBasicMaterial({ map: gaugeTex })
    );
    gaugeFace.position.set(gaugeX, gaugeY, 0.085);
    scene.add(gaugeFace);

    let lastGaugeKey = '';
    const drawGauge = (pHpa: number, vMl: number, isGas: boolean) => {
      const key = `${Math.round(pHpa)}-${Math.round(vMl)}-${isGas}`;
      if (key === lastGaugeKey) return;
      lastGaugeKey = key;
      gaugeCtx.fillStyle = '#0f172a';
      gaugeCtx.fillRect(0, 0, 256, 256);
      gaugeCtx.strokeStyle = isGas ? '#38bdf8' : '#475569';
      gaugeCtx.lineWidth = 8;
      gaugeCtx.beginPath();
      gaugeCtx.arc(128, 128, 118, 0, Math.PI * 2);
      gaugeCtx.stroke();

      // Scale ticks (0 to 5500 hPa)
      for (let i = 0; i <= 10; i++) {
        const ang = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
        gaugeCtx.strokeStyle = i >= 7 ? '#fb7185' : '#94a3b8';
        gaugeCtx.lineWidth = i % 2 === 0 ? 4 : 2;
        gaugeCtx.beginPath();
        gaugeCtx.moveTo(128 + Math.cos(ang) * 86, 128 + Math.sin(ang) * 86);
        gaugeCtx.lineTo(128 + Math.cos(ang) * 105, 128 + Math.sin(ang) * 105);
        gaugeCtx.stroke();
      }

      // Needle
      const frac = Math.max(0, Math.min(1, pHpa / 5500));
      const nAng = Math.PI * 0.78 + frac * Math.PI * 1.44;
      gaugeCtx.strokeStyle = pHpa > 2400 ? '#f43f5e' : '#f59e0b';
      gaugeCtx.lineWidth = 6;
      gaugeCtx.beginPath();
      gaugeCtx.moveTo(128, 128);
      gaugeCtx.lineTo(128 + Math.cos(nAng) * 82, 128 + Math.sin(nAng) * 82);
      gaugeCtx.stroke();

      gaugeCtx.fillStyle = '#f8fafc';
      gaugeCtx.beginPath();
      gaugeCtx.arc(128, 128, 10, 0, Math.PI * 2);
      gaugeCtx.fill();

      gaugeCtx.fillStyle = '#38bdf8';
      gaugeCtx.font = 'bold 28px JetBrains Mono, monospace';
      gaugeCtx.textAlign = 'center';
      gaugeCtx.fillText(`${Math.round(pHpa)} hPa`, 128, 186);
      gaugeCtx.fillStyle = '#94a3b8';
      gaugeCtx.font = 'bold 20px Inter, sans-serif';
      gaugeCtx.fillText(`V = ${vMl.toFixed(0)} mL`, 128, 214);
      gaugeTex.needsUpdate = true;
    };

    // Active-station floor highlight rings
    const ringMatL = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    const ringL = new THREE.Mesh(new THREE.RingGeometry(1.05, 1.15, 36), ringMatL);
    ringL.rotation.x = -Math.PI / 2;
    ringL.position.set(beakerX, tableY + 0.015, 0);
    scene.add(ringL);

    const ringMatR = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    const ringR = new THREE.Mesh(new THREE.RingGeometry(0.88, 0.98, 36), ringMatR);
    ringR.rotation.x = -Math.PI / 2;
    ringR.position.set(syrX, tableY + 0.015, 0);
    scene.add(ringR);

    // Dynamic labels (scale.x >= 1.1, positioned cleanly below top 12%)
    const vesselLabel = createDynamicLabel('Liquide : surface horizontale α = 0°', '#38bdf8');
    vesselLabel.sprite.position.set(beakerX, tableY + 2.38, 0);
    vesselLabel.sprite.scale.set(2.25, 0.4, 1);
    scene.add(vesselLabel.sprite);

    const syrLabel = createDynamicLabel('Seringue : 1013 hPa', '#f59e0b');
    syrLabel.sprite.position.set(syrX + 0.45, tableY + 2.38, 0);
    syrLabel.sprite.scale.set(2.1, 0.4, 1);
    scene.add(syrLabel.sprite);

    return {
      scene,
      cameraPos: [0.35, 2.55, 7.25] as [number, number, number],
      targetPos: [0.35, 1.25, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const res = computeThreePhysicalStates(params.state, params.tilt, params.compression);
        const tiltRad = (res.tiltDeg * Math.PI) / 180;

        tiltGroup.rotation.z = tiltRad;
        solidBlock.visible = res.stateIdx === 0;
        liquidMesh.visible = res.stateIdx === 1;
        horizLine.visible = res.stateIdx === 1;

        // Dynamically morph liquid top vertices so surface stays STRICTLY horizontal!
        if (res.stateIdx === 1) {
          const tanT = Math.tan(tiltRad);
          for (let i = 0; i < liqPosAttr.count; i++) {
            const origY = liqOrigY[i];
            if (origY > 0) {
              const vx = liqPosAttr.getX(i);
              const vz = liqPosAttr.getZ(i);
              const ripple = 0.012 * Math.sin(elapsed * 2.4 + vx * 4.5 + vz * 3.5);
              liqPosAttr.setY(i, liqRestTopY - vx * tanT + ripple);
            } else {
              liqPosAttr.setY(i, liqBottomY);
            }
          }
          liqPosAttr.needsUpdate = true;
          liqGeo.computeVertexNormals();
          horizLine.position.y = pivotY + liqRestTopY * Math.cos(tiltRad);
        }

        // Syringe piston position & deterministic gas particles (pause-freezable via elapsed!)
        const volFrac = res.stateIdx === 2 ? res.volumeMl / 60 : 1.0;
        const chamberH = Math.max(0.28, volFrac * (syrLen - 0.16));
        pistonGroup.position.y = syrBaseY + 0.07 + chamberH;

        const speedBoost = res.stateIdx === 2 ? 0.65 + (1 - volFrac) * 1.45 : 0.25;
        const rBound = syrRadius - 0.09;
        for (let i = 0; i < gasCount; i++) {
          const g = gasSpheres[i];
          g.visible = res.stateIdx === 2;
          if (!g.visible) continue;
          const sd = gasSeeds[i];
          const ux = triWave(sd.p0 + elapsed * sd.fx * speedBoost) * 2 - 1;
          const uy = triWave(sd.rx * 2 + elapsed * sd.fy * speedBoost);
          const uz = triWave(sd.rz * 2 + elapsed * sd.fz * speedBoost) * 2 - 1;
          const radScale = Math.hypot(ux, uz) > 1 ? 1 / Math.hypot(ux, uz) : 1;
          g.position.set(
            syrX + ux * radScale * rBound,
            syrBaseY + 0.11 + uy * Math.max(0.12, chamberH - 0.14),
            uz * radScale * rBound
          );
        }

        ringMatL.opacity = res.stateIdx !== 2 ? 0.7 : 0.18;
        ringMatR.opacity = res.stateIdx === 2 ? 0.75 : 0.18;

        drawGauge(res.pressureHpa, res.volumeMl, res.stateIdx === 2);

        if (res.stateIdx === 0) {
          vesselLabel.setText(`Solide : forme propre (α = ${res.tiltDeg}°)`, '#fbbf24');
          syrLabel.setText('Solide : incompressible', '#94a3b8');
        } else if (res.stateIdx === 1) {
          vesselLabel.setText(`Liquide : surface horizontale (α = 0°)`, '#38bdf8');
          syrLabel.setText('Liquide : incompressible', '#94a3b8');
        } else {
          vesselLabel.setText('Récipient témoin', '#94a3b8');
          syrLabel.setText(
            `Gaz : V=${res.volumeMl.toFixed(0)} mL · P=${res.pressureHpa.toFixed(0)} hPa`,
            res.pressureHpa >= 2500 ? '#fb7185' : '#38bdf8'
          );
        }
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 2. HOMOGENEOUS-HETEROGENEOUS-MIX — 1AC S1 : Mélanges + Agitateur + Laser
  // ==========================================================================
  if (labId === 'homogeneous-heterogeneous-mix') {
    const tableY = 0.17;
    scene.add(createBench(9.0, 4.6, isReal, textures));

    const beakerX = -0.15;

    // Magnetic stirrer base (or Moroccan brass tray base in real mode)
    const stirrerH = 0.24;
    const stirrerBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.12, 1.2, stirrerH, 32),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0xb45309 : 0x1e293b,
        metalness: isReal ? 0.78 : 0.45,
        roughness: isReal ? 0.28 : 0.45,
      })
    );
    stirrerBase.position.set(beakerX, tableY + stirrerH / 2, 0);
    stirrerBase.castShadow = true;
    stirrerBase.receiveShadow = true;
    scene.add(stirrerBase);

    const plateTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 0.92, 0.04, 32),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.25 })
    );
    plateTop.position.set(beakerX, tableY + stirrerH + 0.02, 0);
    scene.add(plateTop);

    const stirLedMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.8,
    });
    const stirLed = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), stirLedMat);
    stirLed.position.set(beakerX + 0.78, tableY + 0.14, 0.78);
    scene.add(stirLed);

    // Crystal borosilicate beaker
    const bBaseY = tableY + stirrerH + 0.04;
    const bRadius = 0.82;
    const bHeight = 2.05;
    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.26);

    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(bRadius, bRadius, bHeight, 40, 1, true),
      glassMat
    );
    beakerWall.position.set(beakerX, bBaseY + bHeight / 2, 0);
    beakerWall.renderOrder = 5;
    scene.add(beakerWall);

    const beakerRim = new THREE.Mesh(new THREE.TorusGeometry(bRadius, 0.024, 12, 40), glassMat);
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(beakerX, bBaseY + bHeight, 0);
    scene.add(beakerRim);

    // White PTFE magnetic stir bar at bottom
    const stirBar = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.055, 0.36, 8, 14),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 })
    );
    stirBar.rotation.z = Math.PI / 2;
    stirBar.position.set(beakerX, bBaseY + 0.07, 0);
    scene.add(stirBar);

    // Liquid volumes inside beaker (main lower liquid + upper oil layer + bottom sand layer)
    const innerR = bRadius - 0.045;
    const totalLiqH = 1.48;

    const lowerLiqMat = createLiquidMaterial(0x0ea5e9, 0.72, 0.1);
    const lowerLiq = new THREE.Mesh(
      new THREE.CylinderGeometry(innerR, innerR, 1, 36),
      lowerLiqMat
    );
    lowerLiq.renderOrder = 2;
    scene.add(lowerLiq);

    const oilLayerMat = createLiquidMaterial(0xeab308, 0.85, 0.08);
    const oilLayer = new THREE.Mesh(
      new THREE.CylinderGeometry(innerR - 0.004, innerR - 0.004, 1, 36),
      oilLayerMat
    );
    oilLayer.renderOrder = 3;
    scene.add(oilLayer);

    const sandBedMat = new THREE.MeshStandardMaterial({ color: 0xd4a373, roughness: 0.92, metalness: 0.02 });
    const sandBed = new THREE.Mesh(
      new THREE.CylinderGeometry(innerR - 0.01, innerR - 0.01, 1, 32),
      sandBedMat
    );
    sandBed.renderOrder = 2;
    scene.add(sandBed);

    // 52 dynamic droplets / sand grains
    const particleCount = 52;
    const droplets: THREE.Mesh[] = [];
    const dropMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.32,
      metalness: 0.06,
    });
    const dropGeo = new THREE.SphereGeometry(0.042, 10, 10);
    for (let i = 0; i < particleCount; i++) {
      const p = new THREE.Mesh(dropGeo, dropMat);
      p.renderOrder = 3;
      scene.add(p);
      droplets.push(p);
    }

    // --- LEFT: Optical Laser Clarity Probe ---
    const laserX = -2.65;
    const beamY = bBaseY + 0.72;
    const laserPost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.08, beamY - tableY, 12),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.75, roughness: 0.3 })
    );
    laserPost.position.set(laserX, tableY + (beamY - tableY) / 2, 0);
    const laserBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.72, 18),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.3 })
    );
    laserBody.rotation.z = Math.PI / 2;
    laserBody.position.set(laserX, beamY, 0);
    const laserTip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.06, 14),
      new THREE.MeshBasicMaterial({ color: 0xef4444 })
    );
    laserTip.rotation.z = Math.PI / 2;
    laserTip.position.set(laserX + 0.37, beamY, 0);
    scene.add(laserPost, laserBody, laserTip);

    // Beam segments: left outside, inside beaker (Tyndall scatter!), right transmitted
    const beamInMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.75 });
    const beamLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.48, 10), beamInMat);
    beamLeft.rotation.z = Math.PI / 2;
    beamLeft.position.set((laserX + 0.38 + (beakerX - bRadius)) / 2, beamY, 0);
    scene.add(beamLeft);

    const tyndallMat = new THREE.MeshBasicMaterial({
      color: 0xf87171,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const tyndallBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, bRadius * 1.9, 12), tyndallMat);
    tyndallBeam.rotation.z = Math.PI / 2;
    tyndallBeam.position.set(beakerX, beamY, 0);
    tyndallBeam.renderOrder = 4;
    scene.add(tyndallBeam);

    const sensorX = 2.25;
    const beamRightMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.75 });
    const beamRightLen = sensorX - 0.48 - (beakerX + bRadius);
    const beamRight = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, beamRightLen, 10), beamRightMat);
    beamRight.rotation.z = Math.PI / 2;
    beamRight.position.set(beakerX + bRadius + beamRightLen / 2, beamY, 0);
    scene.add(beamRight);

    // --- RIGHT: Optical Transmittance & Phase Monitor ---
    const monBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 1.32, 0.28),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.5 })
    );
    monBox.position.set(sensorX + 0.32, tableY + 1.05, 0);
    monBox.castShadow = true;
    const monLeg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.12, 0.42, 14),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
    );
    monLeg.position.set(sensorX + 0.32, tableY + 0.21, 0);
    scene.add(monBox, monLeg);

    const monCanvas = document.createElement('canvas');
    monCanvas.width = 320;
    monCanvas.height = 220;
    const monCtx = monCanvas.getContext('2d')!;
    const monTex = new THREE.CanvasTexture(monCanvas);
    textures.push(monTex);
    const monScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.52, 1.12),
      new THREE.MeshBasicMaterial({ map: monTex })
    );
    monScreen.position.set(sensorX + 0.32, tableY + 1.05, 0.148);
    scene.add(monScreen);

    let lastMonKey = '';
    const drawMonitor = (
      isHomo: boolean,
      phases: number,
      sepPct: number,
      transPct: number,
      title: string
    ) => {
      const key = `${isHomo}-${phases}-${Math.round(sepPct)}-${Math.round(transPct)}-${title}`;
      if (key === lastMonKey) return;
      lastMonKey = key;
      monCtx.fillStyle = '#071222';
      monCtx.fillRect(0, 0, 320, 220);
      monCtx.strokeStyle = isHomo ? '#22c55e' : '#f59e0b';
      monCtx.lineWidth = 5;
      monCtx.strokeRect(4, 4, 312, 212);

      monCtx.fillStyle = '#94a3b8';
      monCtx.font = 'bold 20px Inter, sans-serif';
      monCtx.textAlign = 'center';
      monCtx.fillText('ANALYSE OPTIQUE', 160, 34);

      monCtx.fillStyle = isHomo ? '#4ade80' : '#fbbf24';
      monCtx.font = 'bold 30px Inter, sans-serif';
      monCtx.fillText(isHomo ? 'HOMOGÈNE (1 phase)' : 'HÉTÉROGÈNE (2 ph.)', 160, 82);

      monCtx.fillStyle = '#38bdf8';
      monCtx.font = 'bold 26px JetBrains Mono, monospace';
      monCtx.fillText(`Limpidité : ${transPct.toFixed(0)} %`, 160, 134);

      monCtx.fillStyle = '#e2e8f0';
      monCtx.font = 'bold 22px JetBrains Mono, monospace';
      monCtx.fillText(isHomo ? 'Liquides miscibles' : `Séparation : ${sepPct.toFixed(0)} %`, 160, 180);
      monTex.needsUpdate = true;
    };

    const mixLabel = createDynamicLabel('Mélange hétérogène · 2 phases', '#fbbf24');
    mixLabel.sprite.position.set(beakerX, bBaseY + bHeight + 0.34, 0);
    mixLabel.sprite.scale.set(2.3, 0.4, 1);
    scene.add(mixLabel.sprite);

    const laserLabel = createDynamicLabel('Sonde laser', '#f87171');
    laserLabel.sprite.position.set(laserX, beamY + 0.42, 0);
    laserLabel.sprite.scale.set(1.45, 0.32, 1);
    scene.add(laserLabel.sprite);

    return {
      scene,
      cameraPos: [0.1, 2.35, 6.75] as [number, number, number],
      targetPos: [0.1, 1.28, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const res = computeMixtureState(params.mixType, params.agitation, params.settleTime);
        const sep = res.separationPct / 100;
        const spinSpeed = (res.agitation / 100) * 14.0;
        stirBar.rotation.y = elapsed * spinSpeed;
        stirLedMat.emissiveIntensity = 0.25 + (res.agitation / 100) * 1.4;

        if (res.mixIdx === 0) {
          // Eau + Sirop (uniform crimson-ruby homogeneous liquid)
          lowerLiqMat.color.setHex(0xe11d48);
          lowerLiqMat.opacity = 0.78;
          lowerLiq.scale.set(1, totalLiqH, 1);
          lowerLiq.position.set(beakerX, bBaseY + 0.04 + totalLiqH / 2, 0);
          oilLayer.visible = false;
          sandBed.visible = false;
          droplets.forEach((d) => {
            d.visible = false;
          });
        } else if (res.mixIdx === 3) {
          // Eau + Alcool (crystal clear homogeneous liquid)
          lowerLiqMat.color.setHex(0x38bdf8);
          lowerLiqMat.opacity = 0.56;
          lowerLiq.scale.set(1, totalLiqH, 1);
          lowerLiq.position.set(beakerX, bBaseY + 0.04 + totalLiqH / 2, 0);
          oilLayer.visible = false;
          sandBed.visible = false;
          droplets.forEach((d) => {
            d.visible = false;
          });
        } else if (res.mixIdx === 1) {
          // Eau + Huile (emulsion coalescing to golden upper layer)
          const oilThick = 0.05 + 0.44 * sep;
          const waterH = totalLiqH - oilThick;
          lowerLiqMat.color.setHex(sep > 0.7 ? 0x0ea5e9 : 0x7ca9a8);
          lowerLiqMat.opacity = 0.68 + 0.16 * (1 - sep);
          lowerLiq.scale.set(1, waterH, 1);
          lowerLiq.position.set(beakerX, bBaseY + 0.04 + waterH / 2, 0);

          oilLayer.visible = true;
          oilLayer.scale.set(1, oilThick, 1);
          oilLayer.position.set(beakerX, bBaseY + 0.04 + waterH + oilThick / 2, 0);
          sandBed.visible = false;

          dropMat.color.setHex(0xfacc15);
          for (let i = 0; i < particleCount; i++) {
            const p = droplets[i];
            const showFrac = 1 - sep * 0.92;
            p.visible = i / particleCount < showFrac;
            if (!p.visible) continue;
            const ang = elapsed * (0.6 + (res.agitation / 100) * 4.2) + i * 1.13;
            const r = (0.15 + ((i * 23) % 75) / 100) * (innerR - 0.09);
            const baseFrac = ((i * 31) % 100) / 100;
            // Droplets migrate upward toward oil layer as sep increases
            const yFrac = Math.min(0.96, baseFrac * (1 - sep * 0.75) + sep * 0.86);
            p.position.set(
              beakerX + Math.cos(ang) * r,
              bBaseY + 0.08 + yFrac * (totalLiqH - 0.12),
              Math.sin(ang) * r
            );
            p.scale.setScalar(0.85 + 0.35 * (1 - sep));
          }
        } else {
          // Eau + Sable (turbid suspension settling to bottom bed)
          const sandH = 0.04 + 0.32 * sep;
          const waterH = totalLiqH - sandH;
          lowerLiqMat.color.setHex(sep > 0.75 ? 0x38bdf8 : 0x9c8265);
          lowerLiqMat.opacity = 0.64 + 0.22 * (1 - sep);
          lowerLiq.scale.set(1, waterH, 1);
          lowerLiq.position.set(beakerX, bBaseY + 0.04 + sandH + waterH / 2, 0);

          oilLayer.visible = false;
          sandBed.visible = true;
          sandBed.scale.set(1, sandH, 1);
          sandBed.position.set(beakerX, bBaseY + 0.04 + sandH / 2, 0);

          dropMat.color.setHex(0xc2956b);
          for (let i = 0; i < particleCount; i++) {
            const p = droplets[i];
            const showFrac = 1 - sep * 0.88;
            p.visible = i / particleCount < showFrac;
            if (!p.visible) continue;
            const ang = elapsed * (0.8 + (res.agitation / 100) * 5.0) + i * 1.37;
            const r = (0.12 + ((i * 29) % 80) / 100) * (innerR - 0.08);
            const baseFrac = ((i * 41) % 100) / 100;
            // Sand grains sink downward as sep increases
            const yFrac = Math.max(0.04, baseFrac * (1 - sep * 0.85));
            p.position.set(
              beakerX + Math.cos(ang) * r,
              bBaseY + 0.08 + yFrac * (totalLiqH - 0.14),
              Math.sin(ang) * r
            );
            p.scale.setScalar(0.65);
          }
        }

        // Optical Tyndall & transmitted beam update
        const scatter = res.tyndallVisible ? 0.55 * (1 - sep * 0.6) : 0.04;
        tyndallMat.opacity = scatter;
        beamRightMat.opacity = Math.max(0.14, res.transmittancePct / 100);

        drawMonitor(res.isHomogeneous, res.phases, res.separationPct, res.transmittancePct, res.spec.nameFr);
        mixLabel.setText(
          `${res.spec.nameFr} · ${res.isHomogeneous ? 'Homogène' : 'Hétérogène'}`,
          res.isHomogeneous ? '#4ade80' : '#fbbf24'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 3. AQUEOUS-DISSOLUTION-MASS — 1AC S1 : Balance + Dissolution + Saturation
  // ==========================================================================
  if (labId === 'aqueous-dissolution-mass') {
    const tableY = 0.17;
    scene.add(createBench(9.0, 4.6, isReal, textures));

    const balX = -0.75;
    const metalTex = createBrushedMetalTexture('#cbd5e1');
    textures.push(metalTex);

    // --- PRECISION DIGITAL BALANCE ---
    const balBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 0.34, 1.95),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.18 })
    );
    balBase.position.set(balX, tableY + 0.17, 0);
    balBase.castShadow = true;
    balBase.receiveShadow = true;
    scene.add(balBase);

    const balCollar = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 0.06, 1.75),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
    );
    balCollar.position.set(balX, tableY + 0.36, 0);
    scene.add(balCollar);

    const pan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.98, 0.06, 36),
      new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.85, roughness: 0.22 })
    );
    pan.position.set(balX, tableY + 0.42, -0.05);
    pan.receiveShadow = true;
    scene.add(pan);

    // Front angled digital LCD readout on the balance
    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 320;
    lcdCanvas.height = 96;
    const lcdCtx = lcdCanvas.getContext('2d')!;
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    textures.push(lcdTex);

    const lcdPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.55, 0.3),
      new THREE.MeshBasicMaterial({ map: lcdTex })
    );
    lcdPlane.position.set(balX, tableY + 0.2, 0.99);
    lcdPlane.rotation.x = -0.22;
    scene.add(lcdPlane);

    let lastLcdVal = '';
    const drawBalanceLcd = (totalG: number) => {
      const txt = `${totalG.toFixed(1)} g`;
      if (txt === lastLcdVal) return;
      lastLcdVal = txt;
      lcdCtx.fillStyle = '#051a12';
      lcdCtx.fillRect(0, 0, 320, 96);
      lcdCtx.strokeStyle = '#10b981';
      lcdCtx.lineWidth = 5;
      lcdCtx.strokeRect(3, 3, 314, 90);
      lcdCtx.fillStyle = '#34d399';
      lcdCtx.font = 'bold 50px JetBrains Mono, monospace';
      lcdCtx.textAlign = 'center';
      lcdCtx.textBaseline = 'middle';
      lcdCtx.fillText(txt, 160, 52);
      lcdTex.needsUpdate = true;
    };

    // --- BOROSILICATE BEAKER ON BALANCE PAN ---
    const bBaseY = tableY + 0.45;
    const bRadius = 0.78;
    const bHeight = 1.92;
    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);

    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(bRadius, bRadius, bHeight, 36, 1, true),
      glassMat
    );
    beakerWall.position.set(balX, bBaseY + bHeight / 2, -0.05);
    beakerWall.renderOrder = 5;
    scene.add(beakerWall);

    const beakerRim = new THREE.Mesh(new THREE.TorusGeometry(bRadius, 0.024, 12, 36), glassMat);
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(balX, bBaseY + bHeight, -0.05);
    scene.add(beakerRim);

    const innerR = bRadius - 0.045;
    const solutionMat = createLiquidMaterial(0x38bdf8, 0.66, 0.08);
    const solutionMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(innerR, innerR, 1, 36),
      solutionMat
    );
    solutionMesh.renderOrder = 2;
    scene.add(solutionMesh);

    // Excess undissolved NaCl white crystalline mound at bottom (appears at saturation!)
    const depositMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.72,
      metalness: 0.05,
    });
    const depositMound = new THREE.Mesh(
      new THREE.CylinderGeometry(innerR * 0.82, innerR - 0.02, 1, 32),
      depositMat
    );
    depositMound.renderOrder = 3;
    scene.add(depositMound);

    // Swirling dissolving salt crystals (32 small cubes)
    const crystalCount = 32;
    const crystals: THREE.Mesh[] = [];
    const crystalGeo = new THREE.BoxGeometry(0.055, 0.055, 0.055);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xe0f2fe,
      emissiveIntensity: 0.25,
      roughness: 0.3,
    });
    for (let i = 0; i < crystalCount; i++) {
      const c = new THREE.Mesh(crystalGeo, crystalMat);
      c.renderOrder = 3;
      scene.add(c);
      crystals.push(c);
    }

    // Subtle rising warm vapor spheres when temp > 45 °C
    const steamSpheres: THREE.Mesh[] = [];
    const steamMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.2 });
    const steamGeo = new THREE.SphereGeometry(0.11, 10, 10);
    for (let i = 0; i < 8; i++) {
      const s = new THREE.Mesh(steamGeo, steamMat);
      scene.add(s);
      steamSpheres.push(s);
    }

    // Real-mode prop: traditional bowl of green olives next to balance
    if (isReal) {
      const bowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.28, 0.26, 24),
        new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.65 })
      );
      bowl.position.set(-2.75, tableY + 0.13, 0.35);
      scene.add(bowl);
      const oliveMat = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.35 });
      for (let i = 0; i < 9; i++) {
        const ang = (i / 9) * Math.PI * 2;
        const r = i === 0 ? 0 : 0.2;
        const ol = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 12), oliveMat);
        ol.scale.set(1.25, 0.85, 0.85);
        ol.position.set(-2.75 + Math.cos(ang) * r, tableY + 0.26, 0.35 + Math.sin(ang) * r);
        scene.add(ol);
      }
    }

    // --- RIGHT: Thermometer & Conservation / Solubility Board ---
    const boardX = 2.05;
    const boardBox = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 1.55, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.45 })
    );
    boardBox.position.set(boardX, tableY + 1.12, -0.15);
    boardBox.castShadow = true;
    const boardLeg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.12, 0.38, 14),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
    );
    boardLeg.position.set(boardX, tableY + 0.19, -0.15);
    scene.add(boardBox, boardLeg);

    const boardCanvas = document.createElement('canvas');
    boardCanvas.width = 384;
    boardCanvas.height = 264;
    const boardCtx = boardCanvas.getContext('2d')!;
    const boardTex = new THREE.CanvasTexture(boardCanvas);
    textures.push(boardTex);
    const boardScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.96, 1.36),
      new THREE.MeshBasicMaterial({ map: boardTex })
    );
    boardScreen.position.set(boardX, tableY + 1.12, -0.025);
    scene.add(boardScreen);

    let lastBoardKey = '';
    const drawBoard = (
      mEau: number,
      mSel: number,
      mTot: number,
      cm: number,
      mDep: number,
      tempC: number,
      saturated: boolean
    ) => {
      const key = `${mEau}-${mSel}-${cm.toFixed(0)}-${mDep.toFixed(1)}-${tempC}-${saturated}`;
      if (key === lastBoardKey) return;
      lastBoardKey = key;
      boardCtx.fillStyle = '#071222';
      boardCtx.fillRect(0, 0, 384, 264);
      boardCtx.strokeStyle = saturated ? '#fb7185' : '#10b981';
      boardCtx.lineWidth = 6;
      boardCtx.strokeRect(4, 4, 376, 256);

      boardCtx.fillStyle = '#94a3b8';
      boardCtx.font = 'bold 20px Inter, sans-serif';
      boardCtx.textAlign = 'center';
      boardCtx.fillText(`CONSERVATION DE LA MASSE · T=${tempC}°C`, 192, 34);

      boardCtx.fillStyle = '#34d399';
      boardCtx.font = 'bold 26px JetBrains Mono, monospace';
      boardCtx.fillText(`${mEau.toFixed(0)}g + ${mSel.toFixed(0)}g = ${mTot.toFixed(1)} g`, 192, 82);

      boardCtx.fillStyle = '#38bdf8';
      boardCtx.font = 'bold 28px JetBrains Mono, monospace';
      boardCtx.fillText(`C_m = ${cm.toFixed(1)} g/L`, 192, 134);

      boardCtx.fillStyle = saturated ? '#fb7185' : '#fbbf24';
      boardCtx.font = 'bold 25px Inter, sans-serif';
      boardCtx.fillText(
        saturated ? `SATURÉE ! Dépôt : ${mDep.toFixed(1)} g` : 'Dissolution totale (0 g dépôt)',
        192,
        186
      );

      boardCtx.fillStyle = '#cbd5e1';
      boardCtx.font = 'bold 18px Inter, sans-serif';
      boardCtx.fillText('m_totale = m_eau + m_soluté (constante)', 192, 232);
      boardTex.needsUpdate = true;
    };

    const balLabel = createDynamicLabel('Balance : 230.0 g (Conservation)', '#34d399');
    balLabel.sprite.position.set(balX, bBaseY + bHeight + 0.34, -0.05);
    balLabel.sprite.scale.set(2.3, 0.4, 1);
    scene.add(balLabel.sprite);

    return {
      scene,
      cameraPos: [0.3, 2.48, 6.95] as [number, number, number],
      targetPos: [0.3, 1.28, -0.05] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const res = computeDissolution(params.soluteMass, params.waterVol, params.temp);

        // Liquid height scales cleanly with waterVol (100..500 mL)
        const liqH = 0.38 + ((res.waterVolMl - 100) / 400) * 1.18;
        solutionMesh.scale.set(1, liqH, 1);
        solutionMesh.position.set(balX, bBaseY + 0.03 + liqH / 2, -0.05);

        // Solution gets visually slightly cloudier/bluer as concentration increases
        const concFrac = Math.min(1, res.concentrationGL / res.solubilityGL);
        solutionMat.opacity = 0.56 + 0.24 * concFrac;
        solutionMat.color.setRGB(
          0.16 + 0.28 * concFrac,
          0.68 + 0.16 * concFrac,
          0.95
        );

        // Undissolved salt deposit mound at bottom
        if (res.depositMassG > 0.05) {
          depositMound.visible = true;
          const depH = Math.min(0.45, 0.04 + (res.depositMassG / 80) * 0.36);
          depositMound.scale.set(1, depH, 1);
          depositMound.position.set(balX, bBaseY + 0.03 + depH / 2, -0.05);
        } else {
          depositMound.visible = false;
        }

        // Swirling salt crystals strictly driven by elapsed
        const activeCrystals = Math.max(4, Math.min(crystalCount, Math.round((res.soluteMassG / 120) * crystalCount)));
        const swirlSpeed = 1.2 + (res.tempC / 80) * 2.2;
        for (let i = 0; i < crystalCount; i++) {
          const c = crystals[i];
          c.visible = i < activeCrystals;
          if (!c.visible) continue;
          const ang = elapsed * swirlSpeed + i * 0.91;
          const r = (0.14 + ((i * 19) % 70) / 100) * (innerR - 0.1);
          const hFrac = res.saturated
            ? 0.08 + (((i * 29) % 55) / 100)
            : 0.12 + (((i * 37) % 78) / 100);
          c.position.set(
            balX + Math.cos(ang) * r,
            bBaseY + 0.06 + hFrac * Math.max(0.24, liqH - 0.12),
            -0.05 + Math.sin(ang) * r
          );
          c.rotation.set(elapsed + i, elapsed * 1.3 + i, 0);
          c.scale.setScalar(res.saturated ? 0.95 : 0.55);
        }

        // Warm water vapor wisps when temp >= 45 °C
        const steamStrength = Math.max(0, (res.tempC - 40) / 40);
        steamMat.opacity = steamStrength * 0.24;
        for (let i = 0; i < steamSpheres.length; i++) {
          const s = steamSpheres[i];
          s.visible = steamStrength > 0.05;
          if (!s.visible) continue;
          const phase = (elapsed * 0.45 + i / steamSpheres.length) % 1;
          s.position.set(
            balX + Math.sin(elapsed * 1.5 + i * 1.7) * 0.28,
            bBaseY + liqH + 0.15 + phase * 0.95,
            -0.05 + Math.cos(elapsed * 1.2 + i) * 0.22
          );
          s.scale.setScalar(0.65 + phase * 0.95);
        }

        drawBalanceLcd(res.totalMassG);
        drawBoard(
          res.waterVolMl,
          res.soluteMassG,
          res.totalMassG,
          res.concentrationGL,
          res.depositMassG,
          res.tempC,
          res.saturated
        );
        balLabel.setText(
          `m_tot = ${res.totalMassG.toFixed(1)} g · ${res.saturated ? 'SATURÉE' : `C_m = ${res.concentrationGL.toFixed(0)} g/L`}`,
          res.saturated ? '#fb7185' : '#34d399'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 4. CONDUCTORS-INSULATORS-BENCH — 1AC S2 : Banc testeur de conductivité
  // ==========================================================================
  if (labId === 'conductors-insulators-bench') {
    const tableY = 0.17;
    scene.add(createBench(9.4, 4.8, isReal, textures));

    // Left: DC Generator
    const gen = createRealisticGenerator([-2.75, tableY, -0.55]);
    scene.add(gen.group);

    // Right: Digital Ammeter
    const ammeter = createMultimeter([2.75, tableY, -0.35], 'AMPÈREMÈTRE');
    scene.add(ammeter.group);

    // Center-Back: Glowing Incandescent Test Bulb
    const bulbX = 0.0;
    const bulbZ = -0.75;
    const bulbBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.5, 0.18, 24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
    );
    bulbBase.position.set(bulbX, tableY + 0.09, bulbZ);
    const bulbSocket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.26, 0.28, 20),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.25 })
    );
    bulbSocket.position.set(bulbX, tableY + 0.3, bulbZ);
    const bulbGlass = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 24, 24),
      createGlassMaterial(1.52, 0xfffbeb, 0.34)
    );
    bulbGlass.position.set(bulbX, tableY + 0.72, bulbZ);
    bulbGlass.renderOrder = 4;

    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.1,
      roughness: 0.3,
    });
    const filament = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 10, 20, Math.PI), filamentMat);
    filament.position.set(bulbX, tableY + 0.64, bulbZ);

    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 20), haloMat);
    halo.position.set(bulbX, tableY + 0.72, bulbZ);

    const bulbLight = new THREE.PointLight(0xfde047, 0, 5.5);
    bulbLight.position.set(bulbX, tableY + 0.9, bulbZ);
    scene.add(bulbBase, bulbSocket, bulbGlass, filament, halo, bulbLight);

    // Front-Center: Sample Test Cradle + Sliding Crocodile Clips
    const sampleZ = 1.02;
    const sampleY = tableY + 0.48;

    const cradlePlatform = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.1, 1.05),
      new THREE.MeshStandardMaterial({ color: isReal ? 0x334155 : 0x1e293b, roughness: 0.6 })
    );
    cradlePlatform.position.set(0, tableY + 0.05, sampleZ);
    cradlePlatform.receiveShadow = true;
    scene.add(cradlePlatform);

    const makeCrocClip = (bootColor: number, dir: 1 | -1) => {
      const g = new THREE.Group();
      const post = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.07, 0.42, 12),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 })
      );
      post.position.y = 0.21;
      const boot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.11, 0.34, 14),
        new THREE.MeshStandardMaterial({ color: bootColor, roughness: 0.45 })
      );
      boot.rotation.z = Math.PI / 2;
      boot.position.set(-dir * 0.2, 0.48, 0);
      const jawMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 });
      const jawTop = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.1), jawMat);
      jawTop.position.set(dir * 0.05, 0.52, 0);
      jawTop.rotation.z = -dir * 0.16;
      const jawBot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.1), jawMat);
      jawBot.position.set(dir * 0.05, 0.44, 0);
      jawBot.rotation.z = dir * 0.16;
      g.add(post, boot, jawTop, jawBot);
      g.position.set(0, tableY, sampleZ);
      return g;
    };

    const clipL = makeCrocClip(0xef4444, 1);
    const clipR = makeCrocClip(0x1e293b, -1);
    scene.add(clipL, clipR);

    // Solid bar sample mesh (length & material updated dynamically!)
    const sampleMat = new THREE.MeshStandardMaterial({
      color: 0xd97745,
      metalness: 0.9,
      roughness: 0.22,
    });
    const sampleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1, 24), sampleMat);
    sampleBar.rotation.z = Math.PI / 2;
    sampleBar.position.set(0, sampleY, sampleZ);
    sampleBar.castShadow = true;
    scene.add(sampleBar);

    // Glass sample overlay (used for Verre to get crisp borosilicate reflection)
    const sampleGlassBar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 1, 24),
      createGlassMaterial(1.52, 0xbae6fd, 0.45)
    );
    sampleGlassBar.rotation.z = Math.PI / 2;
    sampleGlassBar.position.set(0, sampleY, sampleZ);
    sampleGlassBar.renderOrder = 4;
    scene.add(sampleGlassBar);

    // Saline beaker station (shown when material === 4: Eau salée)
    const salineGroup = new THREE.Group();
    salineGroup.position.set(0, tableY + 0.1, sampleZ);
    const salGlass = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.62, 0.68),
      createGlassMaterial(1.52, 0xeef8ff, 0.28)
    );
    salGlass.position.y = 0.31;
    salGlass.renderOrder = 4;
    const salLiquid = new THREE.Mesh(
      new THREE.BoxGeometry(1.46, 0.46, 0.6),
      createLiquidMaterial(0x38bdf8, 0.72, 0.08)
    );
    salLiquid.position.y = 0.25;
    const elecMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.35 });
    const elecL = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.56, 12), elecMat);
    elecL.position.set(-0.56, 0.36, 0);
    const elecR = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.56, 12), elecMat);
    elecR.position.set(0.56, 0.36, 0);
    salineGroup.add(salGlass, salLiquid, elecL, elecR);
    scene.add(salineGroup);

    // Circuit wires connecting Generator -> Bulb -> Ammeter -> Sample -> Generator
    scene.add(
      createWire(
        [
          gen.posTerminal,
          [-2.6, tableY + 0.28, -0.75],
          [-0.45, tableY + 0.25, bulbZ],
        ],
        0xef4444
      )
    );
    scene.add(
      createWire(
        [
          [0.45, tableY + 0.25, bulbZ],
          [1.6, tableY + 0.26, -0.65],
          [2.53, tableY + 0.28, 0.1],
        ],
        0xf59e0b
      )
    );
    scene.add(
      createWire(
        [
          [2.97, tableY + 0.28, 0.1],
          [2.45, tableY + 0.26, sampleZ],
          [1.45, tableY + 0.45, sampleZ],
        ],
        0x1e293b
      )
    );
    scene.add(
      createWire(
        [
          [-1.45, tableY + 0.45, sampleZ],
          [-2.35, tableY + 0.26, sampleZ],
          gen.negTerminal,
        ],
        0x1e293b
      )
    );

    // Animated current arrows along closed loop
    const loopCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-2.6, tableY + 0.35, -0.65),
        new THREE.Vector3(-1.3, tableY + 0.35, -0.75),
        new THREE.Vector3(1.4, tableY + 0.35, -0.65),
        new THREE.Vector3(2.65, tableY + 0.35, 0.4),
        new THREE.Vector3(1.6, tableY + 0.52, sampleZ),
        new THREE.Vector3(0, tableY + 0.52, sampleZ),
        new THREE.Vector3(-1.6, tableY + 0.52, sampleZ),
        new THREE.Vector3(-2.4, tableY + 0.35, 0.35),
      ],
      true
    );
    const currentArrows = createCurrentArrows(loopCurve, 14, 0xfacc15);
    scene.add(currentArrows.group);

    // Labels (scale.x >= 1.1, positioned cleanly below top 12%)
    const verdictLabel = createDynamicLabel('Cuivre : CONDUCTEUR · 499 mA', '#4ade80');
    verdictLabel.sprite.position.set(0, tableY + 1.55, 0.25);
    verdictLabel.sprite.scale.set(2.35, 0.42, 1);
    scene.add(verdictLabel.sprite);

    const sampleLabel = createDynamicLabel('Échantillon : 15 cm', '#38bdf8');
    sampleLabel.sprite.position.set(0, tableY + 0.98, sampleZ);
    sampleLabel.sprite.scale.set(1.9, 0.34, 1);
    scene.add(sampleLabel.sprite);

    return {
      scene,
      cameraPos: [0.0, 2.75, 6.75] as [number, number, number],
      targetPos: [0.0, 0.88, 0.1] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const res = computeConductivityBench(params.material, params.voltage, params.length);
        gen.setVoltage(res.voltageV, 'V');
        ammeter.setReading(
          `${res.currentMa.toFixed(0)} mA`,
          res.material.isConductor ? '#4ade80' : '#fb7185'
        );

        // Scale sample bar & slide crocodile clips to match lengthCm (5..30 cm)
        const barLen = 0.72 + ((res.lengthCm - 5) / 25) * 1.48;
        const halfSpan = res.material.isLiquid ? 0.62 : barLen / 2;
        clipL.position.x = -halfSpan - 0.12;
        clipR.position.x = halfSpan + 0.12;

        const isGlass = res.matIdx === 7;
        salineGroup.visible = res.material.isLiquid;
        sampleBar.visible = !res.material.isLiquid && !isGlass;
        sampleGlassBar.visible = isGlass;

        sampleBar.scale.set(1, barLen, 1);
        sampleGlassBar.scale.set(1, barLen, 1);
        sampleMat.color.setHex(res.material.colorHex);
        sampleMat.metalness = res.material.metalness;
        sampleMat.roughness = res.material.roughness;

        // Bulb glow & point light
        const flicker = res.lampOn ? 1 + 0.04 * Math.sin(elapsed * 12) : 0;
        filamentMat.emissiveIntensity = res.lampOn ? 0.4 + res.brightness * 3.0 * flicker : 0.05;
        haloMat.opacity = res.lampOn ? Math.min(0.65, res.brightness * 0.48) : 0;
        bulbLight.intensity = res.lampOn ? res.brightness * 2.2 : 0;

        // Current flow beads strictly driven by elapsed
        const speed = 0.08 + Math.min(0.85, res.currentA * 0.65);
        currentArrows.update(elapsed * speed, res.lampOn, false);

        verdictLabel.setText(
          `${res.material.nameFr} · ${res.material.isConductor ? 'CONDUCTEUR' : 'ISOLANT'} (${res.currentMa.toFixed(0)} mA)`,
          res.material.isConductor ? '#4ade80' : '#fb7185'
        );
        sampleLabel.setText(
          res.material.isLiquid ? 'Cuve eau salée (ions mobiles)' : `Longueur L = ${res.lengthCm} cm`,
          '#38bdf8'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 5. TWO-FORCES-EQUILIBRIUM-3AC — 3AC S2 : Plaque + 2 Dynamomètres + Vecteurs
  // ==========================================================================
  const tableY = 0.17;
  scene.add(createBench(9.6, 4.6, isReal, textures));

  const metalTex = createBrushedMetalTexture('#94a3b8');
  textures.push(metalTex);
  const standMat = new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.78, roughness: 0.3 });

  const centerY = tableY + 1.55;
  const standX = 3.55;

  // Left & Right lab stands
  [-standX, standX].forEach((sx) => {
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.12, 1.05),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 })
    );
    base.position.set(sx, tableY + 0.06, 0);
    base.receiveShadow = true;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.75, 16), standMat);
    rod.position.set(sx, tableY + 1.45, 0);
    rod.castShadow = true;
    scene.add(base, rod);
  });

  // Reference horizontal collinearity line (angle 180°)
  const refLine = new THREE.Mesh(
    new THREE.BoxGeometry(standX * 2 - 0.4, 0.015, 0.015),
    new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.5 })
  );
  refLine.position.set(0, centerY, -0.22);
  scene.add(refLine);

  // Factory for realistic spring dynamometer (oriented along +X locally from anchor x=0 toward hook)
  const createDynamometer = (accentHex: number) => {
    const root = new THREE.Group();
    const clamp = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.24, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 })
    );
    root.add(clamp);

    const bodyLen = 1.42;
    const tube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, bodyLen, 24, 1, true),
      createGlassMaterial(1.52, 0xe0f2fe, 0.28)
    );
    tube.rotation.z = -Math.PI / 2;
    tube.position.x = 0.85;
    tube.renderOrder = 4;
    root.add(tube);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.17, 0.17, 0.1, 20),
      new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.4, metalness: 0.25 })
    );
    cap.rotation.z = -Math.PI / 2;
    cap.position.x = 0.16;
    root.add(cap);

    // Internal helical spring stretched dynamically
    const springGeo = createHelixSpringGeometry(10, 0.075, 0.72);
    const spring = new THREE.Mesh(
      springGeo,
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 })
    );
    spring.rotation.z = -Math.PI / 2;
    spring.position.x = 0.22;
    root.add(spring);

    // Colored indicator slider + hook rod
    const indicator = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 0.12, 18),
      new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 0.35 })
    );
    indicator.rotation.z = -Math.PI / 2;
    root.add(indicator);

    const hookRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.65, 10),
      standMat
    );
    hookRod.rotation.z = -Math.PI / 2;
    root.add(hookRod);

    const setForce = (forceN: number) => {
      const ext = 0.35 + (forceN / 10) * 0.65;
      spring.scale.set(1, ext, 1);
      const sliderX = 0.22 + 0.72 * ext;
      indicator.position.x = sliderX;
      hookRod.position.x = sliderX + 0.32;
    };

    return { root, setForce };
  };

  const dynL = createDynamometer(0xef4444);
  dynL.root.position.set(-standX, centerY, 0);
  scene.add(dynL.root);

  const dynR = createDynamometer(0x3b82f6);
  dynR.root.position.set(standX, centerY, 0);
  dynR.root.rotation.z = Math.PI;
  scene.add(dynR.root);

  // Center light plaque (translucent lab card or brass-framed Moroccan sign in real mode)
  const plaqueGroup = new THREE.Group();
  plaqueGroup.position.set(0, centerY, 0);
  scene.add(plaqueGroup);

  const plaqueMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.72, 0.05),
    new THREE.MeshStandardMaterial({
      color: isReal ? 0x1e3a8a : 0x0f766e,
      roughness: 0.38,
      metalness: isReal ? 0.35 : 0.15,
    })
  );
  plaqueMesh.castShadow = true;
  plaqueGroup.add(plaqueMesh);

  const frameMat = new THREE.MeshStandardMaterial({
    color: isReal ? 0xf59e0b : 0x38bdf8,
    metalness: 0.75,
    roughness: 0.25,
  });
  const borderTop = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.05, 0.07), frameMat);
  borderTop.position.y = 0.36;
  const borderBot = borderTop.clone();
  borderBot.position.y = -0.36;
  plaqueGroup.add(borderTop, borderBot);

  // Attachment eyelets on left & right edges of plaque
  const ringGeo = new THREE.TorusGeometry(0.08, 0.02, 10, 18);
  const eyeL = new THREE.Mesh(ringGeo, standMat);
  eyeL.position.set(-0.62, 0, 0);
  const eyeR = new THREE.Mesh(ringGeo, standMat);
  eyeR.position.set(0.62, 0, 0);
  plaqueGroup.add(eyeL, eyeR);

  // Glowing equilibrium halo around center of plaque
  const eqRingMat = new THREE.MeshBasicMaterial({
    color: 0x22c55e,
    transparent: true,
    opacity: 0.7,
    side: THREE.DoubleSide,
  });
  const eqRing = new THREE.Mesh(new THREE.RingGeometry(0.58, 0.68, 36), eqRingMat);
  eqRing.position.z = 0.04;
  plaqueGroup.add(eqRing);

  // Tension cords (cylinders updated every frame from plaque eyelets to dynamometer hooks)
  const cordMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.5 });
  const cordL = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 8), cordMat);
  const cordR = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 8), cordMat);
  scene.add(cordL, cordR);

  const orientCord = (mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) => {
    const d = b.clone().sub(a);
    const len = Math.max(0.05, d.length());
    mesh.position.copy(a).addScaledVector(d, 0.5);
    mesh.scale.set(1, len, 1);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  };

  // Crisp 3D Force Vectors: F1 (red), F2 (blue), Resultant R (amber/emerald)
  const vecF1 = create3DVectorArrow(0xef4444);
  const vecF2 = create3DVectorArrow(0x3b82f6);
  const vecR = create3DVectorArrow(0xf59e0b);
  scene.add(vecF1.group, vecF2.group, vecR.group);

  // Dynamic Labels (scale.x >= 1.1, positioned cleanly below top 12%)
  const lblF1 = createDynamicLabel('F1 = 5.0 N', '#f87171');
  lblF1.sprite.scale.set(1.55, 0.34, 1);
  scene.add(lblF1.sprite);

  const lblF2 = createDynamicLabel('F2 = 5.0 N', '#60a5fa');
  lblF2.sprite.scale.set(1.55, 0.34, 1);
  scene.add(lblF2.sprite);

  const lblStatus = createDynamicLabel('ÉQUILIBRE : F1 + F2 = 0', '#4ade80');
  lblStatus.sprite.position.set(0, tableY + 2.52, 0.1);
  lblStatus.sprite.scale.set(2.45, 0.42, 1);
  scene.add(lblStatus.sprite);

  return {
    scene,
    cameraPos: [0.0, 2.25, 7.35] as [number, number, number],
    targetPos: [0.0, 1.48, 0] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>) => {
      const res = computeTwoForcesEquilibrium(params.f1, params.f2, params.angleOffset);
      const offRad = (res.angleOffsetDeg * Math.PI) / 180;

      dynL.setForce(res.f1);
      dynR.setForce(res.f2);

      // Position right dynamometer along angleOffset on right stand
      const rightAnchorY = Math.max(tableY + 0.55, Math.min(tableY + 2.65, centerY + Math.sin(offRad) * 1.45));
      dynR.root.position.set(standX, rightAnchorY, 0);
      dynR.root.rotation.z = Math.PI + offRad;

      // Plaque shifts & tilts toward resultant when unbalanced (animated gently with elapsed!)
      const wobble = res.isEquilibrium ? 0 : 0.04 * Math.sin(elapsed * 4.5);
      const shiftX = Math.max(-0.55, Math.min(0.55, res.rx * 0.085)) + (res.rx !== 0 ? wobble * Math.sign(res.rx) : 0);
      const shiftY = Math.max(-0.42, Math.min(0.42, res.ry * 0.085)) + (res.ry !== 0 ? wobble * Math.sign(res.ry) : 0);
      plaqueGroup.position.set(shiftX, centerY + shiftY, 0);
      plaqueGroup.rotation.z = res.isEquilibrium ? 0 : offRad * 0.45 + 0.03 * Math.sin(elapsed * 3.8);

      eqRingMat.color.setHex(res.isEquilibrium ? 0x22c55e : 0xf59e0b);
      eqRingMat.opacity = res.isEquilibrium ? 0.72 + 0.18 * Math.sin(elapsed * 3) : 0.28;

      // Update tension cords
      const pL = new THREE.Vector3(-0.62, 0, 0).applyMatrix4(plaqueGroup.matrixWorld);
      const pR = new THREE.Vector3(0.62, 0, 0).applyMatrix4(plaqueGroup.matrixWorld);
      plaqueGroup.updateMatrixWorld();
      pL.set(-0.62, 0, 0).applyMatrix4(plaqueGroup.matrixWorld);
      pR.set(0.62, 0, 0).applyMatrix4(plaqueGroup.matrixWorld);

      const hookL = new THREE.Vector3(-standX + 1.45, centerY, 0);
      const hookR = new THREE.Vector3(
        standX - Math.cos(offRad) * 1.45,
        rightAnchorY - Math.sin(offRad) * 1.45,
        0
      );
      orientCord(cordL, pL, hookL);
      orientCord(cordR, pR, hookR);

      // Update 3D force vectors
      const scaleN = 0.22;
      const dir1 = new THREE.Vector3(-1, 0, 0);
      const dir2 = new THREE.Vector3(Math.cos(offRad), Math.sin(offRad), 0);
      const originL = new THREE.Vector3(pL.x, pL.y, 0.12);
      const originR = new THREE.Vector3(pR.x, pR.y, 0.12);
      vecF1.setVector(originL, dir1, res.f1 * scaleN);
      vecF2.setVector(originR, dir2, res.f2 * scaleN);

      const originC = new THREE.Vector3(shiftX, centerY + shiftY, 0.16);
      const dirR = new THREE.Vector3(res.rx, res.ry, 0);
      vecR.setColor(res.isEquilibrium ? 0x22c55e : 0xf59e0b);
      vecR.setVector(originC, dirR, res.resultantN * scaleN);

      lblF1.sprite.position.set(pL.x - 0.85, pL.y - 0.42, 0.18);
      lblF1.setText(`F1 = ${res.f1.toFixed(1)} N`, '#f87171');

      lblF2.sprite.position.set(pR.x + 0.85, pR.y - 0.42 + Math.sin(offRad) * 0.35, 0.18);
      lblF2.setText(`F2 = ${res.f2.toFixed(1)} N (${res.angleOffsetDeg >= 0 ? '+' : ''}${res.angleOffsetDeg}°)`, '#60a5fa');

      lblStatus.setText(
        res.isEquilibrium
          ? `ÉQUILIBRE : ‖R‖ = 0.00 N · θ = 180°`
          : `DÉSÉQUILIBRE : ‖R‖ = ${res.resultantN.toFixed(2)} N · θ = ${res.angleBetweenDeg.toFixed(0)}°`,
        res.isEquilibrium ? '#4ade80' : '#fbbf24'
      );
    },
    dispose: disposeAll,
  };
}
