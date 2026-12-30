import * as THREE from 'three';
import { LabMode } from '../../types/lab';
import { stepRC, stepRL, stepRLC } from '../../physics/electromagnetism';
import {
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createMultimeter,
  createOscilloscope,
  createRealisticGenerator,
  createRealisticResistor,
  createTextSprite,
  createWire,
  disposeScene,
} from '../sceneHelpers';
import {
  createBrushedMetalTexture,
  createLabWoodTexture,
  createSoftContactShadow,
} from '../realisticShaders';

/** Radial warm/optical glow sprite texture for incandescent filament & LED halo */
function createHaloSpriteTexture(innerRgba: string, midRgba: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 6, 128, 128, 124);
  grad.addColorStop(0, innerRgba);
  grad.addColorStop(0.32, midRgba);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Realistic cylindrical blue electrolytic capacitor with brushed aluminum cap & 5 luminous charge bars */
function createElectrolyticCapacitor(position: [number, number, number]): {
  group: THREE.Group;
  setCharge: (signedFraction: number) => void;
} {
  const group = new THREE.Group();
  group.position.set(...position);

  // Phenolic mounting base
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(1.14, 0.14, 1.24),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.22 })
  );
  base.position.y = 0.07;
  base.receiveShadow = true;
  base.castShadow = true;
  group.add(base);

  // Front (-) and Rear (+) binding posts matching circuit wire connections (z = ±0.48)
  const postMetalMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 });
  const nutMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.82, roughness: 0.24 });
  [
    { z: -0.48, collarColor: 0xef4444 },
    { z: 0.48, collarColor: 0x0f172a },
  ].forEach(({ z, collarColor }) => {
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.095, 0.06, 14),
      new THREE.MeshStandardMaterial({ color: collarColor, roughness: 0.4 })
    );
    collar.position.set(0, 0.17, z);
    collar.castShadow = true;
    collar.receiveShadow = true;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 12), postMetalMat);
    post.position.set(0, 0.24, z);
    post.castShadow = true;
    post.receiveShadow = true;
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.06, 6), nutMat);
    nut.position.set(0, 0.29, z);
    nut.castShadow = true;
    nut.receiveShadow = true;
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.025, 0.26), postMetalMat);
    strap.position.set(0, 0.155, z * 0.66);
    strap.castShadow = true;
    strap.receiveShadow = true;
    group.add(collar, post, nut, strap);
  });

  // Rubber bottom bung seal
  const bung = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.34, 0.07, 28),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.78, metalness: 0.1 })
  );
  bung.position.y = 0.18;
  bung.castShadow = true;
  bung.receiveShadow = true;
  group.add(bung);

  // Procedural PVC blue electrolytic sleeve texture with silver negative polarity stripe & markings
  const sleeveCanvas = document.createElement('canvas');
  sleeveCanvas.width = 512;
  sleeveCanvas.height = 256;
  const ctx = sleeveCanvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#1d4ed8');
  grad.addColorStop(0.5, '#1e40af');
  grad.addColorStop(1, '#172554');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle metallic highlight lines
  ctx.fillStyle = 'rgba(147, 197, 253, 0.14)';
  ctx.fillRect(0, 10, 512, 10);
  ctx.fillRect(0, 236, 512, 8);

  // Classic silver negative polarity band (visible on front-right side)
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(82, 0, 48, 256);
  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 34px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let y = 42; y <= 216; y += 58) {
    ctx.fillText('−', 106, y);
  }

  // Technical markings on front-left side
  ctx.fillStyle = '#e0f2fe';
  ctx.font = 'bold 24px JetBrains Mono, monospace';
  ctx.fillText('25V', 418, 92);
  ctx.font = 'bold 18px JetBrains Mono, monospace';
  ctx.fillStyle = '#bfdbfe';
  ctx.fillText('105°C', 418, 134);
  ctx.fillText('ELCO +', 418, 174);

  const sleeveTex = new THREE.CanvasTexture(sleeveCanvas);
  sleeveTex.anisotropy = 4;

  // Main blue electrolytic cylinder
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.36, 0.88, 32),
    new THREE.MeshStandardMaterial({ map: sleeveTex, roughness: 0.28, metalness: 0.22 })
  );
  body.position.y = 0.64;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Brushed aluminum top cap + rolled rim bevel + stamped safety pressure-relief vent cross
  const capBrushedTex = createBrushedMetalTexture('#cbd5e1');
  const aluMat = new THREE.MeshStandardMaterial({
    map: capBrushedTex,
    color: 0xdbeafe,
    metalness: 0.88,
    roughness: 0.18,
  });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.352, 0.022, 12, 32), aluMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 1.08;
  rim.castShadow = true;
  rim.receiveShadow = true;
  const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.348, 0.348, 0.045, 32), aluMat);
  capTop.position.y = 1.085;
  capTop.castShadow = true;
  capTop.receiveShadow = true;
  group.add(rim, capTop);

  const scoreMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.35 });
  [Math.PI / 4, -Math.PI / 4].forEach((ang) => {
    const groove = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.008, 0.018), scoreMat);
    groove.position.y = 1.11;
    groove.rotation.y = ang;
    group.add(groove);
  });

  // Recessed dark vertical bezel for the 5-segment front luminous charge gauge
  const gaugeBezel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.366, 0.366, 0.72, 24, 1, true, -0.62, 1.24),
    new THREE.MeshStandardMaterial({
      color: 0x090f1d,
      roughness: 0.5,
      metalness: 0.3,
      side: THREE.DoubleSide,
    })
  );
  gaugeBezel.position.y = 0.64;
  group.add(gaugeBezel);

  // 5 curved luminous charge bars stacked vertically on the front (+Z) face
  const barMats: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < 5; i++) {
    const barMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.05,
      roughness: 0.2,
      transparent: true,
      opacity: 0.5,
      side: THREE.DoubleSide,
    });
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.373, 0.373, 0.095, 24, 1, true, -0.52, 1.04),
      barMat
    );
    bar.position.y = 0.36 + i * 0.14;
    group.add(bar);
    barMats.push(barMat);
  }

  // Luminous charge halo collar near the aluminum cap
  const haloMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.1,
    roughness: 0.25,
    transparent: true,
    opacity: 0.35,
  });
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.364, 0.015, 10, 32), haloMat);
  halo.rotation.x = Math.PI / 2;
  halo.position.y = 1.052;
  group.add(halo);

  const setCharge = (signedFraction: number) => {
    const absFrac = Math.max(0, Math.min(1, Math.abs(signedFraction)));
    const isNeg = signedFraction < -0.01;
    const activeHex = isNeg ? 0xfb7185 : 0x38bdf8;

    barMats.forEach((mat, idx) => {
      const level = Math.max(0, Math.min(1, (absFrac - idx * 0.2) / 0.2));
      if (level > 0.02) {
        mat.color.setHex(activeHex);
        mat.emissive.setHex(activeHex);
        mat.emissiveIntensity = 0.25 + level * 2.1;
        mat.opacity = 0.38 + level * 0.62;
      } else {
        mat.color.setHex(0x1e293b);
        mat.emissive.setHex(0x0f172a);
        mat.emissiveIntensity = 0.04;
        mat.opacity = 0.48;
      }
    });

    haloMat.color.setHex(activeHex);
    haloMat.emissive.setHex(activeHex);
    haloMat.emissiveIntensity = 0.08 + absFrac * 1.8;
    haloMat.opacity = 0.22 + absFrac * 0.72;
  };

  setCharge(0);

  return { group, setCharge };
}

