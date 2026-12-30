import * as THREE from 'three';
import { LabMode } from '../types/lab';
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
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createGlowingBeamMaterial,
  createLabWoodTexture,
  createSoftContactShadow,
} from './realisticShaders';

// ============================================================================
// LOCAL 3D HELPERS
// ============================================================================

/** Realistic mounted incandescent lamp whose filament glow & point light scale with dissipated power */
function createBulbAssembly(
  position: [number, number, number],
  withShade: boolean,
  brushedMetalTex?: THREE.CanvasTexture
): {
  group: THREE.Group;
  setPower: (watts: number, maxWatts?: number) => void;
  leftPost: [number, number, number];
  rightPost: [number, number, number];
} {
  const group = new THREE.Group();
  group.position.set(...position);

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 0.12, 0.7),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.2 })
  );
  base.position.y = 0.06;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  const postMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    map: brushedMetalTex,
    metalness: 0.88,
    roughness: 0.18,
  });
  [-0.4, 0.4].forEach((x) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.26, 12), postMat);
    post.position.set(x, 0.2, 0);
    post.castShadow = true;
    group.add(post);
  });

  const socket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.21, 0.26, 18),
    new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      map: brushedMetalTex,
      metalness: 0.84,
      roughness: 0.24,
    })
  );
  socket.position.y = 0.25;
  socket.castShadow = true;
  socket.receiveShadow = true;
  group.add(socket);

  const filamentMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.4,
    roughness: 0.2,
  });
  const filament = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.018, 10, 20, Math.PI), filamentMat);
  filament.position.set(0, 0.56, 0);
  group.add(filament);

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xfffbeb,
    emissive: 0xfde047,
    emissiveIntensity: 0.15,
    transparent: true,
    opacity: 0.52,
    roughness: 0.1,
    metalness: 0.05,
    clearcoat: 1.0,
  });
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.27, 24, 24), glassMat);
  globe.position.y = 0.6;
  group.add(globe);

  const light = new THREE.PointLight(0xfde047, 0.6, 4.5, 1.8);
  light.position.set(0, 0.65, 0);
  group.add(light);

  if (withShade) {
    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.46, 0.34, 24, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        roughness: 0.4,
        metalness: 0.45,
        side: THREE.DoubleSide,
      })
    );
    shade.position.set(0, 0.86, 0);
    group.add(shade);
  }

  const setPower = (watts: number, maxWatts = 2.0) => {
    const frac = THREE.MathUtils.clamp(watts / Math.max(maxWatts, 0.05), 0, 1.4);
    filamentMat.emissiveIntensity = 0.2 + frac * 3.8;
    glassMat.emissiveIntensity = 0.06 + frac * 1.15;
    glassMat.opacity = 0.36 + Math.min(0.45, frac * 0.32);
    light.intensity = 0.2 + frac * 2.8;
  };

  return {
    group,
    setPower,
    leftPost: [position[0] - 0.4, position[1] + 0.28, position[2]],
    rightPost: [position[0] + 0.4, position[1] + 0.28, position[2]],
  };
}

