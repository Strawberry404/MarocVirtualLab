import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createGlowingBeamMaterial,
  createSoftContactShadow,
} from './realisticShaders';

const UP_VEC = new THREE.Vector3(0, 1, 0);
const C_LIGHT = 3.0e8;
const HC_EV_NM = 1239.84193;

// ============================================================================
// SHARED 3D HELPERS
// ============================================================================

function createVectorArrow(
  color: number,
  shaftRadius = 0.036,
  headRadius = 0.095,
  headLength = 0.22
) {
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    roughness: 0.28,
    metalness: 0.18,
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
  const setVector = (origin: THREE.Vector3, dir: THREE.Vector3, length: number, hexColor?: number) => {
    if (hexColor !== undefined) {
      material.color.setHex(hexColor);
      material.emissive.setHex(hexColor);
    }
    if (!Number.isFinite(length) || length < 0.04 || dir.lengthSq() < 1e-8) {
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

/** Convert wavelength in nm to vivid spectral hex color (UV -> Visible -> IR) */
function wavelengthToHex(nm: number): number {
  if (nm <= 0) return 0x94a3b8;
  if (nm < 380) return 0xa855f7; // UV purple glow
  if (nm < 440) return 0x7c3aed; // Violet
  if (nm < 490) return 0x06b6d4; // Cyan / H-beta (486 nm)
  if (nm < 560) return 0x22c55e; // Green
  if (nm < 595) return 0xfacc15; // Yellow
  if (nm < 635) return 0xf97316; // Orange
  if (nm <= 750) return 0xef4444; // Red / H-alpha (656 nm)
  return 0x9f1239; // IR deep crimson glow
}

/** Build a dynamic 3D ribbon mesh for an EM wave field (vertical for E, horizontal for B) */
function createWaveRibbon(segments: number, colorHex: number, opacity = 0.32) {
  const positions = new Float32Array((segments + 1) * 2 * 3);
  const indices: number[] = [];
  for (let i = 0; i < segments; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, c, b, d, c);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(indices);
  const mat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.Mesh(geo, mat);
  return { mesh, positions, geo };
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 6 (1BAC & 2BAC)
// ============================================================================

export function createWave6BacScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  // ==========================================================================
  // 1. WORK & POWER OF A CONSTANT FORCE (1BAC)
  // ==========================================================================
  if (labId === 'work-power-force') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.8, 4.6);
    scene.add(table);

    const tableY = 0.16;
    const brushedTex = createBrushedMetalTexture('#94a3b8');
    textures.push(brushedTex);

    // Graduated aluminum traction track
    const railLen = 7.4;
    const railMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xcbd5e1,
      metalness: 0.72,
      roughness: 0.28,
    });
    const rail = new THREE.Mesh(new THREE.BoxGeometry(railLen, 0.12, 1.05), railMat);
    rail.position.set(0, tableY + 0.06, 0);
    rail.receiveShadow = true;
    rail.castShadow = true;
    scene.add(rail);

    const trackShadow = createSoftContactShadow(3.6, 0.35);
    trackShadow.scale.set(1.05, 0.24, 1);
    trackShadow.position.set(0, tableY + 0.005, 0);
    scene.add(trackShadow);

    // Start (A) and end (B) pylons
    const pylonMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.5, roughness: 0.35 });
    const pylonA = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.42, 12), pylonMat);
    pylonA.position.set(-3.1, tableY + 0.32, -0.58);
    pylonA.castShadow = true;
    const pylonB = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.42, 12), pylonMat);
    pylonB.position.set(2.8, tableY + 0.32, -0.58);
    pylonB.castShadow = true;
    scene.add(pylonA, pylonB);

    // Wheeled metallic cart
    const cartGroup = new THREE.Group();
    const cartBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.42, 0.72),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0xd97706 : 0x1e40af,
        metalness: 0.45,
        roughness: 0.32,
      })
    );
    cartBody.position.y = 0.34;
    cartBody.castShadow = true;
    cartBody.receiveShadow = true;
    cartGroup.add(cartBody);

    const hookRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.08, 0.025, 10, 18),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
    );
    hookRing.position.set(0.58, 0.38, 0);
    hookRing.castShadow = true;
    cartGroup.add(hookRing);

    const wheelGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.08, 16);
    wheelGeo.rotateX(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65, metalness: 0.25 });
    const wheels: THREE.Mesh[] = [];
    for (const wx of [-0.36, 0.36]) {
      for (const wz of [-0.36, 0.36]) {
        const w = new THREE.Mesh(wheelGeo, wheelMat);
        w.position.set(wx, 0.13, wz);
        w.castShadow = true;
        cartGroup.add(w);
        wheels.push(w);
      }
    }
    cartGroup.position.set(-2.6, tableY + 0.12, 0);
    scene.add(cartGroup);

    // Semicircular brass protractor attached to cart hook
    const protractorMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.65,
      roughness: 0.3,
      transparent: true,
      opacity: 0.52,
      side: THREE.DoubleSide,
    });
    const protractor = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.62, 32, 1, 0, Math.PI), protractorMat);
    protractor.position.set(0.58, 0.38, 0.04);
    cartGroup.add(protractor);

    // Glowing vectors: Force F, effective component Fx, displacement AB
    const vecF = createVectorArrow(0x34d399, 0.045, 0.12, 0.26);
    const vecFx = createVectorArrow(0x38bdf8, 0.028, 0.085, 0.18);
    const vecAB = createVectorArrow(0x94a3b8, 0.024, 0.08, 0.18);
    scene.add(vecF.group, vecFx.group, vecAB.group);

    // Crisp labels positioned cleanly below HUD pill
    const lblMain = createDynamicLabel('W = 86.6 J · Moteur', '#34d399');
    lblMain.sprite.scale.set(2.35, 0.42, 1);
    lblMain.sprite.position.set(0, 3.05, 0);

    const lblForce = createDynamicLabel('F⃗ (20 N, 30°)', '#34d399');
    lblForce.sprite.scale.set(1.55, 0.34, 1);

    const lblFx = createDynamicLabel('Fₓ = 17.3 N', '#38bdf8');
    lblFx.sprite.scale.set(1.4, 0.32, 1);

    const lblAB = createDynamicLabel('AB = 5.0 m', '#cbd5e1');
    lblAB.sprite.scale.set(1.35, 0.32, 1);
    lblAB.sprite.position.set(0, tableY + 0.22, 0.88);

    scene.add(lblMain.sprite, lblForce.sprite, lblFx.sprite, lblAB.sprite);

    let progress = 0;
    const forceOrigin = new THREE.Vector3();
    const forceDir = new THREE.Vector3();
    const xAxisDir = new THREE.Vector3(1, 0, 0);

    return {
      scene,
      cameraPos: [0.3, 2.7, 6.8] as [number, number, number],
      targetPos: [0, 1.25, 0] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const F = Math.max(5, params.force ?? 20);
        const alphaDeg = Math.min(180, Math.max(0, params.angle ?? 30));
        const d = Math.max(1, params.distance ?? 5);
        const alphaRad = (alphaDeg * Math.PI) / 180;
        const cosA = Math.cos(alphaRad);
        const W = F * d * cosA;
        const Fx = F * cosA;

        const visualSpan = 1.6 + ((d - 1) / 9) * 4.2;
        const startX = -visualSpan / 2;
        const endX = visualSpan / 2;
        pylonA.position.x = startX;
        pylonB.position.x = endX;

        if (playing) {
          const speed = 0.26 + (Math.abs(Fx) / 50) * 0.22;
          progress = (progress + dt * speed) % 1;
        }
        const curX = startX + progress * visualSpan;
        cartGroup.position.x = curX;
        wheels.forEach((w) => {
          w.rotation.z = -curX * 3.5;
        });

        // Color code: emerald (motor), amber (null), rose (resistant)
        const hexColor = Math.abs(W) < 0.05 ? 0xfbbf24 : W > 0 ? 0x34d399 : 0xfb7185;
        const textColor = Math.abs(W) < 0.05 ? '#fbbf24' : W > 0 ? '#34d399' : '#fb7185';
        const nature = Math.abs(W) < 0.05 ? 'NUL' : W > 0 ? 'MOTEUR' : 'RÉSISTANT';

        // Pulling backwards (α > 90°), the vectors would run inside the cart: draw them in front of it
        const vecZ = alphaDeg > 90 ? 0.5 : 0;
        forceOrigin.set(curX + 0.58, tableY + 0.12 + 0.38, vecZ);
        forceDir.set(Math.cos(alphaRad), Math.sin(alphaRad), 0);
        const lenF = 0.85 + ((F - 5) / 45) * 1.45;
        vecF.setVector(forceOrigin, forceDir, lenF, hexColor);

        const lenFx = Math.abs(lenF * cosA);
        vecFx.setVector(
          new THREE.Vector3(forceOrigin.x, forceOrigin.y - 0.14, vecZ + 0.08),
          new THREE.Vector3(cosA >= 0 ? 1 : -1, 0, 0),
          lenFx > 0.08 ? lenFx : 0,
          0x38bdf8
        );

        vecAB.setVector(new THREE.Vector3(startX, tableY + 0.2, 0.62), xAxisDir, visualSpan, 0x94a3b8);

        lblForce.setText(`F⃗ = ${F.toFixed(0)} N (α=${alphaDeg}°)`, textColor);
        lblForce.sprite.position.set(
          forceOrigin.x + forceDir.x * (lenF + 0.28),
          Math.min(2.65, forceOrigin.y + forceDir.y * (lenF + 0.28) + (alphaDeg > 150 ? 0.4 : 0)),
          vecZ + 0.12
        );

        lblFx.sprite.visible = lenFx > 0.15;
        lblFx.setText(`Fₓ = ${Fx.toFixed(1)} N`, '#38bdf8');
        lblFx.sprite.position.set(forceOrigin.x + Math.sign(cosA) * (lenFx * 0.55), tableY + 0.12, 0.35);

        lblAB.setText(`d = ${d.toFixed(1)} m`, '#cbd5e1');
        lblMain.setText(`W = ${W.toFixed(1)} J (${nature}) · 𝒫 = ${(W / 4).toFixed(1)} W`, textColor);
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. CIRCUIT ENERGY TRANSFER & JOULE EFFECT (1BAC)
  // ==========================================================================
  if (labId === 'circuit-energy-joule') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.6, 4.8);
    scene.add(table);

    const tableY = 0.16;
    const brushedTex = createBrushedMetalTexture('#cbd5e1');
    textures.push(brushedTex);

    // DC Power Supply (left)
    const psuGroup = new THREE.Group();
    const psuBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 1.35, 1.35),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.35 })
    );
    psuBody.position.y = 0.675;
    psuBody.castShadow = true;
    psuBody.receiveShadow = true;
    psuGroup.add(psuBody);

    const psuScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.15, 0.42),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x0284c7, emissiveIntensity: 0.55 })
    );
    psuScreen.position.set(0, 0.92, 0.68);
    psuGroup.add(psuScreen);

    const termPos = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 0.16, 12),
      new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.4, roughness: 0.3 })
    );
    termPos.rotation.x = Math.PI / 2;
    termPos.position.set(-0.35, 0.35, 0.72);
    const termNeg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 0.16, 12),
      new THREE.MeshStandardMaterial({ color: 0x3b82f6, metalness: 0.4, roughness: 0.3 })
    );
    termNeg.rotation.x = Math.PI / 2;
    termNeg.position.set(0.35, 0.35, 0.72);
    psuGroup.add(termPos, termNeg);
    psuGroup.position.set(-2.8, tableY, -0.35);
    scene.add(psuGroup);

    // DC Motor / Active Receiver (center) with Joule heat glow fins
    const motorGroup = new THREE.Group();
    const motorBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.18, 1.25),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35 })
    );
    motorBase.position.y = 0.09;
    motorBase.castShadow = true;
    motorGroup.add(motorBase);

    const statorMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0x475569,
      emissive: 0xef4444,
      emissiveIntensity: 0.05,
      metalness: 0.7,
      roughness: 0.3,
    });
    const stator = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 1.35, 24), statorMat);
    stator.rotation.z = Math.PI / 2;
    stator.position.set(0, 0.75, 0);
    stator.castShadow = true;
    motorGroup.add(stator);

    // Cooling fins (glow warm orange-red with Joule heat P_J)
    const finMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      emissive: 0xf97316,
      emissiveIntensity: 0.05,
      metalness: 0.75,
      roughness: 0.25,
    });
    for (let i = -3; i <= 3; i++) {
      const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.04, 24), finMat);
      fin.rotation.z = Math.PI / 2;
      fin.position.set(i * 0.16, 0.75, 0);
      fin.castShadow = true;
      motorGroup.add(fin);
    }

    // Spinning rotor shaft & pulley wheel
    const rotorGroup = new THREE.Group();
    rotorGroup.position.set(0.85, 0.75, 0);
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.65, 16),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.18 })
    );
    shaft.rotation.z = Math.PI / 2;
    rotorGroup.add(shaft);

    const rotorWheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.12, 20),
      new THREE.MeshStandardMaterial({ color: 0x10b981, metalness: 0.5, roughness: 0.3 })
    );
    rotorWheel.rotation.z = Math.PI / 2;
    rotorWheel.position.x = 0.22;
    rotorWheel.castShadow = true;
    rotorGroup.add(rotorWheel);

    for (let b = 0; b < 4; b++) {
      const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.76, 0.08),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, metalness: 0.4, roughness: 0.3 })
      );
      spoke.position.x = 0.24;
      spoke.rotation.x = (b * Math.PI) / 4;
      rotorGroup.add(spoke);
    }
    motorGroup.add(rotorGroup);
    motorGroup.position.set(0.15, tableY, -0.35);
    scene.add(motorGroup);

    const motorShadow = createSoftContactShadow(1.3, 0.4);
    motorShadow.position.set(0.15, tableY + 0.005, -0.35);
    scene.add(motorShadow);

    // Connecting copper wires
    const wirePosTuples: [number, number, number][] = [
      [-3.15, tableY + 0.35, 0.38],
      [-3.15, tableY + 0.22, 1.05],
      [-0.35, tableY + 0.22, 1.05],
      [-0.35, tableY + 0.45, 0.25],
    ];
    const wireNegTuples: [number, number, number][] = [
      [-2.45, tableY + 0.35, 0.38],
      [-2.45, tableY + 0.22, 0.72],
      [0.45, tableY + 0.22, 0.72],
      [0.45, tableY + 0.45, 0.25],
    ];
    scene.add(createWire(wirePosTuples, 0xef4444, 0.036));
    scene.add(createWire(wireNegTuples, 0x3b82f6, 0.036));

    // Animated current charge pulses along the loop
    const loopCurve = new THREE.CatmullRomCurve3([
      ...wirePosTuples.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      new THREE.Vector3(0.45, tableY + 0.45, 0.25),
      new THREE.Vector3(0.45, tableY + 0.22, 0.72),
      new THREE.Vector3(-2.45, tableY + 0.22, 0.72),
      new THREE.Vector3(-2.45, tableY + 0.35, 0.38),
    ]);
    const chargeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.9,
    });
    const charges: THREE.Mesh[] = [];
    for (let i = 0; i < 10; i++) {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), chargeMat);
      scene.add(sp);
      charges.push(sp);
    }

    // 3D Energy-Split Bar Tower (right): Useful Power P_u (emerald) + Joule Loss P_J (rose)
    const barBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.12, 0.95),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.35 })
    );
    barBase.position.set(2.95, tableY + 0.06, -0.2);
    barBase.castShadow = true;
    scene.add(barBase);

    const barPuGeo = new THREE.BoxGeometry(0.52, 1, 0.52);
    barPuGeo.translate(0, 0.5, 0);
    const barPu = new THREE.Mesh(
      barPuGeo,
      new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.35, roughness: 0.25 })
    );
    barPu.position.set(2.6, tableY + 0.12, -0.2);
    barPu.castShadow = true;

    const barPjGeo = new THREE.BoxGeometry(0.52, 1, 0.52);
    barPjGeo.translate(0, 0.5, 0);
    const barPj = new THREE.Mesh(
      barPjGeo,
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.45, roughness: 0.25 })
    );
    barPj.position.set(3.3, tableY + 0.12, -0.2);
    barPj.castShadow = true;
    scene.add(barPu, barPj);

    // Crisp labels below HUD pill
    const lblMain = createDynamicLabel('I = 2.00 A · η = 66.7 %', '#34d399');
    lblMain.sprite.scale.set(2.4, 0.42, 1);
    lblMain.sprite.position.set(0.15, 3.05, 0);

    const lblPsu = createDynamicLabel('U = 12.0 V', '#38bdf8');
    lblPsu.sprite.scale.set(1.35, 0.32, 1);
    lblPsu.sprite.position.set(-2.8, 1.85, -0.35);

    const lblMotor = createDynamicLabel('E′ = 8.0 V · r′ = 2.0 Ω', '#e2e8f0');
    lblMotor.sprite.scale.set(1.85, 0.34, 1);
    lblMotor.sprite.position.set(0.15, 1.95, -0.35);

    const lblBars = createDynamicLabel('P_u = 16 W | P_J = 8 W', '#fbbf24');
    lblBars.sprite.scale.set(1.9, 0.34, 1);
    lblBars.sprite.position.set(2.95, 2.55, -0.2);

    scene.add(lblMain.sprite, lblPsu.sprite, lblMotor.sprite, lblBars.sprite);

    let flowPhase = 0;

    return {
      scene,
      cameraPos: [0.35, 2.8, 7.1] as [number, number, number],
      targetPos: [0.2, 1.2, -0.15] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const U = Math.max(6, params.voltage ?? 12);
        const Ep = Math.max(0, params.backEmf ?? 8);
        const rp = Math.max(1, params.rInt ?? 2);

        const I = Math.max(0, (U - Ep) / rp);
        const Pe = U * I;
        const Pu = Ep * I;
        const Pj = rp * I * I;
        const eta = Pe > 1e-6 ? (Pu / Pe) * 100 : 0;

        if (playing) {
          rotorGroup.rotation.x += dt * (Pu > 0.1 ? 1.5 + Math.min(12, Pu * 0.18) : 0);
          flowPhase = (flowPhase + dt * Math.min(1.6, I * 0.12)) % 1;
        }

        // Thermal glow proportional to Joule losses P_J
        const heatNorm = Math.min(1, Pj / 65);
        statorMat.emissiveIntensity = 0.04 + heatNorm * 0.85;
        finMat.emissiveIntensity = 0.04 + heatNorm * 1.15;

        // Current pulses
        charges.forEach((sp, idx) => {
          sp.visible = I > 0.05;
          const u = (flowPhase + idx / charges.length) % 1;
          loopCurve.getPointAt(u, sp.position);
        });

        // Energy bar heights (normalized smoothly)
        const maxScale = Math.max(25, Pu, Pj);
        barPu.scale.y = Math.max(0.06, (Pu / maxScale) * 2.0);
        barPj.scale.y = Math.max(0.06, (Pj / maxScale) * 2.0);

        lblPsu.setText(`U = ${U.toFixed(1)} V`, '#38bdf8');
        lblMotor.setText(`E′ = ${Ep.toFixed(1)} V · r′ = ${rp.toFixed(1)} Ω`, heatNorm > 0.55 ? '#fb7185' : '#e2e8f0');
        lblBars.setText(`P_u = ${Pu.toFixed(1)} W | P_J = ${Pj.toFixed(1)} W`, '#fbbf24');
        lblMain.setText(
          I <= 1e-4
            ? `I = 0.00 A (U ≤ E′) · Circuit bloqué`
            : `I = ${I.toFixed(2)} A · η = ${eta.toFixed(1)} % · P_e = ${Pe.toFixed(1)} W`,
          eta >= 75 ? '#34d399' : eta >= 40 ? '#fbbf24' : '#fb7185'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. OPTICAL MICROSCOPE (1BAC) — Brass tube, dual glass lenses & volumetric rays
  // ==========================================================================
  if (labId === 'microscope-optics') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.2, 4.6);
    scene.add(table);

    const tableY = 0.16;
    const brushedTex = createBrushedMetalTexture('#d4af37');
    textures.push(brushedTex);

    const brassMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xd97706,
      metalness: 0.82,
      roughness: 0.24,
    });
    const darkAnodMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.65,
      roughness: 0.35,
    });
    const glassMat = createGlassMaterial(1.52, 0x7dd3fc, 0.3);

    // Microscope optical bench / horseshoe base (horizontal optical axis for ultra-clear ray tracing!)
    const opticalY = 1.65;
    const benchRail = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.16, 0.9), darkAnodMat);
    benchRail.position.set(0, tableY + 0.08, 0);
    benchRail.castShadow = true;
    benchRail.receiveShadow = true;
    scene.add(benchRail);

    const benchShadow = createSoftContactShadow(3.6, 0.38);
    benchShadow.scale.set(1.05, 0.25, 1);
    benchShadow.position.set(0, tableY + 0.005, 0);
    scene.add(benchShadow);

    // Illuminated specimen slide holder on left
    const slideX = -3.1;
    const stageStand = new THREE.Mesh(new THREE.BoxGeometry(0.18, opticalY - tableY - 0.15, 0.48), darkAnodMat);
    stageStand.position.set(slideX, tableY + (opticalY - tableY) / 2, 0);
    stageStand.castShadow = true;
    scene.add(stageStand);

    const slideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.85, 0.65), glassMat);
    slideGlass.position.set(slideX, opticalY, 0);
    scene.add(slideGlass);

    // Glowing microscopic object arrow AB on slide
    const objArrow = createVectorArrow(0x34d399, 0.025, 0.065, 0.13);
    objArrow.setVector(new THREE.Vector3(slideX + 0.04, opticalY, 0), UP_VEC, 0.32);
    scene.add(objArrow.group);

    // Objective lens mount (brass collar + biconvex glass lens)
    const objX = -2.1;
    const objMount = new THREE.Group();
    const objPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, opticalY - tableY - 0.4, 16), darkAnodMat);
    objPillar.position.set(0, -(opticalY - tableY) / 2 - 0.1, 0);
    objPillar.castShadow = true;
    const objRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.065, 14, 32), brassMat);
    objRing.rotation.y = Math.PI / 2;
    objRing.castShadow = true;
    const objGlass = new THREE.Mesh(new THREE.SphereGeometry(0.44, 24, 24), glassMat);
    objGlass.scale.set(0.24, 1, 1);
    objMount.add(objPillar, objRing, objGlass);
    objMount.position.set(objX, opticalY, 0);
    scene.add(objMount);

    // Cutaway brass microscope tube connecting objective and eyepiece
    const tubeGeo = new THREE.CylinderGeometry(0.54, 0.54, 1, 28, 1, true, Math.PI * 0.15, Math.PI * 1.15);
    tubeGeo.rotateZ(Math.PI / 2);
    const brassTube = new THREE.Mesh(
      tubeGeo,
      new THREE.MeshStandardMaterial({
        map: brushedTex,
        color: 0xb45309,
        metalness: 0.78,
        roughness: 0.28,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75,
      })
    );
    brassTube.castShadow = true;
    scene.add(brassTube);

    // Eyepiece lens mount (slides with tubeLen Δ!)
    const ocuMount = new THREE.Group();
    const ocuPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, opticalY - tableY - 0.4, 16), darkAnodMat);
    ocuPillar.position.set(0, -(opticalY - tableY) / 2 - 0.1, 0);
    ocuPillar.castShadow = true;
    const ocuRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.07, 14, 32), brassMat);
    ocuRing.rotation.y = Math.PI / 2;
    ocuRing.castShadow = true;
    const ocuGlass = new THREE.Mesh(new THREE.SphereGeometry(0.54, 24, 24), glassMat);
    ocuGlass.scale.set(0.2, 1, 1);
    ocuMount.add(ocuPillar, ocuRing, ocuGlass);
    ocuMount.position.set(1.8, opticalY, 0);
    scene.add(ocuMount);

    // Real inverted intermediate image A1B1 inside the tube
    const imgArrow = createVectorArrow(0xfbbf24, 0.032, 0.085, 0.16);
    scene.add(imgArrow.group);

    // Volumetric glowing optical light rays (3 rays traced from B -> Objective -> B1 -> Eyepiece -> parallel to eye)
    const beamMat = createGlowingBeamMaterial(0x38bdf8, 0.85);
    const rays: THREE.Mesh[] = [];
    for (let i = 0; i < 9; i++) {
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 8), beamMat);
      scene.add(cyl);
      rays.push(cyl);
    }

    const setBeamSegment = (mesh: THREE.Mesh, p1: THREE.Vector3, p2: THREE.Vector3) => {
      const dir = new THREE.Vector3().subVectors(p2, p1);
      const len = dir.length();
      if (len < 0.01) {
        mesh.visible = false;
        return;
      }
      mesh.visible = true;
      mesh.position.copy(p1).addScaledVector(dir, 0.5);
      mesh.scale.set(1, len, 1);
      mesh.quaternion.setFromUnitVectors(UP_VEC, dir.normalize());
    };

    // Crisp labels
    const lblMain = createDynamicLabel('G = 200× (|γ₁| = 20 · G₂ = 10)', '#34d399');
    lblMain.sprite.scale.set(2.5, 0.42, 1);
    lblMain.sprite.position.set(0, 3.05, 0);

    const lblObj = createDynamicLabel('Objectif L₁ (f₁′=8 mm)', '#38bdf8');
    lblObj.sprite.scale.set(1.65, 0.34, 1);
    lblObj.sprite.position.set(objX, 2.52, 0);

    const lblOcu = createDynamicLabel('Oculaire L₂ (f₂′=25 mm)', '#fbbf24');
    lblOcu.sprite.scale.set(1.75, 0.34, 1);
    lblOcu.sprite.position.set(1.8, 2.55, 0);

    const lblImg = createDynamicLabel('A₁B₁ (réelle)', '#fbbf24');
    lblImg.sprite.scale.set(1.3, 0.3, 1);

    scene.add(lblMain.sprite, lblObj.sprite, lblOcu.sprite, lblImg.sprite);

    return {
      scene,
      cameraPos: [0.1, 2.55, 7.0] as [number, number, number],
      targetPos: [0, 1.55, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const f1 = Math.max(4, params.fObj ?? 8);
        const f2 = Math.max(15, params.fOcu ?? 25);
        const delta = Math.max(120, params.tubeLen ?? 160);

        const gamma1 = delta / f1;
        const g2 = 250 / f2;
        const gTotal = gamma1 * g2;

        beamMat.uniforms.uTime.value = elapsed;

        // Tube length scales visually with Δ (120..200 mm -> 2.8..4.5 units)
        const tubeSpan = 2.8 + ((delta - 120) / 80) * 1.7;
        const ocuX = objX + tubeSpan;
        ocuMount.position.x = ocuX;
        lblOcu.sprite.position.x = ocuX;

        brassTube.scale.set(tubeSpan, 1, 1);
        brassTube.position.set(objX + tubeSpan / 2, opticalY, 0);

        // Lens thickness subtly reflects optical power (shorter f -> thicker curved glass)
        objGlass.scale.x = 0.16 + ((16 - f1) / 12) * 0.22;
        ocuGlass.scale.x = 0.14 + ((40 - f2) / 25) * 0.16;

        // Intermediate image A1B1 at F2 (just left of eyepiece)
        const f2Vis = 0.45 + ((f2 - 15) / 25) * 0.55;
        const imgX = ocuX - f2Vis;
        const imgH = Math.min(0.88, 0.22 + (gamma1 / 45) * 0.65);
        imgArrow.setVector(new THREE.Vector3(imgX, opticalY, 0), new THREE.Vector3(0, -1, 0), imgH);
        lblImg.sprite.position.set(imgX, opticalY - imgH - 0.24, 0.1);

        // Trace 3 volumetric rays: Object tip B -> Objective -> A1B1 tip -> Eyepiece -> parallel emergent rays
        const pB = new THREE.Vector3(slideX + 0.04, opticalY + 0.32, 0);
        const pImgTip = new THREE.Vector3(imgX, opticalY - imgH, 0);
        const hitYs = [opticalY + 0.34, opticalY, opticalY - 0.28];
        // Parallel emergent slope determined by ray through eyepiece center O2
        const emergeSlope = -imgH / f2Vis;
        const eyeEndX = ocuX + 1.45;

        hitYs.forEach((hy, idx) => {
          const pObj = new THREE.Vector3(objX, hy, 0);
          // Line from pObj through pImgTip extended to ocuX
          const tOcu = (ocuX - pObj.x) / (pImgTip.x - pObj.x);
          const ocuHitY = THREE.MathUtils.clamp(
            pObj.y + tOcu * (pImgTip.y - pObj.y),
            opticalY - 0.5,
            opticalY + 0.5
          );
          const pOcu = new THREE.Vector3(ocuX, ocuHitY, 0);
          const pEnd = new THREE.Vector3(eyeEndX, ocuHitY + emergeSlope * (eyeEndX - ocuX) * 0.35, 0);

          setBeamSegment(rays[idx * 3], pB, pObj);
          setBeamSegment(rays[idx * 3 + 1], pObj, pOcu);
          setBeamSegment(rays[idx * 3 + 2], pOcu, pEnd);
        });

        lblObj.setText(`Objectif (f₁′=${f1} mm)`, '#38bdf8');
        lblOcu.setText(`Oculaire (f₂′=${f2} mm)`, '#fbbf24');
        lblMain.setText(
          `G = ${gTotal.toFixed(0)}× · |γ₁| = ${gamma1.toFixed(1)}× · G₂ = ${g2.toFixed(1)}×`,
          gTotal >= 380 && gTotal <= 420 && isReal ? '#4ade80' : '#34d399'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. BOHR ATOM & QUANTIZED LEVELS (2BAC) — Glowing orbitals + flying photon
  // ==========================================================================
  if (labId === 'bohr-atom-levels') {
    const scene = createBaseLabScene();

    // Subtle quantum pedestal below the atom
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 3.8, 0.16, 48),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.65, roughness: 0.4 })
    );
    pedestal.position.y = 0.08;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const atomCenter = new THREE.Vector3(0, 1.7, 0);
    const atomGroup = new THREE.Group();
    atomGroup.position.copy(atomCenter);
    atomGroup.rotation.x = 0.32; // Slight tilt for dramatic 3D perspective
    scene.add(atomGroup);

    // Glowing Hydrogen nucleus (proton p+)
    const nucleus = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 24, 24),
      new THREE.MeshStandardMaterial({
        color: 0xf43f5e,
        emissive: 0xe11d48,
        emissiveIntensity: 0.95,
        roughness: 0.2,
      })
    );
    nucleus.castShadow = true;
    atomGroup.add(nucleus);

    const nucleusHalo = new THREE.Mesh(
      new THREE.SphereGeometry(0.38, 20, 20),
      new THREE.MeshBasicMaterial({
        color: 0xfb7185,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    atomGroup.add(nucleusHalo);

    // 6 concentric glowing Bohr orbital rings (n = 1..6)
    const orbitRadii = [0.68, 1.12, 1.56, 2.02, 2.48, 2.94];
    const orbitMats: THREE.MeshStandardMaterial[] = [];
    for (let n = 1; n <= 6; n++) {
      const r = orbitRadii[n - 1];
      const mat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        emissive: 0x1e293b,
        emissiveIntensity: 0.4,
        roughness: 0.25,
        metalness: 0.3,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.022, 12, 72), mat);
      ring.rotation.x = Math.PI / 2;
      atomGroup.add(ring);
      orbitMats.push(mat);
    }

    // Glowing cyan electron sphere
    const electron = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 18, 18),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0ea5e9,
        emissiveIntensity: 1.25,
        roughness: 0.15,
      })
    );
    electron.castShadow = true;
    atomGroup.add(electron);

    // Flying colored spectral photon (core + volumetric glow beam tail)
    const photonGroup = new THREE.Group();
    const photonCoreMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xef4444,
      emissiveIntensity: 1.6,
      roughness: 0.1,
    });
    const photonCore = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 16), photonCoreMat);
    const photonBeamMat = createGlowingBeamMaterial(0xef4444, 0.92);
    const photonTail = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.06, 0.9, 12), photonBeamMat);
    photonTail.rotation.z = Math.PI / 2;
    photonTail.position.x = -0.45;
    photonGroup.add(photonCore, photonTail);
    atomGroup.add(photonGroup);

    // Crisp labels below HUD pill
    const lblMain = createDynamicLabel('n = 3 → 2 · ΔE = 1.89 eV · λ = 656 nm', '#f87171');
    lblMain.sprite.scale.set(2.8, 0.44, 1);
    lblMain.sprite.position.set(0, 3.25, 0);

    const lblPhoton = createDynamicLabel('Photon Balmer (Visible)', '#f87171');
    lblPhoton.sprite.scale.set(1.85, 0.34, 1);
    lblPhoton.sprite.position.set(2.55, 2.25, 0);

    const lblNucleus = createDynamicLabel('Noyau H⁺ (p⁺)', '#fb7185');
    lblNucleus.sprite.scale.set(1.35, 0.3, 1);
    lblNucleus.sprite.position.set(0, 1.25, 0.3);

    scene.add(lblMain.sprite, lblPhoton.sprite, lblNucleus.sprite);

    let orbitAngle = 0;
    let cycleT = 0;

    return {
      scene,
      cameraPos: [0, 3.6, 6.8] as [number, number, number],
      targetPos: [0, 1.65, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const ni = Math.round(Math.min(6, Math.max(2, params.nInit ?? 3)));
        const nf = Math.round(Math.min(5, Math.max(1, params.nFinal ?? 2)));

        const Ei = -13.6 / (ni * ni);
        const Ef = -13.6 / (nf * nf);
        const dE = Math.abs(Ei - Ef);
        const hasTransition = ni !== nf && dE > 1e-6;
        const isEmission = ni > nf;
        const lambdaNm = hasTransition ? HC_EV_NM / dE : 0;
        const specHex = wavelengthToHex(lambdaNm);
        const specCss = `#${specHex.toString(16).padStart(6, '0')}`;

        photonBeamMat.uniforms.uTime.value = elapsed;
        photonBeamMat.uniforms.uColor.value.setHex(specHex);
        photonCoreMat.color.setHex(specHex);
        photonCoreMat.emissive.setHex(specHex);

        // Highlight active initial (amber) and final (emerald) shells
        orbitMats.forEach((mat, idx) => {
          const n = idx + 1;
          if (n === ni) {
            mat.color.setHex(0xfbbf24);
            mat.emissive.setHex(0xd97706);
            mat.emissiveIntensity = 0.85;
          } else if (n === nf) {
            mat.color.setHex(0x34d399);
            mat.emissive.setHex(0x059669);
            mat.emissiveIntensity = 0.85;
          } else {
            mat.color.setHex(0x334155);
            mat.emissive.setHex(0x1e293b);
            mat.emissiveIntensity = 0.25;
          }
        });

        if (playing) {
          orbitAngle += dt * 2.2;
          cycleT = (cycleT + dt * 0.42) % 1;
        }

        const rInit = orbitRadii[ni - 1];
        const rFinal = orbitRadii[nf - 1];

        // Smooth jump between rInit and rFinal at cycleT ∈ [0.35, 0.55]
        let curR = rInit;
        if (hasTransition) {
          if (cycleT < 0.35) {
            curR = rInit;
          } else if (cycleT < 0.55) {
            const u = (cycleT - 0.35) / 0.2;
            curR = THREE.MathUtils.lerp(rInit, rFinal, u * u * (3 - 2 * u));
          } else {
            curR = rFinal;
          }
        }
        electron.position.set(Math.cos(orbitAngle) * curR, 0, Math.sin(orbitAngle) * curR);

        // Flying photon during emission (outward) or absorption (inward)
        if (!hasTransition) {
          photonGroup.visible = false;
        } else if (isEmission) {
          const active = cycleT >= 0.42;
          photonGroup.visible = active;
          if (active) {
            const pU = (cycleT - 0.42) / 0.58;
            const px = rFinal + pU * 3.4;
            photonGroup.position.set(px, Math.sin(pU * Math.PI * 6) * 0.12, 0);
            photonGroup.rotation.y = 0;
          }
        } else {
          const active = cycleT <= 0.48;
          photonGroup.visible = active;
          if (active) {
            const pU = cycleT / 0.48;
            const px = 3.8 - pU * (3.8 - rInit);
            photonGroup.position.set(px, Math.sin(pU * Math.PI * 6) * 0.12, 0);
            photonGroup.rotation.y = Math.PI;
          }
        }

        const nMin = Math.min(ni, nf);
        const seriesLabel = nMin === 1 ? 'Lyman (UV)' : nMin === 2 ? 'Balmer (Visible)' : 'Paschen/IR';

        lblPhoton.sprite.visible = hasTransition;
        lblPhoton.setText(
          `${isEmission ? 'Émission' : 'Absorption'} · ${seriesLabel}`,
          specCss
        );
        lblMain.setText(
          hasTransition
            ? `n = ${ni} → ${nf} · ΔE = ${dE.toFixed(2)} eV · λ = ${lambdaNm.toFixed(1)} nm`
            : `n_i = n_f = ${ni} · Aucune transition`,
          hasTransition ? specCss : '#94a3b8'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 5. ELECTROMAGNETIC WAVES & TRANSMISSION (2BAC) — Orthogonal glowing E & B ribbons
  // ==========================================================================
  const scene = createBaseLabScene();
  const table = createLabTable(10.0, 4.6);
  scene.add(table);

  const tableY = 0.16;
  const waveAxisY = 1.78;
  const brushedTex = createBrushedMetalTexture('#cbd5e1');
  textures.push(brushedTex);

  const metalMat = new THREE.MeshStandardMaterial({
    map: brushedTex,
    color: 0xcbd5e1,
    metalness: 0.8,
    roughness: 0.24,
  });
  const mastMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35 });

  // Transmitter Dipole Antenna Mast (left)
  const txX = -3.85;
  const txBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.18, 20), mastMat);
  txBase.position.set(txX, tableY + 0.09, 0);
  txBase.castShadow = true;
  const txMast = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, waveAxisY - tableY, 14), mastMat);
  txMast.position.set(txX, tableY + (waveAxisY - tableY) / 2, 0);
  txMast.castShadow = true;
  const txFeed = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 1.0 })
  );
  txFeed.position.set(txX, waveAxisY, 0);
  scene.add(txBase, txMast, txFeed);

  // Dipole arms (scaled dynamically to represent λ/2)
  const txDipoleUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1, 12), metalMat);
  txDipoleUpper.castShadow = true;
  const txDipoleLower = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1, 12), metalMat);
  txDipoleLower.castShadow = true;
  scene.add(txDipoleUpper, txDipoleLower);

  // Receiver Dipole Antenna Mast (right)
  const rxX = 3.85;
  const rxBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.18, 20), mastMat);
  rxBase.position.set(rxX, tableY + 0.09, 0);
  rxBase.castShadow = true;
  const rxMast = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, waveAxisY - tableY, 14), mastMat);
  rxMast.position.set(rxX, tableY + (waveAxisY - tableY) / 2, 0);
  rxMast.castShadow = true;
  const rxFeed = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.9 })
  );
  rxFeed.position.set(rxX, waveAxisY, 0);
  scene.add(rxBase, rxMast, rxFeed);

  const rxDipoleUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1, 12), metalMat);
  const rxDipoleLower = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1, 12), metalMat);
  scene.add(rxDipoleUpper, rxDipoleLower);

  // Glowing propagation axis k⃗
  const axisBeamMat = createGlowingBeamMaterial(0x94a3b8, 0.55);
  const propAxis = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, rxX - txX - 0.3, 10), axisBeamMat);
  propAxis.rotation.z = Math.PI / 2;
  propAxis.position.set(0, waveAxisY, 0);
  scene.add(propAxis);

  // Orthogonal glowing 3D wave ribbons: E⃗ (vertical cyan) & B⃗ (horizontal amber)
  const waveSegs = 96;
  const waveStartX = txX + 0.25;
  const waveLen = rxX - txX - 0.5;
  const ribbonE = createWaveRibbon(waveSegs, 0x38bdf8, 0.42);
  const ribbonB = createWaveRibbon(waveSegs, 0xfbbf24, 0.42);
  scene.add(ribbonE.mesh, ribbonB.mesh);

  // Crisp glowing envelope curves (Line) on top of the ribbons
  const eLinePos = new Float32Array((waveSegs + 1) * 3);
  const bLinePos = new Float32Array((waveSegs + 1) * 3);
  const eLineGeo = new THREE.BufferGeometry();
  eLineGeo.setAttribute('position', new THREE.BufferAttribute(eLinePos, 3));
  const bLineGeo = new THREE.BufferGeometry();
  bLineGeo.setAttribute('position', new THREE.BufferAttribute(bLinePos, 3));
  const eLine = new THREE.Line(eLineGeo, new THREE.LineBasicMaterial({ color: 0x7dd3fc }));
  const bLine = new THREE.Line(bLineGeo, new THREE.LineBasicMaterial({ color: 0xfde047 }));
  scene.add(eLine, bLine);

  // Discrete oscillating field vector arrows along the wave
  const arrowCount = 15;
  const eArrows = Array.from({ length: arrowCount }, () => createVectorArrow(0x38bdf8, 0.018, 0.055, 0.12));
  const bArrows = Array.from({ length: arrowCount }, () => createVectorArrow(0xfbbf24, 0.018, 0.055, 0.12));
  eArrows.forEach((a) => scene.add(a.group));
  bArrows.forEach((a) => scene.add(a.group));

  // Crisp labels positioned cleanly below HUD pill
  const lblMain = createDynamicLabel('f = 100 MHz · λ = 3.00 m · L_ant = 1.50 m', '#38bdf8');
  lblMain.sprite.scale.set(2.85, 0.44, 1);
  lblMain.sprite.position.set(0, 3.15, 0);

  const lblE = createDynamicLabel('E⃗ (vertical)', '#38bdf8');
  lblE.sprite.scale.set(1.4, 0.32, 1);
  lblE.sprite.position.set(-1.2, 2.75, 0);

  const lblB = createDynamicLabel('B⃗ (horizontal)', '#fbbf24');
  lblB.sprite.scale.set(1.45, 0.32, 1);
  lblB.sprite.position.set(1.2, 1.55, 1.25);

  const lblAnt = createDynamicLabel('Dipôle λ/2', '#34d399');
  lblAnt.sprite.scale.set(1.3, 0.32, 1);
  lblAnt.sprite.position.set(txX, 2.85, 0);

  scene.add(lblMain.sprite, lblE.sprite, lblB.sprite, lblAnt.sprite);

  let phase = 0;
  let lastWaveKey = '';
  const tmpOrigin = new THREE.Vector3();
  const dirPosY = new THREE.Vector3(0, 1, 0);
  const dirNegY = new THREE.Vector3(0, -1, 0);
  const dirPosZ = new THREE.Vector3(0, 0, 1);
  const dirNegZ = new THREE.Vector3(0, 0, -1);

  return {
    scene,
    cameraPos: [0.3, 3.05, 7.6] as [number, number, number],
    targetPos: [0, 1.68, 0] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const fMHz = Math.max(1, params.freqMHz ?? 100);
      const E0 = Math.max(1, params.ampE ?? 5);

      const lambda = C_LIGHT / (fMHz * 1e6);
      const B0_nT = (E0 / C_LIGHT) * 1e9;
      const lAnt = lambda / 2;

      axisBeamMat.uniforms.uTime.value = elapsed;

      if (playing) {
        phase += dt * (2.2 + (fMHz / 300) * 3.8);
      }

      // Visual cycles across the span respond smoothly to log(fMHz)
      const visCycles = 1.2 + (Math.log10(fMHz) / Math.log10(300)) * 3.2;
      const visAmp = 0.25 + ((E0 - 1) / 9) * 0.68;

      // Scale dipole arms inversely with frequency (visual representation of λ/2)
      const armLen = THREE.MathUtils.clamp(1.05 - (Math.log10(fMHz) / Math.log10(300)) * 0.62, 0.38, 1.05);
      txDipoleUpper.scale.y = armLen;
      txDipoleUpper.position.set(txX, waveAxisY + armLen / 2 + 0.08, 0);
      txDipoleLower.scale.y = armLen;
      txDipoleLower.position.set(txX, waveAxisY - armLen / 2 - 0.08, 0);

      rxDipoleUpper.scale.y = armLen;
      rxDipoleUpper.position.set(rxX, waveAxisY + armLen / 2 + 0.08, 0);
      rxDipoleLower.scale.y = armLen;
      rxDipoleLower.position.set(rxX, waveAxisY - armLen / 2 - 0.08, 0);

      // Update E and B wave ribbons + crisp envelope lines + vector arrows only when wave state changes
      const waveKey = `${visCycles.toFixed(4)}|${visAmp.toFixed(4)}|${phase.toFixed(4)}`;
      if (waveKey !== lastWaveKey) {
        lastWaveKey = waveKey;
        for (let i = 0; i <= waveSegs; i++) {
          const u = i / waveSegs;
          const x = waveStartX + u * waveLen;
          const val = Math.sin(2 * Math.PI * visCycles * u - phase) * visAmp;

          // Vertical E ribbon (XY plane)
          const baseIdx = i * 6;
          ribbonE.positions[baseIdx] = x;
          ribbonE.positions[baseIdx + 1] = waveAxisY;
          ribbonE.positions[baseIdx + 2] = 0;
          ribbonE.positions[baseIdx + 3] = x;
          ribbonE.positions[baseIdx + 4] = waveAxisY + val;
          ribbonE.positions[baseIdx + 5] = 0;

          eLinePos[i * 3] = x;
          eLinePos[i * 3 + 1] = waveAxisY + val;
          eLinePos[i * 3 + 2] = 0;

          // Horizontal B ribbon (XZ plane)
          ribbonB.positions[baseIdx] = x;
          ribbonB.positions[baseIdx + 1] = waveAxisY;
          ribbonB.positions[baseIdx + 2] = 0;
          ribbonB.positions[baseIdx + 3] = x;
          ribbonB.positions[baseIdx + 4] = waveAxisY;
          ribbonB.positions[baseIdx + 5] = val;

          bLinePos[i * 3] = x;
          bLinePos[i * 3 + 1] = waveAxisY;
          bLinePos[i * 3 + 2] = val;
        }
        ribbonE.geo.attributes.position.needsUpdate = true;
        ribbonB.geo.attributes.position.needsUpdate = true;
        eLineGeo.attributes.position.needsUpdate = true;
        bLineGeo.attributes.position.needsUpdate = true;

        // Update discrete orthogonal vector arrows
        for (let k = 0; k < arrowCount; k++) {
          const u = (k + 0.5) / arrowCount;
          const x = waveStartX + u * waveLen;
          const val = Math.sin(2 * Math.PI * visCycles * u - phase) * visAmp;
          tmpOrigin.set(x, waveAxisY, 0);
          const absV = Math.abs(val);
          eArrows[k].setVector(tmpOrigin, val >= 0 ? dirPosY : dirNegY, absV > 0.08 ? absV : 0);
          bArrows[k].setVector(tmpOrigin, val >= 0 ? dirPosZ : dirNegZ, absV > 0.08 ? absV : 0);
        }
      }

      const inGoal = isReal && Math.abs(fMHz - 100) <= 1 && E0 >= 7.0;
      lblAnt.setText(`Dipôle λ/2 = ${lAnt >= 10 ? lAnt.toFixed(1) : lAnt.toFixed(2)} m`, '#34d399');
      lblMain.setText(
        inGoal
          ? `FM 100 MHz ACCORDÉ ! E₀=${E0.toFixed(1)} V/m · B₀=${B0_nT.toFixed(1)} nT`
          : `f = ${fMHz} MHz · λ = ${lambda >= 10 ? lambda.toFixed(1) : lambda.toFixed(2)} m · B₀ = ${B0_nT.toFixed(1)} nT`,
        inGoal ? '#4ade80' : '#38bdf8'
      );
    },
    dispose: () => {
      textures.forEach((t) => t.dispose());
      disposeScene(scene);
    },
  };
}
