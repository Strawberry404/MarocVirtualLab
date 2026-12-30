import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createRealisticGenerator,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createRealisticWaterMaterial,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';

const UP_VEC = new THREE.Vector3(0, 1, 0);

/** Stretch and orient a unit-height cylinder between two 3D points */
function setBeamBetween(mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) {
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

/** Radial glow sprite texture for lamp / pinhole light */
function createGlowSpriteTexture(hexCore: string, hexMid: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, hexCore);
  grad.addColorStop(0.35, hexMid);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

/** Graduated beaker scale texture (0..200 mL) */
function createBeakerScaleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(241, 245, 249, 0.9)';
  ctx.fillStyle = 'rgba(241, 245, 249, 0.95)';
  ctx.font = 'bold 26px Inter, monospace';
  ctx.textBaseline = 'middle';

  const topPad = 56;
  const botPad = 52;
  const usable = 512 - topPad - botPad;

  for (let ml = 0; ml <= 200; ml += 10) {
    const y = 512 - botPad - (ml / 200) * usable;
    const isMajor = ml % 50 === 0;
    const w = isMajor ? 72 : 34;
    ctx.lineWidth = isMajor ? 3.5 : 2;
    ctx.beginPath();
    ctx.moveTo(256 - w / 2, y);
    ctx.lineTo(256 + w / 2, y);
    ctx.stroke();

    if (isMajor && ml > 0) {
      ctx.textAlign = 'left';
      ctx.fillText(`${ml} mL`, 256 + w / 2 + 10, y);
    }
  }

  ctx.textAlign = 'center';
  ctx.font = 'bold 24px Inter, sans-serif';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('250 mL · BORO 3.3', 256, 28);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Live digital LCD screen helper (used for balance and voltmeter) */
function createDigitalLcdTexture(bgColor = '#0f2419', borderColor = '#1e3a2f') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;

  let lastKey = '';

  const update = (mainText: string, subText: string, accent = '#34d399', badge = '') => {
    const key = `${mainText}|${subText}|${accent}|${badge}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, 512, 192);
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, 504, 184);

    if (badge) {
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(20, 18, 120, 38, 8);
      ctx.fill();
      ctx.fillStyle = '#04120c';
      ctx.font = 'bold 24px Inter, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badge, 80, 38);
    }

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 24px Inter, monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(subText, 488, 38);

    ctx.fillStyle = accent;
    ctx.font = 'bold 82px Inter, monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(mainText, 488, 126);

    tex.needsUpdate = true;
  };

  return { tex, update };
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 6 COLLÈGE (1AC–3AC)
// ============================================================================

export function createWave6CollegeScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  // ==========================================================================
  // 1. BALANCE MASS MEASUREMENT — Electronic balance + beaker + water + TARE
  // ==========================================================================
  if (labId === 'balance-mass-measurement') {
    const scene = createBaseLabScene();
    const table = createLabTable(8.6, 4.4);
    scene.add(table);
    const tableY = 0.16;

    const metalTex = createBrushedMetalTexture('#cbd5e1');
    textures.push(metalTex);

    // Contact shadows
    const balShadow = createSoftContactShadow(1.65, 0.45);
    balShadow.position.set(0, tableY + 0.004, 0.1);
    scene.add(balShadow);

    // Electronic balance chassis
    const balanceGroup = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.15 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.3 });
    const steelMat = new THREE.MeshStandardMaterial({
      map: metalTex,
      color: 0xdbeafe,
      roughness: 0.25,
      metalness: 0.82,
    });

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.55, 2.5), bodyMat);
    chassis.position.set(0, tableY + 0.32, 0.1);
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    balanceGroup.add(chassis);

    // Rubber feet
    [
      [-1.15, -0.95],
      [1.15, -0.95],
      [-1.15, 1.15],
      [1.15, 1.15],
    ].forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.06, 16), darkMat);
      foot.position.set(fx, tableY + 0.03, fz);
      balanceGroup.add(foot);
    });

    // Angled front control bezel
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.46, 0.42), darkMat);
    bezel.position.set(0, tableY + 0.28, 1.36);
    bezel.rotation.x = -0.32;
    bezel.castShadow = true;
    balanceGroup.add(bezel);

    // Live LCD screen
    const lcd = createDigitalLcdTexture('#082018', '#14532d');
    textures.push(lcd.tex);
    const lcdMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.52, 0.34),
      new THREE.MeshBasicMaterial({ map: lcd.tex })
    );
    lcdMesh.position.set(-0.28, tableY + 0.33, 1.59);
    lcdMesh.rotation.x = -0.32;
    balanceGroup.add(lcdMesh);

    // TARE button + LED indicator
    const tareBtnMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.2,
      roughness: 0.35,
    });
    const tareBtn = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.18, 0.08), tareBtnMat);
    tareBtn.position.set(0.84, tableY + 0.34, 1.57);
    tareBtn.rotation.x = -0.32;
    tareBtn.castShadow = true;
    balanceGroup.add(tareBtn);

    const tareLedMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0,
    });
    const tareLed = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 14), tareLedMat);
    tareLed.position.set(0.84, tableY + 0.46, 1.52);
    balanceGroup.add(tareLed);

    // Stainless steel weighing pan + stem
    const panStem = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.14, 24), darkMat);
    panStem.position.set(0, tableY + 0.65, -0.05);
    balanceGroup.add(panStem);

    const panYBase = tableY + 0.74;
    const panGroup = new THREE.Group();
    panGroup.position.set(0, panYBase, -0.05);

    const pan = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.0, 0.07, 40), steelMat);
    pan.castShadow = true;
    pan.receiveShadow = true;
    panGroup.add(pan);

    // Borosilicate glass beaker on pan
    const beakerR = 0.64;
    const beakerH = 1.65;
    const glassMat = createGlassMaterial(1.52, 0xdbeafe, 0.24);
    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR, beakerR * 0.96, beakerH, 36, 1, true),
      glassMat
    );
    beakerWall.position.y = beakerH / 2 + 0.04;
    beakerWall.castShadow = true;
    panGroup.add(beakerWall);

    const beakerBottom = new THREE.Mesh(new THREE.CylinderGeometry(beakerR * 0.96, beakerR * 0.96, 0.05, 36), glassMat);
    beakerBottom.position.y = 0.06;
    panGroup.add(beakerBottom);

    const beakerRim = new THREE.Mesh(new THREE.TorusGeometry(beakerR, 0.024, 12, 36), glassMat);
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.y = beakerH + 0.04;
    panGroup.add(beakerRim);

    // Graduation overlay
    const scaleTex = createBeakerScaleTexture();
    textures.push(scaleTex);
    const scaleMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR + 0.008, beakerR * 0.96 + 0.008, beakerH * 0.88, 36, 1, true),
      new THREE.MeshBasicMaterial({ map: scaleTex, transparent: true, depthWrite: false, side: THREE.DoubleSide })
    );
    scaleMesh.position.y = beakerH * 0.48 + 0.04;
    panGroup.add(scaleMesh);

    // Water body + animated surface
    const waterBodyMat = createRealisticWaterMaterial(0x38bdf8, 0.72);
    const waterBody = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR * 0.91, beakerR * 0.89, 1.0, 32),
      waterBodyMat
    );
    waterBody.position.y = 0.09;
    panGroup.add(waterBody);

    const waterSurfMat = createWaterWaveShaderMaterial({
      deepColor: 0x0284c7,
      shallowColor: 0x7dd3fc,
      opacity: 0.84,
      mode: 2,
    });
    const waterSurf = new THREE.Mesh(new THREE.CircleGeometry(beakerR * 0.91, 32), waterSurfMat);
    waterSurf.rotation.x = -Math.PI / 2;
    panGroup.add(waterSurf);

    balanceGroup.add(panGroup);
    scene.add(balanceGroup);

    // Brass 100g reference weight on left side of bench
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 });
    const refWeight = new THREE.Group();
    const rwBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.48, 24), brassMat);
    rwBody.position.y = tableY + 0.24;
    rwBody.castShadow = true;
    const rwKnob = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), brassMat);
    rwKnob.position.y = tableY + 0.56;
    rwKnob.castShadow = true;
    refWeight.add(rwBody, rwKnob);
    refWeight.position.set(-2.45, 0, 0.5);
    scene.add(refWeight);

    // Crisp labels below HUD pill
    const lblReadout = createDynamicLabel('Affichage : 165.0 g', '#38bdf8');
    lblReadout.sprite.scale.set(2.1, 0.4, 1);
    lblReadout.sprite.position.set(0, tableY + 2.95, 0);

    const lblBeaker = createDynamicLabel('Bécher m₁ = 65 g', '#e2e8f0');
    lblBeaker.sprite.scale.set(1.8, 0.36, 1);
    lblBeaker.sprite.position.set(-2.35, tableY + 1.45, 0.2);

    const lblWater = createDynamicLabel('Eau : 100 mL (100.0 g)', '#34d399');
    lblWater.sprite.scale.set(2.0, 0.36, 1);
    lblWater.sprite.position.set(2.35, tableY + 1.85, 0.2);
    scene.add(lblReadout.sprite, lblBeaker.sprite, lblWater.sprite);

    let smoothVol = 100;

    return {
      scene,
      cameraPos: [0.3, 2.8, 6.4] as [number, number, number],
      targetPos: [0, 1.35, 0.1] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const tareOn = Math.round(params.tareOn ?? 0) === 1;
        const targetVol = Math.max(0, Math.min(200, params.liquidVol ?? 100));
        const m1 = Math.max(40, Math.min(100, params.beakerMass ?? 65));

        smoothVol += (targetVol - smoothVol) * Math.min(1, dt * 7);
        const mWater = smoothVol;
        const m2 = m1 + mWater;
        const displayed = tareOn ? mWater : m2;

        // Subtle pan compression under mass
        const depression = Math.min(0.055, (m2 / 300) * 0.05);
        panGroup.position.y = panYBase - depression;

        // Water level inside beaker
        const frac = smoothVol / 200;
        if (frac < 0.008) {
          waterBody.visible = false;
          waterSurf.visible = false;
        } else {
          waterBody.visible = true;
          waterSurf.visible = true;
          const h = Math.max(0.03, frac * (beakerH * 0.8));
          waterBody.scale.set(1, h, 1);
          waterBody.position.y = 0.085 + h / 2;
          waterSurf.position.y = 0.085 + h + 0.004;
        }

        if (playing) {
          waterSurfMat.uniforms.uTime.value = elapsed;
          waterSurfMat.uniforms.uAmplitude.value = 0.008 + Math.abs(targetVol - smoothVol) * 0.0012;
        }

        // TARE LED & button glow
        tareLedMat.emissiveIntensity = tareOn ? 1.8 : 0.0;
        tareBtnMat.emissiveIntensity = tareOn ? 0.65 : 0.12;

        lcd.update(
          `${displayed.toFixed(1)} g`,
          tareOn ? 'NET' : 'BRUT',
          tareOn ? '#34d399' : '#38bdf8',
          tareOn ? 'TARE' : ''
        );

        const inGoal = isReal && tareOn && targetVol >= 145 && targetVol <= 155;
        lblReadout.setText(
          inGoal ? `OK · TARE : ${displayed.toFixed(1)} g` : `Balance : ${displayed.toFixed(1)} g`,
          inGoal ? '#34d399' : tareOn ? '#34d399' : '#38bdf8'
        );
        lblBeaker.setText(`Bécher m₁ = ${m1.toFixed(0)} g`, '#cbd5e1');
        lblWater.setText(`Eau : ${targetVol.toFixed(0)} mL (${targetVol.toFixed(0)} g)`, '#38bdf8');
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. VOLTAGE & VOLTMETER IN PARALLEL — Generator + Switch + Lamp + Voltmeter
  // ==========================================================================
  if (labId === 'voltage-voltmeter') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.2, 4.8);
    scene.add(table);
    const tableY = 0.16;

    // Realistic DC generator on the left
    const gen = createRealisticGenerator([-2.8, tableY, -0.35]);
    scene.add(gen.group);

    // Knife switch in front-left
    const swGroup = new THREE.Group();
    swGroup.position.set(-0.6, tableY, 1.15);
    const swBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.12, 0.56),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
    );
    swBase.position.y = 0.06;
    swBase.castShadow = true;
    swBase.receiveShadow = true;
    swGroup.add(swBase);

    const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 });
    [-0.42, 0.42].forEach((x) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 14), copperMat);
      post.position.set(x, 0.2, 0);
      post.castShadow = true;
      swGroup.add(post);
    });

    const bladePivot = new THREE.Group();
    bladePivot.position.set(-0.42, 0.28, 0);
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.04, 0.08), copperMat);
    blade.position.set(0.42, 0, 0);
    blade.castShadow = true;
    const handle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.26, 12),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 })
    );
    handle.rotation.z = Math.PI / 2;
    handle.position.set(0.95, 0.04, 0);
    bladePivot.add(blade, handle);
    swGroup.add(bladePivot);
    scene.add(swGroup);

    // Incandescent lamp on porcelain socket (center-right)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(1.25, tableY, 0.35);

    const socketBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.62, 0.16, 28),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35 })
    );
    socketBase.position.y = 0.08;
    socketBase.castShadow = true;
    socketBase.receiveShadow = true;
    lampGroup.add(socketBase);

    const brassCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.28, 24), copperMat);
    brassCollar.position.y = 0.28;
    brassCollar.castShadow = true;
    lampGroup.add(brassCollar);

    const bulbMat = new THREE.MeshPhysicalMaterial({
      color: 0xfffbeb,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.2,
      transparent: true,
      opacity: 0.72,
      roughness: 0.1,
      transmission: 0.35,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 24), bulbMat);
    bulb.position.y = 0.78;
    bulb.castShadow = true;
    lampGroup.add(bulb);

    const filamentMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    const filament = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 10, 20, Math.PI), filamentMat);
    filament.position.y = 0.74;
    lampGroup.add(filament);

    const glowTex = createGlowSpriteTexture('rgba(254,240,138,0.95)', 'rgba(245,158,11,0.45)');
    textures.push(glowTex);
    const glowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    glowSprite.position.y = 0.78;
    glowSprite.scale.set(2.2, 2.2, 1);
    lampGroup.add(glowSprite);

    const lampLight = new THREE.PointLight(0xfde047, 1.5, 6);
    lampLight.position.set(0, 0.85, 0.2);
    lampGroup.add(lampLight);
    scene.add(lampGroup);

    // Digital Voltmeter (yellow protective holster + live LCD) mounted in parallel at right
    const vmGroup = new THREE.Group();
    vmGroup.position.set(2.95, tableY, -0.55);
    vmGroup.rotation.y = -0.35;

    const holster = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 2.05, 0.42),
      new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.45, metalness: 0.08 })
    );
    holster.position.y = 1.05;
    holster.castShadow = true;
    holster.receiveShadow = true;
    vmGroup.add(holster);

    const face = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 1.88, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55 })
    );
    face.position.set(0, 1.05, 0.2);
    vmGroup.add(face);

    const vmLcd = createDigitalLcdTexture('#0c1e1c', '#1e293b');
    textures.push(vmLcd.tex);
    const vmScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.18, 0.46),
      new THREE.MeshBasicMaterial({ map: vmLcd.tex })
    );
    vmScreen.position.set(0, 1.62, 0.24);
    vmGroup.add(vmScreen);

    // Rotary selector dial
    const dial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.3, 0.12, 24),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4 })
    );
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0, 0.92, 0.24);
    vmGroup.add(dial);

    // V (red) and COM (black) banana sockets
    const sockV = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.1, 16),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
    );
    sockV.rotation.x = Math.PI / 2;
    sockV.position.set(-0.34, 0.36, 0.24);
    const sockCOM = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.1, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 })
    );
    sockCOM.rotation.x = Math.PI / 2;
    sockCOM.position.set(0.34, 0.36, 0.24);
    vmGroup.add(sockV, sockCOM);
    scene.add(vmGroup);

    // Main loop wires (Generator -> Switch -> Lamp -> Generator)
    scene.add(
      createWire(
        [
          [-2.3, tableY + 0.35, 0.3],
          [-1.6, tableY + 0.12, 1.15],
          [-1.02, tableY + 0.26, 1.15],
        ],
        0xef4444
      ),
      createWire(
        [
          [-0.18, tableY + 0.26, 1.15],
          [0.55, tableY + 0.12, 1.05],
          [0.75, tableY + 0.2, 0.35],
        ],
        0xef4444
      ),
      createWire(
        [
          [1.75, tableY + 0.2, 0.35],
          [0.6, tableY + 0.12, -1.05],
          [-2.8, tableY + 0.35, -1.05],
        ],
        0x3b82f6
      )
    );

    // Parallel voltmeter probes (normal & reversed sets toggled cleanly)
    const normalProbes = new THREE.Group();
    normalProbes.add(
      createWire(
        [
          [0.75, tableY + 0.24, 0.35],
          [1.6, tableY + 0.45, -0.1],
          [2.55, tableY + 0.52, -0.25],
        ],
        0xef4444,
        0.026
      ),
      createWire(
        [
          [1.75, tableY + 0.24, 0.35],
          [2.35, tableY + 0.35, 0.15],
          [3.15, tableY + 0.52, -0.45],
        ],
        0x1e293b,
        0.026
      )
    );
    const reversedProbes = new THREE.Group();
    reversedProbes.add(
      createWire(
        [
          [1.75, tableY + 0.24, 0.35],
          [2.1, tableY + 0.65, -0.05],
          [2.55, tableY + 0.52, -0.25],
        ],
        0xef4444,
        0.026
      ),
      createWire(
        [
          [0.75, tableY + 0.24, 0.35],
          [1.95, tableY + 0.22, 0.45],
          [3.15, tableY + 0.52, -0.45],
        ],
        0x1e293b,
        0.026
      )
    );
    reversedProbes.visible = false;
    scene.add(normalProbes, reversedProbes);

    // Animated current arrows along main circuit
    const arrowCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-2.3, tableY + 0.22, 0.6),
        new THREE.Vector3(-1.0, tableY + 0.22, 1.15),
        new THREE.Vector3(0.4, tableY + 0.22, 0.85),
        new THREE.Vector3(1.25, tableY + 0.22, 0.35),
        new THREE.Vector3(0.8, tableY + 0.22, -0.95),
        new THREE.Vector3(-2.3, tableY + 0.22, -0.95),
      ],
      true
    );
    const currentArrows = createCurrentArrows(arrowCurve, 10, 0xfbbf24);
    scene.add(currentArrows.group);

    // Crisp labels below HUD pill
    const lblVm = createDynamicLabel('Voltmètre : +4.50 V', '#34d399');
    lblVm.sprite.scale.set(2.1, 0.4, 1);
    lblVm.sprite.position.set(2.8, tableY + 2.65, -0.3);

    const lblLamp = createDynamicLabel('Lampe (en dérivation)', '#fbbf24');
    lblLamp.sprite.scale.set(1.9, 0.36, 1);
    lblLamp.sprite.position.set(1.25, tableY + 1.85, 0.4);

    const lblSwitch = createDynamicLabel('Interrupteur K : Fermé', '#38bdf8');
    lblSwitch.sprite.scale.set(1.9, 0.36, 1);
    lblSwitch.sprite.position.set(-0.65, tableY + 1.25, 1.3);
    scene.add(lblVm.sprite, lblLamp.sprite, lblSwitch.sprite);

    let bladeAngle = 0;
    let arrowPhase = 0;

    return {
      scene,
      cameraPos: [0.4, 3.1, 6.8] as [number, number, number],
      targetPos: [0.3, 1.1, 0.1] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const Ubat = Math.max(1.5, Math.min(12, params.batteryV ?? 4.5));
        const closed = Math.round(params.switchClosed ?? 1) === 1;
        const reversed = Math.round(params.polarity ?? 0) === 1;

        gen.setVoltage(Ubat, 'V');

        // Smooth switch blade rotation
        const targetAngle = closed ? 0 : 0.72;
        bladeAngle += (targetAngle - bladeAngle) * Math.min(1, dt * 10);
        bladePivot.rotation.z = bladeAngle;

        normalProbes.visible = !reversed;
        reversedProbes.visible = reversed;

        // Lamp glow & lighting
        const intensity = closed ? Math.min(1, Ubat / 12) : 0;
        bulbMat.emissiveIntensity = 0.05 + intensity * 2.2;
        filamentMat.color.setHex(closed ? 0xfef08a : 0x64748b);
        glowSprite.visible = closed;
        glowSprite.scale.setScalar(0.9 + intensity * 1.9);
        lampLight.intensity = intensity * 3.2;

        // Current arrows
        if (playing && closed) {
          arrowPhase = (arrowPhase + dt * (0.16 + intensity * 0.42)) % 1;
        }
        currentArrows.update(arrowPhase, closed);

        const uSigned = closed ? (reversed ? -Ubat : Ubat) : 0;
        const signStr = uSigned > 0 ? `+${uSigned.toFixed(2)}` : uSigned.toFixed(2);
        vmLcd.update(
          `${signStr} V`,
          reversed ? 'COM→+' : 'V→+',
          !closed ? '#fbbf24' : reversed ? '#fb7185' : '#34d399',
          'DC V'
        );

        const inGoal = isReal && closed && !reversed && Math.abs(Ubat - 6.0) <= 0.5;
        lblVm.setText(
          inGoal ? `OK · U = ${signStr} V` : `Voltmètre : ${signStr} V`,
          !closed ? '#fbbf24' : reversed ? '#fb7185' : '#34d399'
        );
        lblLamp.setText(closed ? `Lampe : ${Ubat.toFixed(1)} V` : 'Lampe : Éteinte (0 V)', closed ? '#fbbf24' : '#94a3b8');
        lblSwitch.setText(closed ? 'Interrupteur K : Fermé' : 'Interrupteur K : Ouvert', closed ? '#34d399' : '#f87171');
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. PINHOLE CAMERA OBSCURA — Optical rail + Candle AB + Cutaway Box + Rays
  // ==========================================================================
  if (labId === 'pinhole-camera-obscura') {
    const scene = createBaseLabScene();
    const table = createLabTable(10.0, 4.4);
    scene.add(table);
    const tableY = 0.16;

    const metalTex = createBrushedMetalTexture('#94a3b8');
    textures.push(metalTex);

    // Optical bench rail
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(8.8, 0.14, 0.42),
      new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.78, roughness: 0.28 })
    );
    rail.position.set(0, tableY + 0.07, 0);
    rail.castShadow = true;
    rail.receiveShadow = true;
    scene.add(rail);

    const axisY = tableY + 1.55;
    const pinholeX = 0.6; // World X of the pinhole O
    const cmToWorld = 0.042; // 100 cm -> 4.2 units

    // Optical axis line
    const axisLine = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 8.6, 8),
      new THREE.MeshBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.55 })
    );
    axisLine.rotation.z = Math.PI / 2;
    axisLine.position.set(0, axisY, 0);
    scene.add(axisLine);

    // Sliding luminous object AB (vertical glowing arrow on stand)
    const objGroup = new THREE.Group();
    const standMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.4 });
    const objBase = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.18, 0.55), standMat);
    objBase.position.y = tableY + 0.2;
    objBase.castShadow = true;
    const objStem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.3, 12), standMat);
    objStem.position.y = tableY + 0.85;
    objGroup.add(objBase, objStem);

    const arrowMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.4,
      roughness: 0.25,
    });
    const objShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.0, 14), arrowMat);
    const objHead = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.22, 16), arrowMat);
    objGroup.add(objShaft, objHead);

    const objLight = new THREE.PointLight(0xfbbf24, 1.4, 5);
    objLight.position.set(0, axisY + 0.35, 0.2);
    objGroup.add(objLight);
    scene.add(objGroup);

    // Camera Obscura cutaway box (front pinhole wall fixed at pinholeX, back screen slides to pinholeX + d')
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.88, metalness: 0.08 });
    const boxGlassWallMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      transparent: true,
      opacity: 0.22,
      roughness: 0.25,
      side: THREE.DoubleSide,
    });

    const boxH = 1.9;
    const boxW = 1.5;

    // Front baffle with pinhole opening (4 surrounding plates leaving tiny center hole)
    const baffleGroup = new THREE.Group();
    baffleGroup.position.set(pinholeX, axisY, 0);
    const holeR = 0.06;
    const topPlate = new THREE.Mesh(new THREE.BoxGeometry(0.06, boxH / 2 - holeR, boxW), boxMat);
    topPlate.position.y = boxH / 4 + holeR / 2;
    const botPlate = new THREE.Mesh(new THREE.BoxGeometry(0.06, boxH / 2 - holeR, boxW), boxMat);
    botPlate.position.y = -(boxH / 4 + holeR / 2);
    const leftPlate = new THREE.Mesh(new THREE.BoxGeometry(0.06, holeR * 2, boxW / 2 - holeR), boxMat);
    leftPlate.position.z = boxW / 4 + holeR / 2;
    const rightPlate = new THREE.Mesh(new THREE.BoxGeometry(0.06, holeR * 2, boxW / 2 - holeR), boxMat);
    rightPlate.position.z = -(boxW / 4 + holeR / 2);
    const pinholeRing = new THREE.Mesh(
      new THREE.TorusGeometry(holeR + 0.015, 0.016, 12, 24),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.7 })
    );
    pinholeRing.rotation.y = Math.PI / 2;
    [topPlate, botPlate, leftPlate, rightPlate].forEach((m) => {
      m.castShadow = true;
      baffleGroup.add(m);
    });
    baffleGroup.add(pinholeRing);

    const baffleSupport = new THREE.Mesh(new THREE.BoxGeometry(0.28, axisY - tableY - boxH / 2 + 0.05, 0.48), standMat);
    baffleSupport.position.y = -(boxH / 2 + (axisY - tableY - boxH / 2) / 2);
    baffleGroup.add(baffleSupport);
    scene.add(baffleGroup);

    // Scalable cutaway box shell (bottom, back wall, semi-transparent top)
    const boxBottom = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.05, boxW), boxMat);
    boxBottom.position.y = axisY - boxH / 2;
    boxBottom.receiveShadow = true;
    const boxBackWall = new THREE.Mesh(new THREE.BoxGeometry(1.0, boxH, 0.05), boxMat);
    boxBackWall.position.set(0, axisY, -boxW / 2);
    const boxTop = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.04, boxW), boxGlassWallMat);
    boxTop.position.y = axisY + boxH / 2;
    scene.add(boxBottom, boxBackWall, boxTop);

    // Sliding translucent screen + inverted image arrow A'B'
    const screenGroup = new THREE.Group();
    const screenPlane = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, boxH - 0.06, boxW - 0.06),
      new THREE.MeshPhysicalMaterial({
        color: 0xe2e8f0,
        transparent: true,
        opacity: 0.42,
        roughness: 0.65,
      })
    );
    screenPlane.position.y = axisY;
    screenPlane.castShadow = true;
    screenGroup.add(screenPlane);

    const imgMat = new THREE.MeshStandardMaterial({
      color: 0xfb923c,
      emissive: 0xf97316,
      emissiveIntensity: 1.35,
      roughness: 0.25,
    });
    const imgShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 1.0, 14), imgMat);
    imgShaft.position.x = -0.04;
    const imgHead = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.2, 16), imgMat);
    imgHead.rotation.z = Math.PI; // Inverted!
    imgHead.position.x = -0.04;
    screenGroup.add(imgShaft, imgHead);
    scene.add(screenGroup);

    // Two extreme luminous rays (B->O->B' gold, A->O->A' cyan)
    const rayTopMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 1, 10),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    const rayBotMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 1, 10),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    scene.add(rayTopMesh, rayBotMesh);

    // Crisp labels below HUD pill
    const lblObj = createDynamicLabel('Objet AB = 12 cm', '#fbbf24');
    lblObj.sprite.scale.set(1.8, 0.36, 1);

    const lblPinhole = createDynamicLabel('Sténopé O', '#38bdf8');
    lblPinhole.sprite.scale.set(1.5, 0.34, 1);
    lblPinhole.sprite.position.set(pinholeX, axisY + 1.25, 0);

    const lblImg = createDynamicLabel("Image A'B' = 4.8 cm (renversée)", '#fb923c');
    lblImg.sprite.scale.set(2.25, 0.38, 1);
    scene.add(lblObj.sprite, lblPinhole.sprite, lblImg.sprite);

    return {
      scene,
      cameraPos: [0.3, 2.75, 6.8] as [number, number, number],
      targetPos: [0.2, 1.5, 0] as [number, number, number],
      update: (_dt: number, _elapsed: number, params: Record<string, number>) => {
        const d = Math.max(20, Math.min(100, params.objDist ?? 50));
        const dPrime = Math.max(10, Math.min(40, params.boxDepth ?? 20));
        const AB = Math.max(5, Math.min(20, params.objHeight ?? 12));

        const objX = pinholeX - d * cmToWorld;
        const scrX = pinholeX + dPrime * cmToWorld;
        const objWorldH = Math.min(1.55, AB * 0.072);
        const imgCm = AB * (dPrime / d);
        const imgWorldH = Math.min(boxH * 0.86, imgCm * 0.072);

        // Position object AB (centered on optical axis from A at bottom to B at top)
        objGroup.position.x = objX;
        const shaftH = Math.max(0.12, objWorldH - 0.22);
        objShaft.scale.set(1, shaftH, 1);
        objShaft.position.y = axisY - objWorldH / 2 + shaftH / 2;
        objHead.position.y = axisY + objWorldH / 2 - 0.11;

        // Resize cutaway box to match d'
        const boxLen = Math.max(0.42, dPrime * cmToWorld);
        boxBottom.scale.set(boxLen, 1, 1);
        boxBottom.position.x = pinholeX + boxLen / 2;
        boxBackWall.scale.set(boxLen, 1, 1);
        boxBackWall.position.x = pinholeX + boxLen / 2;
        boxTop.scale.set(boxLen, 1, 1);
        boxTop.position.x = pinholeX + boxLen / 2;

        // Position screen and inverted image A'B'
        screenGroup.position.x = scrX;
        const imgShaftH = Math.max(0.08, imgWorldH - 0.18);
        imgShaft.scale.set(1, imgShaftH, 1);
        imgShaft.position.y = axisY + imgWorldH / 2 - imgShaftH / 2;
        imgHead.position.y = axisY - imgWorldH / 2 + 0.09;

        // Exact rays passing through pinhole O = (pinholeX, axisY, 0)
        const ptB = new THREE.Vector3(objX, axisY + objWorldH / 2, 0);
        const ptA = new THREE.Vector3(objX, axisY - objWorldH / 2, 0);
        const ptBPrime = new THREE.Vector3(scrX - 0.04, axisY - imgWorldH / 2, 0);
        const ptAPrime = new THREE.Vector3(scrX - 0.04, axisY + imgWorldH / 2, 0);
        setBeamBetween(rayTopMesh, ptB, ptBPrime);
        setBeamBetween(rayBotMesh, ptA, ptAPrime);

        const inGoal = isReal && Math.abs(imgCm - 8.0) <= 0.5;
        lblObj.setText(`Objet AB = ${AB} cm (d=${d} cm)`, '#fbbf24');
        lblObj.sprite.position.set(objX, axisY + 1.25, 0);
        lblImg.setText(
          inGoal ? `OK · |A'B'| = ${imgCm.toFixed(1)} cm` : `|A'B'| = ${imgCm.toFixed(1)} cm (renversée)`,
          inGoal ? '#34d399' : '#fb923c'
        );
        lblImg.sprite.position.set(scrX + 0.25, axisY - 1.22, 0.2);
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. IRON RUST OXIDATION — 4 Test Tubes in Rack with Dynamic Rusting Nails
  // ==========================================================================
  if (labId === 'iron-rust-oxidation') {
    const scene = createBaseLabScene();
    const table = createLabTable(8.8, 4.4);
    scene.add(table);
    const tableY = 0.16;

    // Wooden test-tube rack
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.72, metalness: 0.05 });
    const rackBase = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.16, 1.3), woodMat);
    rackBase.position.set(0, tableY + 0.08, 0);
    rackBase.castShadow = true;
    rackBase.receiveShadow = true;
    scene.add(rackBase);

    const rackTop = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.12, 1.15), woodMat);
    rackTop.position.set(0, tableY + 1.35, 0);
    rackTop.castShadow = true;
    scene.add(rackTop);

    [-2.95, 2.95].forEach((x) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.28, 0.95), woodMat);
      post.position.set(x, tableY + 0.72, 0);
      post.castShadow = true;
      scene.add(post);
    });

    const tubeXs = [-2.1, -0.7, 0.7, 2.1];
    const glassMat = createGlassMaterial(1.52, 0xdbeafe, 0.24);
    const cleanIronColor = new THREE.Color(0xcbd5e1);
    const rustColor = new THREE.Color(0x9a3412);
    const deepRustColor = new THREE.Color(0x7c2d12);

    const nailMats: THREE.MeshStandardMaterial[] = [];
    const rustFlakes: THREE.Group[] = [];
    const rings: THREE.Mesh[] = [];
    const sedimentMats: THREE.MeshStandardMaterial[] = [];

    const tubeNames = ['1. Air sec', '2. Eau bouillie', '3. Air humide', '4. Eau salée'];

    tubeXs.forEach((tx, idx) => {
      const tGroup = new THREE.Group();
      tGroup.position.set(tx, tableY + 0.18, 0);

      // Highlight ring on rack base
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.035, 12, 28),
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x38bdf8,
          emissiveIntensity: 0.8,
        })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.02;
      tGroup.add(ring);
      rings.push(ring);

      // Test tube glass wall + rounded bottom
      const tubeWall = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.5, 28, 1, true), glassMat);
      tubeWall.position.y = 1.48;
      tubeWall.castShadow = true;
      const tubeBot = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
        glassMat
      );
      tubeBot.position.y = 0.24;
      const tubeRim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.022, 10, 28), glassMat);
      tubeRim.rotation.x = Math.PI / 2;
      tubeRim.position.y = 2.73;
      tGroup.add(tubeWall, tubeBot, tubeRim);

      // Environment-specific contents
      if (idx === 0) {
        // Dry air: CaCl2 white pellets + rubber stopper
        const pelletMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 });
        for (let p = 0; p < 10; p++) {
          const pel = new THREE.Mesh(new THREE.DodecahedronGeometry(0.065), pelletMat);
          const a = (p / 10) * Math.PI * 2;
          pel.position.set(Math.cos(a) * 0.14, 0.16 + (p % 2) * 0.08, Math.sin(a) * 0.14);
          tGroup.add(pel);
        }
        const stopper = new THREE.Mesh(
          new THREE.CylinderGeometry(0.34, 0.28, 0.32, 20),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 })
        );
        stopper.position.y = 2.78;
        tGroup.add(stopper);
      } else if (idx === 1) {
        // Boiled water + golden oil layer on top
        const water = new THREE.Mesh(
          new THREE.CylinderGeometry(0.29, 0.29, 1.35, 24),
          createLiquidMaterial(0x7dd3fc, 0.5)
        );
        water.position.y = 0.9;
        const oil = new THREE.Mesh(
          new THREE.CylinderGeometry(0.29, 0.29, 0.24, 24),
          createLiquidMaterial(0xfacc15, 0.78)
        );
        oil.position.y = 1.69;
        tGroup.add(water, oil);
      } else if (idx === 2) {
        // Humid air (half water + open air)
        const water = new THREE.Mesh(
          new THREE.CylinderGeometry(0.29, 0.29, 1.05, 24),
          createLiquidMaterial(0x38bdf8, 0.52)
        );
        water.position.y = 0.75;
        tGroup.add(water);
      } else {
        // Saltwater (teal-tinted water + open air)
        const saltWater = new THREE.Mesh(
          new THREE.CylinderGeometry(0.29, 0.29, 1.05, 24),
          createLiquidMaterial(0x22d3ee, 0.58)
        );
        saltWater.position.y = 0.75;
        tGroup.add(saltWater);
      }

      // Iron nail tilted inside tube
      const nailMat = new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        metalness: 0.85,
        roughness: 0.22,
      });
      nailMats.push(nailMat);

      const nailGroup = new THREE.Group();
      nailGroup.position.set(0, 0.95, 0);
      nailGroup.rotation.z = -0.14;
      const nailShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 1.5, 16), nailMat);
      nailShaft.castShadow = true;
      const nailHead = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.06, 16), nailMat);
      nailHead.position.y = 0.76;
      const nailTip = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.18, 14), nailMat);
      nailTip.rotation.z = Math.PI;
      nailTip.position.y = -0.84;
      nailGroup.add(nailShaft, nailHead, nailTip);

      // Porous rust flake clusters on the nail
      const flakes = new THREE.Group();
      const flakeMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.95, metalness: 0.05 });
      for (let f = 0; f < 14; f++) {
        const fl = new THREE.Mesh(new THREE.DodecahedronGeometry(0.055), flakeMat);
        const angle = f * 1.9;
        fl.position.set(Math.cos(angle) * 0.055, -0.55 + (f / 14) * 1.15, Math.sin(angle) * 0.055);
        flakes.add(fl);
      }
      flakes.visible = false;
      nailGroup.add(flakes);
      rustFlakes.push(flakes);
      tGroup.add(nailGroup);

      // Bottom rust sediment disc
      const sedMat = new THREE.MeshStandardMaterial({
        color: 0x9a3412,
        transparent: true,
        opacity: 0,
        roughness: 0.95,
      });
      sedimentMats.push(sedMat);
      const sed = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.12, 18), sedMat);
      sed.position.y = 0.18;
      tGroup.add(sed);

      // Tube label
      const lbl = createDynamicLabel(tubeNames[idx], '#e2e8f0');
      lbl.sprite.scale.set(1.35, 0.3, 1);
      lbl.sprite.position.set(0, 3.08, 0);
      tGroup.add(lbl.sprite);

      scene.add(tGroup);
    });

    // Top status label below HUD pill
    const lblStatus = createDynamicLabel('Air humide · 10 jours · 42% rouille', '#f59e0b');
    lblStatus.sprite.scale.set(2.4, 0.4, 1);
    lblStatus.sprite.position.set(0, tableY + 3.55, 0);
    scene.add(lblStatus.sprite);

    const RATES = [0, 0, 0.055, 0.135];

    return {
      scene,
      cameraPos: [0, 2.7, 7.6] as [number, number, number],
      targetPos: [0, 1.65, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const envIdx = Math.round(params.environment ?? 2);
        const days = Math.max(0, Math.min(30, params.days ?? 10));

        RATES.forEach((k, idx) => {
          const frac = k === 0 ? 0 : 1 - Math.exp(-k * days);
          const nm = nailMats[idx];
          nm.color.copy(cleanIronColor).lerp(idx === 3 ? deepRustColor : rustColor, Math.min(1, frac * 1.1));
          nm.metalness = 0.85 * (1 - frac * 0.88);
          nm.roughness = 0.22 + frac * 0.72;

          const flakes = rustFlakes[idx];
          flakes.visible = frac > 0.05;
          flakes.scale.setScalar(0.4 + frac * 0.95);

          sedimentMats[idx].opacity = frac * 0.85;

          const active = idx === envIdx;
          rings[idx].visible = active;
          if (active) {
            const pulse = 1 + Math.sin(elapsed * 4) * 0.06;
            rings[idx].scale.set(pulse, pulse, 1);
          }
        });

        const selRate = RATES[envIdx] ?? 0.055;
        const selPct = selRate === 0 ? 0 : 100 * (1 - Math.exp(-selRate * days));
        const inGoal = isReal && (envIdx === 0 || envIdx === 1) && days >= 15;
        lblStatus.setText(
          inGoal
            ? `OK · 0.0% rouille (${tubeNames[envIdx]})`
            : `${tubeNames[envIdx]} · ${days} j · ${selPct.toFixed(0)}% rouille`,
          selPct === 0 ? '#34d399' : selPct > 60 ? '#fb7185' : '#fbbf24'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 5. MOTION RELATIVITY FRAME — Train + Passenger + Station Platform (3AC)
  // ==========================================================================
  const scene = createBaseLabScene();
  const tableY = 0;

  const metalTex = createBrushedMetalTexture('#cbd5e1');
  textures.push(metalTex);

  // World/Platform group (moves backward when Frame === 1 Train!)
  const worldGroup = new THREE.Group();

  // Gravel ballast bed
  const ballast = new THREE.Mesh(
    new THREE.BoxGeometry(28, 0.14, 2.2),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.95 })
  );
  ballast.position.set(0, tableY + 0.07, 0.55);
  ballast.receiveShadow = true;
  worldGroup.add(ballast);

  // Steel rails
  const railMat = new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.85, roughness: 0.25 });
  [-0.05, 1.15].forEach((rz) => {
    const railMesh = new THREE.Mesh(new THREE.BoxGeometry(28, 0.09, 0.08), railMat);
    railMesh.position.set(0, tableY + 0.18, rz);
    railMesh.castShadow = true;
    worldGroup.add(railMesh);
  });

  // Repeating sleepers
  const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x573b26, roughness: 0.85 });
  const sleepers: THREE.Mesh[] = [];
  for (let i = -14; i <= 14; i++) {
    const sl = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 1.65), sleeperMat);
    sl.position.set(i * 0.95, tableY + 0.14, 0.55);
    sl.receiveShadow = true;
    worldGroup.add(sl);
    sleepers.push(sl);
  }

  // Station platform behind tracks
  const platformGroup = new THREE.Group();
  const platform = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.52, 2.3),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.8 })
  );
  platform.position.set(0, tableY + 0.26, -1.65);
  platform.receiveShadow = true;
  platform.castShadow = true;
  platformGroup.add(platform);

  // Yellow safety line along platform edge
  const safetyLine = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.02, 0.12),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 })
  );
  safetyLine.position.set(0, tableY + 0.53, -0.62);
  platformGroup.add(safetyLine);

  // Lamp posts along platform
  [-5.5, 0, 5.5].forEach((lx) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.4, 12), railMat);
    pole.position.set(lx, tableY + 1.72, -2.35);
    pole.castShadow = true;
    const lampHead = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 14, 14),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 0.9 })
    );
    lampHead.position.set(lx, tableY + 2.92, -2.2);
    platformGroup.add(pole, lampHead);
  });

  // Stationary Observer C on the platform
  const obsMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.45 });
  const obsBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.52, 8, 16), obsMat);
  obsBody.position.set(-1.5, tableY + 0.95, -1.35);
  obsBody.castShadow = true;
  const obsHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xfdba74, roughness: 0.5 })
  );
  obsHead.position.set(-1.5, tableY + 1.46, -1.35);
  obsHead.castShadow = true;
  platformGroup.add(obsBody, obsHead);

  worldGroup.add(platformGroup);
  scene.add(worldGroup);

  // Modern Al Boraq-style Train Car with panoramic transparent windows
  const trainGroup = new THREE.Group();
  trainGroup.position.set(0, tableY + 0.22, 0.55);

  const hullWhite = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3, metalness: 0.25 });
  const stripeRed = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.2 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.6 });
  const windowGlass = createGlassMaterial(1.52, 0xbae6fd, 0.22);

  // Chassis & floor
  const floor = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 1.38), darkMetal);
  floor.position.y = 0.28;
  floor.castShadow = true;
  floor.receiveShadow = true;
  trainGroup.add(floor);

  // Roof & red Al Boraq accent stripe
  const roof = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.16, 1.38), hullWhite);
  roof.position.y = 1.66;
  roof.castShadow = true;
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(5.64, 0.12, 1.4), stripeRed);
  stripe.position.y = 0.44;
  trainGroup.add(roof, stripe);

  // End bulkheads + window pillars + glass
  [-2.74, 2.74].forEach((ex) => {
    const endWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.28, 1.38), hullWhite);
    endWall.position.set(ex, 1.02, 0);
    endWall.castShadow = true;
    trainGroup.add(endWall);
  });
  [-1.35, 0, 1.35].forEach((px) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.22, 0.08), darkMetal);
    pillar.position.set(px, 1.02, 0.66);
    trainGroup.add(pillar);
  });
  const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(5.36, 1.08), windowGlass);
  frontGlass.position.set(0, 1.04, 0.68);
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(5.36, 1.22, 0.06), hullWhite);
  backWall.position.set(0, 1.02, -0.66);
  trainGroup.add(frontGlass, backWall);

  // 4 rotating wheels
  const wheels: THREE.Mesh[] = [];
  [-2.0, -1.3, 1.3, 2.0].forEach((wx) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.32, 18), darkMetal);
    w.rotation.x = Math.PI / 2;
    w.position.set(wx, 0.18, 0);
    w.castShadow = true;
    trainGroup.add(w);
    wheels.push(w);
  });

  // Passenger inside the train
  const passengerGroup = new THREE.Group();
  passengerGroup.position.set(0, 0.4, 0.05);
  const pBody = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.16, 0.44, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.4 })
  );
  pBody.position.y = 0.42;
  pBody.castShadow = true;
  const pHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.5 })
  );
  pHead.position.y = 0.88;
  pHead.castShadow = true;
  passengerGroup.add(pBody, pHead);

  // Velocity vector arrow above passenger
  const velArrowGroup = new THREE.Group();
  velArrowGroup.position.set(0, 1.55, 0);
  const velMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
  const velShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 10), velMat);
  velShaft.rotation.z = -Math.PI / 2;
  velShaft.position.x = 0.5;
  const velCone = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 12), velMat);
  velCone.rotation.z = -Math.PI / 2;
  velCone.position.x = 1.05;
  velArrowGroup.add(velShaft, velCone);
  passengerGroup.add(velArrowGroup);

  trainGroup.add(passengerGroup);
  scene.add(trainGroup);

  // Crisp labels below HUD pill
  const lblFrame = createDynamicLabel('Référentiel : Quai (Terre)', '#38bdf8');
  lblFrame.sprite.scale.set(2.25, 0.4, 1);
  lblFrame.sprite.position.set(0, 3.35, 0);

  const lblPass = createDynamicLabel('Passager : En mouvement (15.0 m/s)', '#fbbf24');
  lblPass.sprite.scale.set(2.4, 0.38, 1);
  lblPass.sprite.position.set(0, 2.75, 0.55);

  const lblObs = createDynamicLabel('Observateur C (Quai)', '#94a3b8');
  lblObs.sprite.scale.set(1.85, 0.34, 1);
  lblObs.sprite.position.set(-1.5, 2.25, -1.35);
  platformGroup.add(lblObs.sprite);

  scene.add(lblFrame.sprite, lblPass.sprite);

  let trainWorldX = 0;
  let walkerLocalX = -1.2;

  return {
    scene,
    cameraPos: [0, 3.1, 8.2] as [number, number, number],
    targetPos: [0, 1.25, 0] as [number, number, number],
    update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
      const vTrain = Math.max(0, Math.min(30, params.trainSpeed ?? 15));
      const frameIdx = Math.round(params.frame ?? 0);
      const vWalker = Math.max(0, Math.min(3, params.walkerSpeed ?? 0));

      const visualScale = 0.14;
      if (playing) {
        trainWorldX += vTrain * visualScale * dt;
        // The loop is short enough for the wagon and its passenger to stay in view (9.5 = 10 sleepers)
        if (trainWorldX > 4.75) trainWorldX -= 9.5;

        if (vWalker > 0) {
          walkerLocalX += vWalker * 0.45 * dt;
          if (walkerLocalX > 2.0) walkerLocalX = -2.0;
        } else {
          walkerLocalX += (0 - walkerLocalX) * Math.min(1, dt * 5);
        }

        // Rotate wheels proportionally to trainSpeed
        const wheelSpin = vTrain * 0.35 * dt;
        wheels.forEach((w) => {
          w.rotation.y -= wheelSpin;
        });
      }

      passengerGroup.position.x = walkerLocalX;

      if (frameIdx === 0) {
        // Quai frame: platform fixed, train moves
        platformGroup.position.x = 0;
        trainGroup.position.x = trainWorldX;
        sleepers.forEach((sl, idx) => {
          sl.position.x = (idx - 14) * 0.95;
        });
      } else {
        // Train frame: train centered, platform & sleepers scroll backward!
        trainGroup.position.x = 0;
        const wrappedPlatform = ((-trainWorldX + 4.75) % 9.5 + 9.5) % 9.5 - 4.75;
        platformGroup.position.x = wrappedPlatform;
        const sleeperOffset = ((-trainWorldX) % 0.95 + 0.95) % 0.95;
        sleepers.forEach((sl, idx) => {
          sl.position.x = (idx - 14) * 0.95 + sleeperOffset;
        });
      }

      const vPass = frameIdx === 0 ? vTrain + vWalker : vWalker;
      const isAtRest = Math.abs(vPass) < 0.01;

      velArrowGroup.visible = !isAtRest;
      if (!isAtRest) {
        const arrowLen = Math.min(1.6, 0.35 + vPass * 0.045);
        velShaft.scale.set(1, arrowLen, 1);
        velShaft.position.x = arrowLen / 2;
        velCone.position.x = arrowLen + 0.08;
      }

      const inGoal = isReal && vTrain >= 10 && frameIdx === 1 && vWalker === 0;
      lblFrame.setText(
        frameIdx === 0 ? 'Référentiel : Quai (Terre)' : 'Référentiel : Train (Wagon)',
        frameIdx === 0 ? '#38bdf8' : '#34d399'
      );
      lblPass.setText(
        inGoal
          ? 'OK · Passager AU REPOS (0.0 m/s)'
          : `Passager : ${isAtRest ? 'Au repos' : 'En mouvement'} (${vPass.toFixed(1)} m/s)`,
        isAtRest ? '#34d399' : '#fbbf24'
      );
      lblPass.sprite.position.x = THREE.MathUtils.clamp(trainGroup.position.x + walkerLocalX, -3.6, 3.6);
    },
    dispose: () => {
      textures.forEach((t) => t.dispose());
      disposeScene(scene);
    },
  };
}
