import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createGlowingBeamMaterial,
  createLabWoodTexture,
  createRealisticWaterMaterial,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';

const UP_VEC = new THREE.Vector3(0, 1, 0);
const CO2_MASS_RATIO = 0.44;
const MEV_PER_U = 931.5;

/** Realistic digital electronic balance with live LCD screen and stainless steel pan */
function createDigitalBalance(
  position: [number, number, number],
  title = 'BALANCE 0,1 g',
  brushedMetalTex?: THREE.CanvasTexture
): {
  group: THREE.Group;
  panTopY: number;
  setReading: (valueStr: string, accent?: string) => void;
  disposeTextures: () => void;
} {
  const group = new THREE.Group();
  group.position.set(...position);

  // Main chassis
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.28, 1.85),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: brushedMetalTex,
      roughness: 0.38,
      metalness: 0.45,
    })
  );
  base.position.y = 0.14;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Sloped front panel
  const frontPanel = new THREE.Mesh(
    new THREE.BoxGeometry(1.78, 0.24, 0.38),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.35 })
  );
  frontPanel.position.set(0, 0.12, 0.88);
  frontPanel.rotation.x = 0.35;
  frontPanel.castShadow = true;
  frontPanel.receiveShadow = true;
  group.add(frontPanel);

  // Live LCD canvas
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(1.06, 0.38),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  lcd.position.set(-0.2, 0.22, 1.03);
  lcd.rotation.x = -0.35;
  group.add(lcd);

  // Tare & Power buttons
  const btnGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.03, 14);
  const tareBtn = new THREE.Mesh(
    btnGeo,
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35 })
  );
  tareBtn.rotation.x = Math.PI / 2 - 0.35;
  tareBtn.position.set(0.62, 0.2, 1.01);
  const pwrBtn = new THREE.Mesh(
    btnGeo,
    new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.35 })
  );
  pwrBtn.rotation.x = Math.PI / 2 - 0.35;
  pwrBtn.position.set(0.62, 0.1, 1.05);
  group.add(tareBtn, pwrBtn);

  // Stem & stainless weighing pan
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.24, 0.09, 20),
    new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      map: brushedMetalTex,
      metalness: 0.78,
      roughness: 0.24,
    })
  );
  stem.position.set(0, 0.31, -0.08);
  stem.castShadow = true;
  group.add(stem);

  const pan = new THREE.Mesh(
    new THREE.CylinderGeometry(0.72, 0.68, 0.06, 32),
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      map: brushedMetalTex,
      metalness: 0.9,
      roughness: 0.15,
    })
  );
  pan.position.set(0, 0.37, -0.08);
  pan.castShadow = true;
  pan.receiveShadow = true;
  group.add(pan);

  let lastKey = '';
  const setReading = (valueStr: string, accent = '#4ade80') => {
    const key = `${valueStr}|${accent}`;
    if (key === lastKey) return;
    lastKey = key;
    ctx.fillStyle = '#051510';
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 92);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(title, 12, 22);
    ctx.fillStyle = accent;
    ctx.font = 'bold 42px JetBrains Mono, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(valueStr, 242, 74);
    tex.needsUpdate = true;
  };
  setReading('70.0 g');

  return { group, panTopY: position[1] + 0.4, setReading, disposeTextures: () => tex.dispose() };
}

/** Position a cylinder mesh cleanly between two 3D points */
function placeBondCylinder(
  mesh: THREE.Mesh,
  a: THREE.Vector3,
  b: THREE.Vector3,
  offsetVec?: THREE.Vector3
) {
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  if (offsetVec) mid.add(offsetVec);
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 1e-4) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;
  mesh.position.copy(mid);
  mesh.scale.set(1, len, 1);
  mesh.quaternion.setFromUnitVectors(UP_VEC, dir.normalize());
}

interface AtomSpec {
  el: 'C' | 'H' | 'O';
  pos: THREE.Vector3;
}

interface BondSpec {
  i: number;
  j: number;
  order: 1 | 2;
}

/** Build geometrically accurate 3D organic molecule coordinates (1..5 C, 4 families) */
function buildOrganicMoleculeLayout(nC: number, family: number): {
  atoms: AtomSpec[];
  bonds: BondSpec[];
} {
  const n = Math.max(1, Math.min(5, Math.round(nC)));
  const fam = Math.max(0, Math.min(3, Math.round(family)));

  const atoms: AtomSpec[] = [];
  const bonds: BondSpec[] = [];

  const ccStepX = 1.02;
  const ccStepY = 0.54;
  const chLen = 0.78;
  const coSingleLen = 0.96;
  const coDoubleLen = 0.88;
  const ohLen = 0.72;

  // 1. Place Carbon backbone in zigzag pattern along X
  for (let i = 0; i < n; i++) {
    const x = i * ccStepX;
    const y = i % 2 === 0 ? -ccStepY * 0.5 : ccStepY * 0.5;
    atoms.push({ el: 'C', pos: new THREE.Vector3(x, y, 0) });
    if (i > 0) {
      bonds.push({ i: i - 1, j: i, order: 1 });
    }
  }

  const addAtom = (el: 'H' | 'O', pos: THREE.Vector3, parentIdx: number, order: 1 | 2 = 1) => {
    const idx = atoms.length;
    atoms.push({ el, pos });
    bonds.push({ i: parentIdx, j: idx, order });
    return idx;
  };

  // 2. Attach Hydrogens & functional groups on each carbon
  for (let i = 0; i < n; i++) {
    const cPos = atoms[i].pos;
    const isLast = i === n - 1;
    const isFirst = i === 0;
    const upSign = i % 2 === 0 ? -1 : 1; // direction away from zigzag interior

    if (isLast && fam === 2) {
      // Aldehyde (-CHO): sp2 trigonal planar on terminal C
      const dirX = n === 1 ? 1 : 0.82;
      const oDir = new THREE.Vector3(dirX, upSign * 0.88, 0).normalize();
      const hDir = new THREE.Vector3(dirX, -upSign * 0.72, 0).normalize();
      addAtom('O', cPos.clone().addScaledVector(oDir, coDoubleLen), i, 2);
      addAtom('H', cPos.clone().addScaledVector(hDir, chLen), i, 1);
      if (n === 1) {
        // Methanal (HCHO): second H on left
        addAtom('H', cPos.clone().add(new THREE.Vector3(-chLen, 0, 0)), i, 1);
      }
      continue;
    }

    if (isLast && fam === 3) {
      // Carboxylic acid (-COOH): sp2 trigonal planar C=O and C-O-H
      const dirX = n === 1 ? 0.78 : 0.82;
      const oDoubleDir = new THREE.Vector3(dirX, upSign * 0.88, 0).normalize();
      const oSingleDir = new THREE.Vector3(dirX, -upSign * 0.72, 0).normalize();
      addAtom('O', cPos.clone().addScaledVector(oDoubleDir, coDoubleLen), i, 2);
      const oIdx = addAtom('O', cPos.clone().addScaledVector(oSingleDir, coSingleLen), i, 1);
      const oPos = atoms[oIdx].pos;
      const hOnO = oPos.clone().add(new THREE.Vector3(ohLen * 0.85, -upSign * ohLen * 0.45, 0));
      addAtom('H', hOnO, oIdx, 1);
      if (n === 1) {
        // Methanoic acid (HCOOH)
        addAtom('H', cPos.clone().add(new THREE.Vector3(-chLen, 0, 0)), i, 1);
      }
      continue;
    }

    // Standard sp3 carbon: 2 lateral H (front/back in Z)
    const zH1 = new THREE.Vector3(0, upSign * 0.42, 0.78).normalize();
    const zH2 = new THREE.Vector3(0, upSign * 0.42, -0.78).normalize();
    addAtom('H', cPos.clone().addScaledVector(zH1, chLen), i, 1);
    addAtom('H', cPos.clone().addScaledVector(zH2, chLen), i, 1);

    if (isFirst) {
      // Left terminal H
      const leftDir = new THREE.Vector3(-0.88, -upSign * 0.36, 0).normalize();
      addAtom('H', cPos.clone().addScaledVector(leftDir, chLen), i, 1);
    }

    if (isLast) {
      if (fam === 1) {
        // Alcohol (-OH)
        const oDir = new THREE.Vector3(0.88, -upSign * 0.36, 0).normalize();
        const oIdx = addAtom('O', cPos.clone().addScaledVector(oDir, coSingleLen), i, 1);
        const oPos = atoms[oIdx].pos;
        const hOnO = oPos.clone().add(new THREE.Vector3(ohLen * 0.55, upSign * ohLen * 0.75, 0));
        addAtom('H', hOnO, oIdx, 1);
      } else {
        // Alkane terminal H
        const rightDir = new THREE.Vector3(0.88, -upSign * 0.36, 0).normalize();
        addAtom('H', cPos.clone().addScaledVector(rightDir, chLen), i, 1);
      }
    }
  }

  // 3. Center molecule around its bounding box center
  const box = new THREE.Box3();
  atoms.forEach((a) => box.expandByPoint(a.pos));
  const center = new THREE.Vector3();
  box.getCenter(center);
  atoms.forEach((a) => a.pos.sub(center));

  return { atoms, bonds };
}

