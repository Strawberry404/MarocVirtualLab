import * as THREE from 'three';
import type { CreatedScene } from '../components/LabViewport';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createDynamicLabel,
  createFlameShaderMaterial,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createMultimeter,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createCausticFloorShaderMaterial,
  createGlowingBeamMaterial,
  createLabWoodTexture,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';
import {
  computeAirComposition,
  computeChemicalReactionIntro,
  computeConvergingLens2AC,
  computeLightSourcesReceptors,
  computeNaturalSynthetic,
  PETROLEUM_FRACTIONS,
} from './wave9B_Labs';

export type LabSceneController = CreatedScene;

// ============================================================================
// SHARED BENCH, RAY & CANVAS TEXTURE HELPERS — WAVE 9B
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

/** Positions & scales a unit-height Y-axis cylinder mesh between points a and b */
const _rayMid = new THREE.Vector3();
const _rayDir = new THREE.Vector3();
const _rayUp = new THREE.Vector3(0, 1, 0);
const _rayQuat = new THREE.Quaternion();

function setCylinderBetween(mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3, radiusScale = 1): void {
  _rayDir.subVectors(b, a);
  const len = _rayDir.length();
  if (len < 1e-4) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;
  _rayMid.addVectors(a, b).multiplyScalar(0.5);
  mesh.position.copy(_rayMid);
  _rayDir.divideScalar(len);
  _rayQuat.setFromUnitVectors(_rayUp, _rayDir);
  mesh.quaternion.copy(_rayQuat);
  mesh.scale.set(radiusScale, len, radiusScale);
}

function createCylinderGradTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 512);
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.85)';
  ctx.fillStyle = 'rgba(241, 245, 249, 0.92)';
  ctx.font = 'bold 22px Inter, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  // 5 major divisions (1/5 to 5/5) + minor ticks
  for (let i = 1; i <= 25; i++) {
    const frac = i / 25;
    const y = 480 - frac * 440;
    const isFifth = i % 5 === 0;
    ctx.lineWidth = isFifth ? 4 : 2;
    ctx.strokeStyle = i === 5 ? '#38bdf8' : 'rgba(241, 245, 249, 0.78)';
    ctx.beginPath();
    ctx.moveTo(86, y);
    ctx.lineTo(isFifth ? 144 : 118, y);
    ctx.stroke();
    if (isFifth) {
      const k = i / 5;
      ctx.fillStyle = k === 1 ? '#38bdf8' : '#f8fafc';
      ctx.fillText(`${k}/5`, 152, y);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createOpticalRailTexture(minLabel: number, maxLabel: number, unit: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, 1024, 128);
  ctx.strokeStyle = '#64748b';
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 24px Inter, monospace';
  ctx.textAlign = 'center';

  const steps = 40;
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const x = 32 + frac * 960;
    const isMajor = i % 5 === 0;
    ctx.lineWidth = isMajor ? 4 : 2;
    ctx.strokeStyle = isMajor ? '#38bdf8' : '#64748b';
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, isMajor ? 48 : 26);
    ctx.stroke();
    if (isMajor) {
      const val = minLabel + frac * (maxLabel - minLabel);
      ctx.fillStyle = '#f8fafc';
      ctx.fillText(`${val.toFixed(unit === 'm' ? 1 : 0)}${unit}`, x, 92);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createInfoPlaque(
  title: string,
  line1: string,
  line2: string,
  accentHex: string,
  textures: THREE.Texture[]
): THREE.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = 440;
  canvas.height = 200;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#071222';
  ctx.fillRect(0, 0, 440, 200);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, 432, 192);

  ctx.fillStyle = accentHex;
  ctx.font = 'bold 24px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 220, 44);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 22px Inter, sans-serif';
  ctx.fillText(line1, 220, 102);

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 20px Inter, sans-serif';
  ctx.fillText(line2, 220, 150);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  textures.push(tex);
  return new THREE.Mesh(
    new THREE.PlaneGeometry(2.3, 1.05),
    new THREE.MeshBasicMaterial({ map: tex })
  );
}

/** Builds a crisp glowing F-shaped arrow object for the 2AC optical bench */
function createGlowingFObject(colorHex: number, opacity = 1.0): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.75,
    roughness: 0.25,
    transparent: opacity < 1,
    opacity,
  });
  // Vertical stem from y = 0 to y = 1.0
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.86, 12), mat);
  stem.position.y = 0.43;
  // Arrowhead at top y = 0.93
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.18, 12), mat);
  head.position.y = 0.91;
  // Horizontal F bars projecting toward +Z for clear orientation
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.26), mat);
  topBar.position.set(0, 0.78, 0.13);
  const midBar = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 0.18), mat);
  midBar.position.set(0, 0.48, 0.09);
  group.add(stem, head, topBar, midBar);
  return group;
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 9B (5 OFFICIAL MOROCCAN 2AC 3D LABS)
// ============================================================================

