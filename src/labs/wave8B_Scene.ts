import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createFlameShaderMaterial,
  createGlassMaterial,
  createLabTable,
  createMultimeter,
  createRealisticGenerator,
  createRealisticResistor,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createLabWoodTexture,
  createRealisticWaterMaterial,
  createSoftContactShadow,
} from './realisticShaders';
import { AVOGADRO_23, CHEMICAL_SAMPLES, MOLE_SPECIES, R_GAS } from './wave8B_Labs';

// ============================================================================
// SHARED PROCEDURAL HELPERS — WAVE 8B
// ============================================================================

function createBench(
  width: number,
  depth: number,
  isReal: boolean,
  textures: THREE.Texture[]
): THREE.Group {
  const group = new THREE.Group();
  group.add(createLabTable(width, depth));
  if (isReal) {
    const woodTex = createLabWoodTexture('#5c3d24', '#392212');
    textures.push(woodTex);
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.08, 0.018, depth - 0.08),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.65, metalness: 0.04 })
    );
    slab.position.y = 0.162;
    slab.receiveShadow = true;
    group.add(slab);
  }
  return group;
}

function createCylinderGradTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 512);
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.85)';
  ctx.fillStyle = 'rgba(226, 232, 240, 0.92)';
  ctx.font = 'bold 20px Inter, monospace';
  for (let l = 1; l <= 10; l++) {
    const frac = l / 10;
    const y = 472 - frac * 420;
    const isMajor = l % 2 === 0 || l === 1;
    ctx.lineWidth = isMajor ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(92, y);
    ctx.lineTo(isMajor ? 148 : 130, y);
    ctx.stroke();
    if (isMajor) {
      ctx.fillText(`${l} L`, 156, y + 7);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createPhChartTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 512, 128);
  const colors = [
    '#dc2626',
    '#ea580c',
    '#f97316',
    '#f59e0b',
    '#eab308',
    '#a3e635',
    '#22c55e',
    '#14b8a6',
    '#06b6d4',
    '#0ea5e9',
    '#2563eb',
    '#4f46e5',
    '#7c3aed',
    '#6b21a8',
  ];
  const w = 480 / 14;
  colors.forEach((col, i) => {
    const x = 16 + i * w;
    ctx.fillStyle = col;
    ctx.fillRect(x, 16, w - 2, 62);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 18px Inter, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${i + 1}`, x + w / 2 - 1, 106);
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createManometerDialTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(128, 128, 122, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 8;
  ctx.stroke();

  // Arc graduations 0 to 600 kPa (-135° to +135° from top)
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let val = 0; val <= 600; val += 50) {
    const frac = val / 600;
    const ang = -Math.PI * 1.25 + frac * Math.PI * 1.5;
    const isMajor = val % 100 === 0;
    const r0 = isMajor ? 88 : 98;
    const r1 = 112;
    ctx.strokeStyle = val >= 400 ? '#dc2626' : '#0f172a';
    ctx.lineWidth = isMajor ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(ang) * r0, 128 + Math.sin(ang) * r0);
    ctx.lineTo(128 + Math.cos(ang) * r1, 128 + Math.sin(ang) * r1);
    ctx.stroke();

    if (isMajor) {
      ctx.fillStyle = val >= 400 ? '#b91c1c' : '#0f172a';
      ctx.font = 'bold 18px Inter, monospace';
      ctx.fillText(
        `${val}`,
        128 + Math.cos(ang) * 70,
        128 + Math.sin(ang) * 70
      );
    }
  }
  // 1 atm green mark at 101.3 kPa
  const atmAng = -Math.PI * 1.25 + (101.325 / 600) * Math.PI * 1.5;
  ctx.strokeStyle = '#16a34a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(128 + Math.cos(atmAng) * 82, 128 + Math.sin(atmAng) * 82);
  ctx.lineTo(128 + Math.cos(atmAng) * 114, 128 + Math.sin(atmAng) * 114);
  ctx.stroke();

  ctx.fillStyle = '#334155';
  ctx.font = 'bold 18px Inter, sans-serif';
  ctx.fillText('kPa', 128, 178);
  ctx.fillStyle = '#16a34a';
  ctx.font = 'bold 14px Inter, sans-serif';
  ctx.fillText('1 atm', 128, 200);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 8B (4 OFFICIAL LYCÉE TC & 1BAC LABS)
// ============================================================================

export function createWave8BScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  const disposeAll = () => {
    textures.forEach((t) => t.dispose());
    disposeScene(scene);
  };

  // ==========================================================================
  // 1. MOLE-AVOGADRO-COUNTER — Electronic Precision Balance + Avogadro Chamber
  // ==========================================================================
  if (labId === 'mole-avogadro-counter') {
    const tableY = 0.16;
    scene.add(createBench(8.8, 4.6, isReal, textures));

    const metalTex = createBrushedMetalTexture('#94a3b8');
    textures.push(metalTex);

    // --- Left: Electronic Precision Balance ---
    const balanceX = -1.75;
    const balanceGroup = new THREE.Group();
    balanceGroup.position.set(balanceX, tableY, 0.1);
    scene.add(balanceGroup);

    const balShadow = createSoftContactShadow(1.35, 0.42);
    balShadow.position.set(balanceX, tableY + 0.005, 0.1);
    scene.add(balShadow);

    const balChassis = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.36, 2.0),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.18 })
    );
    balChassis.position.y = 0.18;
    balChassis.castShadow = true;
    balChassis.receiveShadow = true;
    balanceGroup.add(balChassis);

    // Angled front control console with live LCD screen
    const frontSlope = new THREE.Mesh(
      new THREE.BoxGeometry(2.14, 0.24, 0.56),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.35 })
    );
    frontSlope.position.set(0, 0.14, 1.15);
    frontSlope.rotation.x = 0.36;
    frontSlope.castShadow = true;
    balanceGroup.add(frontSlope);

    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 320;
    lcdCanvas.height = 112;
    const lcdCtx = lcdCanvas.getContext('2d')!;
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    textures.push(lcdTex);
    const lcdScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.42, 0.48),
      new THREE.MeshBasicMaterial({ map: lcdTex })
    );
    lcdScreen.position.set(0, 0.275, 1.19);
    lcdScreen.rotation.x = -Math.PI / 2 + 0.36;
    balanceGroup.add(lcdScreen);

    // Stainless steel weighing platter
    const panPedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.2, 0.12, 18),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.25 })
    );
    panPedestal.position.set(0, 0.41, -0.08);
    balanceGroup.add(panPedestal);

    const steelPan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 0.86, 0.06, 36),
      new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.86, roughness: 0.22 })
    );
    steelPan.position.set(0, 0.48, -0.08);
    steelPan.castShadow = true;
    steelPan.receiveShadow = true;
    balanceGroup.add(steelPan);

    // Borosilicate glass weighing beaker on the platter
    const beakerY = 0.51;
    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);
    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.64, 0.62, 1.38, 32, 1, true),
      glassMat
    );
    beakerWall.position.set(0, beakerY + 0.69, -0.08);
    balanceGroup.add(beakerWall);

    const beakerRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.64, 0.025, 12, 32),
      glassMat
    );
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(0, beakerY + 1.38, -0.08);
    balanceGroup.add(beakerRim);

    const beakerFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.61, 0.61, 0.03, 28),
      glassMat
    );
    beakerFloor.position.set(0, beakerY + 0.02, -0.08);
    balanceGroup.add(beakerFloor);

    // 4 dynamic sample fillings inside the beaker
    // 0: Water liquid cylinder
    const waterFillMat = createRealisticWaterMaterial(0x38bdf8, 0.78);
    const waterFill = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.57, 1.0, 28),
      waterFillMat
    );
    waterFill.position.set(0, beakerY + 0.04, -0.08);
    balanceGroup.add(waterFill);

    // 1: Iron metal cylinders/pellets mound
    const ironGroup = new THREE.Group();
    ironGroup.position.set(0, beakerY + 0.04, -0.08);
    const ironMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.88,
      roughness: 0.28,
    });
    for (let i = 0; i < 18; i++) {
      const ang = i * 2.39996;
      const rad = (i % 4) * 0.13;
      const layer = Math.floor(i / 6);
      const pellet = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 14), ironMat);
      pellet.position.set(Math.cos(ang) * rad, 0.12 + layer * 0.21, Math.sin(ang) * rad);
      pellet.rotation.set((i % 3) * 0.25, ang, ((i + 1) % 3) * 0.2);
      pellet.castShadow = true;
      ironGroup.add(pellet);
    }
    balanceGroup.add(ironGroup);

    // 2: NaCl white salt crystalline mound
    const saltMound = new THREE.Mesh(
      new THREE.ConeGeometry(0.56, 0.95, 24),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.38, metalness: 0.08 })
    );
    saltMound.position.set(0, beakerY + 0.04, -0.08);
    saltMound.castShadow = true;
    balanceGroup.add(saltMound);

    // 3: Sucrose granulated ivory mound
    const sugarMound = new THREE.Mesh(
      new THREE.ConeGeometry(0.56, 0.98, 20),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.48, metalness: 0.04 })
    );
    sugarMound.position.set(0, beakerY + 0.04, -0.08);
    sugarMound.castShadow = true;
    balanceGroup.add(sugarMound);

    // --- Right: Avogadro Molecular Magnifier Dome + Counter ---
    const domeX = 1.95;
    const domeGroup = new THREE.Group();
    domeGroup.position.set(domeX, tableY, 0.05);
    scene.add(domeGroup);

    const domeShadow = createSoftContactShadow(1.4, 0.38);
    domeShadow.position.set(domeX, tableY + 0.005, 0.05);
    scene.add(domeShadow);

    const domeBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.28, 0.26, 36),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.65 })
    );
    domeBase.position.y = 0.13;
    domeBase.castShadow = true;
    domeBase.receiveShadow = true;
    domeGroup.add(domeBase);

    const glowRingMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.1,
      roughness: 0.2,
    });
    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.035, 12, 40), glowRingMat);
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.y = 0.27;
    domeGroup.add(glowRing);

    const domeGlassMat = createGlassMaterial(1.52, 0xdbeafe, 0.22);
    const glassBell = new THREE.Mesh(
      new THREE.CylinderGeometry(1.06, 1.06, 1.85, 36, 1, true),
      domeGlassMat
    );
    glassBell.position.y = 1.19;
    domeGroup.add(glassBell);

    const glassCap = new THREE.Mesh(
      new THREE.SphereGeometry(1.06, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      domeGlassMat
    );
    glassCap.scale.y = 0.32;
    glassCap.position.y = 2.11;
    domeGroup.add(glassCap);

    // 36 floating molecular/atomic clusters inside the Avogadro chamber
    const MAX_ENTITIES = 36;
    const entityNodes: THREE.Group[] = [];
    const entitySeeds: { r: number; theta0: number; yBase: number; speed: number; phase: number }[] = [];

    const mainAtomMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.25,
      metalness: 0.35,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.18,
    });
    const subAtomMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.3,
      metalness: 0.12,
    });

    const coreGeo = new THREE.SphereGeometry(0.095, 14, 14);
    const subGeo = new THREE.SphereGeometry(0.06, 12, 12);

    for (let i = 0; i < MAX_ENTITIES; i++) {
      const node = new THREE.Group();
      const core = new THREE.Mesh(coreGeo, mainAtomMat);
      core.castShadow = true;
      node.add(core);

      const subA = new THREE.Mesh(subGeo, subAtomMat);
      subA.position.set(0.09, 0.06, 0);
      subA.name = 'subA';
      const subB = new THREE.Mesh(subGeo, subAtomMat);
      subB.position.set(-0.09, 0.06, 0);
      subB.name = 'subB';
      node.add(subA, subB);

      domeGroup.add(node);
      entityNodes.push(node);

      const golden = i * 2.39996;
      entitySeeds.push({
        r: 0.22 + ((i * 37) % 100) / 100 * 0.62,
        theta0: golden,
        yBase: 0.52 + ((i + 0.5) / MAX_ENTITIES) * 1.48,
        speed: 0.45 + (i % 5) * 0.14,
        phase: i * 0.73,
      });
    }

    // Labels positioned cleanly below top HUD pill
    const balanceLbl = createDynamicLabel('Eau H₂O · 36.0 g', '#38bdf8');
    balanceLbl.sprite.position.set(balanceX, tableY + 2.28, 0.1);
    balanceLbl.sprite.scale.set(2.25, 0.4, 1);
    scene.add(balanceLbl.sprite);

    const avogadroLbl = createDynamicLabel('n = 2.00 mol · N = 12.04 × 10²³', '#34d399');
    avogadroLbl.sprite.position.set(domeX, tableY + 2.68, 0.05);
    avogadroLbl.sprite.scale.set(2.65, 0.42, 1);
    scene.add(avogadroLbl.sprite);

    let lastLcdKey = '';
    const drawBalanceLcd = (massG: number, nMol: number, formula: string, accent: string) => {
      const key = `${massG.toFixed(1)}-${nMol.toFixed(3)}-${formula}`;
      if (key === lastLcdKey) return;
      lastLcdKey = key;
      lcdCtx.fillStyle = '#06131c';
      lcdCtx.fillRect(0, 0, 320, 112);
      lcdCtx.strokeStyle = accent;
      lcdCtx.lineWidth = 4;
      lcdCtx.strokeRect(3, 3, 314, 106);
      lcdCtx.fillStyle = '#94a3b8';
      lcdCtx.font = 'bold 20px Inter, sans-serif';
      lcdCtx.textAlign = 'left';
      lcdCtx.fillText(`BALANCE · ${formula}`, 14, 28);
      lcdCtx.fillStyle = accent;
      lcdCtx.font = 'bold 40px JetBrains Mono, monospace';
      lcdCtx.fillText(`${massG.toFixed(1)} g`, 14, 76);
      lcdCtx.fillStyle = '#34d399';
      lcdCtx.font = 'bold 22px JetBrains Mono, monospace';
      lcdCtx.textAlign = 'right';
      lcdCtx.fillText(`${nMol.toFixed(2)} mol`, 304, 76);
      lcdTex.needsUpdate = true;
    };

    return {
      scene,
      cameraPos: [0.1, 2.85, 7.2] as [number, number, number],
      targetPos: [0.1, 1.25, 0.05] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const spIdx = Math.max(0, Math.min(3, Math.round(params.species ?? 0)));
        const sp = MOLE_SPECIES[spIdx];
        const massG = Math.max(1, Math.min(100, params.massG ?? 36));
        const nMol = massG / sp.molarMass;
        const entities23 = nMol * AVOGADRO_23;

        const massFrac = Math.max(0.08, massG / 100);

        // Morph weighed sample inside beaker
        waterFill.visible = spIdx === 0;
        ironGroup.visible = spIdx === 1;
        saltMound.visible = spIdx === 2;
        sugarMound.visible = spIdx === 3;

        if (spIdx === 0) {
          const h = 0.14 + massFrac * 1.05;
          waterFill.scale.set(1, h, 1);
          waterFill.position.y = beakerY + 0.04 + h / 2;
        } else if (spIdx === 1) {
          const s = 0.42 + massFrac * 0.65;
          ironGroup.scale.set(0.85 + massFrac * 0.15, s, 0.85 + massFrac * 0.15);
        } else if (spIdx === 2) {
          const h = 0.22 + massFrac * 0.92;
          saltMound.scale.set(0.65 + massFrac * 0.35, h, 0.65 + massFrac * 0.35);
          saltMound.position.y = beakerY + 0.04 + (0.95 * h) / 2;
        } else {
          const h = 0.24 + massFrac * 0.95;
          sugarMound.scale.set(0.65 + massFrac * 0.35, h, 0.65 + massFrac * 0.35);
          sugarMound.position.y = beakerY + 0.04 + (0.98 * h) / 2;
        }

        // Update Avogadro chamber glow & molecular entities (purely from elapsed)
        glowRingMat.color.setHex(sp.hex);
        glowRingMat.emissive.setHex(sp.hex);
        mainAtomMat.color.setHex(sp.hex);
        mainAtomMat.emissive.setHex(sp.hex);
        mainAtomMat.metalness = spIdx === 1 ? 0.85 : 0.22;

        // Visible count scales smoothly with n (1..36 entities)
        const activeCount = Math.max(1, Math.min(MAX_ENTITIES, Math.round(2 + (nMol / 5.5) * 34)));

        for (let i = 0; i < MAX_ENTITIES; i++) {
          const node = entityNodes[i];
          const active = i < activeCount;
          node.visible = active;
          if (!active) continue;

          const seed = entitySeeds[i];
          const ang = seed.theta0 + elapsed * seed.speed;
          const bob = Math.sin(elapsed * 1.6 + seed.phase) * 0.11;
          node.position.set(
            Math.cos(ang) * seed.r,
            seed.yBase + bob,
            Math.sin(ang) * seed.r
          );
          node.rotation.set(elapsed * 0.8 + seed.phase, elapsed * 1.1, 0);

          const subA = node.children[1];
          const subB = node.children[2];
          if (spIdx === 0) {
            // H2O bent triatomic molecule
            subA.visible = true;
            subB.visible = true;
            node.scale.setScalar(1.0);
          } else if (spIdx === 1) {
            // Monoatomic Fe spheres
            subA.visible = false;
            subB.visible = false;
            node.scale.setScalar(1.18);
          } else if (spIdx === 2) {
            // NaCl ion pair
            subA.visible = true;
            subB.visible = false;
            node.scale.setScalar(1.12);
          } else {
            // Large sucrose cluster
            subA.visible = true;
            subB.visible = true;
            node.scale.setScalar(1.42);
          }
        }

        drawBalanceLcd(massG, nMol, sp.formula, sp.color);
        balanceLbl.setText(`${sp.formula} · m = ${massG.toFixed(1)} g (M = ${sp.molarMass})`, sp.color);
        avogadroLbl.setText(`n = ${nMol.toFixed(2)} mol · N = ${entities23.toFixed(2)}×10²³`, sp.color);
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 2. CHEMICAL-SPECIES-TESTS — Sample Rack + CuSO4 / Fehling + Bunsen / pH Paper
  // ==========================================================================
  if (labId === 'chemical-species-tests') {
    const tableY = 0.16;
    scene.add(createBench(9.0, 4.6, isReal, textures));

    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);

    // --- Left: 4-Sample Display Rack ---
    const rackX = -2.45;
    const rackBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.14, 1.35),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.25 })
    );
    rackBase.position.set(rackX, tableY + 0.07, 0);
    rackBase.castShadow = true;
    rackBase.receiveShadow = true;
    scene.add(rackBase);

    const samplePositionsX = [-3.4, -2.76, -2.12, -1.48];
    const activeHaloMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xfacc15,
      emissiveIntensity: 1.4,
    });
    const activeHalo = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.03, 12, 32), activeHaloMat);
    activeHalo.rotation.x = Math.PI / 2;
    activeHalo.position.set(samplePositionsX[0], tableY + 0.16, 0);
    scene.add(activeHalo);

    // Build 4 distinct miniature sample vessels
    CHEMICAL_SAMPLES.forEach((s, i) => {
      const sx = samplePositionsX[i];
      if (i === 1) {
        // Apple slice on watch glass
        const dish = new THREE.Mesh(
          new THREE.CylinderGeometry(0.25, 0.2, 0.04, 24),
          glassMat
        );
        dish.position.set(sx, tableY + 0.16, 0);
        const apple = new THREE.Mesh(
          new THREE.SphereGeometry(0.2, 20, 16),
          new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.05 })
        );
        apple.scale.set(1.05, 0.92, 1.0);
        apple.position.set(sx, tableY + 0.35, 0);
        apple.castShadow = true;
        const stem = new THREE.Mesh(
          new THREE.CylinderGeometry(0.015, 0.018, 0.12, 8),
          new THREE.MeshStandardMaterial({ color: 0x713f12, roughness: 0.8 })
        );
        stem.position.set(sx, tableY + 0.56, 0);
        scene.add(dish, apple, stem);
      } else {
        const cup = new THREE.Mesh(
          new THREE.CylinderGeometry(0.23, 0.21, 0.74, 24, 1, true),
          glassMat
        );
        cup.position.set(sx, tableY + 0.51, 0);
        const liq = new THREE.Mesh(
          new THREE.CylinderGeometry(0.2, 0.19, 0.5, 22),
          createRealisticWaterMaterial(s.hex, i === 3 ? 0.65 : 0.86)
        );
        liq.position.set(sx, tableY + 0.4, 0);
        liq.castShadow = true;
        scene.add(cup, liq);
      }
    });

    // --- Center-Right: Active Reaction Workbench (3 dedicated test rigs) ---
    const stationX = 1.45;
    const stationShadow = createSoftContactShadow(1.65, 0.38);
    stationShadow.position.set(stationX, tableY + 0.005, 0);
    scene.add(stationShadow);

    // RIG 0: CuSO4 Anhydrous Porcelain Evaporating Dish + Pipette Dropper
    const cuso4Rig = new THREE.Group();
    cuso4Rig.position.set(stationX, tableY, 0);
    scene.add(cuso4Rig);

    const dishMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 0.62, 0.24, 32),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.06 })
    );
    dishMesh.position.y = 0.12;
    dishMesh.castShadow = true;
    dishMesh.receiveShadow = true;
    cuso4Rig.add(dishMesh);

    const powderMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.78,
      metalness: 0.02,
    });
    const powderMound = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.28, 28), powderMat);
    powderMound.position.y = 0.34;
    powderMound.castShadow = true;
    cuso4Rig.add(powderMound);

    const pipetteBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.025, 0.78, 16),
      glassMat
    );
    pipetteBody.position.set(0, 1.55, 0);
    const pipetteBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.65 })
    );
    pipetteBulb.scale.y = 1.45;
    pipetteBulb.position.set(0, 2.02, 0);
    const dropMat = new THREE.MeshPhysicalMaterial({
      color: 0xf97316,
      roughness: 0.08,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.9,
    });
    const fallingDrop = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), dropMat);
    fallingDrop.scale.y = 1.35;
    cuso4Rig.add(pipetteBody, pipetteBulb, fallingDrop);

    // RIG 1: Fehling's Solution Test Tube over Volumetric Bunsen Flame
    const fehlingRig = new THREE.Group();
    fehlingRig.position.set(stationX, tableY, 0);
    scene.add(fehlingRig);

    const standBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.1, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.5 })
    );
    standBase.position.set(-0.65, 0.05, -0.1);
    standBase.castShadow = true;
    const standRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 2.2, 14),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
    );
    standRod.position.set(-0.95, 1.15, -0.1);
    standRod.castShadow = true;
    const clampArm = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.06, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.3 })
    );
    clampArm.position.set(-0.48, 1.55, -0.1);
    fehlingRig.add(standBase, standRod, clampArm);

    // Bunsen burner + GLSL volumetric flame
    const burnerBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.32, 0.1, 24),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.35 })
    );
    burnerBase.position.set(0.05, 0.05, 0);
    const burnerTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.075, 0.54, 18),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 })
    );
    burnerTube.position.set(0.05, 0.35, 0);
    burnerTube.castShadow = true;
    const flameMat = createFlameShaderMaterial();
    flameMat.uniforms.uComplete.value = 0.85;
    const flameMesh = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.56, 20, 12, true), flameMat);
    flameMesh.position.set(0.05, 0.86, 0);
    fehlingRig.add(burnerBase, burnerTube, flameMesh);

    // Tilted borosilicate test tube held over flame
    const tubeGroup = new THREE.Group();
    tubeGroup.position.set(0.05, 1.52, 0);
    tubeGroup.rotation.z = -0.22;
    const tubeWall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 1.15, 24, 1, true),
      glassMat
    );
    const tubeBottom = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 20, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      glassMat
    );
    tubeBottom.position.y = -0.575;
    const fehlingLiqMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      roughness: 0.12,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.88,
    });
    const fehlingLiq = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.58, 22),
      fehlingLiqMat
    );
    fehlingLiq.position.y = -0.28;
    const precipitateMat = new THREE.MeshStandardMaterial({
      color: 0xb91c1c,
      roughness: 0.72,
      metalness: 0.06,
    });
    const precipitate = new THREE.Mesh(
      new THREE.SphereGeometry(0.155, 18, 14),
      precipitateMat
    );
    precipitate.scale.y = 0.75;
    precipitate.position.y = -0.52;
    tubeGroup.add(tubeWall, tubeBottom, fehlingLiq, precipitate);
    fehlingRig.add(tubeGroup);

    // RIG 2: pH Indicator Paper Strip + Universal Color Scale Board
    const phRig = new THREE.Group();
    phRig.position.set(stationX, tableY, 0);
    scene.add(phRig);

    const phBeaker = new THREE.Mesh(
      new THREE.CylinderGeometry(0.54, 0.52, 0.95, 28, 1, true),
      glassMat
    );
    phBeaker.position.set(-0.45, 0.48, 0.15);
    const phLiqMat = createRealisticWaterMaterial(0xf97316, 0.8);
    const phLiq = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.49, 0.62, 26), phLiqMat);
    phLiq.position.set(-0.45, 0.33, 0.15);
    phRig.add(phBeaker, phLiq);

    // Dipping pH strip (dry yellow top + reactive wet bottom tip)
    const phStripGroup = new THREE.Group();
    phStripGroup.position.set(-0.45, 1.05, 0.15);
    const stripTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.62, 0.02),
      new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.85 })
    );
    stripTop.position.y = 0.3;
    const stripTipMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.8 });
    const stripTip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.45, 0.022), stripTipMat);
    stripTip.position.y = -0.22;
    phStripGroup.add(stripTop, stripTip);
    phRig.add(phStripGroup);

    // 3D Universal pH Color Reference Card
    const phChartTex = createPhChartTexture();
    textures.push(phChartTex);
    const phBoard = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.68, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
    );
    phBoard.position.set(0.62, 0.72, -0.58);
    phBoard.castShadow = true;
    const phFace = new THREE.Mesh(
      new THREE.PlaneGeometry(2.12, 0.56),
      new THREE.MeshBasicMaterial({ map: phChartTex })
    );
    phFace.position.set(0.62, 0.72, -0.545);
    phRig.add(phBoard, phFace);

    // Dynamic labels
    const sampleLbl = createDynamicLabel('Échantillon : Jus d’orange', '#fbbf24');
    sampleLbl.sprite.position.set(rackX, tableY + 1.65, 0.1);
    sampleLbl.sprite.scale.set(2.35, 0.4, 1);
    scene.add(sampleLbl.sprite);

    const resultLbl = createDynamicLabel('CuSO₄ anhydre : POSITIF (Bleu)', '#38bdf8');
    resultLbl.sprite.position.set(stationX, tableY + 2.48, 0.05);
    resultLbl.sprite.scale.set(2.65, 0.42, 1);
    scene.add(resultLbl.sprite);

    return {
      scene,
      cameraPos: [-0.25, 2.7, 7.3] as [number, number, number],
      targetPos: [-0.35, 1.15, 0.0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const sIdx = Math.max(0, Math.min(3, Math.round(params.sample ?? 0)));
        const rIdx = Math.max(0, Math.min(2, Math.round(params.testReagent ?? 0)));
        const s = CHEMICAL_SAMPLES[sIdx];

        activeHalo.position.x = samplePositionsX[sIdx];
        activeHaloMat.emissiveIntensity = 1.1 + 0.45 * Math.sin(elapsed * 4.0);

        cuso4Rig.visible = rIdx === 0;
        fehlingRig.visible = rIdx === 1;
        phRig.visible = rIdx === 2;

        sampleLbl.setText(`Échantillon : ${s.nameFr}`, '#fbbf24');

        if (rIdx === 0) {
          // Animated falling drop purely driven by elapsed
          const dropPhase = (elapsed * 0.75) % 1;
          fallingDrop.position.set(0, 1.12 - dropPhase * 0.68, 0);
          dropMat.color.setHex(s.hex);

          // Powder turns vivid cobalt blue if water is present, stays crisp white if anhydrous
          powderMat.color.setHex(s.hasWater ? 0x2563eb : 0xf1f5f9);
          resultLbl.setText(
            s.hasWater ? 'CuSO₄ : Blanc → Bleu (Eau H₂O ✓)' : 'CuSO₄ : Reste blanc (Anhydre ✗)',
            s.hasWater ? '#38bdf8' : '#fbbf24'
          );
        } else if (rIdx === 1) {
          flameMat.uniforms.uTime.value = elapsed;
          // Gentle heating oscillation
          tubeGroup.rotation.z = -0.22 + Math.sin(elapsed * 2.2) * 0.02;
          if (s.hasGlucose) {
            fehlingLiqMat.color.setHex(0xb91c1c);
            precipitate.visible = true;
            resultLbl.setText('Fehling (Δ) : Précipité rouge brique ✓', '#fb7185');
          } else {
            fehlingLiqMat.color.setHex(0x1d4ed8);
            precipitate.visible = false;
            resultLbl.setText('Fehling (Δ) : Reste bleu (Sans glucose ✗)', '#38bdf8');
          }
        } else {
          phLiqMat.color.setHex(s.hex);
          phStripGroup.position.y = 0.96 + Math.sin(elapsed * 1.6) * 0.05;
          if (!s.isAqueous) {
            stripTipMat.color.setHex(0xfde047);
            resultLbl.setText('Papier pH : Huile anhydre (inchangé)', '#fbbf24');
          } else if (s.pH <= 3.6) {
            stripTipMat.color.setHex(0xea580c);
            resultLbl.setText(`Papier pH = ${s.pH.toFixed(1)} · Milieu ACIDE`, '#fb7185');
          } else if (s.pH < 6.5) {
            stripTipMat.color.setHex(0xf97316);
            resultLbl.setText(`Papier pH = ${s.pH.toFixed(1)} · Milieu ACIDE`, '#fb923c');
          } else {
            stripTipMat.color.setHex(0x22c55e);
            resultLbl.setText(`Papier pH = ${s.pH.toFixed(1)} · Milieu NEUTRE`, '#34d399');
          }
        }
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 3. CIRCUIT-GLOBAL-BEHAVIOR — Generator + Motor + Resistor + Ammeter + Power Bars
  // ==========================================================================
  if (labId === 'circuit-global-behavior') {
    const tableY = 0.16;
    scene.add(createBench(9.4, 5.0, isReal, textures));

    const metalTex = createBrushedMetalTexture('#94a3b8');
    textures.push(metalTex);

    // 1. DC Generator (Left-Front)
    const gen = createRealisticGenerator([-2.85, tableY, 0.75]);
    scene.add(gen.group);

    // 2. Variable Total Resistor R_tot (Center-Front) + Joule heat glow halo
    const res = createRealisticResistor([-0.15, tableY, 1.3]);
    scene.add(res.group);

    const heatGlowMat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const heatGlow = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 18), heatGlowMat);
    heatGlow.scale.set(1.5, 0.85, 0.85);
    heatGlow.position.set(-0.15, tableY + 0.42, 1.3);
    scene.add(heatGlow);

    // 3. Active DC Motor (Right-Front) with spinning rotor turbine
    const motorPos: [number, number, number] = [2.65, tableY, 0.65];
    const motorGroup = new THREE.Group();
    motorGroup.position.set(...motorPos);
    scene.add(motorGroup);

    const motorBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.16, 1.15),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.35 })
    );
    motorBase.position.y = 0.08;
    motorBase.castShadow = true;
    motorBase.receiveShadow = true;
    motorGroup.add(motorBase);

    const motorHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 1.02, 28),
      new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.78, roughness: 0.28 })
    );
    motorHousing.rotation.z = Math.PI / 2;
    motorHousing.position.set(-0.1, 0.62, 0);
    motorHousing.castShadow = true;
    motorGroup.add(motorHousing);

    // Copper coil accent band + glass inspection ring
    const coilBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.47, 0.47, 0.26, 28),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.82, roughness: 0.28 })
    );
    coilBand.rotation.z = Math.PI / 2;
    coilBand.position.set(-0.1, 0.62, 0);
    motorGroup.add(coilBand);

    const motorGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.49, 0.49, 0.32, 24, 1, true),
      createGlassMaterial(1.52, 0xe0f2fe, 0.26)
    );
    motorGlass.rotation.z = Math.PI / 2;
    motorGlass.position.set(-0.1, 0.62, 0);
    motorGroup.add(motorGlass);

    // Spinning shaft + 3-blade emerald turbine rotor
    const rotorPivot = new THREE.Group();
    rotorPivot.position.set(0.56, 0.62, 0);
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.36, 14),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.18 })
    );
    shaft.rotation.z = Math.PI / 2;
    shaft.position.x = -0.14;
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.12, 16),
      new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.55, roughness: 0.3 })
    );
    hub.rotation.z = Math.PI / 2;
    rotorPivot.add(shaft, hub);

    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      roughness: 0.32,
      metalness: 0.35,
    });
    for (let b = 0; b < 3; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.44, 0.12), bladeMat);
      const ang = (b * Math.PI * 2) / 3;
      blade.position.set(0.04, Math.cos(ang) * 0.26, Math.sin(ang) * 0.26);
      blade.rotation.x = ang;
      blade.castShadow = true;
      rotorPivot.add(blade);
    }
    motorGroup.add(rotorPivot);

    // 4. Digital Ammeter (Center-Back)
    const ammeter = createMultimeter([-0.15, tableY, -0.55], 'AMPÈREMÈTRE');
    scene.add(ammeter.group);

    // 5. Series Connecting Wires + Animated Current Arrows
    const loopPts: [number, number, number][] = [
      gen.posTerminal,
      [-3.2, tableY + 0.26, 1.55],
      [-0.87, tableY + 0.34, 1.3],
      [0.57, tableY + 0.34, 1.3],
      [2.1, tableY + 0.32, 1.15],
      [2.65, tableY + 0.26, 0.05],
      [2.3, tableY + 0.26, -0.55],
      [0.07, tableY + 0.26, -0.1],
      [-0.37, tableY + 0.26, -0.1],
      [-2.35, tableY + 0.26, -0.3],
      gen.negTerminal,
    ];
    scene.add(createWire(loopPts.slice(0, 3), 0xef4444));
    scene.add(createWire(loopPts.slice(3, 6), 0xf59e0b));
    scene.add(createWire(loopPts.slice(5, 8), 0x38bdf8));
    scene.add(createWire(loopPts.slice(8), 0x1e293b));

    const arrowCurve = new THREE.CatmullRomCurve3(
      loopPts.map(([x, y, z]) => new THREE.Vector3(x, y + 0.09, z)),
      false,
      'catmullrom',
      0.12
    );
    const currentArrows = createCurrentArrows(arrowCurve, 12, 0xfacc15);
    scene.add(currentArrows.group);

    // 6. Rear 3D Power Balance Totem (P_g, P_u, P_J glowing columns)
    const totemGroup = new THREE.Group();
    totemGroup.position.set(0.0, tableY, -1.78);
    scene.add(totemGroup);

    const totemBase = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.14, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.45 })
    );
    totemBase.position.y = 0.07;
    totemBase.castShadow = true;
    totemGroup.add(totemBase);

    const makePowerBar = (x: number, hex: number) => {
      const mat = new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.2,
      });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.0, 0.36), mat);
      mesh.position.set(x, 0.64, 0);
      mesh.castShadow = true;
      totemGroup.add(mesh);
      return mesh;
    };
    const barPg = makePowerBar(-1.15, 0x38bdf8);
    const barPu = makePowerBar(0.0, 0x34d399);
    const barPj = makePowerBar(1.15, 0xfb7185);

    // Crisp 3D labels
    const powerLbl = createDynamicLabel('P_g = 12.0 W · P_u = 6.0 W · P_J = 6.0 W', '#38bdf8');
    powerLbl.sprite.position.set(0.0, tableY + 2.48, -1.75);
    powerLbl.sprite.scale.set(2.8, 0.42, 1);
    scene.add(powerLbl.sprite);

    const motorLbl = createDynamicLabel('Moteur E’ = 6.0 V · η = 50%', '#34d399');
    motorLbl.sprite.position.set(2.55, tableY + 1.58, 0.65);
    motorLbl.sprite.scale.set(2.2, 0.38, 1);
    scene.add(motorLbl.sprite);

    const resLbl = createDynamicLabel('R_tot = 6.0 Ω', '#fb7185');
    resLbl.sprite.position.set(-0.15, tableY + 1.08, 1.3);
    resLbl.sprite.scale.set(1.75, 0.36, 1);
    scene.add(resLbl.sprite);

    return {
      scene,
      cameraPos: [0.05, 3.3, 7.6] as [number, number, number],
      targetPos: [0.0, 1.05, 0.1] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const emf = Math.max(6, Math.min(24, params.emf ?? 12));
        const backEmf = Math.max(0, Math.min(12, params.backEmf ?? 6));
        const rTotal = Math.max(2, Math.min(20, params.rTotal ?? 6));

        const currentI = Math.max(0, (emf - backEmf) / rTotal);
        const pGen = emf * currentI;
        const pUseful = backEmf * currentI;
        const pJoule = rTotal * currentI * currentI;
        const eta = pGen > 1e-6 ? (pUseful / pGen) * 100 : 0;

        gen.setVoltage(emf, 'V');
        res.setResistance(Math.round(rTotal));
        ammeter.setReading(`${currentI.toFixed(2)} A`, currentI > 0.01 ? '#4ade80' : '#94a3b8');

        // Animate current cones purely via elapsed (freezes cleanly on pause)
        const flowSpeed = Math.min(1.6, 0.12 + currentI * 0.22);
        currentArrows.update((elapsed * flowSpeed) % 1, currentI > 0.01);

        // Spin motor rotor purely via elapsed when both I > 0 and E' > 0
        const motorOmega = currentI > 0.01 && backEmf > 0 ? Math.min(14, 1.5 + pUseful * 0.45) : 0;
        rotorPivot.rotation.x = elapsed * motorOmega;

        // Subtle Joule heat glow around resistor
        const heatIntensity = Math.min(0.68, pJoule / 45);
        heatGlowMat.opacity = heatIntensity * (0.8 + 0.2 * Math.sin(elapsed * 5.0));

        // Scale power balance bars cleanly (normalized so max height ≈ 1.9 units)
        const maxRef = Math.max(15, pGen);
        const setBarHeight = (bar: THREE.Mesh, val: number) => {
          const h = Math.max(0.05, (val / maxRef) * 1.85);
          bar.scale.y = h;
          bar.position.y = 0.14 + h / 2;
        };
        setBarHeight(barPg, pGen);
        setBarHeight(barPu, pUseful);
        setBarHeight(barPj, pJoule);

        powerLbl.setText(
          `P_g=${pGen.toFixed(1)}W · P_u=${pUseful.toFixed(1)}W · P_J=${pJoule.toFixed(1)}W`,
          '#38bdf8'
        );
        motorLbl.setText(
          currentI <= 0.01
            ? `Arrêt (E ≤ E’) · η = 0%`
            : `Moteur E’=${backEmf.toFixed(1)}V · η=${eta.toFixed(0)}%`,
          eta >= 60 ? '#34d399' : '#fbbf24'
        );
        resLbl.setText(`R_tot = ${rTotal.toFixed(1)} Ω · P_J = ${pJoule.toFixed(1)} W`, '#fb7185');
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 4. CHEMISTRY-GAS-PRESSURE-MEASURE — Ideal Gas Piston Cylinder + Manometer
  // ==========================================================================
  const tableY = 0.16;
  scene.add(createBench(8.8, 4.6, isReal, textures));

  const metalTex = createBrushedMetalTexture('#94a3b8');
  textures.push(metalTex);

  const cylX = -1.1;
  const cylShadow = createSoftContactShadow(1.35, 0.42);
  cylShadow.position.set(cylX, tableY + 0.005, 0.05);
  scene.add(cylShadow);

  // Thermal Peltier Heating / Cooling Base Plate
  const bathMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.25,
    roughness: 0.4,
    metalness: 0.55,
  });
  const thermalBase = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.25, 0.26, 36), bathMat);
  thermalBase.position.set(cylX, tableY + 0.13, 0.05);
  thermalBase.castShadow = true;
  thermalBase.receiveShadow = true;
  scene.add(thermalBase);

  // Borosilicate graduated vertical gas cylinder (1 L to 10 L)
  const chamberBottomY = tableY + 0.27;
  const chamberMaxH = 2.35;
  const cylGlassMat = createGlassMaterial(1.52, 0xe0f2fe, 0.24);
  const cylinderWall = new THREE.Mesh(
    new THREE.CylinderGeometry(0.86, 0.86, chamberMaxH + 0.16, 40, 1, true),
    cylGlassMat
  );
  cylinderWall.position.set(cylX, chamberBottomY + (chamberMaxH + 0.16) / 2, 0.05);
  scene.add(cylinderWall);

  // Graduation decal wrap
  const gradTex = createCylinderGradTexture();
  textures.push(gradTex);
  const gradCyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.87, 0.87, chamberMaxH, 36, 1, true, -Math.PI * 0.35, Math.PI * 0.7),
    new THREE.MeshBasicMaterial({ map: gradTex, transparent: true, depthWrite: false })
  );
  gradCyl.position.set(cylX, chamberBottomY + chamberMaxH / 2, 0.05);
  scene.add(gradCyl);

  const topCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.86, 0.045, 14, 40),
    new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.85, roughness: 0.22 })
  );
  topCollar.rotation.x = Math.PI / 2;
  topCollar.position.set(cylX, chamberBottomY + chamberMaxH + 0.16, 0.05);
  scene.add(topCollar);

  // Movable metallic piston + double rubber O-rings + vertical shaft
  const pistonGroup = new THREE.Group();
  pistonGroup.position.set(cylX, chamberBottomY + 1.0, 0.05);
  const pistonHead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.82, 0.82, 0.18, 36),
    new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.85, roughness: 0.25 })
  );
  pistonHead.castShadow = true;
  const oRingMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
  const oRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.028, 10, 36), oRingMat);
  oRing1.rotation.x = Math.PI / 2;
  oRing1.position.y = -0.04;
  const oRing2 = oRing1.clone();
  oRing2.position.y = 0.04;
  const pistonShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 1.55, 16),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.92, roughness: 0.16 })
  );
  pistonShaft.position.y = 0.86;
  pistonShaft.castShadow = true;
  const pistonHandle = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.1, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.4 })
  );
  pistonHandle.position.y = 1.62;
  pistonGroup.add(pistonHead, oRing1, oRing2, pistonShaft, pistonHandle);
  scene.add(pistonGroup);

  // 48 kinetic gas molecules inside confined chamber (purely periodic in elapsed)
  const MAX_MOLECULES = 48;
  const molMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.45,
    roughness: 0.2,
    metalness: 0.25,
  });
  const molGeo = new THREE.SphereGeometry(0.055, 12, 12);
  const molecules: THREE.Mesh[] = [];
  const molSeeds: {
    px: number;
    py: number;
    pz: number;
    vx: number;
    vy: number;
    vz: number;
  }[] = [];

  for (let i = 0; i < MAX_MOLECULES; i++) {
    const m = new THREE.Mesh(molGeo, molMat);
    scene.add(m);
    molecules.push(m);
    molSeeds.push({
      px: ((i * 73) % 100) / 100,
      py: ((i * 41 + 17) % 100) / 100,
      pz: ((i * 29 + 53) % 100) / 100,
      vx: 0.48 + ((i * 19) % 10) * 0.09,
      vy: 0.55 + ((i * 31) % 10) * 0.08,
      vz: 0.44 + ((i * 13) % 10) * 0.09,
    });
  }

  // Right: Pressure Hose + Analog/Digital Manometer + Thermometer
  const manoX = 2.05;
  scene.add(
    createWire(
      [
        [cylX + 0.86, tableY + 0.34, 0.05],
        [0.45, tableY + 0.28, 0.12],
        [manoX - 0.55, tableY + 0.35, 0.05],
      ],
      0x334155,
      0.045
    )
  );

  const manoGroup = new THREE.Group();
  manoGroup.position.set(manoX, tableY, 0.05);
  scene.add(manoGroup);

  const manoStand = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.16, 1.05),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 })
  );
  manoStand.position.y = 0.08;
  manoStand.castShadow = true;
  manoStand.receiveShadow = true;
  manoGroup.add(manoStand);

  const manoStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.11, 0.65, 16),
    new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.25 })
  );
  manoStem.position.set(-0.22, 0.46, 0);
  manoStem.castShadow = true;
  manoGroup.add(manoStem);

  const dialBezel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.66, 0.66, 0.18, 36),
    new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.86, roughness: 0.22 })
  );
  dialBezel.rotation.x = Math.PI / 2;
  dialBezel.position.set(-0.22, 1.32, 0);
  dialBezel.castShadow = true;
  manoGroup.add(dialBezel);

  const dialTex = createManometerDialTexture();
  textures.push(dialTex);
  const dialFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.6, 36),
    new THREE.MeshBasicMaterial({ map: dialTex })
  );
  dialFace.position.set(-0.22, 1.32, 0.095);
  manoGroup.add(dialFace);

  // Rotating Bourdon gauge needle
  const needlePivot = new THREE.Group();
  needlePivot.position.set(-0.22, 1.32, 0.11);
  const needle = new THREE.Mesh(
    new THREE.BoxGeometry(0.032, 0.48, 0.015),
    new THREE.MeshBasicMaterial({ color: 0xdc2626 })
  );
  needle.position.y = 0.19;
  const needleCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.03, 14),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6, roughness: 0.3 })
  );
  needleCap.rotation.x = Math.PI / 2;
  needlePivot.add(needle, needleCap);
  manoGroup.add(needlePivot);

  // Protective glass cover over dial
  const dialGlass = new THREE.Mesh(
    new THREE.CircleGeometry(0.61, 32),
    createGlassMaterial(1.52, 0xffffff, 0.18)
  );
  dialGlass.position.set(-0.22, 1.32, 0.13);
  manoGroup.add(dialGlass);

  // Digital Thermometer Column beside manometer
  const thermoBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 1.15, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.35 })
  );
  thermoBody.position.set(0.68, 0.74, -0.05);
  thermoBody.castShadow = true;
  manoGroup.add(thermoBody);

  const mercuryMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xf97316,
    emissiveIntensity: 0.6,
  });
  const mercuryCol = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.86, 12), mercuryMat);
  mercuryCol.position.set(0.68, 0.74, 0.075);
  manoGroup.add(mercuryCol);

  // Labels below HUD pill
  const cylLbl = createDynamicLabel('V = 4.0 L · n = 0.15 mol', '#38bdf8');
  cylLbl.sprite.position.set(cylX, tableY + 2.82, 0.05);
  cylLbl.sprite.scale.set(2.3, 0.4, 1);
  scene.add(cylLbl.sprite);

  const manoLbl = createDynamicLabel('P = 93.0 kPa (0.92 atm) · 298.2 K', '#fbbf24');
  manoLbl.sprite.position.set(manoX, tableY + 2.38, 0.05);
  manoLbl.sprite.scale.set(2.65, 0.42, 1);
  scene.add(manoLbl.sprite);

  // Helper triangle wave in [0, 1] for deterministic wall-bouncing molecules
  const bounce01 = (u: number) => {
    const mod = ((u % 2) + 2) % 2;
    return mod <= 1 ? mod : 2 - mod;
  };

  return {
    scene,
    cameraPos: [0.35, 2.85, 7.5] as [number, number, number],
    targetPos: [0.25, 1.32, 0.05] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>) => {
      const moles = Math.max(0.05, Math.min(0.5, params.moles ?? 0.15));
      const volL = Math.max(1.0, Math.min(10.0, params.volL ?? 4.0));
      const tempC = Math.max(0, Math.min(100, params.tempC ?? 25));

      const tempK = tempC + 273.15;
      const pKpa = (moles * R_GAS * tempK) / volL;
      const pAtm = pKpa / 101.325;

      // Position piston smoothly for V in [1..10 L]
      const volFrac = volL / 10.0;
      const chamberH = Math.max(0.24, volFrac * chamberMaxH);
      pistonGroup.position.y = chamberBottomY + chamberH + 0.09;

      // Thermal color gradient (0 °C icy blue -> 25 °C cyan -> 100 °C hot crimson-amber)
      const tFrac = tempC / 100;
      const tempCol = new THREE.Color().setHSL(0.58 - tFrac * 0.56, 0.88, 0.55);
      bathMat.emissive.copy(tempCol);
      bathMat.emissiveIntensity = 0.25 + tFrac * 0.75;
      molMat.color.copy(tempCol);
      molMat.emissive.copy(tempCol);
      mercuryMat.color.copy(tempCol);
      mercuryMat.emissive.copy(tempCol);
      const mercH = 0.18 + tFrac * 0.74;
      mercuryCol.scale.y = mercH;
      mercuryCol.position.y = 0.34 + (0.86 * mercH) / 2;

      // Deterministic kinetic gas spheres (speed ~ sqrt(T / 273.15))
      const speedScale = Math.sqrt(tempK / 273.15) * 1.15;
      const activeMolCount = Math.max(6, Math.min(MAX_MOLECULES, Math.round((moles / 0.5) * MAX_MOLECULES)));
      const maxR = 0.68;

      for (let i = 0; i < MAX_MOLECULES; i++) {
        const m = molecules[i];
        const active = i < activeMolCount;
        m.visible = active;
        if (!active) continue;

        const seed = molSeeds[i];
        const bx = (bounce01(seed.px + elapsed * seed.vx * speedScale) * 2 - 1) * maxR;
        const bz = (bounce01(seed.pz + elapsed * seed.vz * speedScale) * 2 - 1) * maxR;
        // Clamp radially inside cylinder
        const rLen = Math.hypot(bx, bz);
        const scaleR = rLen > maxR ? maxR / rLen : 1;
        const by =
          chamberBottomY +
          0.08 +
          bounce01(seed.py + elapsed * seed.vy * speedScale) * Math.max(0.1, chamberH - 0.16);
        m.position.set(cylX + bx * scaleR, by, 0.05 + bz * scaleR);
      }

      // Bourdon manometer needle (0..600 kPa -> +135° to -135° in Three.js Z rotation)
      const pFrac = Math.max(0, Math.min(1, pKpa / 600));
      needlePivot.rotation.z = Math.PI * 0.75 - pFrac * Math.PI * 1.5;

      const pCss = pKpa > 300 ? '#fb7185' : pKpa >= 98 && pKpa <= 105 ? '#34d399' : '#fbbf24';
      cylLbl.setText(`V = ${volL.toFixed(1)} L · n = ${moles.toFixed(2)} mol`, '#38bdf8');
      manoLbl.setText(`P = ${pKpa.toFixed(1)} kPa (${pAtm.toFixed(2)} atm) · ${tempK.toFixed(1)} K`, pCss);
    },
    dispose: disposeAll,
  };
}