export function createElectricScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  const hasOscilloscope = labId === 'dipole-rc' || labId === 'dipole-rl' || labId === 'circuit-rlc';

  // Deep laboratory benchtop positioned to solidly support rear oscilloscope & front montage
  const labTable = createLabTable(9.2, 5.8);
  labTable.position.z = -0.68;
  scene.add(labTable);

  // Warm laboratory wood bench surface framing the anti-static ESD work mat
  const woodTex = createLabWoodTexture('#463223', '#291c12');
  const woodTop = new THREE.Mesh(
    new THREE.BoxGeometry(9.12, 0.016, 5.72),
    new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.52, metalness: 0.08 })
  );
  woodTop.position.set(0, 0.164, -0.68);
  woodTop.receiveShadow = true;
  scene.add(woodTop);

  // Bench grounding: anti-static ESD work mat + brushed aluminum side & rear rail trim
  const esdMat = new THREE.Mesh(
    new THREE.BoxGeometry(8.15, 0.014, 4.78),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.84, metalness: 0.1 })
  );
  esdMat.position.set(0, 0.174, -0.68);
  esdMat.receiveShadow = true;
  scene.add(esdMat);

  const brushedMetalTex = createBrushedMetalTexture('#94a3b8');
  const benchRailMat = new THREE.MeshStandardMaterial({
    map: brushedMetalTex,
    color: 0xb8c4d4,
    metalness: 0.86,
    roughness: 0.22,
  });
  [-4.58, 4.58].forEach((xEdge) => {
    const sideTrim = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 5.84), benchRailMat);
    sideTrim.position.set(xEdge, 0.168, -0.68);
    sideTrim.castShadow = true;
    sideTrim.receiveShadow = true;
    scene.add(sideTrim);
  });
  const rearTrim = new THREE.Mesh(new THREE.BoxGeometry(9.24, 0.07, 0.07), benchRailMat);
  rearTrim.position.set(0, 0.168, -3.59);
  rearTrim.castShadow = true;
  rearTrim.receiveShadow = true;
  scene.add(rearTrim);

  const addBenchShadow = (x: number, z: number, radius: number, opacity = 0.42) => {
    const sh = createSoftContactShadow(radius, opacity);
    sh.position.set(x, 0.183, z);
    scene.add(sh);
  };

  const enableApparatusShadows = (group: THREE.Object3D) => {
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.geometry.type !== 'PlaneGeometry') {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  };

  // Realistic DC Generator (left) with live LCD, +/- binding posts, power LED & rotary knob
  const generator = createRealisticGenerator([-2.7, 0.16, 0]);
  enableApparatusShadows(generator.group);
  scene.add(generator.group);
  addBenchShadow(-2.7, 0, 1.38, 0.46);

  // Brushed-aluminum top bezel trim on generator chassis
  const genTopTrim = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.025, 1.24), benchRailMat);
  genTopTrim.position.set(-2.7, 1.38, 0);
  genTopTrim.castShadow = true;
  genTopTrim.receiveShadow = true;
  scene.add(genTopTrim);

  const genLabel = createTextSprite(
    isReal && labId === 'dipole-rc' ? 'Batterie Flash' : labId === 'circuit-rlc' ? 'Générateur E' : 'Générateur CC',
    '#38bdf8'
  );
  genLabel.position.set(-2.7, 1.58, 0);
  scene.add(genLabel);

  // Hyper-realistic ceramic resistor with 4 dynamic IEC color bands
  const resistor = createRealisticResistor([0, 0.16, -1.15]);
  resistor.setResistance(
    labId === 'circuit-rlc' ? 40 : labId === 'dipole-rc' ? 1000 : labId === 'dipole-rl' ? 90 : 220
  );
  enableApparatusShadows(resistor.group);
  scene.add(resistor.group);
  addBenchShadow(0, -1.15, 1.02, 0.36);

  const resValueLabel = createDynamicLabel(
    labId === 'circuit-rlc' ? 'Rt = 40 Ω' : labId === 'dipole-rc' ? 'R = 1000 Ω' : labId === 'dipole-rl' ? 'R = 90 Ω' : 'R = 220 Ω',
    '#fbbf24'
  );
  // Placed cleanly above resistor in ohm-law, rear-left above resistor in circuit-rlc, or in front of base for RC/RL
  if (labId === 'circuit-rlc') {
    resValueLabel.sprite.position.set(-0.35, 0.98, -1.15);
  } else {
    resValueLabel.sprite.position.set(0, hasOscilloscope ? 0.42 : 1.12, hasOscilloscope ? -0.44 : -1.15);
  }
  scene.add(resValueLabel.sprite);

  // Articulated 3D Switch (K) on the front-left segment
  const switchBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.14, 0.48),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.3 })
  );
  switchBase.position.set(-1.35, 0.23, 1.25);
  switchBase.castShadow = true;
  switchBase.receiveShadow = true;
  scene.add(switchBase);
  addBenchShadow(-1.35, 1.25, 0.78, 0.34);

  const termGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.22, 12);
  const termMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.2 });
  const termL = new THREE.Mesh(termGeo, termMat);
  termL.position.set(-1.75, 0.38, 1.25);
  termL.castShadow = true;
  termL.receiveShadow = true;
  const termR = new THREE.Mesh(termGeo, termMat);
  termR.position.set(-0.95, 0.38, 1.25);
  termR.castShadow = true;
  termR.receiveShadow = true;
  scene.add(termL, termR);

  // Extra 2nd contact terminal + discharge return loop for 2-way switch in dipole-rc
  if (labId === 'dipole-rc') {
    const termAlt = new THREE.Mesh(
      termGeo,
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.85, roughness: 0.2 })
    );
    termAlt.position.set(-0.95, 0.38, 0.92);
    termAlt.castShadow = true;
    termAlt.receiveShadow = true;
    scene.add(termAlt);

    const dischargeLoopPts: [number, number, number][] = [
      [-0.95, 0.44, 0.92],
      [-1.48, 0.21, 0.52],
      [-1.48, 0.21, -0.82],
      [-0.72, 0.56, -1.15],
    ];
    scene.add(createWire(dischargeLoopPts, 0x0284c7, 0.024));
  }

  const switchPivot = new THREE.Group();
  switchPivot.position.set(-1.75, 0.46, 1.25);
  scene.add(switchPivot);

  const switchBlade = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.06, 0.09),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
  );
  switchBlade.position.set(0.42, 0, 0);
  switchBlade.castShadow = true;
  switchBlade.receiveShadow = true;
  switchPivot.add(switchBlade);

  const switchHandle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.05, 0.24, 12),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.12 })
  );
  switchHandle.rotation.z = Math.PI / 2;
  switchHandle.position.set(0.86, 0.04, 0);
  switchHandle.castShadow = true;
  switchHandle.receiveShadow = true;
  switchPivot.add(switchHandle);

  const kLabel = createTextSprite(labId === 'dipole-rc' ? 'K (Charge/Déch.)' : 'Interrupteur K', '#f8fafc');
  kLabel.position.set(-1.25, 0.82, 1.88);
  scene.add(kLabel);

  // Digital Multimeter (ohm-law) or Bench Oscilloscope (dipole-rc, dipole-rl, circuit-rlc)
  let multimeter: ReturnType<typeof createMultimeter> | null = null;
  let multimeterRedJack: [number, number, number] | null = null;
  let multimeterBlackJack: [number, number, number] | null = null;

  let oscilloscope: ReturnType<typeof createOscilloscope> | null = null;

  if (labId === 'ohm-law') {
    const tilt = 0.22;
    multimeter = createMultimeter([0.5, 0.16 + 0.66 * Math.sin(tilt), 0.35], 'AMPÈREMÈTRE');
    multimeter.group.rotation.x = tilt;
    enableApparatusShadows(multimeter.group);
    scene.add(multimeter.group);
    addBenchShadow(0.5, 0.32, 1.08, 0.44);

    // Protective anti-glare glass sheen over multimeter LCD
    const mmGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 0.26),
      new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe,
        emissive: 0x22c55e,
        emissiveIntensity: 0.12,
        transparent: true,
        opacity: 0.16,
        roughness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        depthWrite: false,
      })
    );
    mmGlass.position.set(0, 0.285, -0.25);
    mmGlass.rotation.x = -Math.PI / 2;
    multimeter.group.add(mmGlass);

    // Subtle dark rubber rear kickstand beneath tilted multimeter
    const stand = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.24, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7, metalness: 0.2 })
    );
    stand.position.set(0.5, 0.28, -0.14);
    stand.rotation.x = -0.25;
    stand.castShadow = true;
    stand.receiveShadow = true;
    scene.add(stand);

    multimeter.group.updateMatrixWorld(true);
    const rVec = new THREE.Vector3(-0.22, 0.3, 0.45).applyMatrix4(multimeter.group.matrixWorld);
    const bVec = new THREE.Vector3(0.22, 0.3, 0.45).applyMatrix4(multimeter.group.matrixWorld);
    multimeterRedJack = [rVec.x, rVec.y, rVec.z];
    multimeterBlackJack = [bVec.x, bVec.y, bVec.z];
  } else if (hasOscilloscope) {
    oscilloscope = createOscilloscope([0, 0.16, -2.55]);
    enableApparatusShadows(oscilloscope.group);
    scene.add(oscilloscope.group);
    addBenchShadow(0, -2.55, 1.85, 0.48);

    // Brushed-aluminum top bezel trim + crisp glowing CRT phosphor glass sheen on oscilloscope
    const oscAccentHex = labId === 'dipole-rl' ? 0x34d399 : labId === 'circuit-rlc' ? 0xfb7185 : 0x38bdf8;
    const oscTopTrim = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.03, 1.18), benchRailMat);
    oscTopTrim.position.set(0, 1.54, -2.55);
    oscTopTrim.castShadow = true;
    oscTopTrim.receiveShadow = true;
    scene.add(oscTopTrim);

    const phosphorSheen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.48, 0.96),
      new THREE.MeshPhysicalMaterial({
        color: oscAccentHex,
        emissive: oscAccentHex,
        emissiveIntensity: 0.26,
        transparent: true,
        opacity: 0.14,
        roughness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        depthWrite: false,
      })
    );
    phosphorSheen.position.set(-0.34, 0.92, -1.965);
    scene.add(phosphorSheen);

    const oscScreenGlow = new THREE.PointLight(oscAccentHex, 0.45, 3.2);
    oscScreenGlow.position.set(-0.34, 0.92, -1.65);
    scene.add(oscScreenGlow);

    // Metallic BNC CH1 & GND sockets on the lower front-right panel of the oscilloscope
    const bncMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 });
    const bncCh1 = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.09, 14), bncMat);
    bncCh1.rotation.x = Math.PI / 2;
    bncCh1.position.set(0.58, 0.34, -1.96);
    bncCh1.castShadow = true;
    bncCh1.receiveShadow = true;
    const bncGnd = bncCh1.clone();
    bncGnd.position.set(0.84, 0.34, -1.96);
    scene.add(bncCh1, bncGnd);

    // Coaxial oscilloscope probe leads wired to the measured dipôle (uC across C for RC/RLC, uR ∝ i across R for RL)
    if (labId === 'dipole-rl') {
      scene.add(
        createWire(
          [
            [0.58, 0.34, -1.92],
            [0.45, 0.2, -1.68],
            [-0.72, 0.22, -1.55],
            [-0.72, 0.56, -1.15],
          ],
          0x34d399,
          0.02
        )
      );
      scene.add(
        createWire(
          [
            [0.84, 0.34, -1.92],
            [0.88, 0.2, -1.62],
            [0.72, 0.56, -1.15],
          ],
          0x334155,
          0.02
        )
      );
    } else {
      const probeColor = labId === 'circuit-rlc' ? 0xfb7185 : 0x38bdf8;
      scene.add(
        createWire(
          [
            [0.58, 0.34, -1.92],
            [1.62, 0.21, -1.82],
            [2.95, 0.21, -1.1],
            [2.55, 0.45, -0.48],
          ],
          probeColor,
          0.02
        )
      );
      scene.add(
        createWire(
          [
            [0.84, 0.34, -1.92],
            [2.15, 0.21, -1.78],
            [3.22, 0.21, -0.15],
            [3.12, 0.21, 0.58],
            [2.55, 0.45, 0.48],
          ],
          0x334155,
          0.02
        )
      );
    }

    const oscLabel = createTextSprite(
      labId === 'dipole-rl' ? 'Oscilloscope — i(t)' : 'Oscilloscope — uC(t)',
      labId === 'dipole-rl' ? '#34d399' : labId === 'circuit-rlc' ? '#fb7185' : '#38bdf8'
    );
    oscLabel.position.set(0, 1.82, -2.55);
    scene.add(oscLabel);
  }

  // Component on the right (Lamp/LED, Electrolytic Capacitor, or Solenoid Coil)
  let lampMat: THREE.MeshStandardMaterial | null = null;
  let lampLight: THREE.PointLight | null = null;
  let lampHaloSprite: THREE.Sprite | null = null;
  let lampInnerGlowMat: THREE.MeshBasicMaterial | null = null;
  let capacitor: ReturnType<typeof createElectrolyticCapacitor> | null = null;
  let coilMat: THREE.MeshStandardMaterial | null = null;
  let flashTubeMat: THREE.MeshStandardMaterial | null = null;
  let flashLight: THREE.PointLight | null = null;

  let capValueLabel: { sprite: THREE.Sprite; setText: (text: string, color?: string) => void } | null = null;
  let coilValueLabel: { sprite: THREE.Sprite; setText: (text: string, color?: string) => void } | null = null;

  const brassPostMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.22 });

  if (labId === 'ohm-law') {
    if (isReal) {
      // Real-world LED module housing
      const pcb = new THREE.Mesh(
        new THREE.BoxGeometry(1.12, 0.22, 1.18),
        new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.5, metalness: 0.2 })
      );
      pcb.position.set(2.55, 0.27, 0);
      pcb.castShadow = true;
      pcb.receiveShadow = true;
      scene.add(pcb);
      addBenchShadow(2.55, 0, 0.96, 0.42);

      [-0.48, 0.48].forEach((zOff) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.16, 12), brassPostMat);
        post.position.set(2.55, 0.42, zOff);
        post.castShadow = true;
        post.receiveShadow = true;
        scene.add(post);
      });

      const collar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.36, 0.16, 20),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.24 })
      );
      collar.position.set(2.55, 0.46, 0);
      collar.castShadow = true;
      collar.receiveShadow = true;
      scene.add(collar);

      lampMat = new THREE.MeshPhysicalMaterial({
        color: 0xef4444,
        emissive: 0xef4444,
        emissiveIntensity: 0.2,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        ior: 1.52,
        transparent: true,
        opacity: 0.9,
      });
      const ledCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.38, 24), lampMat);
      ledCyl.position.set(2.55, 0.72, 0);
      ledCyl.castShadow = true;
      ledCyl.receiveShadow = true;
      const ledDome = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), lampMat);
      ledDome.position.set(2.55, 0.91, 0);
      ledDome.castShadow = true;
      ledDome.receiveShadow = true;
      scene.add(ledCyl, ledDome);

      // Crisp inner LED emitter die + volumetric red optical halo
      lampInnerGlowMat = new THREE.MeshBasicMaterial({
        color: 0xfca5a5,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const ledDie = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), lampInnerGlowMat);
      ledDie.position.set(2.55, 0.84, 0);
      scene.add(ledDie);

      lampHaloSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createHaloSpriteTexture('rgba(254, 202, 202, 0.95)', 'rgba(239, 68, 68, 0.48)'),
          transparent: true,
          opacity: 0.15,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      lampHaloSprite.position.set(2.55, 0.92, 0);
      lampHaloSprite.scale.set(0.95, 0.95, 1);
      scene.add(lampHaloSprite);

      lampLight = new THREE.PointLight(0xef4444, 0, 5.5);
      lampLight.position.set(2.55, 1.05, 0);
      scene.add(lampLight);

      const ledLabel = createTextSprite('Boîtier LED', '#fca5a5');
      ledLabel.position.set(2.55, 1.62, 0);
      scene.add(ledLabel);
    } else {
      const lampBoard = new THREE.Mesh(
        new THREE.BoxGeometry(1.08, 0.14, 1.18),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.25 })
      );
      lampBoard.position.set(2.55, 0.23, 0);
      lampBoard.castShadow = true;
      lampBoard.receiveShadow = true;
      scene.add(lampBoard);
      addBenchShadow(2.55, 0, 0.96, 0.42);

      [-0.48, 0.48].forEach((zOff) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 12), brassPostMat);
        post.position.set(2.55, 0.36, zOff);
        post.castShadow = true;
        post.receiveShadow = true;
        scene.add(post);
      });

      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.32, 0.3, 20),
        new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.24 })
      );
      base.position.set(2.55, 0.44, 0);
      base.castShadow = true;
      base.receiveShadow = true;
      scene.add(base);

      // Outer borosilicate glass bulb envelope (PBR transmission, IOR 1.52, clearcoat 1)
      const bulbGlassMat = createGlassMaterial(1.52, 0xfff8eb, 0.36);
      bulbGlassMat.transmission = 0.86;
      bulbGlassMat.thickness = 0.14;
      bulbGlassMat.ior = 1.52;
      bulbGlassMat.clearcoat = 1.0;
      bulbGlassMat.clearcoatRoughness = 0.03;
      bulbGlassMat.roughness = 0.04;
      const bulbGlass = new THREE.Mesh(
        new THREE.SphereGeometry(0.38, 28, 28),
        bulbGlassMat
      );
      bulbGlass.position.set(2.55, 0.92, 0);
      bulbGlass.castShadow = true;
      bulbGlass.receiveShadow = true;
      scene.add(bulbGlass);

      // Internal filament support stems
      const stemMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 });
      [-0.08, 0.08].forEach((xOff) => {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 8), stemMat);
        stem.position.set(2.55 + xOff, 0.72, 0);
        scene.add(stem);
      });

      // Luminous coiled tungsten filament & volumetric warm halo inside the glass bulb
      lampMat = new THREE.MeshStandardMaterial({
        color: 0xfffbeb,
        emissive: 0xffb703,
        emissiveIntensity: 0.2,
        roughness: 0.14,
      });
      const filamentPts: THREE.Vector3[] = [];
      const coilSteps = 36;
      for (let i = 0; i <= coilSteps; i++) {
        const u = i / coilSteps;
        const ang = Math.PI * (1 - u);
        const cx = 2.55 + Math.cos(ang) * 0.1;
        const cy = 0.85 + Math.sin(ang) * 0.11;
        const micro = Math.sin(u * Math.PI * 16) * 0.018;
        const microZ = Math.cos(u * Math.PI * 16) * 0.018;
        filamentPts.push(new THREE.Vector3(cx, cy + micro, microZ));
      }
      const filamentCurve = new THREE.CatmullRomCurve3(filamentPts);
      const filamentCoil = new THREE.Mesh(
        new THREE.TubeGeometry(filamentCurve, 64, 0.013, 8, false),
        lampMat
      );
      const filamentCore = new THREE.Mesh(new THREE.SphereGeometry(0.065, 16, 16), lampMat);
      filamentCore.position.set(2.55, 0.93, 0);
      scene.add(filamentCoil, filamentCore);

      // Soft warm inner glow envelope + volumetric outer halo sprite
      lampInnerGlowMat = new THREE.MeshBasicMaterial({
        color: 0xfde68a,
        transparent: true,
        opacity: 0.08,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const innerGlowSphere = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 20), lampInnerGlowMat);
      innerGlowSphere.position.set(2.55, 0.92, 0);
      scene.add(innerGlowSphere);

      lampHaloSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createHaloSpriteTexture('rgba(255, 251, 235, 0.96)', 'rgba(251, 191, 36, 0.44)'),
          transparent: true,
          opacity: 0.05,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      lampHaloSprite.position.set(2.55, 0.94, 0);
      lampHaloSprite.scale.set(1.2, 1.2, 1);
      scene.add(lampHaloSprite);

      lampLight = new THREE.PointLight(0xfbbf24, 0, 5.5);
      lampLight.position.set(2.55, 0.96, 0);
      scene.add(lampLight);

      const lLabel = createTextSprite('Lampe / L', '#fde68a');
      lLabel.position.set(2.55, 1.62, 0);
      scene.add(lLabel);
    }
  } else if (labId === 'dipole-rc' || labId === 'circuit-rlc') {
    capacitor = createElectrolyticCapacitor([2.55, 0.16, 0]);
    scene.add(capacitor.group);
    addBenchShadow(2.55, 0, 0.98, 0.44);

    capValueLabel = createDynamicLabel(labId === 'circuit-rlc' ? 'C = 40 µF' : 'C = 100 µF', '#38bdf8');
    if (isReal && labId === 'dipole-rc') {
      // Camera flash unit housing mounted above the electrolytic capacitor
      const standoffMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.82, roughness: 0.24 });
      [-0.44, 0.44].forEach((xOff) => {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.24, 12), standoffMat);
        pillar.position.set(2.55 + xOff, 0.84, -0.2);
        pillar.castShadow = true;
        pillar.receiveShadow = true;
        scene.add(pillar);
      });

      const camBody = new THREE.Mesh(
        new THREE.BoxGeometry(1.18, 0.78, 0.55),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.55 })
      );
      camBody.position.set(2.55, 1.82, 0);
      camBody.castShadow = true;
      camBody.receiveShadow = true;
      scene.add(camBody);

      flashTubeMat = new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        emissive: 0xe0f2fe,
        emissiveIntensity: 0.15,
        roughness: 0.1,
      });
      const flashWindow = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.32, 0.08), flashTubeMat);
      flashWindow.position.set(2.55, 1.92, 0.28);
      scene.add(flashWindow);

      flashLight = new THREE.PointLight(0xffffff, 0, 8);
      flashLight.position.set(2.55, 1.92, 0.8);
      scene.add(flashLight);

      const fLabel = createTextSprite('Flash Photo Xénon', '#e0f2fe');
      fLabel.position.set(2.55, 2.52, 0);
      scene.add(fLabel);

      capValueLabel.sprite.position.set(2.55, 2.94, 0);
    } else {
      capValueLabel.sprite.position.set(2.55, 1.66, 0);
    }
    scene.add(capValueLabel.sprite);
  }

  if (labId === 'dipole-rl' || labId === 'circuit-rlc') {
    const xPos = labId === 'circuit-rlc' ? 0.55 : 2.55;
    const zPos = labId === 'circuit-rlc' ? 1.25 : 0;
    coilMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xf97316,
      emissiveIntensity: 0.1,
      metalness: 0.82,
      roughness: 0.24,
    });
    const coilGroup = new THREE.Group();
    // Ferromagnetic core inside coil
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 1.35, 18),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.28 })
    );
    core.rotation.z = Math.PI / 2;
    core.castShadow = true;
    core.receiveShadow = true;
    coilGroup.add(core);
    for (let i = 0; i < 8; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.055, 12, 24), coilMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(-0.56 + i * 0.16, 0, 0);
      ring.castShadow = true;
      ring.receiveShadow = true;
      coilGroup.add(ring);
    }
    coilGroup.position.set(xPos, 0.65, zPos);
    scene.add(coilGroup);

    // Mounting base & brass binding posts for coil
    const coilBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.68, 0.16, labId === 'dipole-rl' ? 1.18 : 0.9),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0x0f172a : 0x1e293b,
        roughness: 0.55,
        metalness: 0.35,
      })
    );
    coilBase.position.set(xPos, 0.24, zPos);
    coilBase.castShadow = true;
    coilBase.receiveShadow = true;
    scene.add(coilBase);
    addBenchShadow(xPos, zPos, 1.08, 0.4);

    if (labId === 'dipole-rl') {
      [-0.48, 0.48].forEach((zOff) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 12), brassPostMat);
        post.position.set(xPos, 0.38, zPos + zOff);
        post.castShadow = true;
        post.receiveShadow = true;
        scene.add(post);
      });
    } else {
      [-0.7, 0.7].forEach((xOff) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.24, 12), brassPostMat);
        post.position.set(xPos + xOff, 0.42, zPos);
        post.castShadow = true;
        post.receiveShadow = true;
        scene.add(post);
      });
    }

    if (isReal) {
      const realCoilTag = createTextSprite(
        labId === 'circuit-rlc' ? 'Filtre Audio RLC' : 'Relais Auto',
        '#fdba74'
      );
      realCoilTag.position.set(
        labId === 'circuit-rlc' ? xPos + 0.1 : xPos,
        labId === 'circuit-rlc' ? 1.94 : 1.78,
        labId === 'circuit-rlc' ? zPos + 0.3 : zPos
      );
      scene.add(realCoilTag);
    }

    coilValueLabel = createDynamicLabel(labId === 'circuit-rlc' ? 'L = 0.40 H' : 'L = 0.50 H', '#fb923c');
    if (labId === 'circuit-rlc') {
      coilValueLabel.sprite.position.set(xPos + 0.1, 1.48, zPos + 0.3);
    } else {
      coilValueLabel.sprite.position.set(xPos, 1.38, zPos);
    }
    scene.add(coilValueLabel.sprite);
  }

  // Realistic insulated lab wires with banana plugs connected to generator (+) / (-), resistor posts & multimeter
  const redWire1Pts: [number, number, number][] = [
    generator.posTerminal,
    [-3.25, 0.24, 0.92],
    [-3.68, 0.21, 0.45],
    [-3.68, 0.21, -1.15],
    [-1.45, 0.21, -1.15],
    [-0.72, 0.56, -1.15],
  ];
  scene.add(createWire(redWire1Pts, 0xef4444, 0.034));

  if (labId === 'ohm-law' && multimeterRedJack && multimeterBlackJack) {
    // Ammeter wired in SERIES between resistor right post and Lamp/LED (routed cleanly around holster)
    const resToAmmeterPts: [number, number, number][] = [
      [0.72, 0.56, -1.15],
      [0.72, 0.22, -0.68],
      [-0.22, 0.22, -0.45],
      [-0.22, 0.22, 1.08],
      [0.28, 0.34, 1.08],
      multimeterRedJack,
    ];
    const ammeterToLampPts: [number, number, number][] = [
      multimeterBlackJack,
      [0.72, 0.34, 1.08],
      [1.34, 0.22, 1.08],
      [1.62, 0.22, -0.48],
      [2.55, 0.42, -0.48],
    ];
    scene.add(createWire(resToAmmeterPts, 0xef4444, 0.034));
    scene.add(createWire(ammeterToLampPts, 0xeab308, 0.034));
  } else {
    const redWire2Pts: [number, number, number][] = [
      [0.72, 0.56, -1.15],
      [2.55, 0.22, -1.15],
      [2.55, 0.45, -0.48],
    ];
    scene.add(createWire(redWire2Pts, 0xef4444, 0.034));
  }

  const darkReturnPts: [number, number, number][] =
    labId === 'circuit-rlc'
      ? [
          [2.55, 0.45, 0.48],
          [2.55, 0.22, 1.25],
          [1.25, 0.55, 1.25],
        ]
      : [
          [2.55, 0.45, 0.48],
          [2.55, 0.22, 1.32],
          [0.65, 0.21, 1.32],
          [-0.95, 0.44, 1.25],
        ];
  scene.add(createWire(darkReturnPts, 0x1e293b, 0.034));

  if (labId === 'circuit-rlc') {
    const rlcCoilToSwitchPts: [number, number, number][] = [
      [-0.15, 0.55, 1.25],
      [-0.95, 0.44, 1.25],
    ];
    scene.add(createWire(rlcCoilToSwitchPts, 0x1e293b, 0.034));
  }

  const switchToNegPts: [number, number, number][] = [
    [-1.75, 0.44, 1.25],
    [-2.55, 0.22, 1.25],
    [-2.55, 0.28, 0.94],
    generator.negTerminal,
  ];
  scene.add(createWire(switchToNegPts, 0x1e293b, 0.034));

  // Conventional current direction (+ -> -) 3D arrows gliding along the full external circuit path
  const arrowPathPts: [number, number, number][] =
    labId === 'ohm-law' && multimeterRedJack && multimeterBlackJack
      ? [
          generator.posTerminal,
          [-3.25, 0.3, 0.92],
          [-3.68, 0.28, 0.45],
          [-3.68, 0.28, -1.15],
          [-1.45, 0.28, -1.15],
          [0.0, 0.62, -1.15],
          [0.72, 0.34, -0.68],
          [-0.22, 0.3, 0.25],
          [multimeterRedJack[0], multimeterRedJack[1] + 0.08, multimeterRedJack[2]],
          [multimeterBlackJack[0], multimeterBlackJack[1] + 0.08, multimeterBlackJack[2]],
          [1.62, 0.3, -0.48],
          [2.55, 0.52, 0],
          [2.55, 0.28, 1.32],
          [0.65, 0.28, 1.32],
          [-1.35, 0.48, 1.25],
          [-2.55, 0.28, 1.25],
          generator.negTerminal,
        ]
      : [
          generator.posTerminal,
          [-3.25, 0.3, 0.92],
          [-3.68, 0.28, 0.45],
          [-3.68, 0.28, -1.15],
          [-1.45, 0.28, -1.15],
          [0.0, 0.62, -1.15],
          [2.55, 0.28, -1.15],
          [2.55, 0.5, 0],
          [2.55, 0.28, 1.25],
          [0.55, labId === 'circuit-rlc' ? 0.65 : 0.28, 1.25],
          [-1.35, 0.48, 1.25],
          [-2.55, 0.28, 1.25],
          [-2.55, 0.32, 0.94],
          generator.negTerminal,
        ];

  const arrowCurve = new THREE.CatmullRomCurve3(
    arrowPathPts.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    false,
    'catmullrom',
    0.1
  );
  const currentArrows = createCurrentArrows(arrowCurve, 10, 0xfacc15);
  scene.add(currentArrows.group);

  // Conventional current direction label
  const currentDirLabel = createDynamicLabel('Sens I (+ → -)', '#facc15');
  currentDirLabel.sprite.position.set(-2.3, 0.74, -1.15);
  scene.add(currentDirLabel.sprite);

  // Live digital readout label positioned cleanly without obscuring multimeter LCD or oscilloscope screen
  const liveMeasureLabel = createDynamicLabel(
    labId === 'dipole-rc' || labId === 'circuit-rlc' ? 'uC = 0.00 V' : 'I = 0.0 mA',
    '#38bdf8'
  );
  if (labId === 'ohm-law') {
    liveMeasureLabel.sprite.position.set(0.5, 1.44, 0.42);
  } else if (labId === 'circuit-rlc') {
    liveMeasureLabel.sprite.position.set(2.55, 2.15, 0);
  } else {
    liveMeasureLabel.sprite.position.set(0.55, 0.52, 0.38);
  }
  scene.add(liveMeasureLabel.sprite);

  let phase = 0;

  // Live RK4 solver states for RC, RL & RLC circuits
  let lastElapsed = -1;
  let rcInitialized = false;
  let rcLastKey = '';
  let rcUC = 0;
  let rcT = 0;
  let rcHistory: { x: number; y: number }[] = [];

  let rlInitialized = false;
  let rlLastKey = '';
  let rlI = 0;
  let rlT = 0;
  let rlHistory: { x: number; y: number }[] = [];

  let rlcInitialized = false;
  let rlcLastKey = '';
  let rlcUC = 0;
  let rlcI = 0;
  let rlcT = 0;
  let rlcHistory: { x: number; y: number }[] = [];

  return {
    scene,
    cameraPos: [0, 4.8, 8.1] as [number, number, number],
    targetPos: [0, 0.72, -0.35] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      let speed = 0;
      const elapsedReset = elapsed < lastElapsed - 0.01;
      lastElapsed = elapsed;

      // Live IEC 4-band resistor color update
      resistor.setResistance(labId === 'circuit-rlc' ? params.Rt : params.R);

      if (labId === 'ohm-law') {
        generator.setVoltage(params.U);
        resValueLabel.setText(`R = ${params.R} Ω`, '#fbbf24');

        const isClosed = params.closed === 1;
        const targetAngle = isClosed ? 0 : 0.68;
        switchPivot.rotation.z += (targetAngle - switchPivot.rotation.z) * 0.25;

        const I = isClosed ? params.U / Math.max(params.R, 1) : 0;
        const ImA = I * 1000;
        speed = Math.min(I * 2.4, 1.6);

        liveMeasureLabel.setText(`I = ${ImA.toFixed(1)} mA`, isClosed ? '#38bdf8' : '#94a3b8');
        if (multimeter) {
          const lcdStr =
            ImA >= 1000
              ? `I=${ImA.toFixed(0)}mA`
              : ImA >= 100
                ? `I=${ImA.toFixed(1)}mA`
                : `I=${ImA.toFixed(1)} mA`;
          multimeter.setReading(lcdStr, isClosed && ImA > 0.05 ? '#4ade80' : '#94a3b8');
        }
        currentDirLabel.setText(
          isClosed && I > 1e-4 ? 'Sens I (+ → -)' : 'Circuit ouvert (I = 0)',
          isClosed && I > 1e-4 ? '#facc15' : '#94a3b8'
        );

        if (lampMat && lampLight) {
          const brightness = Math.min((params.U * I) / 2.2, 1.8);
          const normB = Math.min(1, brightness / 1.4);
          lampMat.emissiveIntensity = isClosed ? 0.18 + brightness * 1.85 : 0.02;
          lampLight.intensity = isClosed ? brightness * 4.4 : 0;
          if (lampInnerGlowMat) {
            lampInnerGlowMat.opacity = isClosed && I > 1e-4 ? 0.08 + normB * 0.48 : 0.0;
          }
          if (lampHaloSprite) {
            const haloOp = isClosed && I > 1e-4 ? 0.12 + normB * 0.78 : 0.0;
            (lampHaloSprite.material as THREE.SpriteMaterial).opacity = haloOp;
            const haloScale = (isReal ? 0.85 : 1.15) + normB * (isReal ? 0.85 : 1.35);
            lampHaloSprite.scale.set(haloScale, haloScale, 1);
          }
        }
      } else if (labId === 'dipole-rc') {
        generator.setVoltage(params.E);
        resValueLabel.setText(`R = ${params.R} Ω`, '#fbbf24');
        capValueLabel?.setText(`C = ${params.C} µF`, '#38bdf8');

        const isCharge = params.mode === 1;
        const targetYaw = isCharge ? 0 : 0.38;
        switchPivot.rotation.y += (targetYaw - switchPivot.rotation.y) * 0.25;
        switchPivot.rotation.z = 0;

        const tauReal = params.R * params.C * 1e-6;
        const tau = Math.max(tauReal, 0.08);
        const cEff = tau / Math.max(params.R, 1);
        const tCycle = tau * 7;
        const key = `${params.E}|${params.R}|${params.C}|${params.mode}`;

        if (!rcInitialized || key !== rcLastKey || elapsedReset || rcT >= tCycle) {
          rcInitialized = true;
          rcLastKey = key;
          rcUC = isCharge ? 0 : params.E;
          rcT = 0;
          rcHistory = [{ x: 0, y: rcUC }];
        } else if (playing && dt > 0) {
          const stepDt = Math.min(dt, 0.05);
          rcUC = stepRC(rcUC, params.E, params.R, cEff, isCharge, stepDt);
          rcT += stepDt;
          if (rcT <= tau * 6.5) {
            rcHistory.push({ x: rcT, y: rcUC });
            if (rcHistory.length > 360) {
              rcHistory = rcHistory.filter((_, idx) => idx % 2 === 0 || idx === rcHistory.length - 1);
            }
          }
        }

        const uC = rcUC;
        const frac = params.E > 1e-6 ? uC / params.E : 0;
        const Esrc = isCharge ? params.E : 0;
        const iNow = (Esrc - uC) / Math.max(params.R, 1);
        const iMax = params.E / Math.max(params.R, 1);
        const iFrac = iMax > 1e-9 ? iNow / iMax : 0;
        speed = iFrac * 1.1;

        liveMeasureLabel.setText(`uC = ${uC.toFixed(2)} V`, '#38bdf8');
        currentDirLabel.setText(isCharge ? 'Sens I (+ → -)' : 'Sens I (Décharge)', '#facc15');

        capacitor?.setCharge(frac);

        if (oscilloscope) {
          const tWindow = tau * 6.5;
          const tauLabel = tauReal < 0.01 ? `${(tauReal * 1000).toFixed(1)}ms` : `${tauReal.toFixed(2)}s`;
          oscilloscope.drawWave(
            rcHistory.length > 1 ? rcHistory : [{ x: 0, y: uC }, { x: tWindow, y: uC }],
            -params.E * 0.12,
            params.E * 1.15,
            `uC=${uC.toFixed(1)}V  τ=${tauLabel}`,
            '#38bdf8'
          );
        }

        if (flashTubeMat && flashLight) {
          const flashBurst = !isCharge ? Math.pow(Math.abs(iFrac), 2.2) : 0;
          flashTubeMat.emissiveIntensity = 0.1 + flashBurst * 3.5;
          flashLight.intensity = flashBurst * 8.0;
        }
      } else if (labId === 'dipole-rl') {
        generator.setVoltage(params.E);
        resValueLabel.setText(`R = ${params.R} Ω`, '#fbbf24');
        coilValueLabel?.setText(`L = ${params.L.toFixed(2)} H`, '#fb923c');

        switchPivot.rotation.z = 0;
        const Rtot = Math.max(params.R + params.r, 1);
        const tau = Math.max(params.L / Rtot, 1e-5);
        const Imax = params.E / Rtot;
        const tCycle = tau * 7;
        const key = `${params.E}|${params.R}|${params.r}|${params.L}`;

        if (!rlInitialized || key !== rlLastKey || elapsedReset || rlT >= tCycle) {
          rlInitialized = true;
          rlLastKey = key;
          rlI = 0;
          rlT = 0;
          rlHistory = [{ x: 0, y: 0 }];
        } else if (playing && dt > 0) {
          const simDt = Math.min(dt, 0.05) * 0.008;
          rlI = stepRL(rlI, params.E, Rtot, params.L, simDt);
          rlT += simDt;
          if (rlT <= tau * 6.5) {
            rlHistory.push({ x: rlT * 1000, y: rlI * 1000 });
            if (rlHistory.length > 360) {
              rlHistory = rlHistory.filter((_, idx) => idx % 2 === 0 || idx === rlHistory.length - 1);
            }
          }
        }

        const iNow = rlI;
        const frac = Imax > 1e-9 ? Math.max(0, Math.min(1.1, iNow / Imax)) : 0;
        speed = frac * 0.95;

        liveMeasureLabel.setText(`I = ${(iNow * 1000).toFixed(1)} mA`, '#34d399');
        currentDirLabel.setText('Sens I (+ → -)', '#facc15');

        if (coilMat) coilMat.emissiveIntensity = frac * 1.3;

        if (oscilloscope) {
          const tWindowMs = tau * 6.5 * 1000;
          oscilloscope.drawWave(
            rlHistory.length > 1 ? rlHistory : [{ x: 0, y: iNow * 1000 }, { x: tWindowMs, y: iNow * 1000 }],
            -Imax * 100,
            Imax * 1150,
            `i=${(iNow * 1000).toFixed(1)}mA  τ=${(tau * 1000).toFixed(1)}ms`,
            '#34d399'
          );
        }
      } else if (labId === 'circuit-rlc') {
        generator.setVoltage(params.E);
        resValueLabel.setText(`Rt = ${params.Rt} Ω`, '#fbbf24');
        capValueLabel?.setText(`C = ${params.C} µF`, '#38bdf8');
        coilValueLabel?.setText(`L = ${params.L.toFixed(2)} H`, '#fb923c');

        switchPivot.rotation.z = 0;
        const Csi = Math.max(params.C * 1e-6, 1e-9);
        const T0 = 2 * Math.PI * Math.sqrt(Math.max(params.L * Csi, 1e-12));
        const tCycle = Math.max(T0 * 5.2, 0.04);
        const key = `${params.E}|${params.Rt}|${params.L}|${params.C}`;

        if (!rlcInitialized || key !== rlcLastKey || elapsedReset || rlcT >= tCycle) {
          rlcInitialized = true;
          rlcLastKey = key;
          rlcUC = params.E;
          rlcI = 0;
          rlcT = 0;
          rlcHistory = [{ x: 0, y: rlcUC }];
        } else if (playing && dt > 0) {
          const simDt = Math.min(dt, 0.05) * 0.015;
          const next = stepRLC(rlcUC, rlcI, params.Rt, params.L, Csi, simDt);
          rlcUC = next.uC;
          rlcI = next.i;
          rlcT += simDt;
          if (rlcT <= T0 * 5) {
            rlcHistory.push({ x: rlcT * 1000, y: rlcUC });
            if (rlcHistory.length > 360) {
              rlcHistory = rlcHistory.filter((_, idx) => idx % 2 === 0 || idx === rlcHistory.length - 1);
            }
          }
        }

        const uC = rlcUC;
        const I0 = params.E * Math.sqrt(Csi / Math.max(params.L, 1e-5));
        const iNorm = -rlcI / Math.max(I0, 1e-9);
        speed = Math.max(-1.3, Math.min(1.3, iNorm * 0.95));

        liveMeasureLabel.setText(`uC = ${uC.toFixed(2)} V`, '#fb7185');
        currentDirLabel.setText(
          Math.abs(speed) < 0.01 ? 'Amorti (i ≈ 0)' : speed >= 0 ? 'Sens I (+ → -)' : 'Sens I (- → +)',
          Math.abs(speed) < 0.01 ? '#94a3b8' : '#facc15'
        );

        capacitor?.setCharge(uC / Math.max(params.E, 0.1));
        if (coilMat) coilMat.emissiveIntensity = Math.min(Math.abs(iNorm), 1.2) * 1.3;

        if (oscilloscope) {
          const tWindowMs = T0 * 5 * 1000;
          oscilloscope.drawWave(
            rlcHistory.length > 1 ? rlcHistory : [{ x: 0, y: uC }, { x: tWindowMs, y: uC }],
            -params.E * 1.15,
            params.E * 1.15,
            `uC=${uC.toFixed(1)}V  T0=${(T0 * 1000).toFixed(1)}ms`,
            '#fb7185'
          );
        }
      }

      if (playing) phase = (phase + dt * speed * 0.38 + 10) % 1;
      const visible = Math.abs(speed) > 0.008;
      currentArrows.update(phase, visible, speed < 0);
    },
    dispose: () => disposeScene(scene),
  };
}