/** Realistic benchtop GBF (Générateur Basse Fréquence) with live LCD & rotary dials */
function createGBF(
  position: [number, number, number],
  brushedMetalTex?: THREE.CanvasTexture
): {
  group: THREE.Group;
  setSignal: (umax: number, freq: number) => void;
  outPos: [number, number, number];
  outNeg: [number, number, number];
  disposeTextures: () => void;
} {
  const group = new THREE.Group();
  group.position.set(...position);

  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 1.18, 1.2),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: brushedMetalTex,
      roughness: 0.36,
      metalness: 0.65,
    })
  );
  chassis.position.y = 0.59;
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  group.add(chassis);

  const front = new THREE.Mesh(
    new THREE.BoxGeometry(1.78, 1.04, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.25 })
  );
  front.position.set(0, 0.59, 0.6);
  group.add(front);

  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 140;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.48), new THREE.MeshBasicMaterial({ map: tex }));
  lcd.position.set(-0.24, 0.78, 0.635);
  group.add(lcd);

  const makeKnob = (x: number, y: number, color: number) => {
    const k = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.15, 0.14, 20),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
    );
    k.rotation.x = Math.PI / 2;
    k.position.set(x, y, 0.66);
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.03, 0.1, 0.025),
      new THREE.MeshBasicMaterial({ color })
    );
    bar.position.set(0, 0.04, 0.075);
    k.add(bar);
    group.add(k);
    return k;
  };

  const freqKnob = makeKnob(0.58, 0.85, 0x38bdf8);
  const ampKnob = makeKnob(0.58, 0.48, 0xfacc15);

  const postGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.16, 14);
  const redPost = new THREE.Mesh(
    postGeo,
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
  );
  redPost.rotation.x = Math.PI / 2;
  redPost.position.set(-0.48, 0.28, 0.66);

  const blackPost = new THREE.Mesh(
    postGeo,
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.4 })
  );
  blackPost.rotation.x = Math.PI / 2;
  blackPost.position.set(0.02, 0.28, 0.66);

  const led = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 1.4 })
  );
  led.position.set(-0.75, 0.28, 0.635);
  group.add(redPost, blackPost, led);

  let lastKey = '';
  const setSignal = (umax: number, freq: number) => {
    freqKnob.rotation.y = ((freq - 10) / 90) * Math.PI * 1.5;
    ampKnob.rotation.y = ((umax - 2) / 18) * Math.PI * 1.5;
    const key = `${umax.toFixed(1)}_${freq.toFixed(0)}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = '#031522';
    ctx.fillRect(0, 0, 320, 140);
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 316, 136);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 18px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('GBF  ~ SINUS', 14, 28);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 34px JetBrains Mono, monospace';
    ctx.fillText(`f = ${freq.toFixed(0)} Hz`, 14, 74);

    ctx.fillStyle = '#facc15';
    ctx.font = 'bold 28px JetBrains Mono, monospace';
    ctx.fillText(`Umax = ${umax.toFixed(1)} V`, 14, 116);
    tex.needsUpdate = true;
  };
  setSignal(10, 50);

  return {
    group,
    setSignal,
    outPos: [position[0] - 0.48, position[1] + 0.28, position[2] + 0.72],
    outNeg: [position[0] + 0.02, position[1] + 0.28, position[2] + 0.72],
    disposeTextures: () => tex.dispose(),
  };
}

// ============================================================================
// MAIN SCENE FACTORY
// ============================================================================

export function createCompleteCScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';

  // --------------------------------------------------------------------------
  // 1. KIRCHHOFF-NODES — Loi des nœuds (1AC)
  // --------------------------------------------------------------------------
  if (labId === 'kirchhoff-nodes') {
    const disposableTextures: THREE.Texture[] = [];
    const disposableShaders: THREE.ShaderMaterial[] = [];

    scene.add(createLabTable(9.4, 5.2));
    const woodTex = createLabWoodTexture('#443020', '#2b1c12');
    const metalTex = createBrushedMetalTexture('#cbd5e1');
    disposableTextures.push(woodTex, metalTex);

    const woodTop = new THREE.Mesh(
      new THREE.BoxGeometry(9.16, 0.015, 4.96),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.56, metalness: 0.06 })
    );
    woodTop.position.set(0, 0.164, 0);
    woodTop.receiveShadow = true;
    scene.add(woodTop);

    const gen = createRealisticGenerator([-3.15, 0.16, 0.2]);
    scene.add(gen.group);
    const genShadow = createSoftContactShadow(1.35, 0.44);
    genShadow.position.set(-3.15, 0.174, 0.2);
    scene.add(genShadow);

    const ammeter = createMultimeter([-1.55, 0.16, 1.45], 'AMPÈREMÈTRE I');
    scene.add(ammeter.group);
    const amShadow = createSoftContactShadow(0.72, 0.38);
    amShadow.position.set(-1.55, 0.174, 1.45);
    scene.add(amShadow);

    // Metallic junction nodes A & B
    const makeNodePost = (pos: [number, number, number], title: string) => {
      const g = new THREE.Group();
      g.position.set(...pos);
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.26, 0.14, 18),
        new THREE.MeshStandardMaterial({
          color: 0x334155,
          map: metalTex,
          roughness: 0.4,
          metalness: 0.6,
        })
      );
      pad.position.y = 0.07;
      pad.castShadow = true;
      pad.receiveShadow = true;
      const nut = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.22, 12),
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          map: metalTex,
          metalness: 0.88,
          roughness: 0.2,
        })
      );
      nut.position.y = 0.2;
      nut.castShadow = true;
      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 14, 14),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.65 })
      );
      cap.position.y = 0.34;
      const lbl = createTextSprite(title, '#facc15');
      lbl.scale.set(1.1, 0.28, 1);
      lbl.position.set(0, 0.7, 0);
      const nShadow = createSoftContactShadow(0.36, 0.36);
      nShadow.position.set(0, 0.014, 0);
      g.add(pad, nut, cap, lbl, nShadow);
      scene.add(g);
    };

    const nodeAPos: [number, number, number] = [-0.65, 0.16, 0.2];
    const nodeBPos: [number, number, number] = [3.35, 0.16, 0.2];
    makeNodePost(nodeAPos, 'Nœud A');
    makeNodePost(nodeBPos, 'Nœud B');

    // Branch 1 (front, z = 1.25)
    const res1 = createRealisticResistor([0.65, 0.16, 1.25]);
    const bulb1 = createBulbAssembly([2.25, 0.16, 1.25], isReal, metalTex);
    scene.add(res1.group, bulb1.group);

    // Branch 2 (back, z = -0.85)
    const res2 = createRealisticResistor([0.65, 0.16, -0.85]);
    const bulb2 = createBulbAssembly([2.25, 0.16, -0.85], isReal, metalTex);
    scene.add(res2.group, bulb2.group);

    // Contact shadows under resistors & bulbs
    [
      [0.65, 1.25, 0.95],
      [2.25, 1.25, 0.72],
      [0.65, -0.85, 0.95],
      [2.25, -0.85, 0.72],
    ].forEach(([sx, sz, sr]) => {
      const sh = createSoftContactShadow(sr, 0.36);
      sh.position.set(sx, 0.174, sz);
      scene.add(sh);
    });

    const aTop: [number, number, number] = [nodeAPos[0], 0.44, nodeAPos[2]];
    const bTop: [number, number, number] = [nodeBPos[0], 0.44, nodeBPos[2]];

    // Wires: Main positive path (Gen+ -> Ammeter -> Node A)
    const mainPosPts: [number, number, number][] = [
      gen.posTerminal,
      [-3.5, 0.42, 1.9],
      [-1.77, 0.42, 1.9],
      [-1.33, 0.42, 1.9],
      [-0.65, 0.44, 1.45],
      aTop,
    ];
    scene.add(createWire(mainPosPts, 0xef4444));

    // Branch 1 wires (Node A -> R1 -> Bulb 1 -> Node B)
    const b1Pts: [number, number, number][] = [
      aTop,
      [-0.35, 0.44, 1.25],
      [-0.07, 0.44, 1.25],
    ];
    const b1MidPts: [number, number, number][] = [
      [1.37, 0.44, 1.25],
      bulb1.leftPost,
    ];
    const b1EndPts: [number, number, number][] = [
      bulb1.rightPost,
      [3.05, 0.44, 1.25],
      bTop,
    ];
    scene.add(
      createWire(b1Pts, 0x38bdf8),
      createWire(b1MidPts, 0x38bdf8),
      createWire(b1EndPts, 0x38bdf8)
    );

    // Branch 2 wires (Node A -> R2 -> Bulb 2 -> Node B)
    const b2Pts: [number, number, number][] = [
      aTop,
      [-0.35, 0.44, -0.85],
      [-0.07, 0.44, -0.85],
    ];
    const b2MidPts: [number, number, number][] = [
      [1.37, 0.44, -0.85],
      bulb2.leftPost,
    ];
    const b2EndPts: [number, number, number][] = [
      bulb2.rightPost,
      [3.05, 0.44, -0.85],
      bTop,
    ];
    scene.add(
      createWire(b2Pts, 0x34d399),
      createWire(b2MidPts, 0x34d399),
      createWire(b2EndPts, 0x34d399)
    );

    // Main return wire (Node B -> back edge -> Gen-)
    const returnPts: [number, number, number][] = [
      bTop,
      [3.75, 0.44, 0.2],
      [3.75, 0.44, -1.95],
      [-2.4, 0.44, -1.95],
      [-3.0, 0.44, -0.55],
      gen.negTerminal,
    ];
    scene.add(createWire(returnPts, 0x1e293b));

    // Current arrow curves splitting at Node A & recombining at Node B
    const mainInCurve = new THREE.CatmullRomCurve3(
      mainPosPts.map(([x, y, z]) => new THREE.Vector3(x, y + 0.06, z))
    );
    const mainOutCurve = new THREE.CatmullRomCurve3(
      returnPts.map(([x, y, z]) => new THREE.Vector3(x, y + 0.06, z))
    );
    const branch1Curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(aTop[0], 0.56, aTop[2]),
      new THREE.Vector3(-0.2, 0.56, 1.25),
      new THREE.Vector3(0.65, 0.72, 1.25),
      new THREE.Vector3(2.25, 0.56, 1.25),
      new THREE.Vector3(3.05, 0.56, 1.25),
      new THREE.Vector3(bTop[0], 0.56, bTop[2]),
    ]);
    const branch2Curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(aTop[0], 0.56, aTop[2]),
      new THREE.Vector3(-0.2, 0.56, -0.85),
      new THREE.Vector3(0.65, 0.72, -0.85),
      new THREE.Vector3(2.25, 0.56, -0.85),
      new THREE.Vector3(3.05, 0.56, -0.85),
      new THREE.Vector3(bTop[0], 0.56, bTop[2]),
    ]);

    const mainInArrows = createCurrentArrows(mainInCurve, 6, 0xfacc15);
    const mainOutArrows = createCurrentArrows(mainOutCurve, 8, 0xfacc15);
    const b1Arrows = createCurrentArrows(branch1Curve, 6, 0x38bdf8);
    const b2Arrows = createCurrentArrows(branch2Curve, 6, 0x34d399);
    scene.add(mainInArrows.group, mainOutArrows.group, b1Arrows.group, b2Arrows.group);

    // Volumetric glowing current-flow halo beams along main & branch paths
    const mainGlowMat = createGlowingBeamMaterial(0xfacc15, 0.55);
    const b1GlowMat = createGlowingBeamMaterial(0x38bdf8, 0.55);
    const b2GlowMat = createGlowingBeamMaterial(0x34d399, 0.55);
    disposableShaders.push(mainGlowMat, b1GlowMat, b2GlowMat);
    const mainGlowTube = new THREE.Mesh(new THREE.TubeGeometry(mainInCurve, 36, 0.052, 10, false), mainGlowMat);
    const b1GlowTube = new THREE.Mesh(new THREE.TubeGeometry(branch1Curve, 36, 0.048, 10, false), b1GlowMat);
    const b2GlowTube = new THREE.Mesh(new THREE.TubeGeometry(branch2Curve, 36, 0.048, 10, false), b2GlowMat);
    scene.add(mainGlowTube, b1GlowTube, b2GlowTube);

    // Live floating labels
    const lblI = createDynamicLabel('I = 150.0 mA', '#facc15');
    lblI.sprite.position.set(-1.55, 1.28, 1.45);
    const lblI1 = createDynamicLabel('I₁ = 100.0 mA', '#38bdf8');
    lblI1.sprite.position.set(1.45, 1.55, 1.25);
    const lblI2 = createDynamicLabel('I₂ = 50.0 mA', '#34d399');
    lblI2.sprite.position.set(1.45, 1.55, -0.85);
    const lblNode = createDynamicLabel('I = I₁ + I₂', '#e2e8f0');
    lblNode.sprite.scale.set(2.05, 0.38, 1);
    lblNode.sprite.position.set(1.35, 2.35, 0.2);
    scene.add(lblI.sprite, lblI1.sprite, lblI2.sprite, lblNode.sprite);

    let phaseMain = 0;
    let phaseB1 = 0;
    let phaseB2 = 0;

    return {
      scene,
      cameraPos: [0.4, 5.2, 6.8] as [number, number, number],
      targetPos: [0.2, 0.6, 0.2] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const U = Math.max(0, Number.isFinite(params.U) ? params.U : 6);
        const R1 = Math.max(1, Number.isFinite(params.R1) ? params.R1 : 60);
        const R2 = Math.max(1, Number.isFinite(params.R2) ? params.R2 : 120);

        const I1 = U / R1;
        const I2 = U / R2;
        const I = I1 + I2;
        const I1mA = I1 * 1000;
        const I2mA = I2 * 1000;
        const ImA = I * 1000;

        gen.setVoltage(U);
        res1.setResistance(R1);
        res2.setResistance(R2);
        bulb1.setPower(U * I1, 1.8);
        bulb2.setPower(U * I2, 1.8);
        ammeter.setReading(`${ImA.toFixed(0)} mA`, '#facc15');

        if (playing) {
          phaseMain = (phaseMain + dt * Math.min(2.2, 0.2 + I * 1.6)) % 1;
          phaseB1 = (phaseB1 + dt * Math.min(2.2, 0.15 + I1 * 1.8)) % 1;
          phaseB2 = (phaseB2 + dt * Math.min(2.2, 0.15 + I2 * 1.8)) % 1;
        }

        const hasCurr = I > 1e-4;
        mainInArrows.update(phaseMain, hasCurr);
        mainOutArrows.update(phaseMain, hasCurr);
        b1Arrows.update(phaseB1, I1 > 1e-4);
        b2Arrows.update(phaseB2, I2 > 1e-4);

        // Update glowing current halo beams proportionally to branch currents
        mainGlowMat.uniforms.uTime.value = elapsed;
        b1GlowMat.uniforms.uTime.value = elapsed;
        b2GlowMat.uniforms.uTime.value = elapsed;
        mainGlowMat.uniforms.uOpacity.value = hasCurr ? THREE.MathUtils.clamp(0.18 + I * 1.8, 0.15, 0.78) : 0;
        b1GlowMat.uniforms.uOpacity.value = I1 > 1e-4 ? THREE.MathUtils.clamp(0.14 + I1 * 2.1, 0.12, 0.75) : 0;
        b2GlowMat.uniforms.uOpacity.value = I2 > 1e-4 ? THREE.MathUtils.clamp(0.14 + I2 * 2.1, 0.12, 0.75) : 0;

        lblI.setText(`I = ${ImA.toFixed(1)} mA`, '#facc15');
        lblI1.setText(`I₁ = ${I1mA.toFixed(1)} mA (${R1} Ω)`, '#38bdf8');
        lblI2.setText(`I₂ = ${I2mA.toFixed(1)} mA (${R2} Ω)`, '#34d399');
        const balanced = Math.abs(I1mA - I2mA) < 0.5;
        lblNode.setText(
          `I = ${I1mA.toFixed(0)} + ${I2mA.toFixed(0)} = ${ImA.toFixed(0)} mA`,
          balanced ? '#34d399' : '#facc15'
        );
      },
      dispose: () => {
        disposableTextures.forEach((t) => t.dispose());
        disposableShaders.forEach((s) => s.dispose());
        disposeScene(scene);
      },
    };
  }

  // --------------------------------------------------------------------------
  // 2. AC-SINUSOIDAL — Courant alternatif sinusoïdal (2AC)
  // --------------------------------------------------------------------------
  if (labId === 'ac-sinusoidal') {
    const disposableTextures: THREE.Texture[] = [];
    const disposableShaders: THREE.ShaderMaterial[] = [];

    scene.add(createLabTable(9.2, 4.8));
    const woodTex = createLabWoodTexture('#443020', '#2b1c12');
    const metalTex = createBrushedMetalTexture('#cbd5e1');
    disposableTextures.push(woodTex, metalTex);

    const woodTop = new THREE.Mesh(
      new THREE.BoxGeometry(8.96, 0.015, 4.56),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.56, metalness: 0.06 })
    );
    woodTop.position.set(0, 0.164, 0);
    woodTop.receiveShadow = true;
    scene.add(woodTop);

    const gbf = createGBF([-2.85, 0.16, 0.15], metalTex);
    scene.add(gbf.group);
    const gbfShadow = createSoftContactShadow(1.3, 0.44);
    gbfShadow.position.set(-2.85, 0.174, 0.15);
    scene.add(gbfShadow);

    const osc = createOscilloscope([0.35, 0.16, -0.35]);
    osc.group.scale.setScalar(1.22);
    scene.add(osc.group);
    const oscShadow = createSoftContactShadow(1.55, 0.46);
    oscShadow.position.set(0.35, 0.174, -0.35);
    scene.add(oscShadow);

    const voltmeter = createMultimeter([3.1, 0.16, 0.65], 'VOLTMÈTRE AC');
    scene.add(voltmeter.group);
    const vmShadow = createSoftContactShadow(0.75, 0.38);
    vmShadow.position.set(3.1, 0.174, 0.65);
    scene.add(vmShadow);

    // Coaxial/banana cables connecting GBF -> Oscilloscope and GBF -> Voltmeter
    const redOscPts: [number, number, number][] = [
      gbf.outPos,
      [-2.9, 0.42, 1.35],
      [-0.85, 0.42, 1.35],
      [-0.2, 0.62, 0.38],
    ];
    const blkOscPts: [number, number, number][] = [
      gbf.outNeg,
      [-2.35, 0.36, 1.12],
      [-0.65, 0.36, 1.12],
      [0.2, 0.52, 0.38],
    ];
    const redVmPts: [number, number, number][] = [
      [-0.85, 0.42, 1.35],
      [1.35, 0.42, 1.55],
      [2.88, 0.42, 1.1],
    ];
    const blkVmPts: [number, number, number][] = [
      [-0.65, 0.36, 1.12],
      [1.45, 0.36, 1.28],
      [3.32, 0.42, 1.1],
    ];
    scene.add(
      createWire(redOscPts, 0xef4444),
      createWire(blkOscPts, 0x1e293b),
      createWire(redVmPts, 0xf59e0b),
      createWire(blkVmPts, 0x334155)
    );

    // Alternating current arrows along the main measurement cable
    const acCurve = new THREE.CatmullRomCurve3(
      redOscPts.map(([x, y, z]) => new THREE.Vector3(x, y + 0.06, z))
    );
    const acArrows = createCurrentArrows(acCurve, 6, 0x38bdf8);
    scene.add(acArrows.group);

    // Volumetric glowing AC signal beam along the coaxial measurement cable
    const acCableGlowMat = createGlowingBeamMaterial(0x38bdf8, 0.62);
    disposableShaders.push(acCableGlowMat);
    const acCableGlow = new THREE.Mesh(new THREE.TubeGeometry(acCurve, 40, 0.048, 10, false), acCableGlowMat);
    scene.add(acCableGlow);

    // Live 3D glowing sinusoidal AC waveform ribbon hovering above the oscilloscope
    const waveSegs = 64;
    const waveRibbonGeo = new THREE.PlaneGeometry(3.2, 0.12, waveSegs, 1);
    const waveRibbonMat = createGlowingBeamMaterial(0x38bdf8, 0.88);
    disposableShaders.push(waveRibbonMat);
    const waveRibbon = new THREE.Mesh(waveRibbonGeo, waveRibbonMat);
    waveRibbon.position.set(0.35, 1.98, 0.25);
    scene.add(waveRibbon);

    // Live floating labels
    const lblGbf = createDynamicLabel('GBF : 50 Hz · T = 20.0 ms', '#38bdf8');
    lblGbf.sprite.scale.set(2.15, 0.38, 1);
    lblGbf.sprite.position.set(-2.85, 1.95, 0.15);

    const lblOsc = createDynamicLabel('u(t) = 10·sin(2π·50·t)', '#7dd3fc');
    lblOsc.sprite.scale.set(2.25, 0.38, 1);
    lblOsc.sprite.position.set(0.35, 2.35, -0.35);

    const lblVm = createDynamicLabel('U_eff = 7.07 V', '#34d399');
    lblVm.sprite.position.set(3.1, 1.35, 0.65);

    scene.add(lblGbf.sprite, lblOsc.sprite, lblVm.sprite);

    if (isReal) {
      const badge = createTextSprite('Norme ONEE : 50 Hz / 12 V eff', '#facc15');
      badge.scale.set(2.35, 0.38, 1);
      badge.position.set(0.35, 2.9, -0.35);
      scene.add(badge);
    }

    let phase = 0;

    return {
      scene,
      cameraPos: [0.3, 3.6, 6.4] as [number, number, number],
      targetPos: [0.15, 0.95, 0.1] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const Umax = Math.max(0.5, Number.isFinite(params.Umax) ? params.Umax : 10);
        const f = Math.max(1, Number.isFinite(params.f) ? params.f : 50);
        const Tms = 1000 / f;
        const Ueff = Umax / Math.SQRT2;

        gbf.setSignal(Umax, f);
        voltmeter.setReading(`${Ueff.toFixed(2)} V`, '#34d399');

        if (playing) {
          // Visual sweep speed gently scaled by frequency
          phase += dt * (1.2 + (f / 100) * 3.8);
        }

        // Build live sine waveform for oscilloscope screen (0..60 ms window)
        const pts: { x: number; y: number }[] = [];
        const samples = 96;
        for (let i = 0; i <= samples; i++) {
          const tMs = (i / samples) * 60;
          const val = Umax * Math.sin(2 * Math.PI * f * (tMs / 1000) - phase);
          pts.push({ x: tMs, y: val });
        }
        osc.drawWave(pts, -22, 22, `Umax=${Umax.toFixed(0)}V  f=${f.toFixed(0)}Hz  T=${Tms.toFixed(1)}ms`, '#38bdf8');

        // Animate volumetric glowing 3D AC waveform ribbon & coaxial cable beam
        acCableGlowMat.uniforms.uTime.value = elapsed;
        waveRibbonMat.uniforms.uTime.value = elapsed;
        const posAttr = waveRibbonGeo.attributes.position as THREE.BufferAttribute;
        const ampVis = Math.min(0.42, (Umax / 20) * 0.42);
        const cycles = 1.5 + (f / 100) * 2.5;
        for (let i = 0; i <= waveSegs; i++) {
          const u = i / waveSegs;
          const yWave = Math.sin(u * Math.PI * 2 * cycles - phase) * ampVis;
          posAttr.setY(i, yWave + 0.045);
          posAttr.setY(i + waveSegs + 1, yWave - 0.045);
        }
        posAttr.needsUpdate = true;
        waveRibbonGeo.computeVertexNormals();

        // Alternating arrow direction
        const sinNow = Math.sin(phase * 1.4);
        const arrowPos = ((phase * 0.25) % 1 + 1) % 1;
        acArrows.update(sinNow >= 0 ? arrowPos : 1 - arrowPos, true, sinNow < 0);

        lblGbf.setText(`f = ${f.toFixed(0)} Hz · T = ${Tms.toFixed(1)} ms`, Math.abs(f - 50) < 0.5 ? '#34d399' : '#38bdf8');
        lblOsc.setText(`U_max = ${Umax.toFixed(1)} V · U_cc = ${(2 * Umax).toFixed(0)} V`, '#7dd3fc');
        lblVm.setText(`U_eff = ${Ueff.toFixed(2)} V`, '#34d399');
      },
      dispose: () => {
        gbf.disposeTextures();
        disposableTextures.forEach((t) => t.dispose());
        disposableShaders.forEach((s) => s.dispose());
        disposeScene(scene);
      },
    };
  }

  // --------------------------------------------------------------------------
  // 3. ELECTRIC-POWER-ENERGY — Puissance, énergie (kWh) & Disjoncteur (3AC)
  // --------------------------------------------------------------------------
  const disposablePowerTextures: THREE.Texture[] = [];
  const disposablePowerShaders: THREE.ShaderMaterial[] = [];

  scene.add(createLabTable(9.4, 4.8));
  const powerWoodTex = createLabWoodTexture('#443020', '#2b1c12');
  const powerMetalTex = createBrushedMetalTexture('#cbd5e1');
  disposablePowerTextures.push(powerWoodTex, powerMetalTex);

  const powerWoodTop = new THREE.Mesh(
    new THREE.BoxGeometry(9.16, 0.015, 4.56),
    new THREE.MeshStandardMaterial({ map: powerWoodTex, roughness: 0.56, metalness: 0.06 })
  );
  powerWoodTop.position.set(0, 0.164, 0);
  powerWoodTop.receiveShadow = true;
  scene.add(powerWoodTop);

  // Vertical domestic distribution wall board
  const wallBoard = new THREE.Mesh(
    new THREE.BoxGeometry(7.8, 3.35, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72, metalness: 0.15 })
  );
  wallBoard.position.set(0, 1.84, -1.35);
  wallBoard.receiveShadow = true;
  wallBoard.castShadow = true;
  scene.add(wallBoard);

  const boardFrame = new THREE.Mesh(
    new THREE.BoxGeometry(7.4, 2.95, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.25 })
  );
  boardFrame.position.set(0, 1.84, -1.21);
  scene.add(boardFrame);

  // ---- LEFT: Electric Energy Meter (Compteur ONEE à disque rotatif + LCD kWh) ----
  const meterGroup = new THREE.Group();
  meterGroup.position.set(-2.15, 1.9, -1.0);
  const meterBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 2.25, 0.55),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: powerMetalTex,
      roughness: 0.36,
      metalness: 0.58,
    })
  );
  meterBox.castShadow = true;
  meterBox.receiveShadow = true;
  meterGroup.add(meterBox);

  // LCD kWh readout on upper face
  const lcdCanvas = document.createElement('canvas');
  lcdCanvas.width = 320;
  lcdCanvas.height = 160;
  const lcdCtx = lcdCanvas.getContext('2d')!;
  const lcdTex = new THREE.CanvasTexture(lcdCanvas);
  disposablePowerTextures.push(lcdTex);
  const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 0.76), new THREE.MeshBasicMaterial({ map: lcdTex }));
  lcdMesh.position.set(0, 0.52, 0.285);
  meterGroup.add(lcdMesh);

  // Recessed rotating disc window on lower half
  const recess = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 0.52, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x020617, roughness: 0.8 })
  );
  recess.position.set(0, -0.35, 0.24);
  meterGroup.add(recess);

  const discGroup = new THREE.Group();
  discGroup.position.set(0, -0.35, 0.25);
  const discMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.56, 0.045, 36),
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      map: powerMetalTex,
      metalness: 0.92,
      roughness: 0.16,
    })
  );
  // Red optical index marker on the rim of the disc so rotation is unmistakably clear
  const discMark = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.055, 0.24),
    new THREE.MeshBasicMaterial({ color: 0xef4444 })
  );
  discMark.position.set(0, 0.005, 0.46);
  const discSpindle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.36, 12),
    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.3 })
  );
  discGroup.add(discMesh, discMark, discSpindle);
  meterGroup.add(discGroup);

  const glassCover = new THREE.Mesh(
    new THREE.PlaneGeometry(1.48, 0.56),
    createGlassMaterial(1.5, 0xdbeafe, 0.24)
  );
  glassCover.position.set(0, -0.35, 0.32);
  meterGroup.add(glassCover);

  scene.add(meterGroup);

  // ---- CENTER: Circuit Breaker (Disjoncteur 3D avec levier animé) ----
  const breakerGroup = new THREE.Group();
  breakerGroup.position.set(0.35, 1.9, -1.0);

  const breakerBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 2.05, 0.55),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45, metalness: 0.15 })
  );
  breakerBody.castShadow = true;
  breakerGroup.add(breakerBody);

  const breakerFace = new THREE.Mesh(
    new THREE.BoxGeometry(1.26, 1.82, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55 })
  );
  breakerFace.position.set(0, 0, 0.26);
  breakerGroup.add(breakerFace);

  // Breaker status indicator LED
  const breakerLedMat = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    emissive: 0x22c55e,
    emissiveIntensity: 1.5,
  });
  const breakerLed = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 16), breakerLedMat);
  breakerLed.position.set(0, 0.58, 0.32);
  breakerGroup.add(breakerLed);

  const alarmLight = new THREE.PointLight(0xef4444, 0, 5.0, 1.8);
  alarmLight.position.set(0, 0.58, 0.65);
  breakerGroup.add(alarmLight);

  // Articulated toggle lever
  const leverPivot = new THREE.Group();
  leverPivot.position.set(0, -0.05, 0.3);
  const leverMat = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    emissive: 0x16a34a,
    emissiveIntensity: 0.35,
    roughness: 0.35,
  });
  const leverArm = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.16, 0.44), leverMat);
  leverArm.position.set(0, 0, 0.22);
  leverPivot.add(leverArm);
  breakerGroup.add(leverPivot);

  const breakerCalLbl = createDynamicLabel('DISJONCTEUR 16 A', '#34d399');
  breakerCalLbl.sprite.scale.set(1.8, 0.36, 1);
  breakerCalLbl.sprite.position.set(0, -1.32, 0.35);
  breakerGroup.add(breakerCalLbl.sprite);

  scene.add(breakerGroup);

  // ---- RIGHT: Domestic Heating Appliance / Load Bank ----
  const loadGroup = new THREE.Group();
  loadGroup.position.set(2.65, 0.16, 0.2);

  const ovenBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 1.25, 1.25),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: powerMetalTex,
      roughness: 0.34,
      metalness: 0.65,
    })
  );
  ovenBody.position.y = 0.625;
  ovenBody.castShadow = true;
  ovenBody.receiveShadow = true;
  loadGroup.add(ovenBody);

  const ovenWindow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.25, 0.72),
    createGlassMaterial(1.5, 0x1e293b, 0.42)
  );
  ovenWindow.position.set(0, 0.56, 0.635);
  loadGroup.add(ovenWindow);

  const coilMat = new THREE.MeshStandardMaterial({
    color: 0x7f1d1d,
    emissive: 0xf97316,
    emissiveIntensity: 0.2,
    roughness: 0.4,
  });
  for (let i = 0; i < 3; i++) {
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.05, 12), coilMat);
    coil.rotation.z = Math.PI / 2;
    coil.position.set(0, 0.34 + i * 0.22, 0.58);
    loadGroup.add(coil);
  }
  const ovenLight = new THREE.PointLight(0xf97316, 0.5, 4.2, 1.8);
  ovenLight.position.set(0, 0.55, 0.95);
  loadGroup.add(ovenLight);

  scene.add(loadGroup);

  const ovenShadow = createSoftContactShadow(1.25, 0.44);
  ovenShadow.position.set(2.65, 0.174, 0.2);
  scene.add(ovenShadow);

  // Clamp Ammeter on the table
  const clampMeter = createMultimeter([0.35, 0.16, 0.95], 'INTENSITÉ I (A)');
  scene.add(clampMeter.group);
  const clampShadow = createSoftContactShadow(0.72, 0.38);
  clampShadow.position.set(0.35, 0.174, 0.95);
  scene.add(clampShadow);

  // Realistic domestic wiring (Phase Red, Neutral Blue, Earth Green-Yellow)
  const phasePts: [number, number, number][] = [
    [-1.22, 1.25, -0.88],
    [-0.75, 1.25, -0.88],
    [-0.38, 1.25, -0.88],
    [1.08, 1.25, -0.88],
    [1.85, 1.25, -0.55],
    [1.85, 0.65, 0.2],
  ];
  const neutralPts: [number, number, number][] = [
    [-1.22, 1.02, -0.88],
    [-0.38, 1.02, -0.88],
    [1.08, 1.02, -0.88],
    [1.98, 1.02, -0.45],
    [1.98, 0.45, 0.2],
  ];
  const earthPts: [number, number, number][] = [
    [0.35, 0.88, -0.88],
    [1.75, 0.25, -0.35],
    [2.1, 0.25, 0.2],
  ];
  scene.add(
    createWire(phasePts, 0xef4444, 0.036),
    createWire(neutralPts, 0x2563eb, 0.036),
    createWire(earthPts, 0x84cc16, 0.026)
  );

  const flowCurve = new THREE.CatmullRomCurve3(
    phasePts.map(([x, y, z]) => new THREE.Vector3(x, y + 0.08, z + 0.05))
  );
  const flowArrows = createCurrentArrows(flowCurve, 8, 0xfacc15);
  scene.add(flowArrows.group);

  // Volumetric glowing power-flow halo along the active phase conductor
  const powerGlowMat = createGlowingBeamMaterial(0xf59e0b, 0.65);
  disposablePowerShaders.push(powerGlowMat);
  const powerGlowTube = new THREE.Mesh(new THREE.TubeGeometry(flowCurve, 44, 0.052, 10, false), powerGlowMat);
  scene.add(powerGlowTube);

  // Live floating labels
  const lblMeter = createDynamicLabel('E = 2.40 kWh · 2.64 DH', '#38bdf8');
  lblMeter.sprite.scale.set(2.25, 0.38, 1);
  lblMeter.sprite.position.set(-2.15, 3.45, -0.9);

  const lblStatus = createDynamicLabel('NORMAL (I ≤ I_max)', '#34d399');
  lblStatus.sprite.scale.set(2.25, 0.4, 1);
  lblStatus.sprite.position.set(0.35, 3.45, -0.9);

  const lblLoad = createDynamicLabel('P = 1200 W · I = 5.45 A', '#fbbf24');
  lblLoad.sprite.scale.set(2.2, 0.38, 1);
  lblLoad.sprite.position.set(2.65, 2.05, 0.2);

  scene.add(lblMeter.sprite, lblStatus.sprite, lblLoad.sprite);

  let lastLcdKey = '';
  const updateMeterLcd = (eKwh: number, costDh: number, powerW: number, tripped: boolean) => {
    const key = `${eKwh.toFixed(2)}_${powerW.toFixed(0)}_${tripped ? 1 : 0}`;
    if (key === lastLcdKey) return;
    lastLcdKey = key;

    lcdCtx.fillStyle = tripped ? '#20060a' : '#061914';
    lcdCtx.fillRect(0, 0, 320, 160);
    lcdCtx.strokeStyle = tripped ? '#ef4444' : '#10b981';
    lcdCtx.lineWidth = 5;
    lcdCtx.strokeRect(3, 3, 314, 154);

    lcdCtx.fillStyle = '#94a3b8';
    lcdCtx.font = 'bold 17px Inter, sans-serif';
    lcdCtx.textAlign = 'left';
    lcdCtx.fillText(isReal ? 'COMPTEUR ONEE 220V ~ 50Hz' : 'COMPTEUR ÉLECTRIQUE 220V', 14, 28);

    lcdCtx.fillStyle = tripped ? '#fb7185' : '#34d399';
    lcdCtx.font = 'bold 42px JetBrains Mono, monospace';
    lcdCtx.fillText(`${eKwh.toFixed(2)} kWh`, 14, 86);

    lcdCtx.fillStyle = '#facc15';
    lcdCtx.font = 'bold 24px JetBrains Mono, monospace';
    lcdCtx.fillText(`${costDh.toFixed(2)} DH  |  ${tripped ? 'COUPÉ' : `${powerW.toFixed(0)} W`}`, 14, 134);
    lcdTex.needsUpdate = true;
  };

  let flowPhase = 0;

  return {
    scene,
    cameraPos: [0.25, 3.25, 6.5] as [number, number, number],
    targetPos: [0.15, 1.55, -0.5] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const P = Math.max(0, Number.isFinite(params.P) ? params.P : 1200);
      const hours = Math.max(0, Number.isFinite(params.hours) ? params.hours : 2);
      const Imax = Math.max(1, Number.isFinite(params.Imax) ? params.Imax : 16);

      const I = P / 220;
      const tripped = I > Imax;
      const eKwh = (P / 1000) * hours;
      const costDh = eKwh * 1.1;

      updateMeterLcd(eKwh, costDh, P, tripped);

      // Animate rotating meter disc (speed proportional to P, halts immediately on trip)
      if (playing && !tripped && P > 0) {
        const omega = 0.6 + (P / 4000) * 11.5;
        discGroup.rotation.y += dt * omega;
        flowPhase = (flowPhase + dt * (0.25 + (I / 20) * 1.4)) % 1;
      }

      // Breaker lever & alarm state
      const targetAngle = tripped ? 0.62 : -0.52;
      leverPivot.rotation.x += (targetAngle - leverPivot.rotation.x) * Math.min(1, dt * 12);

      if (tripped) {
        const blink = Math.sin(elapsed * 10) > 0 ? 1 : 0.25;
        leverMat.color.setHex(0xef4444);
        leverMat.emissive.setHex(0xdc2626);
        leverMat.emissiveIntensity = 0.6 + blink * 0.7;
        breakerLedMat.color.setHex(0xef4444);
        breakerLedMat.emissive.setHex(0xef4444);
        breakerLedMat.emissiveIntensity = 0.6 + blink * 2.2;
        alarmLight.intensity = blink * 3.0;
      } else {
        leverMat.color.setHex(0x22c55e);
        leverMat.emissive.setHex(0x16a34a);
        leverMat.emissiveIntensity = 0.35;
        breakerLedMat.color.setHex(0x22c55e);
        breakerLedMat.emissive.setHex(0x22c55e);
        breakerLedMat.emissiveIntensity = 1.4;
        alarmLight.intensity = 0;
      }

      // Heating appliance glow (turns off when tripped)
      const heatFrac = tripped ? 0 : THREE.MathUtils.clamp(P / 4000, 0, 1);
      coilMat.emissiveIntensity = heatFrac * 2.8;
      ovenLight.intensity = heatFrac * 2.6;

      // Glowing power conductor beam (cuts out immediately on breaker trip)
      powerGlowMat.uniforms.uTime.value = elapsed;
      powerGlowMat.uniforms.uOpacity.value = tripped || P <= 0 ? 0 : 0.18 + heatFrac * 0.68;

      // Current arrows & ammeter
      flowArrows.update(flowPhase, !tripped && P > 0);
      clampMeter.setReading(tripped ? '0.00 A' : `${I.toFixed(2)} A`, tripped ? '#fb7185' : '#4ade80');

      breakerCalLbl.setText(`DISJONCTEUR ${Imax} A`, tripped ? '#fb7185' : '#34d399');
      lblMeter.setText(`E = ${eKwh.toFixed(2)} kWh · ${costDh.toFixed(2)} DH`, '#38bdf8');
      lblStatus.setText(
        tripped ? `DISJONCTÉ ! ${I.toFixed(1)} A > ${Imax} A` : `NORMAL · ${I.toFixed(1)} A / ${Imax} A`,
        tripped ? '#fb7185' : '#34d399'
      );
      lblLoad.setText(`P = ${P.toFixed(0)} W · I = ${I.toFixed(2)} A`, tripped ? '#fb7185' : '#fbbf24');
    },
    dispose: () => {
      disposablePowerTextures.forEach((t) => t.dispose());
      disposablePowerShaders.forEach((s) => s.dispose());
      disposeScene(scene);
    },
  };
}
