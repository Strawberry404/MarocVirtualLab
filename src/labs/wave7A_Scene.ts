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
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createCausticFloorShaderMaterial,
  createLabWoodTexture,
  createRealisticWaterMaterial,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';

const R_LAMP_OHM = 12.0;
const R_INT_OHM = 0.6;
const R_SHORT_OHM = 0.2;

// ============================================================================
// SHARED PROCEDURAL TEXTURES & BENCH HELPERS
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
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.65, metalness: 0.04 })
    );
    slab.position.y = 0.162;
    slab.receiveShadow = true;
    group.add(slab);
  }
  return group;
}

function createDistanceRailTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, 1024, 128);
  ctx.strokeStyle = '#64748b';
  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 28px Inter, monospace';
  ctx.textAlign = 'center';

  for (let m = 1; m <= 20; m++) {
    const frac = (m - 1) / 19;
    const x = 36 + frac * 952;
    const isMajor = m === 1 || m % 5 === 0;
    ctx.lineWidth = isMajor ? 4 : 2;
    ctx.strokeStyle = m >= 10 ? '#34d399' : '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, isMajor ? 48 : 28);
    ctx.stroke();
    if (isMajor) {
      ctx.fillText(`${m}m`, x, 92);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createBeakerGradTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.78)';
  ctx.fillStyle = 'rgba(241, 245, 249, 0.85)';
  ctx.font = 'bold 18px Inter, monospace';
  for (let i = 1; i <= 4; i++) {
    const y = 230 - i * 44;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(105, y);
    ctx.lineTo(148, y);
    ctx.stroke();
    ctx.fillText(`${i * 50}`, 154, y + 6);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 7A (4 OFFICIAL MOROCCAN 3D LABS)
// ============================================================================

export function createWave7AScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  const disposeAll = () => {
    textures.forEach((t) => t.dispose());
    disposeScene(scene);
  };

  // ==========================================================================
  // 1. WATER-CYCLE-ENVIRONMENT — Diorama Océan + Soleil + Montagne Atlas + Pluie/Neige
  // ==========================================================================
  if (labId === 'water-cycle-environment') {
    const basePlinth = new THREE.Mesh(
      new THREE.BoxGeometry(8.8, 0.36, 4.8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.35 })
    );
    basePlinth.position.y = 0.18;
    basePlinth.receiveShadow = true;
    basePlinth.castShadow = true;
    scene.add(basePlinth);

    const surfaceY = 0.36;

    // Underwater caustic seabed on left side
    const causticMat = createCausticFloorShaderMaterial(0x082f49);
    const seabed = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4), causticMat);
    seabed.rotation.x = -Math.PI / 2;
    seabed.position.set(-2.05, surfaceY + 0.02, 0);
    scene.add(seabed);

    // Animated GLSL ocean waves (mode 1 = traveling swells)
    const oceanMat = createWaterWaveShaderMaterial({
      deepColor: 0x0369a1,
      shallowColor: 0x38bdf8,
      opacity: 0.82,
      mode: 1,
    });
    const oceanMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4, 40, 32), oceanMat);
    oceanMesh.rotation.x = -Math.PI / 2;
    oceanMesh.position.set(-2.05, surfaceY + 0.24, 0);
    scene.add(oceanMesh);

    // Glass front aquarium wall for ocean cross-section realism
    const oceanGlassMat = createGlassMaterial(1.52, 0xbae6fd, 0.24);
    const oceanFrontGlass = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.26, 0.04), oceanGlassMat);
    oceanFrontGlass.position.set(-2.05, surfaceY + 0.13, 2.2);
    scene.add(oceanFrontGlass);

    // Sandy coastline & green valley plains
    const coast = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.32, 4.4),
      new THREE.MeshStandardMaterial({ color: 0xd6b47a, roughness: 0.88, metalness: 0.04 })
    );
    coast.position.set(0.65, surfaceY + 0.16, 0);
    coast.receiveShadow = true;
    coast.castShadow = true;
    scene.add(coast);

    const valley = new THREE.Mesh(
      new THREE.BoxGeometry(3.35, 0.42, 4.4),
      new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.86, metalness: 0.05 })
    );
    valley.position.set(2.55, surfaceY + 0.21, 0);
    valley.receiveShadow = true;
    valley.castShadow = true;
    scene.add(valley);

    // Layered Atlas Mountain peaks
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x57534e,
      roughness: 0.9,
      metalness: 0.08,
      flatShading: true,
    });
    const peakMain = new THREE.Mesh(new THREE.ConeGeometry(1.85, 2.25, 7), rockMat);
    peakMain.position.set(2.6, surfaceY + 1.48, -0.35);
    peakMain.castShadow = true;
    peakMain.receiveShadow = true;
    scene.add(peakMain);

    const peakSub = new THREE.Mesh(new THREE.ConeGeometry(1.35, 1.65, 6), rockMat);
    peakSub.position.set(1.65, surfaceY + 1.15, 0.85);
    peakSub.castShadow = true;
    peakSub.receiveShadow = true;
    scene.add(peakSub);

    // Dynamic snowcaps (bright white & fuller when altitudeTemp <= 0)
    const snowMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.45,
      metalness: 0.04,
      flatShading: true,
      transparent: true,
      opacity: 0.95,
    });
    const snowCapMain = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.05, 7), snowMat);
    snowCapMain.position.set(2.6, surfaceY + 2.1, -0.35);
    snowCapMain.castShadow = true;
    scene.add(snowCapMain);

    const snowCapSub = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.72, 6), snowMat);
    snowCapSub.position.set(1.65, surfaceY + 1.64, 0.85);
    snowCapSub.castShadow = true;
    scene.add(snowCapSub);

    // Glossy winding river returning water from mountain to ocean
    const riverMat = createRealisticWaterMaterial(0x0ea5e9, 0.88);
    const riverCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(2.2, surfaceY + 0.95, 0.25),
      new THREE.Vector3(1.5, surfaceY + 0.46, 0.15),
      new THREE.Vector3(0.85, surfaceY + 0.36, -0.25),
      new THREE.Vector3(0.15, surfaceY + 0.26, -0.1),
    ]);
    const riverMesh = new THREE.Mesh(new THREE.TubeGeometry(riverCurve, 24, 0.13, 10, false), riverMat);
    riverMesh.scale.set(1, 0.35, 1.25);
    scene.add(riverMesh);

    // Stylized pine trees in the valley
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 });
    const treePositions: [number, number][] = [
      [1.2, -1.2],
      [1.55, -1.45],
      [1.1, 1.35],
      [3.3, 1.25],
    ];
    treePositions.forEach(([tx, tz]) => {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.24, 8), trunkMat);
      trunk.position.set(tx, surfaceY + 0.52, tz);
      trunk.castShadow = true;
      const foliage = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.46, 7), leafMat);
      foliage.position.set(tx, surfaceY + 0.78, tz);
      foliage.castShadow = true;
      scene.add(trunk, foliage);
    });

    // Glowing Sun & corona halo on top-left
    const sunGroup = new THREE.Group();
    sunGroup.position.set(-3.15, 3.25, -1.0);
    const sunCoreMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.6,
      roughness: 0.2,
    });
    const sunSphere = new THREE.Mesh(new THREE.SphereGeometry(0.46, 28, 24), sunCoreMat);
    sunGroup.add(sunSphere);
    const sunHaloMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const sunHalo = new THREE.Mesh(new THREE.SphereGeometry(0.72, 24, 20), sunHaloMat);
    sunGroup.add(sunHalo);
    const sunLight = new THREE.PointLight(0xfde68a, 2.2, 16);
    sunGroup.add(sunLight);
    scene.add(sunGroup);

    // Volumetric cloud bank over mountain
    const cloudGroup = new THREE.Group();
    cloudGroup.position.set(1.75, 3.18, 0.05);
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.92,
      metalness: 0.02,
      transparent: true,
      opacity: 0.92,
    });
    const puffOffsets: [number, number, number, number][] = [
      [-0.85, -0.05, 0.1, 0.48],
      [-0.35, 0.16, -0.1, 0.58],
      [0.25, 0.22, 0.05, 0.62],
      [0.85, 0.05, -0.08, 0.52],
      [1.25, -0.08, 0.12, 0.42],
      [0.05, -0.08, 0.35, 0.44],
    ];
    puffOffsets.forEach(([px, py, pz, r]) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 16), cloudMat);
      puff.position.set(px, py, pz);
      puff.castShadow = true;
      cloudGroup.add(puff);
    });
    scene.add(cloudGroup);

    // Rising vapor particles (Ocean -> Clouds)
    const vaporMat = new THREE.MeshBasicMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    });
    const vaporGeo = new THREE.SphereGeometry(0.065, 10, 10);
    const vaporParticles: { mesh: THREE.Mesh; seedX: number; seedZ: number; phase: number }[] = [];
    for (let i = 0; i < 28; i++) {
      const m = new THREE.Mesh(vaporGeo, vaporMat);
      scene.add(m);
      vaporParticles.push({
        mesh: m,
        seedX: -3.5 + ((i * 37) % 100) / 100 * 3.1,
        seedZ: -1.4 + ((i * 53) % 100) / 100 * 2.8,
        phase: i / 28,
      });
    }

    // Falling precipitation particles (Rain streaks vs Snow flakes)
    const rainMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 });
    const snowDropMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.95 });
    const rainGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.24, 6);
    const snowGeo = new THREE.OctahedronGeometry(0.055, 0);
    const rainMeshes: { mesh: THREE.Mesh; ox: number; oz: number; phase: number }[] = [];
    const snowMeshes: { mesh: THREE.Mesh; ox: number; oz: number; phase: number }[] = [];
    for (let i = 0; i < 42; i++) {
      const ox = 0.75 + ((i * 29) % 100) / 100 * 2.55;
      const oz = -1.1 + ((i * 61) % 100) / 100 * 2.2;
      const phase = i / 42;
      const rm = new THREE.Mesh(rainGeo, rainMat);
      const sm = new THREE.Mesh(snowGeo, snowDropMat);
      scene.add(rm, sm);
      rainMeshes.push({ mesh: rm, ox, oz, phase });
      snowMeshes.push({ mesh: sm, ox, oz, phase });
    }

    // Crisp labels positioned cleanly below HUD pill
    const evapLabel = createDynamicLabel('Évaporation : 7.2 mm/j', '#fbbf24');
    evapLabel.sprite.position.set(-2.15, 2.25, 1.15);
    evapLabel.sprite.scale.set(2.15, 0.4, 1);
    scene.add(evapLabel.sprite);

    const precipLabel = createDynamicLabel('Pluie : 5.6 mm/j · Nuages 73 %', '#38bdf8');
    precipLabel.sprite.position.set(2.15, 2.55, 1.35);
    precipLabel.sprite.scale.set(2.55, 0.42, 1);
    scene.add(precipLabel.sprite);

    return {
      scene,
      cameraPos: [0.1, 3.35, 8.2] as [number, number, number],
      targetPos: [0.1, 1.45, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const solarPower = Math.max(200, Math.min(1000, params.solarPower ?? 650));
        const altitudeTemp = Math.max(-15, Math.min(15, params.altitudeTemp ?? 2));
        const solarFrac = (solarPower - 200) / 800;
        const evapRate = 0.011 * solarPower;
        const condensation = Math.min(
          100,
          Math.max(15, 18 + 0.062 * solarPower + (15 - altitudeTemp) * 1.1)
        );
        const precipRate = evapRate * (0.32 + 0.68 * (condensation / 100));
        const isSnow = altitudeTemp <= 0;

        // Animate ocean shader & caustics (freezes cleanly when elapsed stops)
        oceanMat.uniforms.uTime.value = elapsed;
        oceanMat.uniforms.uAmplitude.value = 0.035 + solarFrac * 0.035;
        causticMat.uniforms.uTime.value = elapsed;

        // Sun glow scales with solarPower
        const sunScale = 0.8 + solarFrac * 0.42;
        sunSphere.scale.setScalar(sunScale);
        sunHalo.scale.setScalar(sunScale * (1.0 + 0.06 * Math.sin(elapsed * 2.5)));
        sunCoreMat.emissiveIntensity = 1.0 + solarFrac * 1.4;
        sunLight.intensity = 1.2 + solarFrac * 2.2;

        // Cloud fullness & storm shading
        const cScale = 0.72 + (condensation / 100) * 0.55;
        cloudGroup.scale.set(cScale, 0.75 + (condensation / 100) * 0.38, cScale);
        cloudGroup.position.x = 1.75 + Math.sin(elapsed * 0.45) * 0.16;
        const shade = Math.max(0.48, 0.94 - (condensation / 100) * 0.42);
        cloudMat.color.setRGB(shade, shade + 0.02, shade + 0.05);

        // Snowcap visibility & thickness
        const snowFactor = isSnow ? Math.min(1, 0.55 + Math.abs(altitudeTemp) / 15 * 0.45) : 0.08;
        snowCapMain.visible = snowFactor > 0.12;
        snowCapSub.visible = snowFactor > 0.25;
        snowCapMain.scale.set(0.85 + snowFactor * 0.22, 0.75 + snowFactor * 0.32, 0.85 + snowFactor * 0.22);
        snowCapSub.scale.setScalar(0.8 + snowFactor * 0.25);

        // Rising vapor particles curve from ocean towards cloud bank
        const vaporSpeed = 0.18 + solarFrac * 0.36;
        vaporMat.opacity = 0.22 + solarFrac * 0.48;
        vaporParticles.forEach((p) => {
          const u = (elapsed * vaporSpeed + p.phase) % 1;
          const x = THREE.MathUtils.lerp(p.seedX, p.seedX * 0.25 + 1.1, u * u);
          const y = surfaceY + 0.35 + u * 2.55;
          const z = p.seedZ * (1 - u * 0.45) + Math.sin(elapsed * 2 + p.phase * 12) * 0.08;
          p.mesh.position.set(x, y, z);
          const s = Math.sin(u * Math.PI) * (0.65 + solarFrac * 0.65);
          p.mesh.scale.setScalar(Math.max(0.01, s));
        });

        // Falling precipitation (Rain vs Snow)
        const activeCount = Math.round(12 + (precipRate / 11) * 30);
        const fallSpeed = isSnow ? 0.28 + (precipRate / 11) * 0.2 : 0.95 + (precipRate / 11) * 0.9;
        for (let i = 0; i < rainMeshes.length; i++) {
          const rm = rainMeshes[i];
          const sm = snowMeshes[i];
          const show = i < activeCount;
          rm.mesh.visible = show && !isSnow;
          sm.mesh.visible = show && isSnow;
          if (!show) continue;
          const u = (elapsed * fallSpeed + rm.phase) % 1;
          const y = 3.05 - u * 2.2;
          if (isSnow) {
            const driftX = Math.sin(elapsed * 2.1 + sm.phase * 18) * 0.18;
            sm.mesh.position.set(sm.ox + driftX, y, sm.oz);
            sm.mesh.rotation.y = elapsed * 1.8 + sm.phase * 6;
            sm.mesh.rotation.x = elapsed * 1.2;
          } else {
            rm.mesh.position.set(rm.ox, y, rm.oz);
          }
        }

        evapLabel.setText(`Évaporation : ${evapRate.toFixed(1)} mm/j`, '#fbbf24');
        precipLabel.setText(
          `${isSnow ? 'Neige' : 'Pluie'} : ${precipRate.toFixed(1)} mm/j · Nuages ${condensation.toFixed(0)} %`,
          isSnow ? '#e0f2fe' : '#38bdf8'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 2. PURE-SUBSTANCE-BOILING — Bécher borosilicate + GLSL eau bouillante + brûleur + thermomètre
  // ==========================================================================
  if (labId === 'pure-substance-boiling') {
    const bench = createWoodBench(8.4, 4.2, isReal, textures);
    scene.add(bench);
    const tableY = isReal ? 0.171 : 0.16;

    const metalTex = createBrushedMetalTexture('#94a3b8');
    const gradTex = createBeakerGradTexture();
    textures.push(metalTex, gradTex);

    const metalMat = new THREE.MeshStandardMaterial({
      map: metalTex,
      roughness: 0.34,
      metalness: 0.78,
    });
    const darkIronMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.52,
      metalness: 0.65,
    });

    const shadowCenter = createSoftContactShadow(1.3, 0.45);
    shadowCenter.position.set(-0.3, tableY + 0.004, 0);
    scene.add(shadowCenter);

    // Bunsen burner under tripod
    const burnerX = -0.3;
    const burnerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.1, 24), darkIronMat);
    burnerBase.position.set(burnerX, tableY + 0.05, 0);
    burnerBase.castShadow = true;
    scene.add(burnerBase);

    const burnerTube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.72, 18), metalMat);
    burnerTube.position.set(burnerX, tableY + 0.45, 0);
    burnerTube.castShadow = true;
    scene.add(burnerTube);

    const flameMat = createFlameShaderMaterial();
    const flameMesh = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.68, 20, 8, true), flameMat);
    flameMesh.position.set(burnerX, tableY + 1.08, 0);
    scene.add(flameMesh);

    const burnerLight = new THREE.PointLight(0x38bdf8, 1.4, 6);
    burnerLight.position.set(burnerX, tableY + 1.15, 0.2);
    scene.add(burnerLight);

    // Lab tripod + ceramic wire gauze
    const ringY = tableY + 1.24;
    const tripodRing = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.045, 12, 32), darkIronMat);
    tripodRing.rotation.x = Math.PI / 2;
    tripodRing.position.set(burnerX, ringY, 0);
    tripodRing.castShadow = true;
    scene.add(tripodRing);

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.042, 1.32, 12), darkIronMat);
      leg.position.set(
        burnerX + Math.cos(ang) * 0.78,
        tableY + 0.62,
        Math.sin(ang) * 0.78
      );
      leg.rotation.z = Math.cos(ang) * 0.12;
      leg.rotation.x = -Math.sin(ang) * 0.12;
      leg.castShadow = true;
      scene.add(leg);
    }

    const gauze = new THREE.Mesh(
      new THREE.CylinderGeometry(0.78, 0.78, 0.03, 28),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.65, metalness: 0.55 })
    );
    gauze.position.set(burnerX, ringY + 0.03, 0);
    scene.add(gauze);

    // Borosilicate glass beaker (ALWAYS 3 args with IOR first!)
    const beakerY = ringY + 0.045;
    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);
    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.66, 0.64, 1.55, 36, 1, true),
      glassMat
    );
    beakerWall.position.set(burnerX, beakerY + 0.78, 0);
    beakerWall.castShadow = true;
    scene.add(beakerWall);

    const beakerRim = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.025, 12, 36), glassMat);
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(burnerX, beakerY + 1.55, 0);
    scene.add(beakerRim);

    const beakerBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.04, 32), glassMat);
    beakerBottom.position.set(burnerX, beakerY + 0.02, 0);
    scene.add(beakerBottom);

    const gradOverlay = new THREE.Mesh(
      new THREE.CylinderGeometry(0.665, 0.645, 1.35, 28, 1, true),
      new THREE.MeshBasicMaterial({ map: gradTex, transparent: true, depthWrite: false, side: THREE.DoubleSide })
    );
    gradOverlay.position.set(burnerX, beakerY + 0.74, 0);
    scene.add(gradOverlay);

    // Boiling water volume + GLSL animated water surface
    const liquidMat = createRealisticWaterMaterial(0x0284c7, 0.74);
    const liquidBody = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.59, 0.96, 32), liquidMat);
    liquidBody.position.set(burnerX, beakerY + 0.52, 0);
    scene.add(liquidBody);

    const waterSurfMat = createWaterWaveShaderMaterial({
      deepColor: 0x0369a1,
      shallowColor: 0x7dd3fc,
      opacity: 0.85,
      mode: 2,
    });
    const waterSurf = new THREE.Mesh(new THREE.CircleGeometry(0.6, 36), waterSurfMat);
    waterSurf.rotation.x = -Math.PI / 2;
    waterSurf.position.set(burnerX, beakerY + 1.0, 0);
    scene.add(waterSurf);

    // Boiling bubbles inside liquid
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.72,
      roughness: 0.05,
      clearcoat: 1.0,
    });
    const bubbleGeo = new THREE.SphereGeometry(0.042, 10, 10);
    const bubbles: { mesh: THREE.Mesh; rx: number; rz: number; phase: number }[] = [];
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(bubbleGeo, bubbleMat);
      const ang = i * 2.399;
      const rad = 0.08 + ((i * 19) % 100) / 100 * 0.42;
      scene.add(m);
      bubbles.push({
        mesh: m,
        rx: Math.cos(ang) * rad,
        rz: Math.sin(ang) * rad,
        phase: i / 24,
      });
    }

    // Rising steam puffs above beaker
    const steamMat = new THREE.MeshBasicMaterial({
      color: 0xf1f5f9,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    const steamGeo = new THREE.SphereGeometry(0.16, 12, 12);
    const steamPuffs: { mesh: THREE.Mesh; phase: number; ox: number }[] = [];
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(steamGeo, steamMat);
      scene.add(m);
      steamPuffs.push({
        mesh: m,
        phase: i / 14,
        ox: (Math.sin(i * 1.9) * 0.25),
      });
    }

    // Retort stand + clamp + glass thermometer dipped into beaker
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.1, 1.1), darkIronMat);
    standBase.position.set(-1.95, tableY + 0.05, -0.3);
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    scene.add(standBase);

    const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.65, 16), metalMat);
    standRod.position.set(-1.95, tableY + 1.88, -0.3);
    standRod.castShadow = true;
    scene.add(standRod);

    const clampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.65, 12), metalMat);
    clampArm.rotation.z = Math.PI / 2;
    clampArm.position.set(-1.12, beakerY + 1.95, -0.15);
    clampArm.castShadow = true;
    scene.add(clampArm);

    const thermX = burnerX + 0.18;
    const thermTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 2.15, 16),
      createGlassMaterial(1.52, 0xf8fafc, 0.34)
    );
    thermTube.position.set(thermX, beakerY + 1.45, 0.02);
    scene.add(thermTube);

    const thermBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 14, 14),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.45 })
    );
    thermBulb.position.set(thermX, beakerY + 0.42, 0.02);
    scene.add(thermBulb);

    const mercuryCol = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 1.0, 10),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.6 })
    );
    mercuryCol.position.set(thermX, beakerY + 0.92, 0.02);
    scene.add(mercuryCol);

    // Side reagent jar (Sel NaCl) that highlights when salt water is selected
    const saltJarGroup = new THREE.Group();
    saltJarGroup.position.set(1.75, tableY, 0.2);
    const jarGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.78, 24),
      createGlassMaterial(1.52, 0xfef3c7, 0.3)
    );
    jarGlass.position.y = 0.39;
    jarGlass.castShadow = true;
    const saltFill = new THREE.Mesh(
      new THREE.CylinderGeometry(0.31, 0.31, 0.48, 24),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85, metalness: 0.02 })
    );
    saltFill.position.y = 0.26;
    const jarCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.14, 24),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45 })
    );
    jarCap.position.y = 0.84;
    jarCap.castShadow = true;
    saltJarGroup.add(jarGlass, saltFill, jarCap);
    scene.add(saltJarGroup);

    // Digital thermometer/chrono unit on the right
    const readoutMeter = createMultimeter([1.95, tableY, -0.9], 'THERMOMÈTRE');
    scene.add(readoutMeter.group);

    // Crisp labels below HUD pill
    const mainLabel = createDynamicLabel('Eau pure : 100.0 °C (Palier fixe)', '#38bdf8');
    mainLabel.sprite.position.set(-0.3, beakerY + 2.55, 0.25);
    mainLabel.sprite.scale.set(2.55, 0.42, 1);
    scene.add(mainLabel.sprite);

    const jarLabel = createDynamicLabel('Sel NaCl (Mélange)', '#fbbf24');
    jarLabel.sprite.position.set(1.75, tableY + 1.25, 0.2);
    jarLabel.sprite.scale.set(1.75, 0.36, 1);
    scene.add(jarLabel.sprite);

    return {
      scene,
      cameraPos: [0.35, 2.75, 6.6] as [number, number, number],
      targetPos: [0.1, 1.65, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const isSalt = Math.round(params.sampleType ?? 0) === 1;
        const heatTime = Math.max(0, Math.min(12, params.heatTime ?? 6));
        const boilStart = isSalt ? 101.5 : 100.0;
        const tempC =
          heatTime <= 5
            ? 20 + ((boilStart - 20) / 5) * heatTime
            : boilStart + (isSalt ? (4.5 / 7) * (heatTime - 5) : 0);
        const isBoiling = heatTime >= 5.0;
        const boilIntensity = isBoiling ? 1.0 : Math.max(0, (heatTime - 2.5) / 2.5) * 0.45;

        // Animate Bunsen burner flame
        flameMat.uniforms.uTime.value = elapsed;
        flameMat.uniforms.uComplete.value = heatTime > 0.1 ? 0.92 : 0.2;
        flameMesh.visible = heatTime > 0.05;
        burnerLight.intensity = heatTime > 0.05 ? 1.4 + 0.18 * Math.sin(elapsed * 14) : 0.1;

        // Tint liquid slightly amber-cyan for salt water vs pure sky blue
        liquidMat.color.setHex(isSalt ? 0x0ea5e9 : 0x0284c7);
        saltJarGroup.scale.setScalar(isSalt ? 1.08 : 0.92);
        jarLabel.sprite.visible = isSalt;

        // Animate boiling water surface
        waterSurfMat.uniforms.uTime.value = elapsed;
        waterSurfMat.uniforms.uAmplitude.value = 0.008 + boilIntensity * 0.048;
        waterSurfMat.uniforms.uFrequency.value = 1.4 + boilIntensity * 2.4;

        // Animate rising boiling bubbles
        bubbles.forEach((b) => {
          b.mesh.visible = boilIntensity > 0.08;
          if (!b.mesh.visible) return;
          const u = (elapsed * (0.65 + boilIntensity * 1.15) + b.phase) % 1;
          b.mesh.position.set(
            burnerX + b.rx + Math.sin(elapsed * 5 + b.phase * 10) * 0.03,
            beakerY + 0.08 + u * 0.88,
            b.rz
          );
          const s = (0.4 + u * 0.8) * boilIntensity;
          b.mesh.scale.setScalar(Math.max(0.01, s));
        });

        // Animate rising steam above beaker
        steamMat.opacity = isBoiling ? 0.36 : boilIntensity * 0.16;
        steamPuffs.forEach((sp) => {
          sp.mesh.visible = boilIntensity > 0.2;
          if (!sp.mesh.visible) return;
          const u = (elapsed * 0.42 + sp.phase) % 1;
          sp.mesh.position.set(
            burnerX + sp.ox + Math.sin(elapsed * 1.8 + sp.phase * 9) * 0.14,
            beakerY + 1.15 + u * 1.35,
            Math.cos(elapsed * 1.4 + sp.phase * 7) * 0.1
          );
          const s = (0.55 + u * 1.25) * Math.sin(u * Math.PI);
          sp.mesh.scale.setScalar(Math.max(0.01, s));
        });

        // Thermometer mercury column scales from 20..110 °C
        const fracT = Math.max(0.05, Math.min(1, (tempC - 15) / 95));
        const colH = 0.2 + fracT * 1.55;
        mercuryCol.scale.set(1, colH, 1);
        mercuryCol.position.y = beakerY + 0.45 + colH * 0.5;

        readoutMeter.setReading(
          `${tempC.toFixed(1)} °C`,
          isBoiling ? (isSalt ? '#fb7185' : '#38bdf8') : '#fbbf24'
        );
        mainLabel.setText(
          `${isSalt ? 'Eau salée' : 'Eau pure'} : ${tempC.toFixed(1)} °C ${isBoiling ? (isSalt ? '(↑ sans palier)' : '(Palier 100 °C)') : '(Chauffage)'}`,
          isBoiling ? (isSalt ? '#fb7185' : '#38bdf8') : '#fbbf24'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 3. SHORT-CIRCUIT-SAFETY — Circuit 3D + Lampe + Fusible verre + Shunt cuivre & étincelles
  // ==========================================================================
  if (labId === 'short-circuit-safety') {
    const bench = createWoodBench(8.8, 4.4, isReal, textures);
    scene.add(bench);
    const tableY = isReal ? 0.171 : 0.16;

    const metalTex = createBrushedMetalTexture('#cbd5e1');
    textures.push(metalTex);
    const metalMat = new THREE.MeshStandardMaterial({
      map: metalTex,
      roughness: 0.3,
      metalness: 0.82,
    });

    // DC Generator on left
    const gen = createRealisticGenerator([-2.7, tableY, -0.45]);
    scene.add(gen.group);

    // Digital Ammeter at front-left
    const ammeter = createMultimeter([-2.3, tableY, 1.15], 'AMPÈREMÈTRE');
    scene.add(ammeter.group);

    // Glass Cartridge Fuse Holder on top-center
    const fuseGroup = new THREE.Group();
    fuseGroup.position.set(0.0, tableY, -1.05);
    const fuseBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 0.16, 0.72),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55 })
    );
    fuseBase.position.y = 0.08;
    fuseBase.castShadow = true;
    fuseBase.receiveShadow = true;
    fuseGroup.add(fuseBase);

    [-0.58, 0.58].forEach((fx) => {
      const clip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.24), metalMat);
      clip.position.set(fx, 0.3, 0);
      clip.castShadow = true;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.22, 18), metalMat);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(fx * 0.84, 0.36, 0);
      fuseGroup.add(clip, cap);
    });

    // Cartridge glass tube (ALWAYS 3 args with IOR first!)
    const fuseGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.135, 0.135, 0.76, 22),
      createGlassMaterial(1.52, 0xe2e8f0, 0.32)
    );
    fuseGlass.rotation.z = Math.PI / 2;
    fuseGlass.position.y = 0.36;
    fuseGroup.add(fuseGlass);

    // Intact fuse filament vs blown split stubs
    const fuseWireMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.2,
      metalness: 0.7,
      roughness: 0.25,
    });
    const fuseIntactWire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.78, 10),
      fuseWireMat
    );
    fuseIntactWire.rotation.z = Math.PI / 2;
    fuseIntactWire.position.y = 0.36;
    fuseGroup.add(fuseIntactWire);

    const blownStubL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.9 })
    );
    blownStubL.rotation.z = Math.PI / 2 + 0.25;
    blownStubL.position.set(-0.26, 0.33, 0);
    const blownStubR = blownStubL.clone();
    blownStubR.rotation.z = Math.PI / 2 - 0.25;
    blownStubR.position.set(0.26, 0.33, 0);
    const scorchMark = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 14, 14),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.52, depthWrite: false })
    );
    scorchMark.position.set(0, 0.36, 0);
    fuseGroup.add(blownStubL, blownStubR, scorchMark);
    scene.add(fuseGroup);

    // Lamp Holder & realistic bulb on right
    const lampGroup = new THREE.Group();
    lampGroup.position.set(2.35, tableY, 0.05);
    const lampSocket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.48, 0.22, 24),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55 })
    );
    lampSocket.position.y = 0.11;
    lampSocket.castShadow = true;
    const screwBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.24, 18), metalMat);
    screwBase.position.y = 0.34;
    const bulbGlass = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 28, 24),
      createGlassMaterial(1.52, 0xfef9c3, 0.34)
    );
    bulbGlass.position.y = 0.78;
    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfacc15,
      emissiveIntensity: 2.2,
    });
    const filament = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 10, 20), filamentMat);
    filament.position.y = 0.76;
    const lampLight = new THREE.PointLight(0xfde047, 2.0, 7);
    lampLight.position.y = 0.85;
    lampGroup.add(lampSocket, screwBase, bulbGlass, filament, lampLight);
    scene.add(lampGroup);

    // Main connecting wires
    scene.add(
      createWire(
        [
          [-3.05, tableY + 0.28, 0.21],
          [-2.95, tableY + 0.22, -1.05],
          [-0.65, tableY + 0.32, -1.05],
        ],
        0xef4444
      ),
      createWire(
        [
          [0.65, tableY + 0.32, -1.05],
          [2.35, tableY + 0.22, -1.05],
          [2.35, tableY + 0.22, -0.35],
        ],
        0xef4444
      ),
      createWire(
        [
          [2.35, tableY + 0.22, 0.45],
          [2.35, tableY + 0.22, 1.35],
          [-1.9, tableY + 0.24, 1.35],
        ],
        0x3b82f6
      ),
      createWire(
        [
          [-2.6, tableY + 0.24, 1.15],
          [-2.55, tableY + 0.28, 0.21],
        ],
        0x1e293b
      )
    );

    // Copper short-circuit shunt wire + glowing steel wool hotspot across lamp terminals
    const shuntGroup = new THREE.Group();
    const shuntMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      emissive: 0xef4444,
      emissiveIntensity: 0,
      metalness: 0.85,
      roughness: 0.25,
    });
    const shuntCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.1, tableY + 0.22, -1.05),
      new THREE.Vector3(0.85, tableY + 0.38, 0.05),
      new THREE.Vector3(1.1, tableY + 0.22, 1.35),
    ]);
    const shuntWire = new THREE.Mesh(new THREE.TubeGeometry(shuntCurve, 28, 0.042, 10, false), shuntMat);
    shuntWire.castShadow = true;
    shuntGroup.add(shuntWire);

    // Steel wool hotspot pad on the short-circuit shunt
    const woolMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      emissive: 0xf97316,
      emissiveIntensity: 0,
      roughness: 0.9,
      metalness: 0.5,
    });
    const steelWool = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 1), woolMat);
    steelWool.position.set(0.85, tableY + 0.38, 0.05);
    steelWool.castShadow = true;
    shuntGroup.add(steelWool);

    const dangerLight = new THREE.PointLight(0xff4500, 0, 5);
    dangerLight.position.set(0.85, tableY + 0.55, 0.05);
    shuntGroup.add(dangerLight);
    scene.add(shuntGroup);

    // Electric spark particles + smoke puffs on unprotected short-circuit
    const sparkMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
    const sparkGeo = new THREE.SphereGeometry(0.035, 8, 8);
    const sparks: { mesh: THREE.Mesh; vx: number; vy: number; vz: number; phase: number }[] = [];
    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(sparkGeo, sparkMat);
      scene.add(m);
      const ang = (i / 20) * Math.PI * 2;
      sparks.push({
        mesh: m,
        vx: Math.cos(ang) * (0.45 + (i % 4) * 0.14),
        vy: 0.65 + (i % 5) * 0.22,
        vz: Math.sin(ang) * (0.45 + (i % 3) * 0.14),
        phase: i / 20,
      });
    }

    const smokeMat = new THREE.MeshBasicMaterial({
      color: 0x475569,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const smokePuffs: { mesh: THREE.Mesh; phase: number }[] = [];
    for (let i = 0; i < 10; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), smokeMat);
      scene.add(m);
      smokePuffs.push({ mesh: m, phase: i / 10 });
    }

    // Current arrows for normal loop vs short-circuit loop
    const normalLoop = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-2.95, tableY + 0.34, -0.95),
        new THREE.Vector3(0.0, tableY + 0.52, -1.05),
        new THREE.Vector3(2.35, tableY + 0.34, -0.85),
        new THREE.Vector3(2.35, tableY + 0.34, 1.25),
        new THREE.Vector3(-1.95, tableY + 0.34, 1.25),
      ],
      true
    );
    const shortLoop = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-2.95, tableY + 0.34, -0.95),
        new THREE.Vector3(0.95, tableY + 0.42, -0.95),
        new THREE.Vector3(0.85, tableY + 0.46, 0.05),
        new THREE.Vector3(0.95, tableY + 0.42, 1.25),
        new THREE.Vector3(-1.95, tableY + 0.34, 1.25),
      ],
      true
    );
    const normalArrows = createCurrentArrows(normalLoop, 10, 0x38bdf8);
    const shortArrows = createCurrentArrows(shortLoop, 12, 0xfb7185);
    scene.add(normalArrows.group, shortArrows.group);

    // Crisp labels below HUD pill
    const statusLabel = createDynamicLabel('Circuit normal · I = 0.48 A', '#38bdf8');
    statusLabel.sprite.position.set(0.0, tableY + 2.35, 0.15);
    statusLabel.sprite.scale.set(2.65, 0.44, 1);
    scene.add(statusLabel.sprite);

    const fuseLabel = createDynamicLabel('Fusible 2.5 A : Intact', '#34d399');
    fuseLabel.sprite.position.set(0.0, tableY + 1.15, -1.05);
    fuseLabel.sprite.scale.set(2.05, 0.38, 1);
    scene.add(fuseLabel.sprite);

    return {
      scene,
      cameraPos: [0.15, 3.35, 6.8] as [number, number, number],
      targetPos: [0.0, 0.95, 0.0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const state = Math.max(0, Math.min(2, Math.round(params.circuitState ?? 0)));
        const voltage = Math.max(4.5, Math.min(12, params.voltage ?? 6));
        const iNormal = voltage / (R_LAMP_OHM + R_INT_OHM);
        const iShort = voltage / (R_INT_OHM + R_SHORT_OHM);
        const liveI = state === 0 ? iNormal : state === 1 ? iShort : 0;

        gen.setVoltage(voltage, 'V');
        ammeter.setReading(
          `${liveI.toFixed(2)} A`,
          state === 1 ? '#fb7185' : state === 2 ? '#34d399' : '#38bdf8'
        );

        // Lamp brightness
        const lampOn = state === 0;
        const glowFrac = lampOn ? Math.min(1.35, voltage / 7.5) : 0;
        filamentMat.emissiveIntensity = glowFrac * 2.5;
        lampLight.intensity = glowFrac * 2.4;

        // Fuse visibility & blown appearance
        fuseGroup.visible = state !== 1; // In state 1, no fuse (bypassed) -> show open label
        const isBlown = state === 2;
        fuseIntactWire.visible = !isBlown;
        blownStubL.visible = isBlown;
        blownStubR.visible = isBlown;
        scorchMark.visible = isBlown;

        // Short-circuit shunt wire & thermal danger glow
        shuntGroup.visible = state === 1 || state === 2;
        const isDanger = state === 1;
        const pulse = 0.75 + 0.25 * Math.sin(elapsed * 14);
        shuntMat.emissiveIntensity = isDanger ? 1.8 * pulse : 0;
        woolMat.emissiveIntensity = isDanger ? 2.4 * pulse : 0;
        dangerLight.intensity = isDanger ? 3.2 * pulse : 0;

        // Animate sparks & rising smoke during unprotected short-circuit
        sparks.forEach((sp) => {
          sp.mesh.visible = isDanger;
          if (!isDanger) return;
          const u = (elapsed * 2.4 + sp.phase) % 1;
          sp.mesh.position.set(
            0.85 + sp.vx * u,
            tableY + 0.38 + sp.vy * u - 0.8 * u * u,
            0.05 + sp.vz * u
          );
          sp.mesh.scale.setScalar(Math.max(0.01, 1 - u));
        });
        smokePuffs.forEach((sm) => {
          sm.mesh.visible = isDanger;
          if (!isDanger) return;
          const u = (elapsed * 0.65 + sm.phase) % 1;
          sm.mesh.position.set(
            0.85 + Math.sin(elapsed * 2.5 + sm.phase * 10) * 0.14,
            tableY + 0.55 + u * 1.55,
            0.05 + Math.cos(elapsed * 2.0 + sm.phase * 8) * 0.1
          );
          sm.mesh.scale.setScalar(0.45 + u * 1.25);
        });

        // Update animated current arrows
        normalArrows.update(elapsed * 0.32, state === 0);
        shortArrows.update(elapsed * 1.35, state === 1);

        if (state === 0) {
          statusLabel.setText(`Circuit normal · I = ${iNormal.toFixed(2)} A`, '#38bdf8');
          fuseLabel.setText('Fusible 2.5 A : Intact', '#34d399');
          fuseLabel.sprite.visible = true;
        } else if (state === 1) {
          statusLabel.setText(`COURT-CIRCUIT ! I = ${iShort.toFixed(1)} A · Risque incendie`, '#fb7185');
          fuseLabel.setText('Sans fusible !', '#fb7185');
          fuseLabel.sprite.visible = true;
        } else {
          statusLabel.setText('Fusible fondu — Circuit ouvert (I = 0.00 A)', '#34d399');
          fuseLabel.setText('Fusible 2.5 A : FONDU ✓', '#34d399');
          fuseLabel.sprite.visible = true;
        }
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 4. SOUND-DECIBEL-NOISE — Salle acoustique 3D + Sonomètre mobile + Anneaux sonores
  // ==========================================================================
  const bench = createWoodBench(9.4, 4.4, isReal, textures);
  scene.add(bench);
  const tableY = isReal ? 0.171 : 0.16;

  const railTex = createDistanceRailTexture();
  const metalTex = createBrushedMetalTexture('#94a3b8');
  textures.push(railTex, metalTex);

  // Acoustic foam backdrop wall behind the test bench
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(9.2, 2.75, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.92, metalness: 0.06 })
  );
  backWall.position.set(0, tableY + 1.38, -2.05);
  backWall.receiveShadow = true;
  scene.add(backWall);

  // Acoustic pyramid wedge tiles along backdrop
  const foamMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.96, metalness: 0.02 });
  for (let i = -3; i <= 3; i++) {
    const wedge = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.24, 4), foamMat);
    wedge.rotation.x = Math.PI / 2;
    wedge.rotation.y = Math.PI / 4;
    wedge.position.set(i * 1.15, tableY + 1.4, -1.86);
    scene.add(wedge);
  }

  // Graduated distance track (1 m .. 20 m)
  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 0.07, 0.72),
    new THREE.MeshStandardMaterial({ map: railTex, roughness: 0.55, metalness: 0.2 })
  );
  rail.position.set(0.55, tableY + 0.035, 0.15);
  rail.receiveShadow = true;
  scene.add(rail);

  const shadowSrc = createSoftContactShadow(1.0, 0.45);
  shadowSrc.position.set(-3.15, tableY + 0.004, 0.15);
  scene.add(shadowSrc);

  // Sound source pedestal on left (-3.15)
  const srcPedestal = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 0.24, 1.35),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.4 })
  );
  srcPedestal.position.set(-3.15, tableY + 0.12, 0.15);
  srcPedestal.castShadow = true;
  srcPedestal.receiveShadow = true;
  scene.add(srcPedestal);

  const sourceGroup = new THREE.Group();
  sourceGroup.position.set(-3.15, tableY + 0.24, 0.15);
  scene.add(sourceGroup);

  // Source 0: Bibliothèque (open books + quiet chime)
  const libGroup = new THREE.Group();
  const bookMat1 = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.7 });
  const bookMat2 = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.7 });
  const book1 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.16, 0.52), bookMat1);
  book1.position.y = 0.08;
  book1.castShadow = true;
  const book2 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.15, 0.48), bookMat2);
  book2.position.set(0, 0.23, 0);
  book2.rotation.y = 0.18;
  book2.castShadow = true;
  libGroup.add(book1, book2);
  sourceGroup.add(libGroup);

  // Source 1: Salle de classe (acoustic wooden classroom speaker)
  const classGroup = new THREE.Group();
  const speakerBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 1.05, 0.62),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.55, metalness: 0.2 })
  );
  speakerBox.position.y = 0.525;
  speakerBox.castShadow = true;
  const woofer = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.14, 0.08, 22),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 })
  );
  woofer.rotation.z = Math.PI / 2;
  woofer.position.set(0.36, 0.42, 0);
  const tweeter = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35 })
  );
  tweeter.position.set(0.35, 0.82, 0);
  classGroup.add(speakerBox, woofer, tweeter);
  sourceGroup.add(classGroup);

  // Source 2: Trafic urbain (stylized car horn / urban megaphone siren)
  const trafficGroup = new THREE.Group();
  const carChassis = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.42, 0.64),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.38, metalness: 0.35 })
  );
  carChassis.position.y = 0.34;
  carChassis.castShadow = true;
  const carCabin = new THREE.Mesh(
    new THREE.BoxGeometry(0.54, 0.32, 0.54),
    createGlassMaterial(1.52, 0xbae6fd, 0.42)
  );
  carCabin.position.set(-0.04, 0.68, 0);
  const hornCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.22, 0.38, 18, 1, true),
    new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide })
  );
  hornCone.rotation.z = Math.PI / 2;
  hornCone.position.set(0.54, 0.48, 0);
  trafficGroup.add(carChassis, carCabin, hornCone);
  sourceGroup.add(trafficGroup);

  // Source 3: Marteau-piqueur (industrial vibrating pneumatic jackhammer)
  const jackGroup = new THREE.Group();
  const jBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.2, 0.78, 16),
    new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.42, metalness: 0.45 })
  );
  jBody.position.y = 0.85;
  jBody.castShadow = true;
  const jHandle = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.08, 0.1),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 })
  );
  jHandle.position.y = 1.24;
  const jChisel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.02, 0.55, 12),
    new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.85, roughness: 0.25 })
  );
  jChisel.position.y = 0.28;
  jChisel.castShadow = true;
  jackGroup.add(jBody, jHandle, jChisel);
  sourceGroup.add(jackGroup);

  const sourceModels = [libGroup, classGroup, trafficGroup, jackGroup];

  // Animated expanding concentric sound wave rings
  const ringMats: THREE.MeshBasicMaterial[] = [];
  const ringMeshes: THREE.Mesh[] = [];
  const ringGeo = new THREE.TorusGeometry(0.32, 0.028, 10, 32);
  for (let i = 0; i < 8; i++) {
    const rm = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(ringGeo, rm);
    mesh.rotation.y = Math.PI / 2;
    scene.add(mesh);
    ringMats.push(rm);
    ringMeshes.push(mesh);
  }

  // Movable Decibel Meter (Sonomètre) on tripod carriage
  const meterCarriage = new THREE.Group();
  meterCarriage.position.set(-1.5, tableY + 0.07, 0.15);
  const carriageBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.12, 0.76),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.45, metalness: 0.5 })
  );
  carriageBase.position.y = 0.06;
  carriageBase.castShadow = true;
  const tripodPost = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.06, 0.82, 14),
    new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.8, roughness: 0.3 })
  );
  tripodPost.position.y = 0.48;
  tripodPost.castShadow = true;

  const meterBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.78, 0.48),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.3 })
  );
  meterBody.position.y = 1.15;
  meterBody.castShadow = true;

  // Live decibel screen facing front
  const dbCanvas = document.createElement('canvas');
  dbCanvas.width = 256;
  dbCanvas.height = 192;
  const dbCtx = dbCanvas.getContext('2d')!;
  const dbTex = new THREE.CanvasTexture(dbCanvas);
  textures.push(dbTex);
  const dbScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.38, 0.32),
    new THREE.MeshBasicMaterial({ map: dbTex })
  );
  dbScreen.position.set(0, 1.24, 0.246);

  // Microphone probe pointing toward source (-X)
  const micStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.042, 0.36, 12),
    new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.85, roughness: 0.2 })
  );
  micStem.rotation.z = Math.PI / 2;
  micStem.position.set(-0.32, 1.38, 0);
  const micFoam = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.95 })
  );
  micFoam.position.set(-0.52, 1.38, 0);

  // Top status beacon LED
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    emissive: 0x22c55e,
    emissiveIntensity: 1.5,
  });
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 14), beaconMat);
  beacon.position.set(0, 1.62, 0);

  meterCarriage.add(carriageBase, tripodPost, meterBody, dbScreen, micStem, micFoam, beacon);
  scene.add(meterCarriage);

  const srcLabel = createDynamicLabel('Trafic urbain (78 dB)', '#fbbf24');
  srcLabel.sprite.position.set(-3.15, tableY + 2.05, 0.25);
  srcLabel.sprite.scale.set(2.2, 0.4, 1);
  scene.add(srcLabel.sprite);

  const dbLabel = createDynamicLabel('Sonomètre : 72.0 dB · Fatigant', '#fbbf24');
  dbLabel.sprite.position.set(0.4, tableY + 2.35, 0.25);
  dbLabel.sprite.scale.set(2.55, 0.42, 1);
  scene.add(dbLabel.sprite);

  let lastScreenKey = '';
  const drawDbMeter = (db: number, colorHex: string, zone: string) => {
    const key = `${db.toFixed(1)}-${zone}`;
    if (key === lastScreenKey) return;
    lastScreenKey = key;
    dbCtx.fillStyle = '#07131e';
    dbCtx.fillRect(0, 0, 256, 192);
    dbCtx.strokeStyle = colorHex;
    dbCtx.lineWidth = 6;
    dbCtx.strokeRect(4, 4, 248, 184);
    dbCtx.fillStyle = '#94a3b8';
    dbCtx.font = 'bold 22px Inter, sans-serif';
    dbCtx.textAlign = 'center';
    dbCtx.fillText('SONOMÈTRE', 128, 34);
    dbCtx.fillStyle = colorHex;
    dbCtx.font = 'bold 54px JetBrains Mono, monospace';
    dbCtx.fillText(`${db.toFixed(1)}`, 128, 102);
    dbCtx.font = 'bold 24px Inter, sans-serif';
    dbCtx.fillText(`dB · ${zone}`, 128, 142);

    // Bargraph
    const frac = Math.max(0, Math.min(1, (db - 20) / 90));
    dbCtx.fillStyle = '#1e293b';
    dbCtx.fillRect(22, 158, 212, 18);
    dbCtx.fillStyle = colorHex;
    dbCtx.fillRect(22, 158, 212 * frac, 18);
    dbTex.needsUpdate = true;
  };

  return {
    scene,
    cameraPos: [0.15, 2.75, 7.6] as [number, number, number],
    targetPos: [0.0, 1.15, 0.0] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>) => {
      const sourceIdx = Math.max(0, Math.min(3, Math.round(params.source ?? 2)));
      const distance = Math.max(1, Math.min(20, params.distance ?? 2));
      const l0 = [35, 55, 78, 105][sourceIdx];
      const names = [
        'Bibliothèque (35 dB)',
        'Salle de classe (55 dB)',
        'Trafic urbain (78 dB)',
        'Marteau-piqueur (105 dB)',
      ];
      const levelDb = Math.max(20, l0 - 20 * Math.log10(distance));

      const isDanger = levelDb >= 85;
      const isFatiguing = levelDb >= 70 && !isDanger;
      const isModerate = levelDb >= 50 && levelDb < 70;
      const colHex = isDanger ? 0xef4444 : isFatiguing ? 0xf59e0b : isModerate ? 0x38bdf8 : 0x22c55e;
      const colCss = isDanger ? '#fb7185' : isFatiguing ? '#fbbf24' : isModerate ? '#38bdf8' : '#34d399';
      const zoneShort = isDanger ? 'DANGER !' : isFatiguing ? 'Fatigant' : isModerate ? 'Modéré' : 'Calme';

      // Show selected source & vibrate proportionally to L0
      sourceModels.forEach((m, idx) => {
        m.visible = idx === sourceIdx;
      });
      if (sourceIdx === 3) {
        jackGroup.position.y = Math.abs(Math.sin(elapsed * 28)) * 0.09;
      } else if (sourceIdx === 2) {
        trafficGroup.position.y = Math.abs(Math.sin(elapsed * 14)) * 0.03;
      } else {
        jackGroup.position.y = 0;
        trafficGroup.position.y = 0;
      }

      // Slide decibel meter smoothly along rail from x = -2.0 (1 m) to x = +3.65 (20 m)
      const distFrac = (distance - 1) / 19;
      const meterX = -2.0 + distFrac * 5.65;
      meterCarriage.position.x = meterX;

      // Beacon glow (pulses fast on danger)
      beaconMat.color.setHex(colHex);
      beaconMat.emissive.setHex(colHex);
      beaconMat.emissiveIntensity = isDanger ? 1.2 + 1.1 * Math.abs(Math.sin(elapsed * 9)) : 1.0;

      // Expanding sound wave rings traveling from source (-2.6) across the track
      const intensityFrac = (l0 - 25) / 85;
      const waveSpan = Math.max(1.2, meterX - -2.6 + 0.5);
      for (let i = 0; i < ringMeshes.length; i++) {
        const u = (elapsed * (0.45 + intensityFrac * 0.55) + i / ringMeshes.length) % 1;
        const rx = -2.65 + u * waveSpan;
        ringMeshes[i].position.set(rx, tableY + 1.08, 0.15);
        const s = 0.55 + u * (1.25 + intensityFrac * 1.45);
        ringMeshes[i].scale.set(s, s, 1);
        ringMats[i].color.setHex(colHex);
        ringMats[i].opacity = Math.max(0.02, (1 - u) * (0.28 + intensityFrac * 0.55));
      }

      drawDbMeter(levelDb, colCss, zoneShort);
      srcLabel.setText(names[sourceIdx], colCss);
      dbLabel.sprite.position.x = Math.max(-1.0, Math.min(2.6, meterX));
      dbLabel.setText(`Sonomètre : ${levelDb.toFixed(1)} dB · ${zoneShort}`, colCss);
    },
    dispose: disposeAll,
  };
}