export function createCompleteBScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';

  // ==========================================================================
  // 1. CHEMICAL-CONSERVATION — Balance LCD + Erlenmeyer PBR + Ballon gonflable
  // ==========================================================================
  if (labId === 'chemical-conservation') {
    const disposableTextures: THREE.Texture[] = [];
    const disposableShaders: THREE.ShaderMaterial[] = [];

    const table = createLabTable(8.4, 4.4);
    scene.add(table);
    const tableY = 0.16;

    // Warm wooden lab bench inlay
    const woodTex = createLabWoodTexture('#443020', '#2b1c12');
    disposableTextures.push(woodTex);
    const woodTop = new THREE.Mesh(
      new THREE.BoxGeometry(8.16, 0.015, 4.16),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.56, metalness: 0.06 })
    );
    woodTop.position.set(0, tableY + 0.004, 0);
    woodTop.receiveShadow = true;
    scene.add(woodTop);

    const metalTex = createBrushedMetalTexture('#cbd5e1');
    disposableTextures.push(metalTex);

    // Digital balance in center + soft contact shadow
    const balance = createDigitalBalance([0, tableY, 0], 'LAVOISIER 0,1 g', metalTex);
    scene.add(balance.group);
    const balShadow = createSoftContactShadow(1.38, 0.44);
    balShadow.position.set(0, tableY + 0.014, 0.06);
    scene.add(balShadow);

    const flaskBaseY = balance.panTopY;
    const flaskZ = -0.08;

    const flaskShadow = createSoftContactShadow(0.62, 0.36);
    flaskShadow.position.set(0, flaskBaseY + 0.004, flaskZ);
    scene.add(flaskShadow);

    // Borosilicate Erlenmeyer flask (LatheGeometry)
    const flaskProfile = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.56, 0.0),
      new THREE.Vector2(0.6, 0.08),
      new THREE.Vector2(0.24, 1.08),
      new THREE.Vector2(0.22, 1.48),
      new THREE.Vector2(0.27, 1.54),
    ];
    const flaskGlass = new THREE.Mesh(
      new THREE.LatheGeometry(flaskProfile, 36),
      createGlassMaterial(1.52, 0xeef8ff, 0.28)
    );
    flaskGlass.position.set(0, flaskBaseY, flaskZ);
    flaskGlass.castShadow = true;
    flaskGlass.receiveShadow = true;
    scene.add(flaskGlass);

    // Photorealistic PBR acid liquid inside Erlenmeyer (IOR 1.333, clearcoat 1.0)
    const acidMat = createRealisticWaterMaterial(0x38bdf8, 0.76);
    const acidGeo = new THREE.CylinderGeometry(0.36, 0.56, 0.52, 32);
    acidGeo.translate(0, 0.26, 0);
    const acidMesh = new THREE.Mesh(acidGeo, acidMat);
    acidMesh.position.set(0, flaskBaseY + 0.03, flaskZ);
    acidMesh.receiveShadow = true;
    scene.add(acidMesh);

    // Animated shimmering GLSL top water surface (mode: 2 gentle liquid slosh) + concave meniscus ring
    const acidWaveMat = createWaterWaveShaderMaterial({
      deepColor: 0x0284c7,
      shallowColor: 0x7dd3fc,
      opacity: 0.88,
      mode: 2,
    });
    acidWaveMat.uniforms.uAmplitude.value = 0.018;
    disposableShaders.push(acidWaveMat);
    const acidTopSurface = new THREE.Mesh(new THREE.CircleGeometry(1, 32), acidWaveMat);
    acidTopSurface.rotation.x = -Math.PI / 2;
    acidTopSurface.position.set(0, flaskBaseY + 0.55, flaskZ);
    scene.add(acidTopSurface);

    const acidMeniscus = new THREE.Mesh(
      new THREE.TorusGeometry(1, 0.042, 12, 36),
      new THREE.MeshPhysicalMaterial({
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.65,
        roughness: 0.05,
        ior: 1.333,
        clearcoat: 1.0,
      })
    );
    acidMeniscus.rotation.x = Math.PI / 2;
    acidMeniscus.position.set(0, flaskBaseY + 0.555, flaskZ);
    scene.add(acidMeniscus);

    // White chalk chunks (CaCO3) at the bottom of the flask
    const chalkGroup = new THREE.Group();
    chalkGroup.position.set(0, flaskBaseY + 0.07, flaskZ);
    const chalkMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.82,
      metalness: 0.02,
    });
    const chalkChunks: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const rad = i === 0 ? 0 : 0.16;
      const chunk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.075, 0), chalkMat);
      chunk.position.set(Math.cos(ang) * rad, (i % 2) * 0.03, Math.sin(ang) * rad);
      chunk.rotation.set(i * 0.7, i * 1.1, 0);
      chunk.castShadow = true;
      chunk.receiveShadow = true;
      chalkGroup.add(chunk);
      chalkChunks.push(chunk);
    }
    scene.add(chalkGroup);

    // Inflatable latex balloon mounted on flask neck (visible when sealed === 1)
    const balloonGroup = new THREE.Group();
    balloonGroup.position.set(0, flaskBaseY + 1.52, flaskZ);
    const balloonMat = new THREE.MeshPhysicalMaterial({
      color: 0xf43f5e,
      roughness: 0.28,
      metalness: 0.04,
      clearcoat: 0.65,
      clearcoatRoughness: 0.2,
      transparent: true,
      opacity: 0.88,
    });
    const balloonNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.26, 0.16, 24),
      balloonMat
    );
    balloonNeck.position.y = 0.04;
    const balloonBody = new THREE.Mesh(new THREE.SphereGeometry(0.45, 28, 24), balloonMat);
    balloonBody.position.y = 0.48;
    balloonBody.castShadow = true;
    balloonBody.receiveShadow = true;
    balloonGroup.add(balloonNeck, balloonBody);
    scene.add(balloonGroup);

    // CO2 fizz bubbles (stay inside flask in closed mode, escape upward in open mode)
    interface BubbleItem {
      mesh: THREE.Mesh;
      phase: number;
      speed: number;
      angle: number;
      rad: number;
    }
    const bubbleGeo = new THREE.SphereGeometry(0.035, 10, 10);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.78,
      roughness: 0.08,
      clearcoat: 1.0,
    });
    const bubbles: BubbleItem[] = [];
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(bubbleGeo, bubbleMat);
      scene.add(m);
      bubbles.push({
        mesh: m,
        phase: (i / 24) % 1,
        speed: 0.42 + (i % 5) * 0.11,
        angle: i * 1.37,
        rad: 0.04 + (i % 4) * 0.045,
      });
    }

    // Extra laboratory props on the bench (reagent bottle & chalk box in real mode)
    if (isReal) {
      const bottle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 0.85, 24),
        createGlassMaterial(1.5, 0xfef3c7, 0.36)
      );
      bottle.position.set(-2.4, tableY + 0.425, 0.2);
      bottle.castShadow = true;
      const bottleLiq = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.25, 0.55, 20),
        createRealisticWaterMaterial(0x7dd3fc, 0.74)
      );
      bottleLiq.position.set(-2.4, tableY + 0.3, 0.2);
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.16, 18),
        new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 })
      );
      cap.position.set(-2.4, tableY + 0.92, 0.2);
      cap.castShadow = true;
      const bottleShadow = createSoftContactShadow(0.42, 0.38);
      bottleShadow.position.set(-2.4, tableY + 0.014, 0.2);
      scene.add(bottle, bottleLiq, cap, bottleShadow);

      const hclTag = createDynamicLabel('HCl (aq)', '#38bdf8');
      hclTag.sprite.scale.set(1.25, 0.3, 1);
      hclTag.sprite.position.set(-2.4, tableY + 1.25, 0.2);
      scene.add(hclTag.sprite);

      const chalkBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.75, 0.42, 0.52),
        new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.6 })
      );
      chalkBox.position.set(2.4, tableY + 0.21, 0.3);
      chalkBox.castShadow = true;
      chalkBox.receiveShadow = true;
      const boxShadow = createSoftContactShadow(0.55, 0.38);
      boxShadow.position.set(2.4, tableY + 0.014, 0.3);
      scene.add(chalkBox, boxShadow);

      const boxTag = createDynamicLabel('Craie CaCO₃', '#f8fafc');
      boxTag.sprite.scale.set(1.35, 0.3, 1);
      boxTag.sprite.position.set(2.4, tableY + 0.72, 0.3);
      scene.add(boxTag.sprite);
    }

    // Dynamic live labels (always scale.x >= 1.1)
    const statusLabel = createDynamicLabel('Système FERMÉ · Δm = 0,0 g', '#34d399');
    statusLabel.sprite.scale.set(2.4, 0.42, 1);
    statusLabel.sprite.position.set(0, flaskBaseY + 3.15, flaskZ);
    scene.add(statusLabel.sprite);

    const massLabel = createDynamicLabel('m_init = 70,0 g → m_fin = 70,0 g', '#38bdf8');
    massLabel.sprite.scale.set(2.35, 0.4, 1);
    massLabel.sprite.position.set(0, flaskBaseY + 2.65, flaskZ);
    scene.add(massLabel.sprite);

    const eqLabel = createDynamicLabel('CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂↑', '#e2e8f0');
    eqLabel.sprite.scale.set(2.45, 0.38, 1);
    eqLabel.sprite.position.set(0, tableY + 0.55, 1.55);
    scene.add(eqLabel.sprite);

    return {
      scene,
      cameraPos: [0.3, 2.75, 5.4] as [number, number, number],
      targetPos: [0, 1.55, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const m1 = Math.max(5, Number.isFinite(params.mReact1) ? params.mReact1 : 20);
        const m2 = Math.max(20, Number.isFinite(params.mReact2) ? params.mReact2 : 50);
        const isSealed = Math.round(params.sealed ?? 1) === 1;

        const mInit = m1 + m2;
        const mCO2 = CO2_MASS_RATIO * m1;
        const mFinal = isSealed ? mInit : mInit - mCO2;
        const deltaM = mFinal - mInit;

        // Acid fill height scales with m2 (20..100 g) + keep shimmering wave surface & meniscus synced
        const fillScale = 0.65 + ((m2 - 20) / 80) * 0.6;
        acidMesh.scale.set(1, fillScale, 1);
        const topY = flaskBaseY + 0.03 + 0.52 * fillScale;
        // Conical flask inner radius tapers linearly with height
        const surfaceRad = THREE.MathUtils.clamp(0.54 - (topY - flaskBaseY) * 0.31, 0.25, 0.48);
        acidTopSurface.position.y = topY;
        acidTopSurface.scale.set(surfaceRad, surfaceRad, 1);
        acidMeniscus.position.y = topY + 0.008;
        acidMeniscus.scale.set(surfaceRad, surfaceRad, 1);
        acidWaveMat.uniforms.uTime.value = elapsed;
        acidWaveMat.uniforms.uAmplitude.value = 0.012 + (m1 / 50) * 0.022;

        // Chalk chunk scale scales with m1 (5..50 g)
        const chalkScale = 0.65 + ((m1 - 5) / 45) * 0.85;
        chalkChunks.forEach((c) => c.scale.setScalar(chalkScale));

        // Update balance LCD
        balance.setReading(`${mFinal.toFixed(1)} g`, isSealed ? '#4ade80' : '#fb7185');

        // Balloon inflation in sealed mode
        balloonGroup.visible = isSealed;
        if (isSealed) {
          const gasFrac = THREE.MathUtils.clamp(mCO2 / 22, 0.15, 1.0);
          const pulse = playing ? 1 + 0.03 * Math.sin(elapsed * 3.8) : 1;
          const rx = (0.68 + gasFrac * 0.78) * pulse;
          const ry = (0.76 + gasFrac * 0.92) * pulse;
          balloonBody.scale.set(rx, ry, rx);
          balloonBody.position.y = 0.12 + 0.45 * ry;
          balloonMat.color.setHex(Math.abs(mInit - 80) < 0.05 ? 0x10b981 : 0xf43f5e);
        }

        // Animate CO2 bubbles
        const fizzRate = 0.6 + (m1 / 50) * 1.1;
        bubbles.forEach((b) => {
          if (playing) {
            b.phase = (b.phase + dt * b.speed * fizzRate) % 1;
          }
          const maxRise = isSealed ? 1.35 : 2.85;
          const y = flaskBaseY + 0.1 + b.phase * maxRise;
          const spread = b.phase > 0.55 && !isSealed ? (b.phase - 0.55) * 0.65 : 0;
          const r = b.rad + spread;
          b.mesh.position.set(
            Math.cos(b.angle + elapsed * 1.8) * r,
            y,
            flaskZ + Math.sin(b.angle + elapsed * 1.8) * r
          );
          b.mesh.scale.setScalar(0.6 + b.phase * 0.7);
        });

        // Update live labels
        statusLabel.setText(
          isSealed
            ? `Système FERMÉ · CO₂ piégé (${mCO2.toFixed(1)} g)`
            : `Système OUVERT · Δm = ${deltaM.toFixed(1)} g`,
          isSealed ? '#34d399' : '#fb7185'
        );
        massLabel.setText(
          `m_init = ${mInit.toFixed(1)} g  →  Balance = ${mFinal.toFixed(1)} g`,
          isSealed ? '#38bdf8' : '#fbbf24'
        );
      },
      dispose: () => {
        balance.disposeTextures();
        disposableTextures.forEach((t) => t.dispose());
        disposableShaders.forEach((s) => s.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. ORGANIC-MOLECULES — Modèle 3D boules & bâtonnets + liaisons doubles C=O
  // ==========================================================================
  if (labId === 'organic-molecules') {
    const disposableTextures: THREE.Texture[] = [];
    const table = createLabTable(8.0, 4.2);
    scene.add(table);
    const tableY = 0.16;

    const woodTex = createLabWoodTexture('#443020', '#2b1c12');
    const metalTex = createBrushedMetalTexture('#cbd5e1');
    disposableTextures.push(woodTex, metalTex);

    const woodTop = new THREE.Mesh(
      new THREE.BoxGeometry(7.76, 0.015, 3.96),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.56, metalness: 0.06 })
    );
    woodTop.position.set(0, tableY + 0.004, 0);
    woodTop.receiveShadow = true;
    scene.add(woodTop);

    // Sleek circular display pedestal + soft contact shadow
    const pedShadow = createSoftContactShadow(2.15, 0.44);
    pedShadow.position.set(0, tableY + 0.014, 0);
    scene.add(pedShadow);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.7, 1.9, 0.16, 40),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        map: metalTex,
        roughness: 0.32,
        metalness: 0.72,
      })
    );
    pedestal.position.set(0, tableY + 0.08, 0);
    pedestal.castShadow = true;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.03, 14, 48),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.9,
        roughness: 0.2,
      })
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.set(0, tableY + 0.17, 0);
    scene.add(glowRing);

    const molRoot = new THREE.Group();
    molRoot.position.set(0, 1.95, 0);
    scene.add(molRoot);

    // Materials for CPK ball-and-stick model
    const matC = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      roughness: 0.16,
      metalness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const matH = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.18,
      metalness: 0.06,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });
    const matO = new THREE.MeshPhysicalMaterial({
      color: 0xef4444,
      roughness: 0.18,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const matBond = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      map: metalTex,
      roughness: 0.24,
      metalness: 0.8,
    });

    // Pre-allocated pools (0 allocation per frame!)
    const sphereGeo = new THREE.SphereGeometry(1, 24, 20);
    const bondGeo = new THREE.CylinderGeometry(0.065, 0.065, 1, 14);
    const doubleBondGeo = new THREE.CylinderGeometry(0.048, 0.048, 1, 14);

    const atomPool: THREE.Mesh[] = [];
    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(sphereGeo, matC);
      m.castShadow = true;
      m.visible = false;
      molRoot.add(m);
      atomPool.push(m);
    }

    const singleBondPool: THREE.Mesh[] = [];
    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(bondGeo, matBond);
      m.castShadow = true;
      m.visible = false;
      molRoot.add(m);
      singleBondPool.push(m);
    }

    const doubleBondPool: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(doubleBondGeo, matBond);
      m.castShadow = true;
      m.visible = false;
      molRoot.add(m);
      doubleBondPool.push(m);
    }

    // Dynamic labels (scale.x >= 1.1)
    const titleLabel = createDynamicLabel('Éthane · C2H6 · M = 30 g/mol', '#34d399');
    titleLabel.sprite.scale.set(2.55, 0.44, 1);
    titleLabel.sprite.position.set(0, 3.65, 0);
    scene.add(titleLabel.sprite);

    const groupLabel = createDynamicLabel('Famille : Alcane (C−C / C−H)', '#38bdf8');
    groupLabel.sprite.scale.set(2.35, 0.38, 1);
    groupLabel.sprite.position.set(0, 3.18, 0);
    scene.add(groupLabel.sprite);

    const legendLabel = createDynamicLabel('CPK : C (noir) · H (blanc) · O (rouge)', '#e2e8f0');
    legendLabel.sprite.scale.set(2.45, 0.36, 1);
    legendLabel.sprite.position.set(0, tableY + 0.42, 1.55);
    scene.add(legendLabel.sprite);

    const iupacNames: string[][] = [
      ['Méthane', 'Éthane', 'Propane', 'Butane', 'Pentane'],
      ['Méthanol', 'Éthanol', 'Propan-1-ol', 'Butan-1-ol', 'Pentan-1-ol'],
      ['Méthanal', 'Éthanal', 'Propanal', 'Butanal', 'Pentanal'],
      [
        'Acide méthanoïque',
        'Acide éthanoïque',
        'Acide propanoïque',
        'Acide butanoïque',
        'Acide pentanoïque',
      ],
    ];
    const groupBadges = [
      'Alcane (liaisons simples)',
      'Alcool (groupe −OH)',
      'Aldéhyde (double liaison C=O)',
      'Acide carboxylique (−COOH)',
    ];
    const familyOffsets = [2, 18, 16, 32];

    let lastLayoutKey = '';
    let spinAngle = 0;

    return {
      scene,
      cameraPos: [0.4, 2.55, 5.8] as [number, number, number],
      targetPos: [0, 1.9, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const nC = Math.max(1, Math.min(5, Math.round(params.nC ?? 2)));
        const fam = Math.max(0, Math.min(3, Math.round(params.family ?? 0)));
        const key = `${nC}|${fam}`;

        if (key !== lastLayoutKey) {
          lastLayoutKey = key;
          const { atoms, bonds } = buildOrganicMoleculeLayout(nC, fam);

          // Update atom meshes
          atomPool.forEach((mesh, idx) => {
            if (idx < atoms.length) {
              const a = atoms[idx];
              mesh.visible = true;
              mesh.position.copy(a.pos);
              if (a.el === 'C') {
                mesh.material = matC;
                mesh.scale.setScalar(0.32);
              } else if (a.el === 'O') {
                mesh.material = matO;
                mesh.scale.setScalar(0.28);
              } else {
                mesh.material = matH;
                mesh.scale.setScalar(0.2);
              }
            } else {
              mesh.visible = false;
            }
          });

          // Update bond meshes
          let sIdx = 0;
          let dIdx = 0;
          singleBondPool.forEach((m) => (m.visible = false));
          doubleBondPool.forEach((m) => (m.visible = false));

          bonds.forEach((b) => {
            const pA = atoms[b.i].pos;
            const pB = atoms[b.j].pos;
            if (b.order === 1 && sIdx < singleBondPool.length) {
              placeBondCylinder(singleBondPool[sIdx], pA, pB);
              sIdx++;
            } else if (b.order === 2 && dIdx + 1 < doubleBondPool.length) {
              const offset = new THREE.Vector3(0, 0, 0.085);
              placeBondCylinder(doubleBondPool[dIdx], pA, pB, offset);
              placeBondCylinder(doubleBondPool[dIdx + 1], pA, pB, offset.clone().negate());
              dIdx += 2;
            }
          });

          // Scale gently so 5-carbon chains fit cleanly inside frame
          const molScale = nC >= 5 ? 0.84 : nC === 4 ? 0.92 : 1.05;
          molRoot.scale.setScalar(molScale);

          // Update dynamic labels
          const nH = fam <= 1 ? 2 * nC + 2 : 2 * nC;
          const nO = fam === 0 ? 0 : fam === 3 ? 2 : 1;
          const sub = (k: number) => (k === 1 ? '' : String(k));
          const formula = `C${sub(nC)}H${sub(nH)}${nO > 0 ? `O${sub(nO)}` : ''}`;
          const molarMass = 14 * nC + familyOffsets[fam];
          const isVinegarTarget = nC === 2 && fam === 3;

          titleLabel.setText(
            `${iupacNames[fam][nC - 1]} · ${formula} · ${molarMass} g/mol`,
            isVinegarTarget ? '#34d399' : '#38bdf8'
          );
          groupLabel.setText(
            isReal && isVinegarTarget
              ? 'Vinaigre identifié : Acide éthanoïque (−COOH) ★'
              : `Famille : ${groupBadges[fam]}`,
            isVinegarTarget ? '#facc15' : '#cbd5e1'
          );
        }

        if (playing) {
          spinAngle += dt * 0.55;
        }
        molRoot.rotation.y = spinAngle;
        molRoot.rotation.x = 0.16 * Math.sin(elapsed * 0.7);
        molRoot.position.y = 1.92 + 0.06 * Math.sin(elapsed * 1.4);
      },
      dispose: () => {
        disposableTextures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. CHEMICAL-EQUILIBRIUM — Bécher PBR + pH-mètre LCD + 3 barres [HA]/[A⁻]/[H₃O⁺]
  // ==========================================================================
  if (labId === 'chemical-equilibrium') {
    const disposableTextures: THREE.Texture[] = [];
    const disposableShaders: THREE.ShaderMaterial[] = [];

    const table = createLabTable(9.0, 4.5);
    scene.add(table);
    const tableY = 0.16;

    const woodTex = createLabWoodTexture('#443020', '#2b1c12');
    const metalTex = createBrushedMetalTexture('#94a3b8');
    disposableTextures.push(woodTex, metalTex);

    const woodTop = new THREE.Mesh(
      new THREE.BoxGeometry(8.76, 0.015, 4.26),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.56, metalness: 0.06 })
    );
    woodTop.position.set(0, tableY + 0.004, 0);
    woodTop.receiveShadow = true;
    scene.add(woodTop);

    // 1. Borosilicate Beaker on the left + soft contact shadow
    const beakerX = -2.2;
    const beakerShadow = createSoftContactShadow(1.02, 0.42);
    beakerShadow.position.set(beakerX, tableY + 0.014, 0);
    scene.add(beakerShadow);

    const beakerGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 0.82, 1.65, 36, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.28)
    );
    beakerGlass.position.set(beakerX, tableY + 0.84, 0);
    beakerGlass.castShadow = true;
    beakerGlass.receiveShadow = true;
    const beakerBottom = new THREE.Mesh(
      new THREE.CylinderGeometry(0.82, 0.82, 0.05, 32),
      createGlassMaterial(1.52, 0xdbeafe, 0.35)
    );
    beakerBottom.position.set(beakerX, tableY + 0.03, 0);
    const beakerRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.86, 0.025, 12, 36),
      createGlassMaterial(1.52, 0xffffff, 0.45)
    );
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(beakerX, tableY + 1.66, 0);
    scene.add(beakerGlass, beakerBottom, beakerRim);

    // Photorealistic PBR water solution (IOR 1.333, clearcoat 1.0)
    const solutionMat = createRealisticWaterMaterial(0xfbbf24, 0.74);
    const solutionMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.79, 0.77, 1.15, 32),
      solutionMat
    );
    solutionMesh.position.set(beakerX, tableY + 0.62, 0);
    solutionMesh.receiveShadow = true;
    scene.add(solutionMesh);

    // Animated GLSL shimmering top surface (mode: 2) + concave meniscus ring
    const eqWaveMat = createWaterWaveShaderMaterial({
      deepColor: 0xd97706,
      shallowColor: 0xfef08a,
      opacity: 0.86,
      mode: 2,
    });
    eqWaveMat.uniforms.uAmplitude.value = 0.015;
    disposableShaders.push(eqWaveMat);
    const eqTopSurface = new THREE.Mesh(new THREE.CircleGeometry(0.785, 36), eqWaveMat);
    eqTopSurface.rotation.x = -Math.PI / 2;
    eqTopSurface.position.set(beakerX, tableY + 1.195, 0);
    scene.add(eqTopSurface);

    const eqMeniscus = new THREE.Mesh(
      new THREE.TorusGeometry(0.785, 0.024, 12, 36),
      new THREE.MeshPhysicalMaterial({
        color: 0xfef3c7,
        transparent: true,
        opacity: 0.62,
        roughness: 0.04,
        ior: 1.333,
        clearcoat: 1.0,
      })
    );
    eqMeniscus.rotation.x = Math.PI / 2;
    eqMeniscus.position.set(beakerX, tableY + 1.202, 0);
    scene.add(eqMeniscus);

    // Floating microscopic species inside the beaker (HA, A-, H3O+)
    interface IonParticle {
      mesh: THREE.Mesh;
      r: number;
      ang: number;
      yOff: number;
      speed: number;
    }
    const ionGeo = new THREE.SphereGeometry(0.048, 10, 10);
    const matHA = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
    });
    const matAminus = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x059669,
      emissiveIntensity: 0.65,
    });
    const matH3O = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.65,
    });

    const particles: IonParticle[] = [];
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(ionGeo, matHA);
      scene.add(m);
      particles.push({
        mesh: m,
        r: 0.14 + (i % 5) * 0.11,
        ang: i * 1.13,
        yOff: 0.18 + ((i * 7) % 10) * 0.088,
        speed: 0.45 + (i % 4) * 0.15,
      });
    }

    // 2. Digital Benchtop pH-meter in the center + electrode dipping into beaker
    const phMeterX = -0.15;
    const meterShadow = createSoftContactShadow(0.95, 0.4);
    meterShadow.position.set(phMeterX, tableY + 0.014, 0);
    scene.add(meterShadow);

    const meterBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.62, 1.15),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        map: metalTex,
        roughness: 0.38,
        metalness: 0.45,
      })
    );
    meterBody.position.set(phMeterX, tableY + 0.31, 0);
    meterBody.castShadow = true;
    meterBody.receiveShadow = true;
    scene.add(meterBody);

    const phCanvas = document.createElement('canvas');
    phCanvas.width = 256;
    phCanvas.height = 128;
    const phCtx = phCanvas.getContext('2d')!;
    const phTex = new THREE.CanvasTexture(phCanvas);
    disposableTextures.push(phTex);
    const phLcd = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, 0.52),
      new THREE.MeshBasicMaterial({ map: phTex })
    );
    phLcd.position.set(phMeterX, tableY + 0.36, 0.585);
    scene.add(phLcd);

    let lastPhStr = '';
    const updatePhLcd = (pH: number, tauPct: number) => {
      const key = `${pH.toFixed(2)}|${tauPct.toFixed(2)}`;
      if (key === lastPhStr) return;
      lastPhStr = key;
      phCtx.fillStyle = '#04121c';
      phCtx.fillRect(0, 0, 256, 128);
      phCtx.strokeStyle = '#38bdf8';
      phCtx.lineWidth = 4;
      phCtx.strokeRect(2, 2, 252, 124);
      phCtx.fillStyle = '#94a3b8';
      phCtx.font = 'bold 18px Inter, sans-serif';
      phCtx.textAlign = 'left';
      phCtx.fillText('pH-MÈTRE 25 °C', 14, 26);
      phCtx.fillStyle = '#38bdf8';
      phCtx.font = 'bold 44px JetBrains Mono, monospace';
      phCtx.textAlign = 'center';
      phCtx.fillText(`pH ${pH.toFixed(2)}`, 128, 76);
      phCtx.fillStyle = '#34d399';
      phCtx.font = 'bold 22px JetBrains Mono, monospace';
      phCtx.fillText(`τ = ${tauPct.toFixed(2)} %`, 128, 112);
      phTex.needsUpdate = true;
    };
    updatePhLcd(2.9, 1.25);

    // Stand & articulated arm holding glass electrode inside the beaker
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      map: metalTex,
      metalness: 0.86,
      roughness: 0.22,
    });
    const standPole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.35, 16), metalMat);
    standPole.position.set(phMeterX - 0.55, tableY + 1.2, -0.35);
    standPole.castShadow = true;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.06, 0.08), metalMat);
    arm.position.set(phMeterX - 1.32, tableY + 2.18, -0.15);
    arm.castShadow = true;
    const probeBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 1.65, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 })
    );
    probeBody.position.set(beakerX + 0.15, tableY + 1.4, 0);
    probeBody.castShadow = true;
    const probeTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 14, 14),
      createGlassMaterial(1.52, 0x38bdf8, 0.65)
    );
    probeTip.position.set(beakerX + 0.15, tableY + 0.56, 0);
    scene.add(standPole, arm, probeBody, probeTip);

    // 3. Three 3D comparative concentration bars on the right: [HA], [A⁻], [H₃O⁺]
    const barBaseX = 2.45;
    const podiumShadow = createSoftContactShadow(1.55, 0.42);
    podiumShadow.position.set(barBaseX, tableY + 0.014, 0);
    scene.add(podiumShadow);

    const barPodium = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 0.14, 1.15),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        map: metalTex,
        roughness: 0.4,
        metalness: 0.55,
      })
    );
    barPodium.position.set(barBaseX, tableY + 0.07, 0);
    barPodium.castShadow = true;
    barPodium.receiveShadow = true;
    scene.add(barPodium);

    const barGeo = new THREE.BoxGeometry(0.55, 1.0, 0.55);
    barGeo.translate(0, 0.5, 0);

    const barHA = new THREE.Mesh(
      barGeo,
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.4,
        roughness: 0.25,
      })
    );
    const barA = new THREE.Mesh(
      barGeo,
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x059669,
        emissiveIntensity: 0.45,
        roughness: 0.25,
      })
    );
    const barH3O = new THREE.Mesh(
      barGeo,
      new THREE.MeshStandardMaterial({
        color: 0xf43f5e,
        emissive: 0xe11d48,
        emissiveIntensity: 0.45,
        roughness: 0.25,
      })
    );

    const barY0 = tableY + 0.14;
    barHA.position.set(barBaseX - 0.85, barY0, 0);
    barA.position.set(barBaseX, barY0, 0);
    barH3O.position.set(barBaseX + 0.85, barY0, 0);
    barHA.castShadow = true;
    barA.castShadow = true;
    barH3O.castShadow = true;
    scene.add(barHA, barA, barH3O);

    // Labels for each bar (all scale.x >= 1.1)
    const lblHA = createDynamicLabel('[HA] 98,7%', '#38bdf8');
    lblHA.sprite.scale.set(1.22, 0.3, 1);
    const lblA = createDynamicLabel('[A⁻] 1,3%', '#34d399');
    lblA.sprite.scale.set(1.22, 0.3, 1);
    const lblH3O = createDynamicLabel('[H₃O⁺] 1,3%', '#fb7185');
    lblH3O.sprite.scale.set(1.22, 0.3, 1);
    scene.add(lblHA.sprite, lblA.sprite, lblH3O.sprite);

    const topEqLabel = createDynamicLabel('HA + H₂O ⇌ A⁻ + H₃O⁺', '#e2e8f0');
    topEqLabel.sprite.scale.set(2.35, 0.4, 1);
    topEqLabel.sprite.position.set(0, tableY + 3.25, 0);
    scene.add(topEqLabel.sprite);

    const qrLabel = createDynamicLabel('Qr,éq = Ka = 1,58e-5', '#34d399');
    qrLabel.sprite.scale.set(2.2, 0.38, 1);
    qrLabel.sprite.position.set(0, tableY + 2.75, 0);
    scene.add(qrLabel.sprite);

    const acidLowCol = new THREE.Color(0xfb7185);
    const acidMidCol = new THREE.Color(0xfbbf24);
    const acidHighCol = new THREE.Color(0x86efac);
    const tmpCol = new THREE.Color();

    return {
      scene,
      cameraPos: [0.3, 2.75, 6.2] as [number, number, number],
      targetPos: [0.1, 1.35, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const C = Math.max(0.01, Number.isFinite(params.C) ? params.C : 0.1);
        const pKa = Math.max(2.0, Math.min(6.0, Number.isFinite(params.pKa) ? params.pKa : 4.8));

        const Ka = Math.pow(10, -pKa);
        const h = Math.max(1e-14, (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * C)) / 2);
        const pH = -Math.log10(h);
        const tauFrac = THREE.MathUtils.clamp(h / C, 0, 1);
        const tauPct = tauFrac * 100;
        const haPct = (1 - tauFrac) * 100;

        updatePhLcd(pH, tauPct);

        // Solution pH indicator color (pH 1.5 -> rose, pH 3.0 -> amber, pH 4.5 -> pale green)
        const phNorm = THREE.MathUtils.clamp((pH - 1.5) / 3.0, 0, 1);
        if (phNorm < 0.5) {
          tmpCol.copy(acidLowCol).lerp(acidMidCol, phNorm * 2);
        } else {
          tmpCol.copy(acidMidCol).lerp(acidHighCol, (phNorm - 0.5) * 2);
        }
        solutionMat.color.lerp(tmpCol, Math.min(1, dt * 6));
        solutionMat.attenuationColor.copy(solutionMat.color);
        eqWaveMat.uniforms.uTime.value = elapsed;
        eqWaveMat.uniforms.uShallowColor.value.copy(solutionMat.color).lerp(new THREE.Color(0xffffff), 0.35);
        eqWaveMat.uniforms.uDeepColor.value.copy(solutionMat.color).multiplyScalar(0.65);

        // Update 3D bar heights (with visible minimum floor so small tau stays readable)
        const maxBarH = 2.15;
        const hHA = Math.max(0.18, (1 - tauFrac) * maxBarH);
        const hIon = Math.max(0.14, Math.pow(tauFrac, 0.65) * maxBarH);

        barHA.scale.y = hHA;
        barA.scale.y = hIon;
        barH3O.scale.y = hIon;

        lblHA.sprite.position.set(barBaseX - 0.85, barY0 + hHA + 0.28, 0);
        lblA.sprite.position.set(barBaseX, barY0 + hIon + 0.28, 0);
        lblH3O.sprite.position.set(barBaseX + 0.85, barY0 + hIon + 0.28, 0);

        lblHA.setText(`[HA] ${haPct.toFixed(1)}%`, '#38bdf8');
        lblA.setText(`[A⁻] ${tauPct.toFixed(1)}%`, '#34d399');
        lblH3O.setText(`[H₃O⁺] ${tauPct.toFixed(1)}%`, '#fb7185');

        qrLabel.setText(
          `Qr,éq = Ka = ${Ka.toExponential(2)} · C = ${C.toFixed(2)} mol/L`,
          tauPct >= 3.85 ? '#34d399' : '#fbbf24'
        );

        // Animate species particles inside beaker
        const nDissociatedPairs = Math.max(1, Math.min(10, Math.round(tauFrac * 12)));
        particles.forEach((p, idx) => {
          if (playing) {
            p.ang += dt * p.speed;
          }
          if (idx < nDissociatedPairs) {
            p.mesh.material = matAminus;
          } else if (idx < nDissociatedPairs * 2) {
            p.mesh.material = matH3O;
          } else {
            p.mesh.material = matHA;
          }
          const bob = Math.sin(elapsed * 2.1 + idx) * 0.05;
          p.mesh.position.set(
            beakerX + Math.cos(p.ang) * p.r,
            tableY + p.yOff + bob,
            Math.sin(p.ang) * p.r
          );
        });
      },
      dispose: () => {
        disposableTextures.forEach((t) => t.dispose());
        disposableShaders.forEach((s) => s.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. NUCLEAR-MASS-ENERGY — Noyaux 3D (p⁺ rouges / n⁰ bleus) + Fission/Fusion + Flash γ
  // ==========================================================================
  const disposableNuclearTextures: THREE.Texture[] = [];
  const disposableNuclearShaders: THREE.ShaderMaterial[] = [];

  scene.background = new THREE.Color(0x060b18);
  scene.fog = new THREE.Fog(0x060b18, 18, 44);

  const chamberMetalTex = createBrushedMetalTexture('#475569');
  disposableNuclearTextures.push(chamberMetalTex);

  const chamberShadow = createSoftContactShadow(3.9, 0.55);
  chamberShadow.position.set(0, 0.005, 0);
  scene.add(chamberShadow);

  // Reactor containment ring platform
  const chamberBase = new THREE.Mesh(
    new THREE.CylinderGeometry(3.2, 3.5, 0.22, 48),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: chamberMetalTex,
      roughness: 0.34,
      metalness: 0.78,
    })
  );
  chamberBase.position.y = 0.11;
  chamberBase.castShadow = true;
  chamberBase.receiveShadow = true;
  scene.add(chamberBase);

  const reactorRingMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.9,
    roughness: 0.2,
  });
  const reactorRing = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.05, 16, 64), reactorRingMat);
  reactorRing.rotation.x = Math.PI / 2;
  reactorRing.position.y = 0.24;
  scene.add(reactorRing);

  const centerY = 2.05;

  // Materials for protons (red) & neutrons (blue)
  const protonMat = new THREE.MeshPhysicalMaterial({
    color: 0xef4444,
    emissive: 0x991b1b,
    emissiveIntensity: 0.35,
    roughness: 0.2,
    metalness: 0.15,
    clearcoat: 0.9,
  });
  const neutronMat = new THREE.MeshPhysicalMaterial({
    color: 0x3b82f6,
    emissive: 0x1d4ed8,
    emissiveIntensity: 0.35,
    roughness: 0.2,
    metalness: 0.15,
    clearcoat: 0.9,
  });

  const nucleonGeo = new THREE.SphereGeometry(0.19, 18, 16);

  // Pre-allocated pool of 38 nucleons (20 neutrons + 18 protons)
  const nucleonMeshes: THREE.Mesh[] = [];
  const nucleonOffsets: THREE.Vector3[] = [];
  for (let i = 0; i < 38; i++) {
    const isProton = i % 2 === 0;
    const mesh = new THREE.Mesh(nucleonGeo, isProton ? protonMat : neutronMat);
    mesh.castShadow = true;
    scene.add(mesh);
    nucleonMeshes.push(mesh);

    // Deterministic spherical cluster offsets (Fibonacci sphere)
    const k = i % 16;
    const phi = Math.acos(1 - (2 * (k + 0.5)) / 16);
    const theta = Math.PI * (1 + Math.sqrt(5)) * k;
    const rad = k < 4 ? 0.18 : 0.38;
    nucleonOffsets.push(
      new THREE.Vector3(
        rad * Math.sin(phi) * Math.cos(theta),
        rad * Math.cos(phi),
        rad * Math.sin(phi) * Math.sin(theta)
      )
    );
  }

  // Gamma-ray energy flash sphere + expanding shockwave ring + point light
  const flashMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const flashSphere = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 20), flashMat);
  flashSphere.position.set(0, centerY, 0);
  scene.add(flashSphere);

  const waveMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const shockRing = new THREE.Mesh(new THREE.RingGeometry(0.75, 0.95, 48), waveMat);
  shockRing.position.set(0, centerY, 0);
  scene.add(shockRing);

  const gammaLight = new THREE.PointLight(0xfde047, 0, 12);
  gammaLight.position.set(0, centerY, 0.8);
  scene.add(gammaLight);

  // Volumetric glowing gamma-ray energy beams radiating from the nuclear reaction core
  const gammaBeamMat = createGlowingBeamMaterial(0xfef08a, 0.9);
  disposableNuclearShaders.push(gammaBeamMat);
  const gammaBeamGeo = new THREE.CylinderGeometry(0.035, 0.12, 3.4, 14, 1, true);
  gammaBeamGeo.translate(0, 1.7, 0);
  const gammaBeamDirs = [
    new THREE.Vector3(1, 0.55, 0.2),
    new THREE.Vector3(-1, 0.55, -0.2),
    new THREE.Vector3(0.45, 0.95, 0.35),
    new THREE.Vector3(-0.45, -0.85, 0.35),
    new THREE.Vector3(0.85, -0.55, -0.35),
    new THREE.Vector3(-0.85, 0.35, 0.55),
  ];
  const gammaBeams = gammaBeamDirs.map((dir) => {
    const beam = new THREE.Mesh(gammaBeamGeo, gammaBeamMat);
    beam.position.set(0, centerY, 0);
    beam.quaternion.setFromUnitVectors(UP_VEC, dir.clone().normalize());
    beam.visible = false;
    scene.add(beam);
    return beam;
  });

  // Live dynamic labels (always scale.x >= 1.1)
  const rxEqLabel = createDynamicLabel('²³⁵U + ¹n → ¹⁴¹Ba + ⁹²Kr + 3 ¹n', '#38bdf8');
  rxEqLabel.sprite.scale.set(2.65, 0.42, 1);
  rxEqLabel.sprite.position.set(0, 3.85, 0);
  scene.add(rxEqLabel.sprite);

  const energyLabel = createDynamicLabel('E = 200,0 MeV · |Δm| = 0,2147 u', '#facc15');
  energyLabel.sprite.scale.set(2.55, 0.42, 1);
  energyLabel.sprite.position.set(0, 3.35, 0);
  scene.add(energyLabel.sprite);

  const legendLabel = createDynamicLabel('p⁺ (rouge) · n⁰ (bleu) · Flash γ (énergie)', '#e2e8f0');
  legendLabel.sprite.scale.set(2.55, 0.36, 1);
  legendLabel.sprite.position.set(0, 0.65, 2.2);
  scene.add(legendLabel.sprite);

  let cycleTime = 0;

  return {
    scene,
    cameraPos: [0.3, 2.6, 6.2] as [number, number, number],
    targetPos: [0, 2.0, 0] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const rxIdx = Math.max(0, Math.min(2, Math.round(params.reaction ?? 0)));
      const nEvents = Math.max(1, Math.min(10, Math.round(params.nEvents ?? 1)));

      if (playing) {
        cycleTime = (cycleTime + dt) % 4.5;
      }
      const p = cycleTime / 4.5; // 0..1 normalized reaction cycle

      // Hide all nucleons by default before placing active ones
      nucleonMeshes.forEach((m) => (m.visible = false));

      let flashIntensity = 0;
      let wavePhase = 0;

      if (rxIdx === 0) {
        // FISSION U-235: incoming neutron hits cluster (p < 0.32), vibrates (0.32..0.46), splits (> 0.46)
        const splitP = THREE.MathUtils.clamp((p - 0.46) / 0.54, 0, 1);
        const isSplit = p >= 0.46;
        const vib = p >= 0.32 && p < 0.46 ? Math.sin(elapsed * 55) * 0.12 : 0;

        // 16 nucleons for Daughter 1 (Ba-141) + 14 nucleons for Daughter 2 (Kr-92)
        const sepX = isSplit ? Math.pow(splitP, 0.72) * 2.15 : 0;
        const rotA = elapsed * 0.9;
        for (let i = 0; i < 30; i++) {
          const m = nucleonMeshes[i];
          m.visible = true;
          const isLeft = i < 16;
          const baseX = isLeft ? -sepX + vib : sepX - vib;
          const off = nucleonOffsets[i];
          const cosR = Math.cos(rotA);
          const sinR = Math.sin(rotA);
          const ox = off.x * cosR - off.z * sinR;
          const oz = off.x * sinR + off.z * cosR;
          const clusterPull = isSplit ? 0.75 : 1.05;
          m.position.set(baseX + ox * clusterPull, centerY + off.y * clusterPull, oz * clusterPull);
        }

        // Incoming trigger neutron (index 31, blue)
        const trig = nucleonMeshes[31];
        trig.material = neutronMat;
        trig.visible = p < 0.46;
        const inFrac = THREE.MathUtils.clamp(p / 0.32, 0, 1);
        trig.position.set(-3.2 + inFrac * 3.1, centerY, 0);

        // 3 secondary neutrons flying out after fission (indices 33, 35, 37 -> all blue)
        const secDirs = [
          new THREE.Vector3(1.0, 0.65, 0.2),
          new THREE.Vector3(0.4, -0.85, 0.4),
          new THREE.Vector3(-0.6, 0.75, -0.35),
        ];
        [33, 35, 37].forEach((idx, k) => {
          const nMesh = nucleonMeshes[idx];
          nMesh.material = neutronMat;
          nMesh.visible = isSplit;
          if (isSplit) {
            nMesh.position.set(
              secDirs[k].x * splitP * 3.4,
              centerY + secDirs[k].y * splitP * 2.4,
              secDirs[k].z * splitP * 2.2
            );
          }
        });

        if (isSplit) {
          flashIntensity = Math.exp(-splitP * 5.5);
          wavePhase = splitP;
        }
      } else if (rxIdx === 1) {
        // FUSION D-T: ²H (1p+1n) from left + ³H (1p+2n) from right -> ⁴He (2p+2n) + 1 fast neutron
        const collideP = 0.48;
        const fused = p >= collideP;
        const approach = THREE.MathUtils.clamp(p / collideP, 0, 1);
        const post = THREE.MathUtils.clamp((p - collideP) / (1 - collideP), 0, 1);

        // Tetrahedral positions for He-4 (indices 0=p, 1=n, 2=p, 3=n)
        const tet = [
          new THREE.Vector3(-0.17, 0.14, 0.14),
          new THREE.Vector3(0.17, 0.14, -0.14),
          new THREE.Vector3(-0.17, -0.14, -0.14),
          new THREE.Vector3(0.17, -0.14, 0.14),
        ];

        for (let i = 0; i < 4; i++) {
          const m = nucleonMeshes[i];
          m.visible = true;
          if (!fused) {
            const side = i < 2 ? -1 : 1;
            const xBase = side * (2.6 * (1 - approach * approach));
            m.position.set(xBase + tet[i].x, centerY + tet[i].y, tet[i].z);
          } else {
            const ang = elapsed * 1.4;
            const rx = tet[i].x * Math.cos(ang) - tet[i].z * Math.sin(ang);
            const rz = tet[i].x * Math.sin(ang) + tet[i].z * Math.cos(ang);
            m.position.set(rx - post * 0.45, centerY + tet[i].y, rz);
          }
        }

        // 5th nucleon: extra neutron in Tritium -> ejected fast neutron after fusion
        const extraN = nucleonMeshes[5];
        extraN.material = neutronMat;
        extraN.visible = true;
        if (!fused) {
          const xBase = 2.6 * (1 - approach * approach);
          extraN.position.set(xBase + 0.34, centerY - 0.16, 0);
        } else {
          extraN.position.set(post * 3.5, centerY + post * 1.35, post * 0.4);
        }

        if (fused) {
          flashIntensity = Math.exp(-post * 5.2);
          wavePhase = post;
        }
      } else {
        // LIAISON He-4: 2 free protons + 2 free neutrons converge into compact He-4 nucleus
        const snapP = 0.52;
        const bound = p >= snapP;
        const conv = THREE.MathUtils.clamp(p / snapP, 0, 1);
        const post = THREE.MathUtils.clamp((p - snapP) / (1 - snapP), 0, 1);

        const corners = [
          new THREE.Vector3(-1.9, 1.15, 0.5),
          new THREE.Vector3(1.9, 1.15, -0.5),
          new THREE.Vector3(-1.9, -1.05, -0.5),
          new THREE.Vector3(1.9, -1.05, 0.5),
        ];
        const tet = [
          new THREE.Vector3(-0.17, 0.14, 0.14),
          new THREE.Vector3(0.17, 0.14, -0.14),
          new THREE.Vector3(-0.17, -0.14, -0.14),
          new THREE.Vector3(0.17, -0.14, 0.14),
        ];

        for (let i = 0; i < 4; i++) {
          const m = nucleonMeshes[i];
          m.visible = true;
          if (!bound) {
            const ease = conv * conv;
            m.position.lerpVectors(
              corners[i].clone().add(new THREE.Vector3(0, centerY, 0)),
              tet[i].clone().add(new THREE.Vector3(0, centerY, 0)),
              ease
            );
          } else {
            const ang = elapsed * 1.3;
            const rx = tet[i].x * Math.cos(ang) - tet[i].z * Math.sin(ang);
            const rz = tet[i].x * Math.sin(ang) + tet[i].z * Math.cos(ang);
            m.position.set(rx, centerY + tet[i].y, rz);
          }
        }

        if (bound) {
          flashIntensity = Math.exp(-post * 5.0);
          wavePhase = post;
        }
      }

      // Scale flash & shockwave with nEvents
      const powerBoost = 0.75 + (nEvents / 10) * 0.9;
      flashMat.opacity = THREE.MathUtils.clamp(flashIntensity * 0.92, 0, 1);
      flashSphere.scale.setScalar(0.6 + (1 - flashIntensity) * 2.2 * powerBoost);
      flashMat.color.setHex(rxIdx === 1 ? 0x7dd3fc : 0xfef08a);

      waveMat.opacity = wavePhase > 0 ? THREE.MathUtils.clamp((1 - wavePhase) * 0.75, 0, 1) : 0;
      shockRing.scale.setScalar(0.5 + wavePhase * 3.8 * powerBoost);
      shockRing.rotation.z = elapsed * 1.2;

      gammaLight.intensity = flashIntensity * 6.5 * powerBoost;
      gammaLight.color.setHex(rxIdx === 1 ? 0x38bdf8 : 0xfde047);

      // Update volumetric glowing gamma-ray beams
      gammaBeamMat.uniforms.uTime.value = elapsed;
      gammaBeamMat.uniforms.uColor.value.setHex(rxIdx === 1 ? 0x38bdf8 : 0xfef08a);
      gammaBeamMat.uniforms.uOpacity.value = THREE.MathUtils.clamp(flashIntensity * 1.15, 0, 0.95);
      const beamScaleLen = 0.35 + (1 - flashIntensity) * 1.25 * powerBoost;
      gammaBeams.forEach((beam, idx) => {
        beam.visible = flashIntensity > 0.04;
        beam.scale.set(0.8 + flashIntensity * 0.6, beamScaleLen, 0.8 + flashIntensity * 0.6);
        beam.rotateY(dt * (idx % 2 === 0 ? 0.8 : -0.8));
      });

      // Update live labels
      const unitE = rxIdx === 0 ? 200.0 : rxIdx === 1 ? 17.6 : 28.3;
      const totalE = unitE * nEvents;
      const deltaMu = totalE / MEV_PER_U;
      const eqs = [
        'Fission : ²³⁵U + ¹n → ¹⁴¹Ba + ⁹²Kr + 3 ¹n',
        'Fusion : ²H + ³H → ⁴He + ¹n',
        'Liaison ⁴He : 2 p + 2 n → ⁴He (7,07 MeV/nucl.)',
      ];
      rxEqLabel.setText(eqs[rxIdx], '#38bdf8');
      energyLabel.setText(
        `N = ${nEvents}× · E = ${totalE.toFixed(1)} MeV · |Δm| = ${deltaMu.toFixed(4)} u`,
        rxIdx === 0 && totalE >= 1000 ? '#34d399' : '#facc15'
      );
      reactorRingMat.color.setHex(rxIdx === 0 && totalE >= 1000 ? 0x10b981 : 0x38bdf8);
      reactorRingMat.emissive.setHex(rxIdx === 0 && totalE >= 1000 ? 0x10b981 : 0x0ea5e9);
    },
    dispose: () => {
      disposableNuclearTextures.forEach((t) => t.dispose());
      disposableNuclearShaders.forEach((s) => s.dispose());
      disposeScene(scene);
    },
  };
}
