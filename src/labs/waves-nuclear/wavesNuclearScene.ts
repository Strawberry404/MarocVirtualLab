import * as THREE from 'three';
import { LabMode } from '../../types/lab';
import { MolecularDynamicsSystem } from '../../physics/molecularDynamics';
import {
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createFlameShaderMaterial,
  createGlassMaterial,
  createTextSprite,
  createWire,
  disposeScene,
} from '../sceneHelpers';
import {
  createBrushedMetalTexture,
  createCausticFloorShaderMaterial,
  createLabWoodTexture,
  createRealisticWaterMaterial,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from '../realisticShaders';

/** Helper: realistic warm wooden laboratory bench with brushed aluminum front rail */
function createWoodenLabBench(
  width: number,
  depth: number,
  textures: THREE.Texture[],
  metalTex?: THREE.Texture
): THREE.Group {
  const group = new THREE.Group();
  const woodTex = createLabWoodTexture('#4a3525', '#2b1d12');
  woodTex.repeat.set(Math.max(1, width / 3.5), Math.max(1, depth / 3.5));
  textures.push(woodTex);

  const woodMat = new THREE.MeshStandardMaterial({
    map: woodTex,
    roughness: 0.62,
    metalness: 0.05,
  });
  const sideMat = new THREE.MeshStandardMaterial({
    color: 0x2b1e15,
    roughness: 0.7,
    metalness: 0.08,
  });

  const slab = new THREE.Mesh(new THREE.BoxGeometry(width, 0.18, depth), [
    sideMat,
    sideMat,
    woodMat,
    sideMat,
    sideMat,
    sideMat,
  ]);
  slab.position.y = 0.09;
  slab.receiveShadow = true;
  slab.castShadow = true;
  group.add(slab);

  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    map: metalTex ?? null,
    metalness: 0.82,
    roughness: 0.26,
  });
  const frontRail = new THREE.Mesh(new THREE.BoxGeometry(width + 0.04, 0.06, 0.05), trimMat);
  frontRail.position.set(0, 0.09, depth / 2 + 0.02);
  group.add(frontRail);

  return group;
}

/** Helper: soft radial glow/steam sprite texture */
function createSoftRadialTexture(
  innerRgba: string,
  midRgba: string,
  outerRgba: string,
  size = 128
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, size * 0.04, half, half, half);
  grad.addColorStop(0, innerRgba);
  grad.addColorStop(0.45, midRgba);
  grad.addColorStop(1, outerRgba);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Helper: graduated borosilicate beaker scale CanvasTexture */
function createBeakerScaleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(241, 245, 249, 0.82)';
  ctx.fillStyle = 'rgba(241, 245, 249, 0.88)';
  ctx.font = 'bold 22px JetBrains Mono, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  // Place graduation marks on the front arc of the cylinder UV
  const xCenter = 256;
  for (let i = 1; i <= 10; i++) {
    const y = 452 - i * 38;
    const isMajor = i % 2 === 0;
    const len = isMajor ? 56 : 30;
    ctx.lineWidth = isMajor ? 3 : 2;
    ctx.beginPath();
    ctx.moveTo(xCenter - len / 2, y);
    ctx.lineTo(xCenter + len / 2, y);
    ctx.stroke();
    if (isMajor) {
      ctx.fillText(`${i * 50} mL`, xCenter + len / 2 + 10, y);
    }
  }
  ctx.font = 'bold 20px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
  ctx.fillText('BOROSILICATE 3.3', xCenter, 480);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Helper: radioactive trefoil warning badge CanvasTexture */
function createRadiationBadgeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 242, 242);

  ctx.fillStyle = '#0f172a';
  const cx = 128;
  const cy = 128;
  for (let i = 0; i < 3; i++) {
    const a0 = -Math.PI / 2 + i * ((Math.PI * 2) / 3) - Math.PI / 6;
    const a1 = a0 + Math.PI / 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 86, a0, a1);
    ctx.arc(cx, cy, 30, a1, a0, true);
    ctx.closePath();
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWavesNuclearScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  const ownedTextures: THREE.Texture[] = [];

  const cleanup = () => {
    disposeScene(scene);
    ownedTextures.forEach((t) => t.dispose());
    ownedTextures.length = 0;
  };

  // =========================================================================
  // 1. MECHANICAL WAVE — Photorealistic Glass Ripple Tank / Ocean Wave Basin
  // =========================================================================
  if (labId === 'mechanical-wave') {
    const metalTex = createBrushedMetalTexture('#94a3b8');
    ownedTextures.push(metalTex);

    if (!isReal) {
      // --- MODE LABO: Borosilicate Glass Ripple Tank (Cuve à ondes) ---
      const bench = createWoodenLabBench(8.4, 5.2, ownedTextures, metalTex);
      scene.add(bench);

      const tankShadow = createSoftContactShadow(3.6, 0.45);
      tankShadow.scale.set(1.05, 0.72, 1);
      tankShadow.position.set(0, 0.185, 0);
      scene.add(tankShadow);

      const tankW = 6.4;
      const tankD = 4.0;
      const tankH = 0.9;
      const tankBaseY = 0.24;
      const waterY = tankBaseY + 0.62;

      // Wooden trim cradle under the glass tank
      const cradleWoodTex = createLabWoodTexture('#5c3d28', '#382214');
      ownedTextures.push(cradleWoodTex);
      const cradleMat = new THREE.MeshStandardMaterial({
        map: cradleWoodTex,
        roughness: 0.55,
        metalness: 0.06,
      });
      const cradle = new THREE.Mesh(new THREE.BoxGeometry(tankW + 0.24, 0.09, tankD + 0.24), cradleMat);
      cradle.position.set(0, tankBaseY - 0.02, 0);
      cradle.receiveShadow = true;
      cradle.castShadow = true;
      scene.add(cradle);

      // Animated underwater caustics floor inside the ripple tank
      const causticMat = createCausticFloorShaderMaterial(0x0b253c);
      const causticFloor = new THREE.Mesh(new THREE.PlaneGeometry(tankW - 0.12, tankD - 0.12), causticMat);
      causticFloor.rotation.x = -Math.PI / 2;
      causticFloor.position.set(0, tankBaseY + 0.03, 0);
      causticFloor.renderOrder = 0;
      scene.add(causticFloor);

      // Continuous translucent volumetric water body right beneath the animated GLSL top surface
      const waterBodyMat = createRealisticWaterMaterial(0x0ea5e9, 0.34);
      waterBodyMat.depthWrite = false;
      const waterBody = new THREE.Mesh(
        new THREE.BoxGeometry(6.16, 0.44, 3.76),
        waterBodyMat
      );
      waterBody.position.set(0, tankBaseY + 0.36, 0);
      waterBody.renderOrder = 1;
      scene.add(waterBody);

      // High-resolution animated GLSL water surface (circular ripples from dipper at x = -2.15)
      const sourceX = -2.15;
      const sourceZ = 0;
      const waterMat = createWaterWaveShaderMaterial({
        mode: 0,
        source: [sourceX, -sourceZ],
        deepColor: 0x0369a1,
        shallowColor: 0x38bdf8,
        opacity: 0.74,
      });
      const waterGeo = new THREE.PlaneGeometry(6.2, 3.8, 96, 64);
      const waterSurface = new THREE.Mesh(waterGeo, waterMat);
      waterSurface.rotation.x = -Math.PI / 2;
      waterSurface.position.set(0, waterY, 0);
      waterSurface.renderOrder = 2;
      scene.add(waterSurface);

      // Borosilicate glass walls (6.4 x 4.0 x 0.9)
      const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.24);
      const wallThick = 0.05;
      const frontWall = new THREE.Mesh(new THREE.BoxGeometry(tankW, tankH, wallThick), glassMat);
      frontWall.position.set(0, tankBaseY + tankH / 2, tankD / 2);
      const backWall = frontWall.clone();
      backWall.position.z = -tankD / 2;
      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallThick, tankH, tankD), glassMat);
      leftWall.position.set(-tankW / 2, tankBaseY + tankH / 2, 0);
      const rightWall = leftWall.clone();
      rightWall.position.x = tankW / 2;
      scene.add(frontWall, backWall, leftWall, rightWall);

      // Brushed aluminum corner frame & top/bottom rails
      const alumMat = new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        map: metalTex,
        metalness: 0.86,
        roughness: 0.24,
      });
      const cornerGeo = new THREE.BoxGeometry(0.11, tankH + 0.05, 0.11);
      [
        [-tankW / 2, -tankD / 2],
        [tankW / 2, -tankD / 2],
        [-tankW / 2, tankD / 2],
        [tankW / 2, tankD / 2],
      ].forEach(([cx, cz]) => {
        const post = new THREE.Mesh(cornerGeo, alumMat);
        post.position.set(cx, tankBaseY + tankH / 2, cz);
        post.castShadow = true;
        scene.add(post);
      });

      // Top & bottom aluminum edge rails
      const hRailXGeo = new THREE.BoxGeometry(tankW + 0.08, 0.05, 0.08);
      const hRailZGeo = new THREE.BoxGeometry(0.08, 0.05, tankD + 0.08);
      [tankBaseY + 0.02, tankBaseY + tankH + 0.01].forEach((ry) => {
        const rFront = new THREE.Mesh(hRailXGeo, alumMat);
        rFront.position.set(0, ry, tankD / 2);
        const rBack = new THREE.Mesh(hRailXGeo, alumMat);
        rBack.position.set(0, ry, -tankD / 2);
        const rLeft = new THREE.Mesh(hRailZGeo, alumMat);
        rLeft.position.set(-tankW / 2, ry, 0);
        const rRight = new THREE.Mesh(hRailZGeo, alumMat);
        rRight.position.set(tankW / 2, ry, 0);
        scene.add(rFront, rBack, rLeft, rRight);
      });

      // --- Realistic Brass Vibrating Dipper / Melde Vibrator on Brushed-Steel Stand ---
      const steelMat = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        map: metalTex,
        metalness: 0.88,
        roughness: 0.22,
      });
      const brassMat = new THREE.MeshStandardMaterial({
        color: 0xd97706,
        metalness: 0.84,
        roughness: 0.24,
      });
      const darkBaseMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.5,
        roughness: 0.45,
      });

      // Retort stand seated beside the left tank edge
      const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.14, 1.05), darkBaseMat);
      standBase.position.set(-3.65, 0.25, 0);
      standBase.castShadow = true;
      const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.25, 16), steelMat);
      standRod.position.set(-3.65, 1.4, 0);
      standRod.castShadow = true;
      const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.26), darkBaseMat);
      clamp.position.set(-3.65, 2.08, 0);
      const overArm = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 1.65, 14), steelMat);
      overArm.rotation.z = Math.PI / 2;
      overArm.position.set(-2.9, 2.08, 0);
      scene.add(standBase, standRod, clamp, overArm);

      // Vibrator electromagnetic coil head
      const vibHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.52, 24), brassMat);
      vibHousing.position.set(sourceX, 1.98, sourceZ);
      vibHousing.castShadow = true;
      const vibCap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 24), darkBaseMat);
      vibCap.position.set(sourceX, 2.24, sourceZ);
      const vibLedMat = new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x22c55e,
        emissiveIntensity: 1.4,
      });
      const vibLed = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), vibLedMat);
      vibLed.position.set(sourceX, 2.04, 0.25);
      scene.add(vibHousing, vibCap, vibLed);

      // Moving brass dipper piston + needle touching the water surface
      const dipperGroup = new THREE.Group();
      dipperGroup.position.set(sourceX, waterY, sourceZ);
      const pistonShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.025, 0.96, 14), steelMat);
      pistonShaft.position.y = 0.52;
      const dipperCone = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.22, 16), brassMat);
      dipperCone.rotation.x = Math.PI;
      dipperCone.position.y = 0.06;
      const dipperBead = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 14, 14),
        new THREE.MeshStandardMaterial({
          color: 0xfbbf24,
          emissive: 0xd97706,
          emissiveIntensity: 0.4,
          metalness: 0.7,
          roughness: 0.25,
        })
      );
      dipperBead.position.y = 0;
      dipperGroup.add(pistonShaft, dipperCone, dipperBead);
      scene.add(dipperGroup);

      // Floating cork / buoy markers bobbing strictly vertically to demonstrate transverse motion
      const corkXs = [-0.9, 0.25, 1.35, 2.4];
      const corks: { group: THREE.Group; x: number; z: number }[] = [];
      const corkMat = new THREE.MeshStandardMaterial({ color: 0xd9a066, roughness: 0.85, metalness: 0.02 });
      const redCapMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.1 });
      const pinMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });

      corkXs.forEach((cx, idx) => {
        const cz = idx % 2 === 0 ? 0.12 : -0.18;
        const g = new THREE.Group();
        g.position.set(cx, waterY, cz);
        const corkBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.095, 0.14, 18), corkMat);
        const flagMast = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.24, 8), pinMat);
        flagMast.position.y = 0.16;
        const buoyTop = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), redCapMat);
        buoyTop.position.y = 0.29;
        g.add(corkBody, flagMast, buoyTop);
        scene.add(g);
        corks.push({ group: g, x: cx, z: cz });
      });

      // Labels
      const srcLabel = createTextSprite('Vibreur (Source S)', '#fbbf24');
      srcLabel.scale.set(1.6, 0.34, 1);
      srcLabel.position.set(sourceX, 2.75, 0);
      scene.add(srcLabel);

      const floatLabel = createTextSprite('Flotteurs (oscillation verticale)', '#f87171');
      floatLabel.scale.set(2.05, 0.34, 1);
      floatLabel.position.set(1.4, 1.95, 0.1);
      scene.add(floatLabel);

      const lambdaLabel = createDynamicLabel('λ = 2.67 m', '#38bdf8');
      lambdaLabel.sprite.scale.set(1.65, 0.38, 1);
      lambdaLabel.sprite.position.set(0.35, 2.85, -1.2);
      scene.add(lambdaLabel.sprite);

      // Analytical wave height matching createWaterWaveShaderMaterial (mode 0)
      const evalWaveHeight = (
        x: number,
        z: number,
        t: number,
        amp: number,
        wl: number,
        freq: number
      ) => {
        const k = (Math.PI * 2) / Math.max(0.25, wl);
        const w = Math.PI * 2 * freq;
        const dx = x - sourceX;
        const dy = -z - -sourceZ;
        const r = Math.hypot(dx, dy);
        const atten = 1.0 / (1.0 + 0.28 * r + 0.025 * r * r);
        const primary = Math.sin(k * r - w * t) * amp * atten;
        const capillary = Math.sin(k * 1.85 * r - w * 1.3 * t + 0.8) * (amp * 0.09) * atten;
        return primary + capillary;
      };

      return {
        scene,
        cameraPos: [0.2, 4.15, 6.45] as [number, number, number],
        targetPos: [0.0, 0.95, 0.0] as [number, number, number],
        update: (_dt: number, elapsed: number, params: Record<string, number>) => {
          const v = Number.isFinite(params.v) ? params.v : 4;
          const N = Number.isFinite(params.N) ? params.N : 1.5;
          const A = Number.isFinite(params.A) ? params.A : 20;
          const lambda = v / Math.max(0.1, N);
          lambdaLabel.setText(`λ = ${lambda.toFixed(2)} m`, '#38bdf8');

          const ampNorm = Math.max(0, Math.min(1, A / 100));
          const uAmp = 0.03 + ampNorm * 0.075;
          const uWl = Math.max(0.55, Math.min(3.2, lambda * 0.52));
          const uFreq = Math.max(0.25, N * 0.42);

          waterMat.uniforms.uTime.value = elapsed;
          waterMat.uniforms.uAmplitude.value = uAmp;
          waterMat.uniforms.uWavelength.value = uWl;
          waterMat.uniforms.uFrequency.value = uFreq;
          causticMat.uniforms.uTime.value = elapsed;

          // Dipper oscillates in exact phase with water surface at source
          const h0 = evalWaveHeight(sourceX, sourceZ, elapsed, uAmp, uWl, uFreq);
          dipperGroup.position.y = waterY + h0;

          // Cork floats bob vertically on the exact water surface
          corks.forEach((c) => {
            const hc = evalWaveHeight(c.x, c.z, elapsed, uAmp, uWl, uFreq);
            c.group.position.y = waterY + hc;
            const hRight = evalWaveHeight(c.x + 0.08, c.z, elapsed, uAmp, uWl, uFreq);
            c.group.rotation.z = Math.atan2(hRight - hc, 0.08) * 0.45;
          });
        },
        dispose: cleanup,
      };
    }

    // --- MODE RÉEL: Deep Ocean Wave Basin with Coastal Buoy & Miniature Lighthouse ---
    const basinW = 7.4;
    const basinD = 4.6;
    const basinBaseY = 0.2;
    const oceanY = 0.92;

    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.55,
      metalness: 0.35,
    });
    const basinBase = new THREE.Mesh(new THREE.BoxGeometry(basinW + 0.4, 0.22, basinD + 0.4), rimMat);
    basinBase.position.set(0, 0.11, 0);
    basinBase.receiveShadow = true;
    scene.add(basinBase);

    // Deep ocean animated caustics floor
    const oceanCausticMat = createCausticFloorShaderMaterial(0x04182b);
    const oceanFloor = new THREE.Mesh(new THREE.PlaneGeometry(basinW - 0.1, basinD - 0.1), oceanCausticMat);
    oceanFloor.rotation.x = -Math.PI / 2;
    oceanFloor.position.set(0, basinBaseY + 0.03, 0);
    scene.add(oceanFloor);

    // Deep ocean translucent water column
    const deepWaterBodyMat = createRealisticWaterMaterial(0x075985, 0.42);
    deepWaterBodyMat.depthWrite = false;
    const deepWaterBody = new THREE.Mesh(
      new THREE.BoxGeometry(basinW - 0.14, oceanY - basinBaseY - 0.04, basinD - 0.14),
      deepWaterBodyMat
    );
    deepWaterBody.position.set(0, basinBaseY + (oceanY - basinBaseY) / 2, 0);
    deepWaterBody.renderOrder = 1;
    scene.add(deepWaterBody);

    // High-resolution animated ocean plane-wave surface (mode 1)
    const oceanMat = createWaterWaveShaderMaterial({
      mode: 1,
      deepColor: 0x082f49,
      shallowColor: 0x0284c7,
      opacity: 0.78,
    });
    const oceanSurface = new THREE.Mesh(new THREE.PlaneGeometry(basinW - 0.16, basinD - 0.16, 96, 64), oceanMat);
    oceanSurface.rotation.x = -Math.PI / 2;
    oceanSurface.position.set(0, oceanY, 0);
    oceanSurface.renderOrder = 2;
    scene.add(oceanSurface);

    // Glass containment walls around the ocean tank
    const tankGlass = createGlassMaterial(1.52, 0xdbeafe, 0.22);
    const fw = new THREE.Mesh(new THREE.BoxGeometry(basinW, 1.05, 0.05), tankGlass);
    fw.position.set(0, basinBaseY + 0.525, basinD / 2);
    const bw = fw.clone();
    bw.position.z = -basinD / 2;
    const lw = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.05, basinD), tankGlass);
    lw.position.set(-basinW / 2, basinBaseY + 0.525, 0);
    const rw = lw.clone();
    rw.position.x = basinW / 2;
    scene.add(fw, bw, lw, rw);

    // Rocky headland + miniature red-and-white lighthouse on the left
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.9, metalness: 0.05 });
    const headland = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), rockMat);
    headland.scale.set(1.15, 0.72, 1.1);
    headland.position.set(-2.65, 0.72, -1.1);
    headland.castShadow = true;
    scene.add(headland);

    const lhGroup = new THREE.Group();
    lhGroup.position.set(-2.65, 1.18, -1.1);
    const whiteTowerMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });
    const redStripeMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.42 });
    const towerLower = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 0.55, 20), whiteTowerMat);
    towerLower.position.y = 0.275;
    const towerMid = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.42, 20), redStripeMat);
    towerMid.position.y = 0.76;
    const towerUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.38, 20), whiteTowerMat);
    towerUpper.position.y = 1.16;
    const gallery = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.07, 20), rimMat);
    gallery.position.y = 1.37;
    const lanternGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.24, 16),
      new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xfbbf24,
        emissiveIntensity: 1.6,
        roughness: 0.2,
      })
    );
    lanternGlass.position.y = 1.52;
    const dome = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.22, 16), redStripeMat);
    dome.position.y = 1.74;
    const lhLight = new THREE.PointLight(0xfef08a, 2.2, 6.5);
    lhLight.position.set(0, 1.55, 0);
    lhGroup.add(towerLower, towerMid, towerUpper, gallery, lanternGlass, dome, lhLight);
    scene.add(lhGroup);

    // Floating nautical buoys bobbing on the ocean swell
    const buoys: { group: THREE.Group; x: number; z: number; beaconMat: THREE.MeshStandardMaterial }[] = [];
    [
      { x: -0.5, z: 0.45 },
      { x: 1.45, z: -0.35 },
    ].forEach((cfg) => {
      const bg = new THREE.Group();
      bg.position.set(cfg.x, oceanY, cfg.z);
      const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.18, 0.22, 20), redStripeMat);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.04, 10, 20), whiteTowerMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.05;
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.55, 12), whiteTowerMat);
      mast.position.y = 0.35;
      const beaconMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.2,
      });
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), beaconMat);
      beacon.position.y = 0.66;
      bg.add(hull, ring, mast, beacon);
      scene.add(bg);
      buoys.push({ group: bg, x: cfg.x, z: cfg.z, beaconMat });
    });

    // Coastal wave gauge pole on the right
    const gaugePole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.95, 14), whiteTowerMat);
    gaugePole.position.set(2.75, 1.15, 0.95);
    scene.add(gaugePole);
    for (let k = 0; k < 5; k++) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 14), redStripeMat);
      band.position.set(2.75, 0.55 + k * 0.28, 0.95);
      scene.add(band);
    }

    const oceanLabel = createTextSprite('Houle océanique & Bouées', '#7dd3fc');
    oceanLabel.scale.set(1.95, 0.36, 1);
    oceanLabel.position.set(-0.2, 2.75, -0.5);
    scene.add(oceanLabel);

    const lambdaRealLabel = createDynamicLabel('λ = 2.67 m', '#fbbf24');
    lambdaRealLabel.sprite.scale.set(1.65, 0.38, 1);
    lambdaRealLabel.sprite.position.set(2.2, 2.55, 0.95);
    scene.add(lambdaRealLabel.sprite);

    const evalOceanHeight = (x: number, z: number, t: number, amp: number, wl: number, freq: number) => {
      const k = (Math.PI * 2) / Math.max(0.25, wl);
      const w = Math.PI * 2 * freq;
      const py = -z;
      const primary = Math.sin(k * x - w * t) * amp;
      const secondary = Math.sin(k * 1.55 * x + 1.15 * py - w * 1.15 * t) * (amp * 0.08);
      return primary + secondary;
    };

    return {
      scene,
      cameraPos: [0.3, 4.1, 6.9] as [number, number, number],
      targetPos: [0, 1.05, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const v = Number.isFinite(params.v) ? params.v : 4;
        const N = Number.isFinite(params.N) ? params.N : 1.5;
        const A = Number.isFinite(params.A) ? params.A : 20;
        const lambda = v / Math.max(0.1, N);
        lambdaRealLabel.setText(`λ = ${lambda.toFixed(2)} m`, '#fbbf24');

        const ampNorm = Math.max(0, Math.min(1, A / 100));
        const uAmp = 0.04 + ampNorm * 0.09;
        const uWl = Math.max(0.65, Math.min(3.6, lambda * 0.58));
        const uFreq = Math.max(0.25, N * 0.38);

        oceanMat.uniforms.uTime.value = elapsed;
        oceanMat.uniforms.uAmplitude.value = uAmp;
        oceanMat.uniforms.uWavelength.value = uWl;
        oceanMat.uniforms.uFrequency.value = uFreq;
        oceanCausticMat.uniforms.uTime.value = elapsed;

        // Lighthouse pulse
        lhLight.intensity = 1.6 + 1.4 * (0.5 + 0.5 * Math.sin(elapsed * 2.8));

        // Buoys bob and pitch smoothly with the real ocean wave slope
        buoys.forEach((b, idx) => {
          const h = evalOceanHeight(b.x, b.z, elapsed, uAmp, uWl, uFreq);
          const hDx = evalOceanHeight(b.x + 0.1, b.z, elapsed, uAmp, uWl, uFreq);
          b.group.position.y = oceanY + h;
          b.group.rotation.z = Math.atan2(hDx - h, 0.1) * 0.65;
          b.beaconMat.emissiveIntensity = 0.6 + 1.6 * Math.max(0, Math.sin(elapsed * 3.5 + idx * 1.8));
        });
      },
      dispose: cleanup,
    };
  }

  // =========================================================================
  // 2. RADIOACTIVE DECAY — Cherenkov Vial, Lead Collimator & Geiger-Müller Tube
  // =========================================================================
  if (labId === 'radioactive-decay') {
    const metalTex = createBrushedMetalTexture('#94a3b8');
    ownedTextures.push(metalTex);
    const radBadgeTex = createRadiationBadgeTexture();
    ownedTextures.push(radBadgeTex);

    scene.add(createWoodenLabBench(9.4, 4.6, ownedTextures, metalTex));

    const xShift = isReal ? -1.15 : -0.55;

    // Contact shadows
    const chamberShadow = createSoftContactShadow(2.2, 0.42);
    chamberShadow.position.set(xShift, 0.19, 0);
    scene.add(chamberShadow);

    // Lead collimator shield base & C-frame around the sample chamber
    const leadMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: metalTex,
      metalness: 0.72,
      roughness: 0.42,
    });
    const leadBase = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.24, 2.5), leadMat);
    leadBase.position.set(xShift, 0.3, 0);
    leadBase.castShadow = true;
    leadBase.receiveShadow = true;
    scene.add(leadBase);

    // Thick left & back lead collimator walls
    const leftLead = new THREE.Mesh(new THREE.BoxGeometry(0.32, 3.1, 2.4), leadMat);
    leftLead.position.set(xShift - 2.15, 1.95, 0);
    leftLead.castShadow = true;
    const backLead = new THREE.Mesh(new THREE.BoxGeometry(4.3, 3.1, 0.22), leadMat);
    backLead.position.set(xShift, 1.95, -1.12);
    scene.add(leftLead, backLead);

    // Radioactive trefoil warning sign on left lead wall
    const badge = new THREE.Mesh(
      new THREE.PlaneGeometry(0.68, 0.68),
      new THREE.MeshBasicMaterial({ map: radBadgeTex })
    );
    badge.position.set(xShift - 2.15, 2.55, 1.22);
    scene.add(badge);

    // Glowing Cherenkov-cyan borosilicate containment chamber / sample vial
    const vialGlass = new THREE.Mesh(
      new THREE.BoxGeometry(3.9, 2.85, 1.85),
      createGlassMaterial(1.52, 0xcffafe, 0.22)
    );
    vialGlass.position.set(xShift + 0.05, 1.9, 0);
    scene.add(vialGlass);

    // Subtle Cherenkov cyan internal aura + point light
    const cherenkovAuraMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cherenkovAura = new THREE.Mesh(new THREE.BoxGeometry(3.75, 2.7, 1.7), cherenkovAuraMat);
    cherenkovAura.position.set(xShift + 0.05, 1.9, 0);
    scene.add(cherenkovAura);

    const cherenkovLight = new THREE.PointLight(0x22d3ee, 1.6, 6.5);
    cherenkovLight.position.set(xShift + 0.05, 1.95, 0.4);
    scene.add(cherenkovLight);

    // Gleaming brushed-metal Geiger-Müller detector tube on stand (always visible, enhanced in Real mode)
    const gmSteelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      map: metalTex,
      metalness: 0.88,
      roughness: 0.2,
    });
    const gmX = xShift + 2.85;
    const gmStandBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.12, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 })
    );
    gmStandBase.position.set(gmX + 0.2, 0.24, 0);
    const gmStandRod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 14), gmSteelMat);
    gmStandRod.position.set(gmX + 0.2, 1.25, 0);
    const gmTube = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.15, 24), gmSteelMat);
    gmTube.rotation.z = Math.PI / 2;
    gmTube.position.set(gmX, 1.92, 0);
    gmTube.castShadow = true;
    const micaWindow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.04, 20),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.6 })
    );
    micaWindow.rotation.z = Math.PI / 2;
    micaWindow.position.set(gmX - 0.58, 1.92, 0);
    scene.add(gmStandBase, gmStandRod, gmTube, micaWindow);

    let geigerLedMat: THREE.MeshStandardMaterial | null = null;
    let geigerLight: THREE.PointLight | null = null;

    if (isReal) {
      const consoleX = 3.25;
      const geigerBody = new THREE.Mesh(
        new THREE.BoxGeometry(1.35, 1.85, 0.82),
        new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.42, metalness: 0.22 })
      );
      geigerBody.position.set(consoleX, 1.12, 0);
      geigerBody.castShadow = true;
      scene.add(geigerBody);

      const geigerScreen = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.56, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x071710, roughness: 0.25 })
      );
      geigerScreen.position.set(consoleX, 1.56, 0.42);
      scene.add(geigerScreen);

      geigerLedMat = new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xef4444,
        emissiveIntensity: 0.15,
      });
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 14), geigerLedMat);
      led.position.set(consoleX, 1.0, 0.43);
      scene.add(led);

      geigerLight = new THREE.PointLight(0xef4444, 0, 4.5);
      geigerLight.position.set(consoleX, 1.0, 0.72);
      scene.add(geigerLight);

      // Cable from GM tube to Geiger console
      scene.add(
        createWire(
          [
            [gmX + 0.56, 1.92, 0],
            [gmX + 0.9, 1.55, 0.15],
            [consoleX - 0.65, 1.25, 0.1],
          ],
          0x1e293b,
          0.032
        )
      );

      const gLabel = createTextSprite('Compteur Geiger-Müller', '#fde047');
      gLabel.scale.set(1.9, 0.34, 1);
      gLabel.position.set(consoleX, 2.45, 0);
      scene.add(gLabel);
    } else {
      geigerLedMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.2,
      });
      const tubeLed = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), geigerLedMat);
      tubeLed.position.set(gmX + 0.3, 2.15, 0.12);
      scene.add(tubeLed);

      geigerLight = new THREE.PointLight(0x38bdf8, 0, 3.8);
      geigerLight.position.set(gmX + 0.3, 2.25, 0.3);
      scene.add(geigerLight);

      const gmLabel = createTextSprite('Tube Geiger-Müller', '#cbd5e1');
      gmLabel.scale.set(1.65, 0.34, 1);
      gmLabel.position.set(gmX + 0.15, 2.65, 0);
      scene.add(gmLabel);
    }

    // Nuclei & animated decay flash sparks
    const maxNuclei = 120;
    const nuclei: {
      mesh: THREE.Mesh;
      flash: THREE.Mesh;
      spark: THREE.Mesh;
      sparkDir: THREE.Vector3;
      basePos: THREE.Vector3;
      decayAt: number;
      wasDecayed: boolean;
      flashTimer: number;
    }[] = [];
    const geo = new THREE.SphereGeometry(0.125, 14, 14);
    const flashGeo = new THREE.SphereGeometry(0.22, 12, 12);
    const sparkGeo = new THREE.OctahedronGeometry(0.065, 0);

    for (let i = 0; i < maxNuclei; i++) {
      const m = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          color: 0xfbbf24,
          emissive: 0xd97706,
          emissiveIntensity: 0.55,
          roughness: 0.25,
          metalness: 0.15,
        })
      );
      const pos = new THREE.Vector3(
        xShift + 0.05 + (Math.random() - 0.5) * 3.3,
        1.9 + (Math.random() - 0.5) * 2.35,
        (Math.random() - 0.5) * 1.35
      );
      m.position.copy(pos);
      scene.add(m);

      const fMat = new THREE.MeshBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const flash = new THREE.Mesh(flashGeo, fMat);
      flash.position.copy(pos);
      flash.visible = false;
      scene.add(flash);

      const sMat = new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const spark = new THREE.Mesh(sparkGeo, sMat);
      spark.position.copy(pos);
      spark.visible = false;
      scene.add(spark);

      const sparkDir = new THREE.Vector3(
        0.5 + Math.random() * 0.9,
        (Math.random() - 0.5) * 0.9,
        (Math.random() - 0.5) * 0.7
      ).normalize();

      const u = Math.max(0.01, (i + 0.5) / maxNuclei);
      nuclei.push({
        mesh: m,
        flash,
        spark,
        sparkDir,
        basePos: pos.clone(),
        decayAt: -Math.log(u),
        wasDecayed: false,
        flashTimer: 0,
      });
    }

    const decayLabel = createDynamicLabel('t₁/₂ = 5 s, N₀ = 80', '#fbbf24');
    decayLabel.sprite.scale.set(2.0, 0.38, 1);
    decayLabel.sprite.position.set(xShift + 0.05, 3.72, 0);
    scene.add(decayLabel.sprite);

    let geigerPulse = 0;
    return {
      scene,
      cameraPos: (isReal ? [0.25, 2.85, 9.5] : [0.2, 2.85, 8.6]) as [number, number, number],
      targetPos: (isReal ? [0.1, 1.85, 0] : [0.0, 1.85, 0]) as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>) => {
        const tHalf = Number.isFinite(params.tHalf) ? params.tHalf : 5;
        const N0 = Number.isFinite(params.N0) ? params.N0 : 80;
        decayLabel.setText(`t₁/₂ = ${tHalf} s, N₀ = ${N0}`, '#fbbf24');

        const lam = Math.LN2 / Math.max(0.5, tHalf);
        const tNow = elapsed % (tHalf * 4.5);
        let newDecayThisFrame = false;
        let activeCount = 0;

        nuclei.forEach((n, idx) => {
          n.mesh.visible = idx < N0;
          if (!n.mesh.visible) {
            n.flash.visible = false;
            n.spark.visible = false;
            return;
          }
          const decayed = tNow >= n.decayAt / lam;
          if (!decayed) activeCount++;
          if (decayed && !n.wasDecayed) {
            n.flashTimer = 0.42;
            newDecayThisFrame = true;
          }
          n.wasDecayed = decayed;

          const mat = n.mesh.material as THREE.MeshStandardMaterial;
          if (decayed) {
            mat.color.setHex(0x475569);
            mat.emissive.setHex(0x0f172a);
            mat.emissiveIntensity = 0.06;
          } else {
            mat.color.setHex(0xfbbf24);
            mat.emissive.setHex(0xd97706);
            mat.emissiveIntensity = 0.58;
          }

          if (n.flashTimer > 0) {
            n.flashTimer = Math.max(0, n.flashTimer - Math.min(dt, 0.05));
            const frac = n.flashTimer / 0.42;
            n.flash.visible = true;
            const s = 1 + (1 - frac) * 2.4;
            n.flash.scale.set(s, s, s);
            (n.flash.material as THREE.MeshBasicMaterial).opacity = frac * 0.85;

            n.spark.visible = true;
            n.spark.position.copy(n.basePos).addScaledVector(n.sparkDir, (1 - frac) * 1.45);
            n.spark.rotation.x += 0.25;
            n.spark.rotation.y += 0.3;
            (n.spark.material as THREE.MeshBasicMaterial).opacity = frac;
          } else {
            n.flash.visible = false;
            n.spark.visible = false;
          }
        });

        // Cherenkov glow scales smoothly with remaining radioactive fraction
        const activeFrac = N0 > 0 ? activeCount / N0 : 0;
        cherenkovLight.intensity = 0.4 + activeFrac * 1.8;
        cherenkovAuraMat.opacity = 0.04 + activeFrac * 0.12;

        if (newDecayThisFrame) geigerPulse = 0.28;
        if (geigerLedMat && geigerLight) {
          geigerPulse = Math.max(0, geigerPulse - Math.min(dt, 0.05));
          const intensity = geigerPulse / 0.28;
          geigerLedMat.emissiveIntensity = 0.15 + intensity * 2.8;
          geigerLight.intensity = intensity * 4.5;
        }
      },
      dispose: cleanup,
    };
  }

  // =========================================================================
  // 3. PRIMARY CIRCUIT — Wooden Bench, Brass Knife Switch, Borosilicate Bulb
  // =========================================================================
  if (labId === 'primary-circuit') {
    const metalTex = createBrushedMetalTexture('#cbd5e1');
    const woodSampleTex = createLabWoodTexture('#8c5a32', '#59361a');
    const glowTex = createSoftRadialTexture(
      'rgba(255, 251, 210, 0.95)',
      'rgba(251, 191, 36, 0.45)',
      'rgba(251, 191, 36, 0.0)'
    );
    ownedTextures.push(metalTex, woodSampleTex, glowTex);

    scene.add(createWoodenLabBench(8.4, 4.6, ownedTextures, metalTex));

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xeab308,
      map: metalTex,
      metalness: 0.88,
      roughness: 0.22,
    });

    // Contact shadows
    [
      [-2.3, 0, 0.9],
      [2.3, 0, 0.85],
      [0, -1.1, 0.8],
      [0, 1.15, 1.05],
    ].forEach(([sx, sz, r]) => {
      const sh = createSoftContactShadow(r, 0.36);
      sh.position.set(sx, 0.185, sz);
      scene.add(sh);
    });

    // --- Realistic 4.5 V Flat Battery (Pile plate 4.5 V) ---
    const battery = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, 1.32, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.38, metalness: 0.12 })
    );
    battery.position.set(-2.3, 0.84, 0);
    battery.castShadow = true;
    scene.add(battery);

    const batTopCap = new THREE.Mesh(
      new THREE.BoxGeometry(1.14, 0.08, 0.74),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55 })
    );
    batTopCap.position.set(-2.3, 1.52, 0);
    scene.add(batTopCap);

    // Crisp front faceplate
    const batCanvas = document.createElement('canvas');
    batCanvas.width = 256;
    batCanvas.height = 256;
    const batCtx = batCanvas.getContext('2d')!;
    batCtx.fillStyle = '#0369a1';
    batCtx.fillRect(0, 0, 256, 256);
    batCtx.fillStyle = '#0284c7';
    batCtx.fillRect(0, 108, 256, 148);
    batCtx.fillStyle = '#ef4444';
    batCtx.fillRect(18, 20, 92, 66);
    batCtx.fillStyle = '#ffffff';
    batCtx.font = 'bold 54px Inter, sans-serif';
    batCtx.textAlign = 'center';
    batCtx.textBaseline = 'middle';
    batCtx.fillText('+', 64, 54);
    batCtx.fillStyle = '#0f172a';
    batCtx.fillRect(146, 20, 92, 66);
    batCtx.fillStyle = '#f8fafc';
    batCtx.fillText('−', 192, 54);
    batCtx.fillStyle = '#fef08a';
    batCtx.font = 'bold 48px JetBrains Mono, monospace';
    batCtx.fillText('4.5 V', 128, 168);
    batCtx.fillStyle = '#bae6fd';
    batCtx.font = 'bold 20px Inter, sans-serif';
    batCtx.fillText('PILE PLATE ALCALINE', 128, 218);
    const batTex = new THREE.CanvasTexture(batCanvas);
    batTex.colorSpace = THREE.SRGBColorSpace;
    ownedTextures.push(batTex);
    const batFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.98, 1.14),
      new THREE.MeshBasicMaterial({ map: batTex })
    );
    batFace.position.set(-2.3, 0.84, 0.368);
    scene.add(batFace);

    // Brass spring-strip terminals + red/black posts
    const posStrip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 0.04), brassMat);
    posStrip.position.set(-2.58, 1.68, -0.14);
    posStrip.rotation.z = 0.14;
    const negStrip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.44, 0.04), brassMat);
    negStrip.position.set(-2.02, 1.74, 0.14);
    negStrip.rotation.z = -0.14;
    const posCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.14, 16),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
    );
    posCollar.position.set(-2.58, 1.6, -0.14);
    const negCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.14, 16),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 })
    );
    negCollar.position.set(-2.02, 1.6, 0.14);
    scene.add(posStrip, negStrip, posCollar, negCollar);

    const bLabel = createTextSprite('Pile 4.5 V (+ / −)', '#38bdf8');
    bLabel.position.set(-2.3, 2.25, 0);
    scene.add(bLabel);

    // --- Borosilicate Glowing Filament Bulb (IOR 1.52) with Volumetric Warm Glow Halo ---
    const socketBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.52, 0.16, 24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55 })
    );
    socketBase.position.set(2.3, 0.26, 0);
    const brassSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.32, 22), brassMat);
    brassSocket.position.set(2.3, 0.48, 0);
    scene.add(socketBase, brassSocket);

    // Internal filament leads & glowing tungsten coil
    const leadMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 });
    const leadL = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 8), leadMat);
    leadL.position.set(2.21, 0.78, 0);
    const leadR = leadL.clone();
    leadR.position.set(2.39, 0.78, 0);
    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0x78716c,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.05,
      roughness: 0.3,
      metalness: 0.7,
    });
    const filament = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.02, 10, 24, Math.PI), filamentMat);
    filament.position.set(2.3, 0.94, 0);
    scene.add(leadL, leadR, filament);

    // Borosilicate glass bulb envelope
    const bulbGlassMat = createGlassMaterial(1.52, 0xfffbeb, 0.3);
    const bulbGlass = new THREE.Mesh(new THREE.SphereGeometry(0.44, 28, 28), bulbGlassMat);
    bulbGlass.position.set(2.3, 0.96, 0);
    scene.add(bulbGlass);

    // Volumetric warm glow halo sprite
    const glowHaloMat = new THREE.SpriteMaterial({
      map: glowTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glowHalo = new THREE.Sprite(glowHaloMat);
    glowHalo.scale.set(2.25, 2.25, 1);
    glowHalo.position.set(2.3, 0.98, 0);
    scene.add(glowHalo);

    const lLight = new THREE.PointLight(0xfde047, 0, 7.5);
    lLight.position.set(2.3, 1.15, 0);
    scene.add(lLight);

    if (isReal) {
      const cone = new THREE.Mesh(
        new THREE.CylinderGeometry(0.62, 0.34, 0.56, 24, 1, true),
        new THREE.MeshStandardMaterial({
          color: 0x475569,
          map: metalTex,
          metalness: 0.85,
          roughness: 0.22,
          side: THREE.DoubleSide,
        })
      );
      cone.position.set(2.3, 0.65, 0);
      scene.add(cone);
      const tLabel = createTextSprite('Testeur / Lampe de poche', '#fde68a');
      tLabel.position.set(1.92, 1.85, 0);
      scene.add(tLabel);
    } else {
      const lampLabel = createTextSprite('Lampe à filament', '#fde68a');
      lampLabel.scale.set(1.45, 0.32, 1);
      lampLabel.position.set(2.3, 1.82, 0);
      scene.add(lampLabel);
    }

    // --- Articulated Brass Knife Switch K ---
    const swBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 0.16, 0.52),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.15 })
    );
    swBase.position.set(0, 0.26, -1.1);
    swBase.castShadow = true;
    scene.add(swBase);

    const postGeo = new THREE.CylinderGeometry(0.07, 0.075, 0.24, 14);
    const postL = new THREE.Mesh(postGeo, brassMat);
    postL.position.set(-0.42, 0.42, -1.1);
    const postR = new THREE.Mesh(postGeo, brassMat);
    postR.position.set(0.42, 0.42, -1.1);
    // Brass contact jaw on right post
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.16), brassMat);
    jaw.position.set(0.42, 0.52, -1.1);
    scene.add(postL, postR, jaw);

    const swPivot = new THREE.Group();
    swPivot.position.set(-0.42, 0.5, -1.1);
    scene.add(swPivot);

    const swBlade = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.055, 0.085), brassMat);
    swBlade.position.set(0.44, 0, 0);
    swPivot.add(swBlade);

    const swHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.055, 0.22, 14),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
    );
    swHandle.rotation.z = Math.PI / 2;
    swHandle.position.set(0.96, 0.02, 0);
    swPivot.add(swHandle);

    const swLabel = createTextSprite('Interrupteur à couteau K', '#f8fafc');
    swLabel.scale.set(1.85, 0.34, 1);
    swLabel.position.set(0, 1.25, -1.1);
    scene.add(swLabel);

    // --- Material Sample Bar between Brass Test Clips ---
    const clipL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.28, 0.24), brassMat);
    clipL.position.set(-0.88, 0.42, 1.15);
    const clipR = clipL.clone();
    clipR.position.x = 0.88;
    scene.add(clipL, clipR);

    const sampleMat = new THREE.MeshPhysicalMaterial({
      color: 0xd97706,
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 0.4,
      transparent: false,
      opacity: 1,
      ior: 1.52,
    });
    const sample = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.28, 0.44), sampleMat);
    sample.position.set(0, 0.42, 1.15);
    sample.castShadow = true;
    scene.add(sample);

    // Insulated lab wires
    scene.add(
      createWire(
        [
          [-2.3, 0.42, -0.36],
          [-2.3, 0.42, -1.1],
          [-0.42, 0.42, -1.1],
        ],
        0xef4444,
        0.04
      )
    );
    scene.add(
      createWire(
        [
          [0.42, 0.42, -1.1],
          [2.3, 0.42, -1.1],
          [2.3, 0.42, 1.15],
          [0.88, 0.42, 1.15],
        ],
        0x38bdf8,
        0.04
      )
    );
    scene.add(
      createWire(
        [
          [-0.88, 0.42, 1.15],
          [-2.3, 0.42, 1.15],
          [-2.3, 0.42, 0.36],
        ],
        0x1e293b,
        0.04
      )
    );

    const matColors = [0xd97706, 0x94a3b8, 0xec4899, 0xa16207, 0xdbeafe];
    const matNames = ['Cuivre', 'Fer', 'Plastique', 'Bois', 'Verre'];

    const matLabel = createDynamicLabel('Cuivre (Conducteur)', '#34d399');
    matLabel.sprite.scale.set(1.8, 0.36, 1);
    matLabel.sprite.position.set(0, 1.08, 1.15);
    scene.add(matLabel.sprite);

    const mainWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.3, 0.5, -0.45),
      new THREE.Vector3(-2.3, 0.5, -1.1),
      new THREE.Vector3(0, 0.5, -1.1),
      new THREE.Vector3(2.3, 0.5, -1.1),
      new THREE.Vector3(2.3, 0.5, 1.15),
      new THREE.Vector3(0.95, 0.5, 1.15),
    ]);
    const returnWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.95, 0.5, 1.15),
      new THREE.Vector3(-2.3, 0.5, 1.15),
      new THREE.Vector3(-2.3, 0.5, 0.45),
    ]);
    const mainCurrentArrows = createCurrentArrows(mainWireCurve, 7, 0xfacc15);
    const returnCurrentArrows = createCurrentArrows(returnWireCurve, 3, 0xfacc15);
    scene.add(mainCurrentArrows.group, returnCurrentArrows.group);

    let currPhase = 0;
    return {
      scene,
      cameraPos: [0, 4.4, 6.95] as [number, number, number],
      targetPos: [0, 0.72, 0] as [number, number, number],
      update: (dt: number, _e: number, params: Record<string, number>, playing: boolean) => {
        const idx = Math.max(0, Math.min(matNames.length - 1, Math.round(params.material ?? 0)));
        const isCond = idx === 0 || idx === 1;
        sampleMat.color.setHex(matColors[idx] ?? 0xd97706);
        sampleMat.metalness = isCond ? 0.86 : 0.04;
        sampleMat.roughness = idx === 4 ? 0.06 : idx === 3 ? 0.75 : isCond ? 0.22 : 0.35;
        sampleMat.map = idx === 3 ? woodSampleTex : isCond ? metalTex : null;
        sampleMat.transparent = idx === 4;
        sampleMat.opacity = idx === 4 ? 0.42 : 1.0;
        sampleMat.needsUpdate = true;

        matLabel.setText(
          `${matNames[idx]} (${isCond ? 'Conducteur' : 'Isolant'})`,
          isCond ? '#34d399' : '#f87171'
        );

        const targetAngle = params.closed === 1 ? 0 : 0.76;
        swPivot.rotation.z += (targetAngle - swPivot.rotation.z) * 0.25;

        const lit = params.closed === 1 && isCond;
        filamentMat.emissiveIntensity = lit ? 3.2 : 0.05;
        bulbGlassMat.emissive.setHex(lit ? 0xfbbf24 : 0x000000);
        bulbGlassMat.emissiveIntensity = lit ? 0.42 : 0;
        glowHaloMat.opacity = lit ? 0.88 : 0;
        lLight.intensity = lit ? 4.8 : 0;

        if (lit && playing) {
          currPhase = (currPhase + dt * 0.35) % 1;
        }
        mainCurrentArrows.update(currPhase, lit, false);
        returnCurrentArrows.update(currPhase, lit, false);
      },
      dispose: cleanup,
    };
  }

  // =========================================================================
  // 4. STATES OF MATTER — Real Macroscopic Ice / GLSL Water / Volumetric Steam
  //    + Live Microscopic H₂O Molecular Cutaway in Borosilicate Beaker
  // =========================================================================
  const metalTex = createBrushedMetalTexture('#94a3b8');
  const scaleTex = createBeakerScaleTexture();
  const steamTex = createSoftRadialTexture(
    'rgba(241, 245, 249, 0.72)',
    'rgba(226, 232, 240, 0.32)',
    'rgba(226, 232, 240, 0.0)'
  );
  ownedTextures.push(metalTex, scaleTex, steamTex);

  scene.add(createWoodenLabBench(7.4, 4.6, ownedTextures, metalTex));

  const plateShadow = createSoftContactShadow(1.9, 0.45);
  plateShadow.position.set(0, 0.185, 0);
  scene.add(plateShadow);

  // --- Laboratory Ceramic Heating / Cryogenic Plate + Volumetric Burner Flame ---
  const plateHousing = new THREE.Mesh(
    new THREE.BoxGeometry(3.35, 0.3, 2.95),
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      map: metalTex,
      roughness: 0.42,
      metalness: 0.58,
    })
  );
  plateHousing.position.set(0, 0.33, 0);
  plateHousing.castShadow = true;
  plateHousing.receiveShadow = true;
  scene.add(plateHousing);

  // Front control knob & status LED on the hotplate
  const dialKnob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.12, 0.12, 18),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.5 })
  );
  dialKnob.rotation.x = Math.PI / 2;
  dialKnob.position.set(1.15, 0.33, 1.5);
  scene.add(dialKnob);

  const thermalPlateMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    emissive: 0x0f172a,
    emissiveIntensity: 0.2,
    roughness: 0.32,
    metalness: 0.45,
  });
  const thermalPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.56, 0.08, 36), thermalPlateMat);
  thermalPlate.position.set(0, 0.52, 0);
  scene.add(thermalPlate);

  // Glowing red-hot ceramic coil rings embedded in the heating plate
  const coilMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    emissive: 0xf97316,
    emissiveIntensity: 0.0,
    roughness: 0.3,
  });
  [0.52, 0.92, 1.28].forEach((r) => {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(r, 0.032, 10, 36), coilMat);
    coil.rotation.x = Math.PI / 2;
    coil.position.set(0, 0.565, 0);
    scene.add(coil);
  });

  // Volumetric burner flame ring underneath beaker when hot (T >= 60 °C)
  const flameMat = createFlameShaderMaterial();
  const burnerFlames: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 14, 6, true), flameMat);
    f.position.set(Math.cos(ang) * 0.72, 0.76, Math.sin(ang) * 0.72);
    f.visible = false;
    scene.add(f);
    burnerFlames.push(f);
  }

  // Cryogenic frost halo ring when cold (T < 0 °C)
  const frostHaloMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0,
    roughness: 0.15,
    clearcoat: 1.0,
  });
  const frostHalo = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.09, 14, 40), frostHaloMat);
  frostHalo.rotation.x = Math.PI / 2;
  frostHalo.position.set(0, 0.58, 0);
  scene.add(frostHalo);

  const plateLight = new THREE.PointLight(0x38bdf8, 0.4, 5.2);
  plateLight.position.set(0, 0.85, 0);
  scene.add(plateLight);

  // --- Photorealistic Borosilicate Glass Beaker (IOR 1.52 + Graduated Scale) ---
  const beakerBaseY = 0.58;
  const beakerH = 2.45;
  const beakerR = 1.42;
  const beakerGlassMat = createGlassMaterial(1.52, 0xeef8ff, 0.25);

  const beakerWall = new THREE.Mesh(
    new THREE.CylinderGeometry(beakerR, beakerR - 0.05, beakerH, 48, 1, true),
    beakerGlassMat
  );
  beakerWall.position.set(0, beakerBaseY + beakerH / 2, 0);
  scene.add(beakerWall);

  const beakerBottom = new THREE.Mesh(
    new THREE.CylinderGeometry(beakerR - 0.05, beakerR - 0.05, 0.06, 40),
    beakerGlassMat
  );
  beakerBottom.position.set(0, beakerBaseY + 0.03, 0);
  scene.add(beakerBottom);

  const beakerRim = new THREE.Mesh(
    new THREE.TorusGeometry(beakerR, 0.036, 14, 48),
    beakerGlassMat
  );
  beakerRim.rotation.x = Math.PI / 2;
  beakerRim.position.set(0, beakerBaseY + beakerH, 0);
  scene.add(beakerRim);

  // White graduated volume scale overlay
  const scaleOverlay = new THREE.Mesh(
    new THREE.CylinderGeometry(beakerR + 0.006, beakerR - 0.044, beakerH * 0.92, 48, 1, true),
    new THREE.MeshBasicMaterial({
      map: scaleTex,
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
    })
  );
  scaleOverlay.position.set(0, beakerBaseY + beakerH / 2, 0);
  scene.add(scaleOverlay);

  // --- MACROSCOPIC LAYER 1: Sparkling Crystalline Ice Block (Solid, T < 0 °C) ---
  const iceGroup = new THREE.Group();
  iceGroup.position.set(0, beakerBaseY + 0.08, 0);
  const iceMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.08,
    ior: 1.31,
    transmission: 0.72,
    thickness: 0.85,
    roughness: 0.08,
    metalness: 0.02,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    transparent: true,
    opacity: 0.82,
  });
  const iceCore = new THREE.Mesh(new THREE.CylinderGeometry(1.24, 1.2, 1.18, 9), iceMat);
  iceCore.position.y = 0.59;
  iceGroup.add(iceCore);

  // Crystalline frost facets inside/around the ice block
  const shardGeo = new THREE.OctahedronGeometry(0.42, 0);
  const shardMat = new THREE.MeshPhysicalMaterial({
    color: 0xf0f9ff,
    ior: 1.31,
    transmission: 0.65,
    roughness: 0.06,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.72,
  });
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.3;
    const shard = new THREE.Mesh(shardGeo, shardMat);
    shard.scale.set(0.9, 1.35, 0.7);
    shard.position.set(Math.cos(ang) * 0.62, 0.62 + (i % 2) * 0.22, Math.sin(ang) * 0.62);
    shard.rotation.set(0.3 * i, ang, 0.25);
    iceGroup.add(shard);
  }
  scene.add(iceGroup);

  // --- MACROSCOPIC LAYER 2: Real Shimmering GLSL Liquid Water + Meniscus + Boiling Bubbles ---
  const liquidGroup = new THREE.Group();
  scene.add(liquidGroup);

  const liquidHeightMax = 1.24;
  const liquidColMat = createRealisticWaterMaterial(0x0ea5e9, 0.52);
  liquidColMat.depthWrite = false;
  const liquidColumn = new THREE.Mesh(
    new THREE.CylinderGeometry(1.33, 1.29, liquidHeightMax, 44),
    liquidColMat
  );
  liquidColumn.position.set(0, beakerBaseY + 0.06 + liquidHeightMax / 2, 0);
  liquidGroup.add(liquidColumn);

  // Seamless continuous circular GLSL water surface (zero inner hole)
  const beakerWaterMat = createWaterWaveShaderMaterial({
    mode: 2,
    deepColor: 0x0284c7,
    shallowColor: 0x7dd3fc,
    opacity: 0.78,
  });
  const waterTopGeo = new THREE.CircleGeometry(0.95, 48);
  const waterTopSurface = new THREE.Mesh(waterTopGeo, beakerWaterMat);
  waterTopSurface.rotation.x = -Math.PI / 2;
  waterTopSurface.scale.set(1.33 / 0.95, 1.33 / 0.95, 1);
  waterTopSurface.position.set(0, beakerBaseY + 0.06 + liquidHeightMax, 0);
  liquidGroup.add(waterTopSurface);

  // Bright concave meniscus ring hugging the inner borosilicate wall
  const meniscusMat = new THREE.MeshPhysicalMaterial({
    color: 0xbae6fd,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.25,
    transparent: true,
    opacity: 0.82,
    roughness: 0.04,
    clearcoat: 1.0,
  });
  const meniscusRing = new THREE.Mesh(new THREE.TorusGeometry(1.31, 0.036, 12, 48), meniscusMat);
  meniscusRing.rotation.x = Math.PI / 2;
  meniscusRing.position.set(0, beakerBaseY + 0.075 + liquidHeightMax, 0);
  liquidGroup.add(meniscusRing);

  // Rising bubbles as T approaches 100 °C
  const bubbleCount = 30;
  const bubbleGeo = new THREE.SphereGeometry(0.055, 10, 10);
  const bubbleMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    roughness: 0.05,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.72,
  });
  const bubbles: { mesh: THREE.Mesh; r: number; ang: number; phase: number; speed: number; scale: number }[] = [];
  for (let i = 0; i < bubbleCount; i++) {
    const bm = new THREE.Mesh(bubbleGeo, bubbleMat);
    const scale = 0.55 + Math.random() * 0.95;
    bm.scale.setScalar(scale);
    bm.visible = false;
    liquidGroup.add(bm);
    bubbles.push({
      mesh: bm,
      r: Math.sqrt(Math.random()) * 1.12,
      ang: Math.random() * Math.PI * 2,
      phase: Math.random(),
      speed: 0.45 + Math.random() * 0.85,
      scale,
    });
  }

  // --- MACROSCOPIC LAYER 3: Billowing Rising Volumetric Steam Clouds (Gas, T >= 85 °C) ---
  const steamCount = 24;
  const steamPuffs: {
    sprite: THREE.Sprite;
    mat: THREE.SpriteMaterial;
    phase: number;
    r: number;
    ang: number;
    speed: number;
  }[] = [];
  for (let i = 0; i < steamCount; i++) {
    const smat = new THREE.SpriteMaterial({
      map: steamTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(smat);
    scene.add(sp);
    steamPuffs.push({
      sprite: sp,
      mat: smat,
      phase: i / steamCount,
      r: Math.random() * 0.85,
      ang: Math.random() * Math.PI * 2,
      speed: 0.24 + Math.random() * 0.2,
    });
  }

  // --- 3D Thermometer beside the Beaker ---
  const thermX = 2.18;
  const thermStand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 2.7, 12),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, map: metalTex, metalness: 0.85, roughness: 0.25 })
  );
  thermStand.position.set(thermX + 0.38, 1.52, -0.15);
  const thermClamp = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.08, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.6 })
  );
  thermClamp.position.set(thermX + 0.2, 2.35, -0.06);
  scene.add(thermStand, thermClamp);

  const thermGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 2.55, 20),
    createGlassMaterial(1.52, 0xeef8ff, 0.36)
  );
  thermGlass.position.set(thermX, 1.85, 0);
  scene.add(thermGlass);

  const thermBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 18, 18),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.48 })
  );
  thermBulb.position.set(thermX, 0.55, 0);
  scene.add(thermBulb);

  const mercuryMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 0.55,
  });
  const mercuryCol = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.0, 14), mercuryMat);
  mercuryCol.position.set(thermX, 1.1, 0);
  scene.add(mercuryCol);

  const tickMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
  for (let t = 0; t <= 6; t++) {
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.03), tickMat);
    tick.position.set(thermX + 0.14, 0.8 + t * 0.34, 0.05);
    scene.add(tick);
  }

  const y0C = 0.62 + 0.2 + (30 / 170) * 2.05;
  const y100C = 0.62 + 0.2 + (130 / 170) * 2.05;
  const tick0 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.04), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  tick0.position.set(thermX + 0.18, y0C, 0.06);
  const tick100 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.04), new THREE.MeshBasicMaterial({ color: 0xfb7185 }));
  tick100.position.set(thermX + 0.18, y100C, 0.06);
  scene.add(tick0, tick100);

  const label0C = createTextSprite('0 °C', '#7dd3fc');
  label0C.scale.set(1.15, 0.26, 1);
  label0C.position.set(thermX + 0.8, y0C, 0);
  const label100C = createTextSprite('100 °C', '#fda4af');
  label100C.scale.set(1.12, 0.26, 1);
  label100C.position.set(thermX + 0.84, y100C, 0);
  scene.add(label0C, label100C);

  const thermLabel = createTextSprite(isReal ? "Cycle de l'eau (T°C)" : 'Thermomètre (°C)', '#fca5a5');
  thermLabel.position.set(thermX, 3.4, 0);
  scene.add(thermLabel);

  const tempLiveLabel = createDynamicLabel('T = 25 °C · Liquide', '#38bdf8');
  tempLiveLabel.sprite.scale.set(2.15, 0.38, 1);
  tempLiveLabel.sprite.position.set(0, 3.55, 0);
  scene.add(tempLiveLabel.sprite);

  // --- MICROSCOPIC MOLECULAR CUTAWAY: Sleek Translucent H₂O Molecules ---
  const count = 48;
  const oGeo = new THREE.SphereGeometry(0.088, 12, 12);
  const hGeo = new THREE.SphereGeometry(0.052, 10, 10);
  const oMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.28,
    roughness: 0.12,
    clearcoat: 0.9,
    transparent: true,
    opacity: 0.72,
  });
  const hMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    emissive: 0xbae6fd,
    emissiveIntensity: 0.15,
    roughness: 0.15,
    transparent: true,
    opacity: 0.78,
  });

  const molecules: THREE.Group[] = [];
  for (let i = 0; i < count; i++) {
    const mol = new THREE.Group();
    const oAtom = new THREE.Mesh(oGeo, oMat);
    const h1 = new THREE.Mesh(hGeo, hMat);
    h1.position.set(0.075, 0.052, 0);
    const h2 = new THREE.Mesh(hGeo, hMat);
    h2.position.set(-0.075, 0.052, 0);
    mol.add(oAtom, h1, h2);
    mol.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    scene.add(mol);
    molecules.push(mol);
  }

  // Real-time 3D Lennard-Jones Molecular Dynamics engine (Velocity-Verlet + Berendsen thermostat)
  const mdSystem = new MolecularDynamicsSystem(count, {
    radius: 1.06,
    yMin: beakerBaseY + 0.16,
    yMax: beakerBaseY + 2.15,
    sigma: 0.3,
    epsilon: 0.65,
  });
  for (let w = 0; w < 24; w++) mdSystem.step(0.016, 25);
  molecules.forEach((mol, idx) => {
    const mp = mdSystem.particles[idx];
    mol.position.set(mp.x, mp.y, mp.z);
  });

  return {
    scene,
    cameraPos: [0.45, 3.05, 7.35] as [number, number, number],
    targetPos: [0.35, 1.72, 0] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const T = Number.isFinite(params.temp) ? params.temp : 25;
      const safeDt = Math.min(dt, 0.05);

      const stateLabel =
        T < 0 ? 'Solide (Glace)' : T === 0 ? 'Fusion (0 °C)' : T < 100 ? 'Liquide (Eau)' : T === 100 ? 'Ébullition' : 'Gaz (Vapeur)';
      const tempTextColor = T < 0 ? '#bae6fd' : T < 100 ? '#38bdf8' : '#fb7185';
      tempLiveLabel.setText(`T = ${T} °C · ${stateLabel}`, tempTextColor);

      // Smooth phase weights
      const iceFrac = T <= -4 ? 1 : T >= 4 ? 0 : (4 - T) / 8;
      const gasFrac = T <= 85 ? 0 : T >= 106 ? 1 : (T - 85) / 21;
      const liqFrac = Math.max(0, 1 - iceFrac) * (1 - gasFrac * 0.72);

      // Heating / Cooling plate & burner flame visual response
      if (T < 0) {
        const coldFrac = Math.min(1, Math.abs(T) / 22);
        thermalPlateMat.color.setHex(0x38bdf8);
        thermalPlateMat.emissive.setHex(0x0284c7);
        thermalPlateMat.emissiveIntensity = 0.4 + coldFrac * 0.85;
        coilMat.emissiveIntensity = 0;
        frostHaloMat.opacity = 0.35 + coldFrac * 0.5;
        frostHalo.visible = true;
        plateLight.color.setHex(0x38bdf8);
        plateLight.intensity = 1.2 + coldFrac;
        burnerFlames.forEach((f) => (f.visible = false));
      } else if (T < 55) {
        thermalPlateMat.color.setHex(0x334155);
        thermalPlateMat.emissive.setHex(0x0f172a);
        thermalPlateMat.emissiveIntensity = 0.12;
        coilMat.emissiveIntensity = 0;
        frostHalo.visible = false;
        plateLight.intensity = 0.15;
        burnerFlames.forEach((f) => (f.visible = false));
      } else {
        const hotFrac = Math.min(1, (T - 55) / 65);
        thermalPlateMat.color.setHex(0x7c2d12);
        thermalPlateMat.emissive.setHex(0xf97316);
        thermalPlateMat.emissiveIntensity = 0.35 + hotFrac * 1.45;
        coilMat.emissiveIntensity = 0.6 + hotFrac * 2.4;
        frostHalo.visible = false;
        plateLight.color.setHex(0xf97316);
        plateLight.intensity = 1.1 + hotFrac * 2.6;
        flameMat.uniforms.uTime.value = elapsed;
        flameMat.uniforms.uComplete.value = 0.45 + hotFrac * 0.55;
        burnerFlames.forEach((f) => {
          f.visible = hotFrac > 0.12;
          f.scale.set(0.8 + hotFrac * 0.35, 0.55 + hotFrac * 0.75, 0.8 + hotFrac * 0.35);
        });
      }

      // Thermometer column
      const tNorm = Math.max(0.05, Math.min(1, (T + 30) / 170));
      const colH = 0.2 + tNorm * 2.05;
      mercuryCol.scale.y = colH;
      mercuryCol.position.y = 0.62 + colH / 2;

      // 1. Ice block visibility & melt scaling
      iceGroup.visible = iceFrac > 0.02;
      if (iceGroup.visible) {
        const s = 0.65 + iceFrac * 0.35;
        iceGroup.scale.set(s, iceFrac, s);
        iceMat.opacity = 0.82 * iceFrac;
        shardMat.opacity = 0.72 * iceFrac;
      }

      // 2. Real GLSL liquid water + concave meniscus + boiling bubbles
      liquidGroup.visible = liqFrac > 0.03;
      const curLiqH = Math.max(0.18, liquidHeightMax * liqFrac);
      const waterSurfaceY = beakerBaseY + 0.06 + curLiqH;
      if (liquidGroup.visible) {
        liquidColumn.scale.y = curLiqH / liquidHeightMax;
        liquidColumn.position.y = beakerBaseY + 0.06 + curLiqH / 2;
        liquidColMat.opacity = 0.52 * Math.min(1, liqFrac * 1.4);

        waterTopSurface.position.y = waterSurfaceY;
        meniscusRing.position.y = waterSurfaceY + 0.015;
        meniscusMat.opacity = 0.82 * Math.min(1, liqFrac * 1.4);

        const boilIntensity = T < 55 ? 0 : Math.min(1, (T - 55) / 50);
        beakerWaterMat.uniforms.uTime.value = elapsed * (1 + boilIntensity * 1.8);
        beakerWaterMat.uniforms.uAmplitude.value = 0.018 + boilIntensity * 0.058;
        beakerWaterMat.uniforms.uOpacity.value = 0.78 * Math.min(1, liqFrac * 1.4);

        // Animate rising bubbles
        const activeBubbles = Math.floor(boilIntensity * bubbleCount);
        bubbles.forEach((b, idx) => {
          b.mesh.visible = idx < activeBubbles;
          if (!b.mesh.visible) return;
          if (playing) {
            b.phase = (b.phase + safeDt * b.speed * (0.6 + boilIntensity * 1.4)) % 1;
          }
          const by = beakerBaseY + 0.1 + b.phase * (curLiqH - 0.12);
          const wobble = Math.sin(elapsed * 7 + idx) * 0.04;
          b.mesh.position.set(
            Math.cos(b.ang) * b.r + wobble,
            by,
            Math.sin(b.ang) * b.r
          );
          b.mesh.scale.setScalar(b.scale * (0.6 + b.phase * 0.65));
        });
      }

      // 3. Billowing rising volumetric steam clouds
      const steamIntensity = T < 76 ? 0 : Math.min(1, (T - 76) / 34);
      steamPuffs.forEach((p, idx) => {
        if (steamIntensity <= 0.02) {
          p.sprite.visible = false;
          return;
        }
        p.sprite.visible = true;
        if (playing) {
          p.phase = (p.phase + safeDt * p.speed * (0.7 + steamIntensity * 0.9)) % 1;
        }
        const rise = p.phase;
        const spread = p.r * (0.7 + rise * 1.45);
        const swirl = p.ang + elapsed * 0.45 + idx * 0.2;
        p.sprite.position.set(
          Math.cos(swirl) * spread,
          Math.max(waterSurfaceY, beakerBaseY + 0.85) + rise * 2.55,
          Math.sin(swirl) * spread
        );
        const sz = 0.65 + rise * 1.45;
        p.sprite.scale.set(sz, sz, 1);
        const fadeIn = Math.min(1, rise * 4);
        const fadeOut = Math.max(0, 1 - rise);
        p.mat.opacity = steamIntensity * fadeIn * fadeOut * 0.68;
      });

      // 4. Live Microscopic H₂O Molecular Dynamics inside the macroscopic medium
      if (playing && dt > 0) {
        const subDt = Math.min(dt, 0.032) / 2;
        mdSystem.step(subDt, T);
        mdSystem.step(subDt, T);
      }

      oMat.color.setHex(T < 0 ? 0xbae6fd : T < 100 ? 0x38bdf8 : 0xfb7185);
      oMat.emissive.setHex(T < 0 ? 0x38bdf8 : T < 100 ? 0x0284c7 : 0xe11d48);
      oMat.opacity = T < 0 ? 0.62 : T < 100 ? 0.7 : 0.82;

      const rotSpeed = T < 0 ? 0.01 : T < 100 ? 0.035 : 0.09;
      molecules.forEach((mol, idx) => {
        const mp = mdSystem.particles[idx];
        // Keep liquid/ice molecules neatly within the macroscopic ice/water height, let gas fill the beaker
        const maxY = T >= 100 ? beakerBaseY + 2.3 : Math.max(beakerBaseY + 0.4, waterSurfaceY - 0.12);
        const clampedY = Math.min(mp.y, maxY);
        mol.position.set(mp.x, clampedY, mp.z);
        if (playing) {
          mol.rotation.x += rotSpeed;
          mol.rotation.y += rotSpeed * 0.8;
        }
      });
    },
    dispose: cleanup,
  };
}