export function createWave9BScene(labId: string, labMode: LabMode = 'lab'): LabSceneController {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  const disposeAll = () => {
    textures.forEach((t) => t.dispose());
    disposeScene(scene);
  };

  // ==========================================================================
  // 1. AIR-COMPOSITION-VOLUME — Bougie sous éprouvette graduée & masse 1 L air
  // ==========================================================================
  if (labId === 'air-composition-volume') {
    const bench = createWoodBench(9.2, 4.6, isReal, textures);
    scene.add(bench);
    const tableY = 0.16;

    const gradTex = createCylinderGradTexture();
    const metalTex = createBrushedMetalTexture('#cbd5e1');
    textures.push(gradTex, metalTex);

    // Contact shadow under trough
    const troughShadow = createSoftContactShadow(1.65, 0.45);
    troughShadow.position.set(-0.55, tableY + 0.005, 0);
    scene.add(troughShadow);

    // Wide circular borosilicate glass trough at x = -0.55
    const troughX = -0.55;
    const troughR = 1.48;
    const troughH = 0.68;
    const troughGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(troughR, troughR * 0.96, troughH, 40, 1, true),
      createGlassMaterial(1.52, 0xdbeafe, 0.28)
    );
    troughGlass.position.set(troughX, tableY + troughH / 2, 0);
    scene.add(troughGlass);

    const troughRim = new THREE.Mesh(
      new THREE.TorusGeometry(troughR, 0.025, 12, 48),
      createGlassMaterial(1.52, 0xeef8ff, 0.42)
    );
    troughRim.rotation.x = Math.PI / 2;
    troughRim.position.set(troughX, tableY + troughH, 0);
    scene.add(troughRim);

    // Caustic trough floor
    const causticMat = createCausticFloorShaderMaterial(0x0c344d);
    const troughFloor = new THREE.Mesh(new THREE.CircleGeometry(troughR * 0.94, 40), causticMat);
    troughFloor.rotation.x = -Math.PI / 2;
    troughFloor.position.set(troughX, tableY + 0.02, 0);
    scene.add(troughFloor);

    // Colored water body + animated wave shader surface in trough
    const troughWaterH = 0.44;
    const troughWaterBody = new THREE.Mesh(
      new THREE.CylinderGeometry(troughR * 0.94, troughR * 0.92, troughWaterH, 36),
      createLiquidMaterial(0x0284c7, 0.56, 0.08)
    );
    troughWaterBody.position.set(troughX, tableY + troughWaterH / 2 + 0.01, 0);
    scene.add(troughWaterBody);

    const waterWaveMat = createWaterWaveShaderMaterial({
      deepColor: 0x0369a1,
      shallowColor: 0x38bdf8,
      opacity: 0.72,
      mode: 2,
    });
    waterWaveMat.uniforms.uAmplitude.value = 0.018;
    const troughSurface = new THREE.Mesh(new THREE.CircleGeometry(troughR * 0.93, 40), waterWaveMat);
    troughSurface.rotation.x = -Math.PI / 2;
    troughSurface.position.set(troughX, tableY + troughWaterH + 0.015, 0);
    scene.add(troughSurface);

    // Floating candle assembly (rises slightly with water inside cylinder)
    const candleGroup = new THREE.Group();
    candleGroup.position.set(troughX, tableY + troughWaterH, 0);
    scene.add(candleGroup);

    const cork = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.07, 24),
      new THREE.MeshStandardMaterial({ color: 0xb47b47, roughness: 0.85 })
    );
    cork.position.y = 0.02;
    const wax = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.15, 0.42, 20),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.55 })
    );
    wax.position.y = 0.24;
    const wick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 0.08, 8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b })
    );
    wick.position.y = 0.48;
    candleGroup.add(cork, wax, wick);

    const flameMat = createFlameShaderMaterial();
    flameMat.uniforms.uComplete.value = 0.08; // warm candle yellow-orange flame
    const flameMesh = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.42, 16, 12, true), flameMat);
    flameMesh.position.y = 0.69;
    candleGroup.add(flameMesh);

    const candleLight = new THREE.PointLight(0xffb347, 2.2, 5.5);
    candleLight.position.set(0, 0.72, 0);
    candleGroup.add(candleLight);

    // Inverted graduated glass cylinder (open at bottom, closed rounded top)
    const cylR = 0.66;
    const cylH = 2.65;
    const cylBaseY = tableY + 0.14;
    const cylWall = new THREE.Mesh(
      new THREE.CylinderGeometry(cylR, cylR, cylH, 40, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.26)
    );
    cylWall.position.set(troughX, cylBaseY + cylH / 2, 0);
    scene.add(cylWall);

    const cylTopCap = new THREE.Mesh(
      new THREE.CylinderGeometry(cylR, cylR, 0.05, 40),
      createGlassMaterial(1.52, 0xeef8ff, 0.34)
    );
    cylTopCap.position.set(troughX, cylBaseY + cylH, 0);
    scene.add(cylTopCap);

    // Graduation overlay cylinder (rotated PI so u=0.5 faces +Z camera without mirroring)
    const gradOverlay = new THREE.Mesh(
      new THREE.CylinderGeometry(cylR + 0.008, cylR + 0.008, cylH * 0.92, 40, 1, true),
      new THREE.MeshBasicMaterial({ map: gradTex, transparent: true, depthWrite: false, side: THREE.FrontSide })
    );
    gradOverlay.position.set(troughX, cylBaseY + cylH / 2, 0);
    gradOverlay.rotation.y = Math.PI;
    scene.add(gradOverlay);

    // Inner rising colored water column inside the graduated cylinder
    const innerWaterGeo = new THREE.CylinderGeometry(cylR * 0.93, cylR * 0.93, 1.0, 36);
    const innerWaterMat = createLiquidMaterial(0x0ea5e9, 0.64, 0.06);
    const innerWaterMesh = new THREE.Mesh(innerWaterGeo, innerWaterMat);
    innerWaterMesh.position.set(troughX, tableY + troughWaterH, 0);
    scene.add(innerWaterMesh);

    const meniscus = new THREE.Mesh(
      new THREE.TorusGeometry(cylR * 0.9, 0.018, 10, 36),
      new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 0.45 })
    );
    meniscus.rotation.x = Math.PI / 2;
    scene.add(meniscus);

    // Floating N2 (blue diatomic) & O2 (red diatomic) molecules inside the air column
    const n2Mat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x1d4ed8, emissiveIntensity: 0.35, roughness: 0.3 });
    const o2Mat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.45, roughness: 0.3 });
    const atomGeo = new THREE.SphereGeometry(0.042, 12, 12);

    const createDiatomic = (mat: THREE.Material) => {
      const g = new THREE.Group();
      const s1 = new THREE.Mesh(atomGeo, mat);
      const s2 = new THREE.Mesh(atomGeo, mat);
      s1.position.x = -0.032;
      s2.position.x = 0.032;
      g.add(s1, s2);
      return g;
    };

    const n2Mols: { group: THREE.Group; phase: number; rFrac: number; hFrac: number }[] = [];
    for (let i = 0; i < 16; i++) {
      const g = createDiatomic(n2Mat);
      scene.add(g);
      n2Mols.push({
        group: g,
        phase: i * 1.17,
        rFrac: 0.2 + ((i * 37) % 100) / 145,
        hFrac: 0.12 + ((i * 53) % 100) / 118,
      });
    }

    const o2Mols: { group: THREE.Group; phase: number; rFrac: number; hFrac: number; threshold: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const g = createDiatomic(o2Mat);
      scene.add(g);
      o2Mols.push({
        group: g,
        phase: i * 1.63 + 0.5,
        rFrac: 0.18 + ((i * 41) % 100) / 150,
        hFrac: 0.14 + ((i * 61) % 100) / 122,
        threshold: (i + 0.5) / 8,
      });
    }

    // Right side: Electronic mass balance + live digital readout showing m = 1.29 * V
    const scaleX = 2.25;
    const scaleGroup = new THREE.Group();
    scaleGroup.position.set(scaleX, tableY, 0.2);
    scene.add(scaleGroup);

    const scaleBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.56, 1.5),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.4 })
    );
    scaleBody.position.y = 0.28;
    scaleBody.castShadow = true;
    const scalePan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.65, 0.06, 28),
      new THREE.MeshStandardMaterial({ map: metalTex, roughness: 0.28, metalness: 0.8 })
    );
    scalePan.position.set(0, 0.59, -0.15);
    scaleGroup.add(scaleBody, scalePan);

    // Inflated air sphere sitting on the precision balance
    const airBall = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 24, 24),
      createGlassMaterial(1.52, 0x7dd3fc, 0.36)
    );
    airBall.position.set(0, 1.03, -0.15);
    scaleGroup.add(airBall);

    // Digital LCD screen on the front of the balance (strictly above tableY = 0)
    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 320;
    lcdCanvas.height = 140;
    const lcdCtx = lcdCanvas.getContext('2d')!;
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    textures.push(lcdTex);
    const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 0.48), new THREE.MeshBasicMaterial({ map: lcdTex }));
    lcdMesh.position.set(0, 0.28, 0.76);
    scaleGroup.add(lcdMesh);

    let lastLcdKey = '';
    const drawScaleLcd = (volMl: number, massG: number, risePct: number) => {
      const k = `${volMl}-${massG.toFixed(2)}-${risePct.toFixed(1)}`;
      if (k === lastLcdKey) return;
      lastLcdKey = k;
      lcdCtx.fillStyle = '#04121b';
      lcdCtx.fillRect(0, 0, 320, 140);
      lcdCtx.strokeStyle = '#38bdf8';
      lcdCtx.lineWidth = 4;
      lcdCtx.strokeRect(3, 3, 314, 134);
      lcdCtx.fillStyle = '#94a3b8';
      lcdCtx.font = 'bold 20px Inter, sans-serif';
      lcdCtx.textAlign = 'center';
      lcdCtx.fillText(`MASSE DE ${volMl.toFixed(0)} mL D’AIR`, 160, 32);
      lcdCtx.fillStyle = '#34d399';
      lcdCtx.font = 'bold 42px JetBrains Mono, monospace';
      lcdCtx.fillText(`${massG.toFixed(2)} g`, 160, 82);
      lcdCtx.fillStyle = '#fbbf24';
      lcdCtx.font = 'bold 18px Inter, sans-serif';
      lcdCtx.fillText(`ρ = 1,29 g/L · Eau +${risePct.toFixed(1)} %`, 160, 120);
      lcdTex.needsUpdate = true;
    };

    if (isReal) {
      // Diving air tank + Toubkal altitude density comparison plaque
      const tank = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.2, 1.05, 20),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3, metalness: 0.65 })
      );
      tank.position.set(-3.1, tableY + 0.55, -0.5);
      tank.castShadow = true;
      const tankValve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.08, 0.18, 12),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
      );
      tankValve.position.set(-3.1, tableY + 1.15, -0.5);
      scene.add(tank, tankValve);

      const plaque = createInfoPlaque(
        'PLONGÉE & ALTITUDE (TOUBKAL)',
        'Niveau mer : 1,29 g/L (21% O₂)',
        'Sommet 4167 m : 0,80 g/L (air raréfié)',
        '#38bdf8',
        textures
      );
      plaque.position.set(2.25, tableY + 1.95, -0.85);
      scene.add(plaque);
    }

    const cylLabel = createDynamicLabel('Eau +0 mL (0%) · 78% N₂ / 21% O₂', '#38bdf8');
    cylLabel.sprite.position.set(troughX, tableY + 3.05, 0);
    cylLabel.sprite.scale.set(2.2, 0.38, 1);
    scene.add(cylLabel.sprite);

    const massLabel = createDynamicLabel('m = 0,65 g (ρ = 1,29 g/L)', '#34d399');
    massLabel.sprite.position.set(scaleX, tableY + 1.48, 0.2);
    massLabel.sprite.scale.set(2.0, 0.36, 1);
    scene.add(massLabel.sprite);

    return {
      scene,
      cameraPos: [0.65, 2.75, 7.6] as [number, number, number],
      targetPos: [0.55, 1.35, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const r = computeAirComposition(params.airVol ?? 500, params.o2Pct ?? 21, params.burnTime ?? 20);

        waterWaveMat.uniforms.uTime.value = elapsed;
        causticMat.uniforms.uTime.value = elapsed;
        flameMat.uniforms.uTime.value = elapsed;

        // Rising water column inside inverted graduated cylinder
        const baseWaterY = tableY + troughWaterH;
        const maxAirSpan = cylH - (troughWaterH - 0.14) - 0.15;
        const riseH = maxAirSpan * (r.risePct / 100);
        const totalInnerH = Math.max(0.05, troughWaterH - 0.14 + riseH);

        innerWaterMesh.scale.y = totalInnerH;
        innerWaterMesh.position.y = cylBaseY + totalInnerH / 2;
        const waterTopY = cylBaseY + totalInnerH;
        meniscus.position.set(troughX, waterTopY, 0);

        // Candle floats smoothly on rising inner water surface
        const bob = Math.sin(elapsed * 2.4) * 0.012;
        candleGroup.position.y = Math.max(baseWaterY, waterTopY) - 0.02 + bob;

        // Flame flickers and extinguishes smoothly when O2 runs out
        const flicker = 0.92 + 0.12 * Math.sin(elapsed * 14.0) * Math.cos(elapsed * 9.3);
        const fScale = r.flameIntensity * flicker;
        flameMesh.visible = r.flameAlive && fScale > 0.03;
        flameMesh.scale.set(
          Math.max(0.01, fScale * 0.95),
          Math.max(0.01, fScale * 1.1),
          Math.max(0.01, fScale * 0.95)
        );
        candleLight.intensity = r.flameAlive ? 2.4 * r.flameIntensity * flicker : 0;

        // Animate N2 (blue) & O2 (red) molecules inside the gas volume above waterTopY
        const airBottomY = waterTopY + 0.16;
        const airTopY = cylBaseY + cylH - 0.14;
        const airSpanY = Math.max(0.25, airTopY - airBottomY);

        n2Mols.forEach((m, idx) => {
          const ang = elapsed * (0.75 + (idx % 3) * 0.25) + m.phase;
          const rad = cylR * 0.72 * m.rFrac;
          const yOff = (m.hFrac + 0.12 * Math.sin(elapsed * 1.5 + m.phase)) % 1;
          const safeY = airBottomY + Math.max(0.05, Math.min(0.95, yOff)) * airSpanY;
          m.group.position.set(troughX + Math.cos(ang) * rad, safeY, Math.sin(ang) * rad);
          m.group.rotation.set(elapsed * 1.2 + m.phase, elapsed * 0.9, 0);
        });

        // Show O2 molecules proportional to remaining O2
        const visibleO2Frac = (r.o2Pct / 40) * (1 - r.consumedFrac);
        o2Mols.forEach((m, idx) => {
          const active = m.threshold <= visibleO2Frac * 1.45 && r.flameAlive;
          m.group.visible = active;
          if (!active) return;
          const ang = -elapsed * (0.95 + (idx % 3) * 0.2) + m.phase;
          const rad = cylR * 0.68 * m.rFrac;
          const yOff = (m.hFrac + 0.14 * Math.cos(elapsed * 1.8 + m.phase)) % 1;
          const safeY = airBottomY + Math.max(0.05, Math.min(0.95, yOff)) * airSpanY;
          m.group.position.set(troughX + Math.cos(ang) * rad, safeY, Math.sin(ang) * rad);
          m.group.rotation.set(elapsed * 1.5, elapsed * 1.1 + m.phase, 0);
        });

        // Scale air balloon subtly with airVol
        const ballScale = 0.68 + ((r.airVol - 200) / 800) * 0.48;
        airBall.scale.setScalar(ballScale);
        airBall.position.y = 0.42 + 0.42 * ballScale;

        drawScaleLcd(r.airVol, r.massAirG, r.risePct);
        cylLabel.setText(
          r.flameAlive
            ? `Eau +${r.vWaterRiseMl.toFixed(0)} mL (${r.risePct.toFixed(1)}%) · O₂ en combustion`
            : `Éteinte ! Eau +${r.vWaterRiseMl.toFixed(0)} mL (${r.risePct.toFixed(1)}%)`,
          r.flameAlive ? '#fbbf24' : '#38bdf8'
        );
        massLabel.setText(`m = ${r.massAirG.toFixed(2)} g (${r.airVol.toFixed(0)} mL)`, '#34d399');
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 2. CHEMICAL-REACTION-INTRO — Fe+S (aimant), Bicarb+Vinaigre (eau chaux), Glace
  // ==========================================================================
  if (labId === 'chemical-reaction-intro') {
    const bench = createWoodBench(9.4, 4.6, isReal, textures);
    scene.add(bench);
    const tableY = 0.16;

    const metalTex = createBrushedMetalTexture('#cbd5e1');
    textures.push(metalTex);

    // Central Lavoisier Digital Balance at x = -0.8
    const balX = -0.8;
    const balGroup = new THREE.Group();
    balGroup.position.set(balX, tableY, 0);
    scene.add(balGroup);

    const balBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 0.34, 1.8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.35 })
    );
    balBase.position.y = 0.17;
    balBase.castShadow = true;
    const balPan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.82, 0.86, 0.06, 32),
      new THREE.MeshStandardMaterial({ map: metalTex, roughness: 0.25, metalness: 0.82 })
    );
    balPan.position.set(0, 0.38, -0.1);
    balGroup.add(balBase, balPan);

    const balCanvas = document.createElement('canvas');
    balCanvas.width = 320;
    balCanvas.height = 110;
    const balCtx = balCanvas.getContext('2d')!;
    const balTex = new THREE.CanvasTexture(balCanvas);
    textures.push(balTex);
    const balLcd = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 0.52), new THREE.MeshBasicMaterial({ map: balTex }));
    balLcd.position.set(0, 0.19, 0.91);
    balGroup.add(balLcd);

    let lastBalKey = '';
    const drawBal = (massG: number, isChem: boolean) => {
      const k = `${massG.toFixed(1)}-${isChem ? 1 : 0}`;
      if (k === lastBalKey) return;
      lastBalKey = k;
      balCtx.fillStyle = '#04121b';
      balCtx.fillRect(0, 0, 320, 110);
      balCtx.strokeStyle = isChem ? '#10b981' : '#f59e0b';
      balCtx.lineWidth = 4;
      balCtx.strokeRect(3, 3, 314, 104);
      balCtx.fillStyle = '#94a3b8';
      balCtx.font = 'bold 18px Inter, sans-serif';
      balCtx.textAlign = 'center';
      balCtx.fillText('BALANCE DE LAVOISIER (CONSERVÉE)', 160, 28);
      balCtx.fillStyle = '#34d399';
      balCtx.font = 'bold 42px JetBrains Mono, monospace';
      balCtx.fillText(`${massG.toFixed(1)} g`, 160, 78);
      balTex.needsUpdate = true;
    };

    const panTopY = tableY + 0.41;

    // --- GROUP A (Mode 0): Fer + Soufre -> FeS + Bunsen + Magnet test ---
    const feGroup = new THREE.Group();
    scene.add(feGroup);

    // Crucible on balance pan
    const crucible = new THREE.Mesh(
      new THREE.CylinderGeometry(0.54, 0.36, 0.46, 28),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45 })
    );
    crucible.position.set(balX, panTopY + 0.23, -0.1);
    crucible.castShadow = true;
    feGroup.add(crucible);

    const powderMat = new THREE.MeshStandardMaterial({ color: 0xd4b23c, roughness: 0.85, metalness: 0.2 });
    const powderMound = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 14), powderMat);
    powderMound.scale.set(1, 0.45, 1);
    powderMound.position.set(balX, panTopY + 0.43, -0.1);
    feGroup.add(powderMound);

    // Side Bunsen flame heating indicator
    const bunsenBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.3, 0.14, 18),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.3 })
    );
    bunsenBase.position.set(balX - 1.55, tableY + 0.07, -0.1);
    const bunsenTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.07, 0.68, 14),
      new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.8, roughness: 0.25 })
    );
    bunsenTube.position.set(balX - 1.55, tableY + 0.45, -0.1);
    const bunsenFlameMat = createFlameShaderMaterial();
    bunsenFlameMat.uniforms.uComplete.value = 0.88;
    const bunsenFlame = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.56, 16, 10, true), bunsenFlameMat);
    bunsenFlame.position.set(balX - 1.55, tableY + 1.05, -0.1);
    feGroup.add(bunsenBase, bunsenTube, bunsenFlame);

    // Right station: Magnet test dish (x = 2.05)
    const magX = 2.05;
    const dish = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.62, 0.08, 28),
      createGlassMaterial(1.52, 0xeef8ff, 0.36)
    );
    dish.position.set(magX, tableY + 0.04, 0);
    feGroup.add(dish);

    // U-shaped red/blue magnet hovering over dish
    const magnetGroup = new THREE.Group();
    magnetGroup.position.set(magX, tableY + 1.05, 0);
    const magArch = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.08, 12, 24, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.3 })
    );
    magArch.position.y = 0.16;
    const poleN = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.38, 0.16),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
    );
    poleN.position.set(-0.32, 0, 0);
    const poleS = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.38, 0.16),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35 })
    );
    poleS.position.set(0.32, 0, 0);
    magnetGroup.add(magArch, poleN, poleS);
    feGroup.add(magnetGroup);

    // Iron filings / FeS grains on dish that jump to the magnet before reaction!
    const grainMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.72, roughness: 0.35 });
    const grains: { mesh: THREE.Mesh; bx: number; bz: number; phase: number }[] = [];
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.045, 0.06), grainMat);
      const ang = (i / 18) * Math.PI * 2;
      const rad = 0.12 + (i % 3) * 0.14;
      const bx = magX + Math.cos(ang) * rad;
      const bz = Math.sin(ang) * rad;
      m.position.set(bx, tableY + 0.1, bz);
      feGroup.add(m);
      grains.push({ mesh: m, bx, bz, phase: i * 0.73 });
    }

    // --- GROUP B (Mode 1): Bicarbonate + Vinaigre -> CO2 -> Limewater test tube ---
    const co2Group = new THREE.Group();
    scene.add(co2Group);

    // Erlenmeyer flask on balance pan
    const flaskGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.62, 1.05, 28, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.28)
    );
    flaskGlass.position.set(balX, panTopY + 0.54, -0.1);
    const flaskNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.32, 24, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.3)
    );
    flaskNeck.position.set(balX, panTopY + 1.22, -0.1);
    const stopper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.16, 0.16, 20),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 })
    );
    stopper.position.set(balX, panTopY + 1.38, -0.1);
    const vinegarLiq = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.56, 0.44, 24),
      createLiquidMaterial(0xfef08a, 0.55, 0.08)
    );
    vinegarLiq.position.set(balX, panTopY + 0.24, -0.1);
    co2Group.add(flaskGlass, flaskNeck, stopper, vinegarLiq);

    // Bent glass delivery tube from flask to limewater test tube at x = 2.05
    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(balX, panTopY + 1.36, -0.1),
      new THREE.Vector3(balX, panTopY + 1.92, -0.1),
      new THREE.Vector3(0.65, panTopY + 1.98, -0.1),
      new THREE.Vector3(magX, panTopY + 1.86, -0.1),
      new THREE.Vector3(magX, tableY + 0.35, -0.1),
    ]);
    const deliveryTube = new THREE.Mesh(
      new THREE.TubeGeometry(tubeCurve, 44, 0.045, 10, false),
      createGlassMaterial(1.52, 0xe0f2fe, 0.45)
    );
    co2Group.add(deliveryTube);

    // Limewater test tube stand & test tube
    const rackBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.12, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5 })
    );
    rackBase.position.set(magX, tableY + 0.06, -0.1);
    const limeTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 1.55, 24, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.28)
    );
    limeTube.position.set(magX, tableY + 0.9, -0.1);
    const limeLiquidMat = createLiquidMaterial(0xe0f2fe, 0.38, 0.12);
    const limeLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.95, 24), limeLiquidMat);
    limeLiquid.position.set(magX, tableY + 0.58, -0.1);
    co2Group.add(rackBase, limeTube, limeLiquid);

    // Animated CO2 gas bubbles in flask & limewater
    const bubbleMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x7dd3fc,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.85,
    });
    const bubbles: { mesh: THREE.Mesh; offset: number; inLime: boolean }[] = [];
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 10), bubbleMat);
      co2Group.add(m);
      bubbles.push({ mesh: m, offset: i / 16, inLime: i >= 8 });
    }

    // --- GROUP C (Mode 2): Fusion de la glace (Physical change H2O -> H2O) ---
    const iceGroup = new THREE.Group();
    scene.add(iceGroup);

    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.58, 1.15, 32, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.28)
    );
    beakerWall.position.set(balX, panTopY + 0.59, -0.1);
    const meltedWaterMat = createLiquidMaterial(0x38bdf8, 0.58, 0.06);
    const meltedWater = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.54, 1.0, 28), meltedWaterMat);
    meltedWater.position.set(balX, panTopY + 0.2, -0.1);
    iceGroup.add(beakerWall, meltedWater);

    const iceCubes: THREE.Mesh[] = [];
    const iceMat = createGlassMaterial(1.52, 0xbae6fd, 0.58);
    const iceOffsets: [number, number, number][] = [
      [-0.18, 0.28, -0.12],
      [0.18, 0.32, -0.05],
      [0.0, 0.58, -0.18],
      [-0.12, 0.62, 0.08],
      [0.16, 0.65, 0.05],
    ];
    iceOffsets.forEach(([ox, oy, oz], idx) => {
      const cube = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), iceMat);
      cube.position.set(balX + ox, panTopY + oy, -0.1 + oz);
      cube.rotation.set(idx * 0.4, idx * 0.7, idx * 0.2);
      iceGroup.add(cube);
      iceCubes.push(cube);
    });

    const physPlaque = createInfoPlaque(
      'TRANSFORMATION PHYSIQUE',
      'Glace H₂O(s)  →  Eau H₂O(l)',
      'Mêmes molécules · Réversible',
      '#fbbf24',
      textures
    );
    physPlaque.position.set(magX, tableY + 1.05, 0);
    iceGroup.add(physPlaque);

    if (isReal) {
      const realPlaque = createInfoPlaque(
        'VIE QUOTIDIENNE AU MAROC',
        'Pain qui lève / Rouille = Chimique',
        'Beurre ou glace fondue = Physique',
        '#34d399',
        textures
      );
      realPlaque.position.set(2.05, tableY + 2.25, -1.05);
      scene.add(realPlaque);
    }

    const mainLabel = createDynamicLabel('Fer + Soufre → FeS (Chimique)', '#34d399');
    mainLabel.sprite.position.set(balX, tableY + 2.55, 0);
    mainLabel.sprite.scale.set(2.2, 0.38, 1);
    scene.add(mainLabel.sprite);

    const testLabel = createDynamicLabel('Test aimant : attiré', '#fbbf24');
    testLabel.sprite.position.set(magX, tableY + 2.15, 0);
    testLabel.sprite.scale.set(2.1, 0.36, 1);
    scene.add(testLabel.sprite);

    const colReact = new THREE.Color(0xc2a33a);
    const colFeS = new THREE.Color(0x1f2937);
    const colClearLime = new THREE.Color(0xe0f2fe);
    const colMilkyLime = new THREE.Color(0xf8fafc);

    return {
      scene,
      cameraPos: [0.55, 2.55, 7.2] as [number, number, number],
      targetPos: [0.55, 1.15, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const r = computeChemicalReactionIntro(
          params.reactionType ?? 0,
          params.progress ?? 60,
          params.mass ?? 10
        );
        const frac = r.progress / 100;

        feGroup.visible = r.reactionType === 0;
        co2Group.visible = r.reactionType === 1;
        iceGroup.visible = r.reactionType === 2;

        drawBal(r.totalMassG, r.isChemical);

        if (r.reactionType === 0) {
          bunsenFlameMat.uniforms.uTime.value = elapsed;
          const heatActive = r.progress > 0 && r.progress < 100;
          bunsenFlame.visible = r.progress > 0;
          const fAmp = heatActive ? 1.0 : 0.45;
          bunsenFlame.scale.set(fAmp, fAmp, fAmp);

          powderMat.color.copy(colReact).lerp(colFeS, frac);
          grainMat.color.copy(new THREE.Color(0x94a3b8)).lerp(colFeS, frac);

          // Magnet bobs gently using elapsed; unreacted Fe filings jump up toward magnet!
          const magY = tableY + 0.88 + Math.sin(elapsed * 2.2) * 0.08;
          magnetGroup.position.y = magY;
          const attraction = Math.max(0, 1 - frac * 1.15);
          grains.forEach((g, idx) => {
            const lift = attraction * (0.42 + 0.14 * Math.sin(elapsed * 4.5 + g.phase));
            const pullX = (magX + (idx % 2 === 0 ? -0.24 : 0.24) - g.bx) * attraction * 0.65;
            g.mesh.position.set(g.bx + pullX, tableY + 0.1 + lift, g.bz * (1 - attraction * 0.5));
            g.mesh.rotation.y = elapsed * attraction * 2.0 + g.phase;
          });

          mainLabel.setText(`Fer + Soufre → FeS (${r.progress.toFixed(0)}%)`, '#34d399');
          testLabel.setText(
            r.magnetAttractionPct > 15
              ? `Aimant : Fer attiré (${r.magnetAttractionPct}%)`
              : 'Aimant : FeS NON attiré !',
            r.magnetAttractionPct > 15 ? '#fbbf24' : '#34d399'
          );
        } else if (r.reactionType === 1) {
          // Limewater turns milky white smoothly with progress
          limeLiquidMat.color.copy(colClearLime).lerp(colMilkyLime, frac);
          limeLiquidMat.opacity = 0.34 + frac * 0.62;
          limeLiquidMat.roughness = 0.08 + frac * 0.55;

          const activeFizz = r.progress > 2;
          bubbles.forEach((b, idx) => {
            b.mesh.visible = activeFizz;
            if (!activeFizz) return;
            const cycle = (elapsed * (0.55 + frac * 0.9) + b.offset) % 1;
            const rad = 0.1 + (idx % 3) * 0.04;
            const ang = idx * 2.1 + elapsed * 1.5;
            if (!b.inLime) {
              b.mesh.position.set(
                balX + Math.cos(ang) * rad,
                panTopY + 0.14 + cycle * 0.55,
                -0.1 + Math.sin(ang) * rad
              );
            } else {
              b.mesh.position.set(
                magX + Math.cos(ang) * 0.09,
                tableY + 0.22 + cycle * 0.85,
                -0.1 + Math.sin(ang) * 0.09
              );
            }
          });

          mainLabel.setText(`Bicarbonate + Vinaigre → CO₂ (${r.progress.toFixed(0)}%)`, '#38bdf8');
          testLabel.setText(
            r.progress >= 30 ? `Eau de chaux troublée (${r.progress.toFixed(0)}%)` : 'Eau de chaux limpide',
            r.progress >= 30 ? '#f8fafc' : '#38bdf8'
          );
        } else {
          // Ice cubes melt into water; total mass conserved
          const waterH = Math.max(0.06, 0.1 + frac * 0.62);
          meltedWater.scale.y = waterH;
          meltedWater.position.y = panTopY + waterH / 2 + 0.02;

          const cubeScale = Math.max(0.02, 1 - frac * 0.96);
          iceCubes.forEach((cube, idx) => {
            cube.visible = frac < 0.98;
            cube.scale.setScalar(cubeScale);
            const floatY = panTopY + Math.max(0.14, waterH - 0.05) + 0.02 * Math.sin(elapsed * 2 + idx);
            cube.position.y = floatY + (idx >= 2 ? 0.14 * cubeScale : 0);
            cube.rotation.y = elapsed * 0.35 + idx;
          });

          mainLabel.setText(`Fusion glace : Physique (${r.progress.toFixed(0)}%)`, '#fbbf24');
          testLabel.setText('0 nouvelle espèce (toujours H₂O)', '#fbbf24');
        }
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 3. NATURAL-SYNTHETIC-MATERIALS — Colonne de distillation & Molécules
  // ==========================================================================
  if (labId === 'natural-synthetic-materials') {
    const bench = createWoodBench(9.6, 4.8, isReal, textures);
    scene.add(bench);
    const tableY = 0.16;

    const metalTex = createBrushedMetalTexture('#94a3b8');
    textures.push(metalTex);

    // Left: Industrial Fractional Distillation Column at x = -2.1
    const colX = -2.1;
    const colR = 0.56;
    const colH = 3.0;
    const colBaseY = tableY + 0.58;

    // Furnace firebox under the column
    const furnace = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.76, 0.56, 24),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.45 })
    );
    furnace.position.set(colX, tableY + 0.28, 0);
    furnace.castShadow = true;
    scene.add(furnace);

    const furnaceFlameMat = createFlameShaderMaterial();
    furnaceFlameMat.uniforms.uComplete.value = 0.22;
    const furnaceFlame = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.48, 16, 8, true), furnaceFlameMat);
    furnaceFlame.position.set(colX, tableY + 0.34, 0.56);
    scene.add(furnaceFlame);

    // Borosilicate glass distillation column jacket
    const colGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(colR, colR, colH, 32, 1, true),
      createGlassMaterial(1.52, 0xe2e8f0, 0.24)
    );
    colGlass.position.set(colX, colBaseY + colH / 2, 0);
    scene.add(colGlass);

    const colTopCap = new THREE.Mesh(
      new THREE.CylinderGeometry(colR + 0.04, colR + 0.04, 0.08, 32),
      new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.78, roughness: 0.28 })
    );
    colTopCap.position.set(colX, colBaseY + colH, 0);
    scene.add(colTopCap);

    // 5 Glowing trays (Index 0 = Gaz at top ... Index 4 = Bitume at bottom) + collector flasks
    const trayMats: THREE.MeshStandardMaterial[] = [];
    const trayYs: number[] = [];
    const flaskLiquids: THREE.Mesh[] = [];
    const flaskBaseYs: number[] = [];

    PETROLEUM_FRACTIONS.forEach((frac, idx) => {
      // idx 0 = top (Gaz), idx 4 = bottom (Bitume)
      const levelFromBottom = 4 - idx;
      const ty = colBaseY + 0.34 + levelFromBottom * 0.58;
      trayYs.push(ty);

      const tMat = new THREE.MeshStandardMaterial({
        color: frac.colorNum,
        emissive: frac.colorNum,
        emissiveIntensity: 0.22,
        roughness: 0.35,
        metalness: 0.4,
      });
      trayMats.push(tMat);

      const tray = new THREE.Mesh(new THREE.CylinderGeometry(colR * 0.88, colR * 0.88, 0.07, 24), tMat);
      tray.position.set(colX, ty, 0);
      scene.add(tray);

      // Side collector flask on stepped rack at x = -0.35 + idx * 0.52
      const fx = -0.45 + idx * 0.52;
      const pipeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(colX + colR, ty, 0),
        new THREE.Vector3(fx, ty, -0.15),
        new THREE.Vector3(fx, tableY + 0.78, -0.15),
      ]);
      const pipe = new THREE.Mesh(
        new THREE.TubeGeometry(pipeCurve, 20, 0.024, 8, false),
        new THREE.MeshStandardMaterial({ color: frac.colorNum, metalness: 0.5, roughness: 0.35 })
      );
      scene.add(pipe);

      const fGlass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.21, 0.72, 20, 1, true),
        createGlassMaterial(1.52, 0xeef8ff, 0.28)
      );
      fGlass.position.set(fx, tableY + 0.37, -0.15);
      scene.add(fGlass);

      const fLiq = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.19, 1.0, 20),
        createLiquidMaterial(frac.colorNum, 0.78, 0.1)
      );
      fLiq.position.set(fx, tableY + 0.18, -0.15);
      scene.add(fLiq);
      flaskLiquids.push(fLiq);
      flaskBaseYs.push(tableY + 0.03);
    });

    // 24 Rising vapor particles inside the distillation column
    const vaporMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.7,
    });
    const vapors: { mesh: THREE.Mesh; offset: number; ang: number; rad: number }[] = [];
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), vaporMat);
      scene.add(m);
      vapors.push({ mesh: m, offset: i / 24, ang: i * 1.37, rad: 0.12 + (i % 4) * 0.08 });
    }

    // Right comparison podium (x = 2.65)
    const podX = 2.65;
    const podBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.25, 0.16, 32),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.4 })
    );
    podBase.position.set(podX, tableY + 0.08, 0.1);
    scene.add(podBase);

    // Podium Sub-scene 0: Crude Oil Barrel + Refinery readout
    const crudeGroup = new THREE.Group();
    crudeGroup.position.set(podX, tableY + 0.16, 0.1);
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 1.12, 24),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.65 })
    );
    barrel.position.y = 0.56;
    barrel.castShadow = true;
    const barrelStripe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.47, 0.47, 0.22, 24),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35 })
    );
    barrelStripe.position.y = 0.56;
    crudeGroup.add(barrel, barrelStripe);
    scene.add(crudeGroup);

    // Podium Sub-scene 1: Natural vs Synthetic Vanillin (Identical C8H8O3 hexagonal molecules!)
    const aromaGroup = new THREE.Group();
    aromaGroup.position.set(podX, tableY + 0.16, 0.1);
    const buildVanillinMolecule = (ringColor: number) => {
      const g = new THREE.Group();
      const cMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.2 });
      const oMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3 });
      const hMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
      const bondMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.6 });
      const rRing = 0.24;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const c = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), cMat);
        c.position.set(Math.cos(a) * rRing, Math.sin(a) * rRing, 0);
        g.add(c);
        const a2 = ((i + 1) / 6) * Math.PI * 2;
        const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, rRing, 8), bondMat);
        setCylinderBetween(
          bond,
          new THREE.Vector3(Math.cos(a) * rRing, Math.sin(a) * rRing, 0),
          new THREE.Vector3(Math.cos(a2) * rRing, Math.sin(a2) * rRing, 0)
        );
        g.add(bond);
      }
      // 3 functional oxygen atoms (aldehyde, methoxy, hydroxyl)
      [0, 2, 3].forEach((i) => {
        const a = (i / 6) * Math.PI * 2;
        const o = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), oMat);
        o.position.set(Math.cos(a) * (rRing + 0.16), Math.sin(a) * (rRing + 0.16), 0);
        const h = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), hMat);
        h.position.set(Math.cos(a) * (rRing + 0.25), Math.sin(a) * (rRing + 0.25), 0.04);
        g.add(o, h);
      });
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.018, 10, 32),
        new THREE.MeshBasicMaterial({ color: ringColor })
      );
      halo.rotation.x = Math.PI / 2;
      halo.position.y = -0.46;
      g.add(halo);
      return g;
    };
    const natVanillin = buildVanillinMolecule(0x10b981);
    natVanillin.position.set(-0.52, 0.72, 0);
    const synVanillin = buildVanillinMolecule(0x38bdf8);
    synVanillin.position.set(0.52, 0.72, 0);
    aromaGroup.add(natVanillin, synVanillin);
    scene.add(aromaGroup);

    // Podium Sub-scene 2: Synthetic Polyethylene Polymer Chain (-CH2-CH2-)n
    const polyGroup = new THREE.Group();
    polyGroup.position.set(podX, tableY + 0.16, 0.1);
    const polyChain = new THREE.Group();
    polyChain.position.y = 0.78;
    const pcMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 });
    const phMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3 });
    const pbMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.3 });
    for (let i = 0; i < 8; i++) {
      const x = -0.78 + i * 0.22;
      const y = i % 2 === 0 ? 0.1 : -0.1;
      const c = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), pcMat);
      c.position.set(x, y, 0);
      const h1 = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), phMat);
      h1.position.set(x, y + (i % 2 === 0 ? 0.13 : -0.13), 0.08);
      const h2 = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), phMat);
      h2.position.set(x, y + (i % 2 === 0 ? 0.13 : -0.13), -0.08);
      polyChain.add(c, h1, h2);
      if (i > 0) {
        const px = -0.78 + (i - 1) * 0.22;
        const py = (i - 1) % 2 === 0 ? 0.1 : -0.1;
        const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 8), pbMat);
        setCylinderBetween(bond, new THREE.Vector3(px, py, 0), new THREE.Vector3(x, y, 0));
        polyChain.add(bond);
      }
    }
    polyGroup.add(polyChain);
    scene.add(polyGroup);

    if (isReal) {
      const refPlaque = createInfoPlaque(
        'RAFFINERIE DE MOHAMMEDIA',
        'Pétrole brut → Carburants & Plastiques',
        'Séparation par température d’ébullition',
        '#fb923c',
        textures
      );
      refPlaque.position.set(2.65, tableY + 2.38, -0.95);
      scene.add(refPlaque);
    }

    const colLabel = createDynamicLabel('Tour · 210 °C → Kérosène', '#34d399');
    colLabel.sprite.position.set(colX, tableY + 3.85, 0);
    colLabel.sprite.scale.set(2.2, 0.38, 1);
    scene.add(colLabel.sprite);

    const podLabel = createDynamicLabel('Pétrole brut naturel', '#fbbf24');
    podLabel.sprite.position.set(podX, tableY + 1.65, 0.1);
    podLabel.sprite.scale.set(2.15, 0.36, 1);
    scene.add(podLabel.sprite);

    return {
      scene,
      cameraPos: [0.45, 2.85, 8.2] as [number, number, number],
      targetPos: [0.35, 1.55, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const r = computeNaturalSynthetic(
          params.furnaceTemp ?? 210,
          params.feedRate ?? 50,
          params.sample ?? 0
        );

        furnaceFlameMat.uniforms.uTime.value = elapsed;
        const heatFrac = (r.furnaceTemp - 30) / 370;
        const fScale = 0.45 + heatFrac * 0.95;
        furnaceFlame.scale.set(fScale, fScale, fScale);

        // Highlight active tray & adjust collector flask levels
        trayMats.forEach((m, idx) => {
          const isActive = idx === r.fraction.index;
          m.emissiveIntensity = isActive ? 1.15 + 0.25 * Math.sin(elapsed * 5.0) : 0.16;
          const baseLevel = 0.12 + (PETROLEUM_FRACTIONS[idx].yieldPct / 100) * 0.5;
          const activeBoost = isActive ? 0.18 + 0.14 * (r.feedRate / 100) : 0;
          const h = Math.min(0.62, baseLevel + activeBoost);
          flaskLiquids[idx].scale.y = h;
          flaskLiquids[idx].position.y = flaskBaseYs[idx] + h / 2;
        });

        // Vapor particles rise from furnace up to active tray height
        const targetTrayY = trayYs[r.fraction.index];
        const riseSpan = Math.max(0.4, targetTrayY - colBaseY);
        const speed = 0.35 + (r.feedRate / 100) * 0.75;
        vaporMat.color.setHex(r.fraction.colorNum);
        vaporMat.emissive.setHex(r.fraction.colorNum);

        vapors.forEach((v) => {
          const u = (elapsed * speed + v.offset) % 1;
          const y = colBaseY + 0.12 + u * riseSpan;
          const ang = v.ang + elapsed * 1.4;
          v.mesh.position.set(colX + Math.cos(ang) * v.rad, y, Math.sin(ang) * v.rad);
        });

        // Toggle right-hand sample podium
        crudeGroup.visible = r.sample === 0;
        aromaGroup.visible = r.sample === 1;
        polyGroup.visible = r.sample === 2;

        natVanillin.rotation.y = elapsed * 0.9;
        synVanillin.rotation.y = elapsed * 0.9;
        polyChain.rotation.y = elapsed * 0.7;

        colLabel.setText(
          `${r.furnaceTemp.toFixed(0)} °C → ${r.fraction.nameFr.split(' ')[0]} (${r.collectedLmin.toFixed(1)} L/min)`,
          r.fraction.colorHex
        );
        podLabel.setText(
          r.sample === 0
            ? `Pétrole brut (${r.feedRate.toFixed(0)} L/min)`
            : r.sample === 1
            ? 'Vanilline : Naturelle = Synthétique'
            : 'Polymère PE : Synthétique',
          r.sample === 1 ? '#34d399' : r.sample === 2 ? '#38bdf8' : '#fbbf24'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 4. LIGHT-SOURCES-RECEPTORS — Source primaire/secondaire + LDR / Solaire / Œil
  // ==========================================================================
  if (labId === 'light-sources-receptors') {
    const bench = createWoodBench(9.8, 4.6, isReal, textures);
    scene.add(bench);
    const tableY = 0.16;

    const railTex = createOpticalRailTexture(0.5, 4.0, 'm');
    const metalTex = createBrushedMetalTexture('#cbd5e1');
    textures.push(railTex, metalTex);

    // Optical bench rail from x = -3.4 (lamp) to x = +3.2 (max distance 4.0 m)
    const lampX = -3.2;
    const axisY = tableY + 1.15;
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(7.2, 0.14, 0.54),
      [
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 }),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 }),
        new THREE.MeshStandardMaterial({ map: railTex, roughness: 0.45 }),
        new THREE.MeshStandardMaterial({ color: 0x1e293b }),
        new THREE.MeshStandardMaterial({ color: 0x334155 }),
        new THREE.MeshStandardMaterial({ color: 0x334155 }),
      ]
    );
    rail.position.set(0.1, tableY + 0.07, 0);
    scene.add(rail);

    // Primary Light Source Lamp on left (x = lampX)
    const lampStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.08, 1.0, 14),
      new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.8, roughness: 0.25 })
    );
    lampStand.position.set(lampX, tableY + 0.56, 0);
    const lampHood = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.16, 0.42, 22, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.65, side: THREE.DoubleSide })
    );
    lampHood.rotation.z = -Math.PI / 2;
    lampHood.position.set(lampX + 0.06, axisY, 0);
    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfacc15,
      emissiveIntensity: 1.8,
      roughness: 0.15,
    });
    const bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 20), bulbMat);
    bulbMesh.position.set(lampX + 0.18, axisY, 0);
    const lampPointLight = new THREE.PointLight(0xfef08a, 3.0, 10);
    lampPointLight.position.set(lampX + 0.26, axisY, 0);
    scene.add(lampStand, lampHood, bulbMesh, lampPointLight);

    // Secondary Diffusing Screen (White Matte Screen) at back-center
    const diffuserGroup = new THREE.Group();
    const diffPos = new THREE.Vector3(-0.35, axisY, -1.22);
    diffuserGroup.position.copy(diffPos);
    const diffStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.07, 1.05, 12),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6 })
    );
    diffStand.position.y = -0.58;
    const diffBoardMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0xfef9c3,
      emissiveIntensity: 0.25,
      roughness: 0.88,
    });
    const diffBoard = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.07), diffBoardMat);
    diffBoard.castShadow = true;
    diffuserGroup.add(diffStand, diffBoard);
    scene.add(diffuserGroup);

    // Volumetric glowing light beams
    const beamMatDirect = createGlowingBeamMaterial(0xfef08a, 0.42);
    const beamDirect = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.09, 1.0, 20, 1, true), beamMatDirect);
    scene.add(beamDirect);

    const beamMatSec1 = createGlowingBeamMaterial(0xfef08a, 0.42);
    const beamSec1 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.09, 1.0, 20, 1, true), beamMatSec1);
    const beamMatSec2 = createGlowingBeamMaterial(0xbae6fd, 0.34);
    const beamSec2 = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.16, 1.0, 20, 1, true), beamMatSec2);
    scene.add(beamSec1, beamSec2);

    // Movable Receptor Carriage
    const recGroup = new THREE.Group();
    recGroup.position.set(0.2, tableY + 0.14, 0);
    scene.add(recGroup);

    const carriage = new THREE.Mesh(
      new THREE.BoxGeometry(0.66, 0.16, 0.66),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.35 })
    );
    carriage.position.y = 0.08;
    const recPole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 0.88, 12),
      new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.8 })
    );
    recPole.position.y = 0.54;
    recGroup.add(carriage, recPole);

    // --- Receptor 0: LDR Photoresistor ---
    const ldrGroup = new THREE.Group();
    ldrGroup.position.y = 1.01;
    const ldrDisk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.08, 24),
      new THREE.MeshStandardMaterial({ color: 0xe6cca0, roughness: 0.5 })
    );
    ldrDisk.rotation.z = Math.PI / 2;
    const ldrTrack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.25, 0.09, 24),
      new THREE.MeshStandardMaterial({ color: 0xb91c1c, emissive: 0x7f1d1d, emissiveIntensity: 0.3, roughness: 0.4 })
    );
    ldrTrack.rotation.z = Math.PI / 2;
    ldrGroup.add(ldrDisk, ldrTrack);
    recGroup.add(ldrGroup);

    // --- Receptor 1: Solar Panel (Photovoltaic cell) ---
    const solarGroup = new THREE.Group();
    solarGroup.position.y = 1.01;
    const solarFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.82, 0.96),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.25 })
    );
    const solarCell = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.72, 0.86),
      new THREE.MeshStandardMaterial({ color: 0x1e3a8a, emissive: 0x1d4ed8, emissiveIntensity: 0.28, metalness: 0.45, roughness: 0.2 })
    );
    const solarLedMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 0.5 });
    const solarLed = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), solarLedMat);
    solarLed.position.set(0.08, 0.46, 0);
    solarGroup.add(solarFrame, solarCell, solarLed);
    recGroup.add(solarGroup);

    // --- Receptor 2: Anatomical 3D Human Eye (contracting pupil!) ---
    const eyeGroup = new THREE.Group();
    eyeGroup.position.y = 1.01;
    const sclera = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 24, 24),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 })
    );
    const cornea = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 20, 20),
      createGlassMaterial(1.52, 0xeef8ff, 0.28)
    );
    cornea.position.x = -0.26;
    const iris = new THREE.Mesh(
      new THREE.CircleGeometry(0.19, 28),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.35 })
    );
    iris.rotation.y = -Math.PI / 2;
    iris.position.x = -0.375;
    const pupil = new THREE.Mesh(
      new THREE.CircleGeometry(0.12, 24),
      new THREE.MeshBasicMaterial({ color: 0x020617 })
    );
    pupil.rotation.y = -Math.PI / 2;
    pupil.position.x = -0.382;
    eyeGroup.add(sclera, cornea, iris, pupil);
    recGroup.add(eyeGroup);

    // Bench multimeter for LDR / Solar readout
    const meter = createMultimeter([3.3, tableY, 1.15], 'MESURE');
    scene.add(meter.group);
    const meterWire = createWire(
      [
        [3.1, tableY + 0.25, 0.7],
        [2.2, tableY + 0.22, 0.65],
        [1.1, tableY + 0.22, 0.45],
      ],
      0x38bdf8,
      0.025
    );
    scene.add(meterWire);

    if (isReal) {
      const noorPlaque = createInfoPlaque(
        'NOOR OUARZAZATE & SOLEIL–LUNE',
        'Soleil = Source primaire · Lune = Secondaire',
        'Panneau photovoltaïque = Récepteur',
        '#fbbf24',
        textures
      );
      noorPlaque.position.set(2.35, tableY + 2.38, -1.2);
      scene.add(noorPlaque);
    }

    const srcLabel = createDynamicLabel('Source primaire · 100 cd', '#fbbf24');
    srcLabel.sprite.position.set(lampX, tableY + 2.05, 0);
    srcLabel.sprite.scale.set(2.05, 0.36, 1);
    scene.add(srcLabel.sprite);

    const recLabel = createDynamicLabel('Récepteur · E = 44 lux', '#34d399');
    recLabel.sprite.position.set(0.2, tableY + 2.15, 0);
    recLabel.sprite.scale.set(2.15, 0.38, 1);
    scene.add(recLabel.sprite);

    return {
      scene,
      cameraPos: [0.25, 2.55, 7.6] as [number, number, number],
      targetPos: [0.15, 1.15, -0.15] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const r = computeLightSourcesReceptors(
          params.intensity ?? 100,
          params.distance ?? 1.5,
          params.receptor ?? 0,
          params.useSecondary ?? 0
        );

        beamMatDirect.uniforms.uTime.value = elapsed;
        beamMatSec1.uniforms.uTime.value = elapsed;
        beamMatSec2.uniforms.uTime.value = elapsed;

        const intenFrac = (r.intensity - 20) / 180;
        bulbMat.emissiveIntensity = 0.8 + intenFrac * 2.2 + 0.08 * Math.sin(elapsed * 6.0);
        lampPointLight.intensity = 1.4 + intenFrac * 3.2;

        // Map distance [0.5..4.0 m] -> x [-1.9..+3.1]
        const distFrac = (r.distance - 0.5) / 3.5;
        const rx = -1.9 + distFrac * 5.0;
        recGroup.position.x = rx;
        recLabel.sprite.position.x = rx;

        // Show direct vs secondary diffusing screen beam
        const lampTip = new THREE.Vector3(lampX + 0.25, axisY, 0);
        const recFace = new THREE.Vector3(rx - 0.28, axisY, 0);

        if (r.useSecondary === 0) {
          diffuserGroup.visible = false;
          beamDirect.visible = true;
          beamSec1.visible = false;
          beamSec2.visible = false;
          setCylinderBetween(beamDirect, lampTip, recFace, 0.7 + intenFrac * 0.45);
          beamMatDirect.uniforms.uOpacity.value = 0.2 + intenFrac * 0.35;
        } else {
          diffuserGroup.visible = true;
          diffBoardMat.emissiveIntensity = 0.22 + intenFrac * 0.55;
          beamDirect.visible = false;
          beamSec1.visible = true;
          beamSec2.visible = true;
          const screenFace = new THREE.Vector3(diffPos.x, axisY, diffPos.z + 0.06);
          setCylinderBetween(beamSec1, lampTip, screenFace, 0.75 + intenFrac * 0.35);
          setCylinderBetween(beamSec2, screenFace, recFace, 0.65 + intenFrac * 0.3);
          beamMatSec1.uniforms.uOpacity.value = 0.24 + intenFrac * 0.32;
          beamMatSec2.uniforms.uOpacity.value = 0.16 + intenFrac * 0.24;
        }

        // Toggle & animate active receptor
        ldrGroup.visible = r.receptor === 0;
        solarGroup.visible = r.receptor === 1;
        eyeGroup.visible = r.receptor === 2;
        meter.group.visible = r.receptor !== 2;
        meterWire.visible = r.receptor !== 2;

        if (r.receptor === 0) {
          meter.setReading(`${(r.ldrResistanceOhm / 1000).toFixed(1)} kΩ`, '#38bdf8');
          recLabel.setText(`LDR · R = ${(r.ldrResistanceOhm / 1000).toFixed(1)} kΩ · ${r.illuminanceLux.toFixed(0)} lux`, '#38bdf8');
        } else if (r.receptor === 1) {
          solarLedMat.emissiveIntensity = 0.2 + (r.solarVoltageV / 5.5) * 2.5;
          meter.setReading(`${r.solarVoltageV.toFixed(2)} V`, '#4ade80');
          recLabel.setText(`Solaire · U = ${r.solarVoltageV.toFixed(2)} V · ${r.illuminanceLux.toFixed(0)} lux`, '#34d399');
        } else {
          // Physically contract pupil disc based on pupilDiameterMm (2.0..7.2 mm)
          const pScale = 0.38 + ((r.pupilDiameterMm - 2.0) / 5.2) * 0.92;
          pupil.scale.set(pScale, pScale, 1);
          recLabel.setText(`Œil · Pupille Ø ${r.pupilDiameterMm.toFixed(1)} mm · ${r.illuminanceLux.toFixed(0)} lux`, '#fbbf24');
        }

        srcLabel.setText(
          r.useSecondary === 0
            ? `Primaire · ${r.intensity.toFixed(0)} cd`
            : `Primaire → Diffusant · ${r.intensity.toFixed(0)} cd`,
          '#fbbf24'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 5. CONVERGING-LENS-IMAGE-2AC — Banc optique 2AC + 3 rayons particuliers + Loupe
  // ==========================================================================
  const bench = createWoodBench(10.2, 4.4, isReal, textures);
  scene.add(bench);
  const tableY = 0.16;
  const axisY = tableY + 1.38;
  const cmToWorld = 0.088; // 45 cm -> 3.96 world units

  const railTex = createOpticalRailTexture(-45, 45, 'cm');
  const metalTex = createBrushedMetalTexture('#cbd5e1');
  textures.push(railTex, metalTex);

  // Graduated optical bench rail
  const optRail = new THREE.Mesh(
    new THREE.BoxGeometry(8.6, 0.14, 0.56),
    [
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 }),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 }),
      new THREE.MeshStandardMaterial({ map: railTex, roughness: 0.45 }),
      new THREE.MeshStandardMaterial({ color: 0x1e293b }),
      new THREE.MeshStandardMaterial({ color: 0x334155 }),
      new THREE.MeshStandardMaterial({ color: 0x334155 }),
    ]
  );
  optRail.position.set(0, tableY + 0.07, 0);
  scene.add(optRail);

  // Luminous optical axis line
  const axisLine = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 8.6, 8),
    new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.65 })
  );
  axisLine.rotation.z = Math.PI / 2;
  axisLine.position.set(0, axisY, 0);
  scene.add(axisLine);

  // Central Borosilicate Biconvex Converging Lens at x = 0
  const lensStand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.075, 0.58, 14),
    new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.8, roughness: 0.25 })
  );
  lensStand.position.set(0, tableY + 0.36, 0);
  const lensRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.84, 0.042, 14, 48),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.22 })
  );
  lensRing.rotation.y = Math.PI / 2;
  lensRing.position.set(0, axisY, 0);
  const lensGlass = new THREE.Mesh(
    new THREE.SphereGeometry(0.82, 32, 32),
    createGlassMaterial(1.52, 0xdbeafe, 0.3)
  );
  lensGlass.position.set(0, axisY, 0);
  lensGlass.scale.set(0.22, 1.0, 1.0);
  scene.add(lensStand, lensRing, lensGlass);

  // Focal markers: 2F, F, O, F', 2F'
  const createPin = (hex: number) => {
    const g = new THREE.Group();
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8),
      new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.6 })
    );
    stem.position.y = -0.11;
    const tip = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 12, 12),
      new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.85 })
    );
    g.add(stem, tip);
    g.position.set(0, axisY, 0);
    scene.add(g);
    return g;
  };
  const pinF = createPin(0xf43f5e);
  const pinFp = createPin(0xf43f5e);
  const pin2F = createPin(0x10b981);
  const pin2Fp = createPin(0x10b981);

  const lblF = createDynamicLabel('F', '#fb7185');
  lblF.sprite.scale.set(1.15, 0.26, 1);
  const lblFp = createDynamicLabel("F'", '#fb7185');
  lblFp.sprite.scale.set(1.15, 0.26, 1);
  scene.add(lblF.sprite, lblFp.sprite);

  // Lit F-shaped Object AB on sliding carriage
  const objCarriage = new THREE.Group();
  objCarriage.position.set(-2.2, tableY + 0.14, 0);
  const objBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.12, 0.42),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 })
  );
  objBase.position.y = 0.06;
  const objPole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, axisY - tableY - 0.18, 10),
    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7 })
  );
  objPole.position.y = (axisY - tableY - 0.14) / 2;
  const objF = createGlowingFObject(0xf97316, 1.0);
  objF.position.y = axisY - tableY - 0.14;
  objCarriage.add(objBase, objPole, objF);
  scene.add(objCarriage);

  // Real Image Screen + crisp glowing inverted F-image
  const screenGroup = new THREE.Group();
  screenGroup.position.set(1.8, tableY + 0.14, 0);
  const scrBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.12, 0.52),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5 })
  );
  scrBase.position.y = 0.06;
  const scrFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 1.95, 1.45),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45 })
  );
  scrFrame.position.y = axisY - tableY - 0.14;
  const scrPane = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 1.78, 1.28),
    createGlassMaterial(1.52, 0xf8fafc, 0.34)
  );
  scrPane.position.y = axisY - tableY - 0.14;
  const realImgF = createGlowingFObject(0x38bdf8, 0.95);
  realImgF.position.set(-0.05, axisY - tableY - 0.14, 0);
  screenGroup.add(scrBase, scrFrame, scrPane, realImgF);
  scene.add(screenGroup);

  // Virtual Loupe Image F (upright, semi-transparent glowing violet)
  const virtualImgF = createGlowingFObject(0xc084fc, 0.65);
  virtualImgF.position.set(-2.0, axisY, 0);
  scene.add(virtualImgF);

  // 3 Color-coded glowing special rays (each split into incident + emergent cylinder)
  const rayGeo = new THREE.CylinderGeometry(0.022, 0.022, 1.0, 10);
  const makeRayMesh = (hex: number, opacity = 0.95) =>
    new THREE.Mesh(
      rayGeo,
      new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.9,
        transparent: opacity < 1,
        opacity,
      })
    );

  // Ray 1 (Emerald): parallel -> F'
  const r1In = makeRayMesh(0x10b981);
  const r1Out = makeRayMesh(0x10b981);
  // Ray 2 (Gold): through optical center O undeviated
  const r2In = makeRayMesh(0xf59e0b);
  const r2Out = makeRayMesh(0xf59e0b);
  // Ray 3 (Cyan): through F -> emerges parallel
  const r3In = makeRayMesh(0x38bdf8);
  const r3Out = makeRayMesh(0x38bdf8);
  scene.add(r1In, r1Out, r2In, r2Out, r3In, r3Out);

  // Dashed virtual extension segments (3 rays x 8 dashes) shown when OA < f' (loupe)
  const dashCount = 8;
  const dashColors = [0x10b981, 0xf59e0b, 0x38bdf8];
  const virtualDashes: THREE.Mesh[][] = dashColors.map((hex) => {
    const arr: THREE.Mesh[] = [];
    for (let i = 0; i < dashCount; i++) {
      const m = makeRayMesh(hex, 0.58);
      m.visible = false;
      scene.add(m);
      arr.push(m);
    }
    return arr;
  });

  if (isReal) {
    const realPlaque = createInfoPlaque(
      'LOUPE & PROJECTEUR 2AC',
      "OA < f' → Loupe (lecture droite agrandie)",
      "f' < OA < 2f' → Projecteur sur écran",
      '#38bdf8',
      textures
    );
    realPlaque.position.set(2.55, tableY + 2.55, -1.25);
    scene.add(realPlaque);
  }

  const caseLabel = createDynamicLabel("Réelle, renversée, réduite · γ = −0,67", '#38bdf8');
  caseLabel.sprite.position.set(0, tableY + 2.68, 0);
  caseLabel.sprite.scale.set(2.45, 0.4, 1);
  scene.add(caseLabel.sprite);

  const objLabel = createDynamicLabel('Objet AB', '#fb923c');
  objLabel.sprite.scale.set(1.35, 0.3, 1);
  scene.add(objLabel.sprite);

  const imgLabel = createDynamicLabel("Image A'B'", '#38bdf8');
  imgLabel.sprite.scale.set(1.45, 0.3, 1);
  scene.add(imgLabel.sprite);

  return {
    scene,
    cameraPos: [0.0, 2.55, 8.1] as [number, number, number],
    targetPos: [0.0, 1.32, 0] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>) => {
      const r = computeConvergingLens2AC(
        params.fPrime ?? 10,
        params.dObj ?? 25,
        params.hObj ?? 4
      );

      // Update focal pins & lens thickness (higher vergence = thicker biconvex lens)
      const fW = r.fPrime * cmToWorld;
      pinF.position.x = -fW;
      pinFp.position.x = fW;
      pin2F.position.x = Math.max(-4.1, -2 * fW);
      pin2Fp.position.x = Math.min(4.1, 2 * fW);
      lblF.sprite.position.set(-fW, axisY - 0.38, 0);
      lblFp.sprite.position.set(fW, axisY - 0.38, 0);

      const lensThick = 0.14 + (r.vergenceDioptre / 20) * 0.22;
      lensGlass.scale.set(lensThick, 1.0, 1.0);

      // Object position & height
      const objX = -Math.min(4.0, r.dObj * cmToWorld);
      const hScale = 0.095;
      const objHWorld = r.hObj * hScale;
      objCarriage.position.x = objX;
      objF.scale.set(1, objHWorld, 1);
      objLabel.sprite.position.set(objX, axisY + objHWorld + 0.26, 0);

      const ptB = new THREE.Vector3(objX, axisY + objHWorld, 0);
      const ptO = new THREE.Vector3(0, axisY, 0);
      const ptLens1 = new THREE.Vector3(0, axisY + objHWorld, 0);
      const ptFp = new THREE.Vector3(fW, axisY, 0);

      // Ray 3 hits lens at y3 computed from line B -> F (clamped inside lens aperture)
      let yHit3 = axisY + objHWorld;
      if (Math.abs(r.dObj - r.fPrime) > 0.25) {
        const slopeBF = (0 - objHWorld) / (-fW - objX);
        yHit3 = axisY + objHWorld + slopeBF * (0 - objX);
      }
      const clampedY3 = Math.max(axisY - 0.78, Math.min(axisY + 0.78, yHit3));
      const ptLens3 = new THREE.Vector3(0, clampedY3, 0);

      // Always draw incident rays B -> lens
      setCylinderBetween(r1In, ptB, ptLens1);
      setCylinderBetween(r2In, ptB, ptO);
      setCylinderBetween(r3In, ptB, ptLens3);

      const pulse = 0.92 + 0.08 * Math.sin(elapsed * 4.5);

      if (r.isAtFocus) {
        // Parallel emergent rays to infinity
        screenGroup.visible = false;
        virtualImgF.visible = false;
        imgLabel.sprite.visible = false;
        virtualDashes.forEach((arr) => arr.forEach((d) => (d.visible = false)));

        const dirParallel = new THREE.Vector3(fW, -objHWorld, 0).normalize();
        const far1 = ptLens1.clone().addScaledVector(dirParallel, 3.8);
        const far2 = ptO.clone().addScaledVector(dirParallel, 3.8);
        setCylinderBetween(r1Out, ptLens1, far1, pulse);
        setCylinderBetween(r2Out, ptO, far2, pulse);
        r3Out.visible = false;

        caseLabel.setText("OA = f' : Image à l’infini (rayons parallèles)", '#fbbf24');
      } else if (!r.isVirtual) {
        // Real inverted image on the right!
        const imgX = Math.min(4.0, r.oaPrimeCm * cmToWorld);
        const imgHWorld = Math.max(-1.15, Math.min(1.15, r.hImgCm * hScale));
        const ptBp = new THREE.Vector3(imgX, axisY + imgHWorld, 0);

        screenGroup.visible = true;
        screenGroup.position.x = imgX;
        realImgF.scale.set(1, Math.abs(imgHWorld), 1);
        realImgF.rotation.z = Math.PI; // inverted!
        virtualImgF.visible = false;
        virtualDashes.forEach((arr) => arr.forEach((d) => (d.visible = false)));

        setCylinderBetween(r1Out, ptLens1, ptBp, pulse);
        setCylinderBetween(r2Out, ptO, ptBp, pulse);
        setCylinderBetween(r3Out, ptLens3, ptBp, pulse);

        imgLabel.sprite.visible = true;
        imgLabel.sprite.position.set(imgX, axisY + imgHWorld - 0.28, 0);
        imgLabel.setText(`A'B' réel (${Math.abs(r.hImgCm).toFixed(1)} cm)`, '#38bdf8');
        caseLabel.setText(`${r.natureFr} · γ = ${r.gamma.toFixed(2)}`, '#38bdf8');
      } else {
        // Virtual upright magnified image (LOUPE) on the left!
        screenGroup.visible = false;
        const imgX = Math.max(-4.1, r.oaPrimeCm * cmToWorld);
        const imgHWorld = Math.min(1.25, Math.max(0.15, r.hImgCm * hScale));
        const ptBp = new THREE.Vector3(imgX, axisY + imgHWorld, 0);

        virtualImgF.visible = true;
        virtualImgF.position.set(imgX, axisY, 0);
        virtualImgF.scale.set(1, imgHWorld, 1);

        // Real diverging emergent rays go to the right (+x)
        const dir1 = new THREE.Vector3().subVectors(ptFp, ptLens1).normalize();
        const dir2 = new THREE.Vector3().subVectors(ptO, ptB).normalize();
        const far1 = ptLens1.clone().addScaledVector(dir1, 3.2);
        const far2 = ptO.clone().addScaledVector(dir2, 3.2);
        const far3 = new THREE.Vector3(3.0, clampedY3, 0);
        setCylinderBetween(r1Out, ptLens1, far1, pulse);
        setCylinderBetween(r2Out, ptO, far2, pulse);
        setCylinderBetween(r3Out, ptLens3, far3, pulse);

        // Dashed virtual extensions backward from lens hit points to virtual tip B'
        const lensHits = [ptLens1, ptO, ptLens3];
        lensHits.forEach((hit, rIdx) => {
          const dashes = virtualDashes[rIdx];
          for (let i = 0; i < dashCount; i++) {
            const t0 = i / dashCount;
            const t1 = (i + 0.52) / dashCount;
            const a = new THREE.Vector3().lerpVectors(hit, ptBp, t0);
            const b = new THREE.Vector3().lerpVectors(hit, ptBp, t1);
            setCylinderBetween(dashes[i], a, b, 0.72);
          }
        });

        imgLabel.sprite.visible = true;
        imgLabel.sprite.position.set(imgX, axisY + imgHWorld + 0.28, 0);
        imgLabel.setText(`Loupe A'B' (+${Math.abs(r.hImgCm).toFixed(1)} cm)`, '#c084fc');
        caseLabel.setText(`Loupe : virtuelle droite agrandie · γ = +${r.gamma.toFixed(2)}`, '#c084fc');
      }
    },
    dispose: disposeAll,
  };
}
