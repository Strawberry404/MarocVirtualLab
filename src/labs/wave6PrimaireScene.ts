import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createLabWoodTexture,
  createRealisticWaterMaterial,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';

// ============================================================================
// SHARED BENCH & RULER TEXTURE HELPERS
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

function createRulerTexture(maxMeters = 12): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 128, 1024);
  ctx.strokeStyle = '#1e293b';
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px Inter, monospace';
  ctx.textBaseline = 'middle';

  for (let m = 0; m <= maxMeters * 2; m++) {
    const frac = m / (maxMeters * 2);
    const y = 1000 - frac * 976;
    const isWhole = m % 2 === 0;
    ctx.lineWidth = isWhole ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(isWhole ? 48 : 26, y);
    ctx.stroke();
    if (isWhole) {
      ctx.fillText(`${m / 2}m`, 56, y);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createGaugeFaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(128, 128, 122, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 10;
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 22px Inter, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('bar', 128, 178);

  for (let i = 0; i <= 4; i++) {
    const angle = Math.PI * 0.75 + (i / 4) * Math.PI * 1.5;
    const x1 = 128 + Math.cos(angle) * 86;
    const y1 = 128 + Math.sin(angle) * 86;
    const x2 = 128 + Math.cos(angle) * 108;
    const y2 = 128 + Math.sin(angle) * 108;
    ctx.strokeStyle = i >= 3 ? '#ef4444' : '#0f172a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const tx = 128 + Math.cos(angle) * 66;
    const ty = 128 + Math.sin(angle) * 66;
    ctx.fillStyle = i >= 3 ? '#dc2626' : '#0f172a';
    ctx.fillText(`${i}`, tx, ty);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 6 PRIMAIRE (1AP–3AP)
// ============================================================================

export function createWave6PrimaireScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  const disposeAll = () => {
    textures.forEach((t) => t.dispose());
    disposeScene(scene);
  };

  // --------------------------------------------------------------------------
  // 1. WATER-SOLID-PROPERTIES — 1AP : Récipients inclinables + cube en bois
  // --------------------------------------------------------------------------
  if (labId === 'water-solid-properties') {
    const bench = createWoodBench(8.4, 4.2, isReal, textures);
    scene.add(bench);
    const tableY = isReal ? 0.171 : 0.16;

    const metalTex = createBrushedMetalTexture('#94a3b8');
    const woodTex = createLabWoodTexture('#b0723b', '#75441b');
    textures.push(metalTex, woodTex);

    const metalMat = new THREE.MeshStandardMaterial({
      map: metalTex,
      roughness: 0.34,
      metalness: 0.78,
    });
    const glassMat = createGlassMaterial(1.52, 0xdbeafe, 0.28);
    const waterBodyMat = createRealisticWaterMaterial(0x0284c7, 0.74);
    const waterSurfMat = createWaterWaveShaderMaterial({
      deepColor: 0x0369a1,
      shallowColor: 0x38bdf8,
      opacity: 0.84,
      mode: 2,
    });

    // Contact shadows under both stands
    const shadowL = createSoftContactShadow(1.15, 0.45);
    shadowL.position.set(-1.55, tableY + 0.004, 0);
    scene.add(shadowL);
    const shadowR = createSoftContactShadow(0.95, 0.45);
    shadowR.position.set(1.65, tableY + 0.004, 0);
    scene.add(shadowR);

    // Helper to build a tilting cradle stand
    const buildTiltStand = (x: number) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 1.2), metalMat);
      base.position.set(x, tableY + 0.05, 0);
      base.castShadow = true;
      base.receiveShadow = true;
      scene.add(base);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.85, 20), metalMat);
      post.position.set(x, tableY + 0.52, 0);
      post.castShadow = true;
      scene.add(post);

      const pivot = new THREE.Group();
      pivot.position.set(x, tableY + 0.96, 0);
      scene.add(pivot);

      const tray = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.07, 1.25), metalMat);
      tray.castShadow = true;
      tray.receiveShadow = true;
      pivot.add(tray);

      return pivot;
    };

    const leftPivot = buildTiltStand(-1.55);
    const rightPivot = buildTiltStand(1.65);

    // 3 selectable vessels inside leftPivot, each with a counter-rotating horizontal water surface
    const vesselGroups: THREE.Group[] = [];
    const waterLevelGroups: THREE.Group[] = [];

    // Vessel 0: Bécher cylindrique
    const beakerG = new THREE.Group();
    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 1.55, 32, 1, true),
      glassMat
    );
    beakerWall.position.y = 0.81;
    beakerWall.castShadow = true;
    beakerG.add(beakerWall);
    const beakerBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 32), glassMat);
    beakerBottom.position.y = 0.06;
    beakerG.add(beakerBottom);
    const beakerWaterPivot = new THREE.Group();
    beakerWaterPivot.position.y = 0.72;
    const beakerWaterBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 0.64, 32),
      waterBodyMat
    );
    beakerWaterBody.position.y = -0.32;
    beakerWaterPivot.add(beakerWaterBody);
    const beakerSurface = new THREE.Mesh(new THREE.CircleGeometry(0.57, 32), waterSurfMat);
    beakerSurface.rotation.x = -Math.PI / 2;
    beakerWaterPivot.add(beakerSurface);
    beakerG.add(beakerWaterPivot);
    leftPivot.add(beakerG);
    vesselGroups.push(beakerG);
    waterLevelGroups.push(beakerWaterPivot);

    // Vessel 1: Flacon conique (Erlenmeyer)
    const flaskG = new THREE.Group();
    const flaskCone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.68, 1.28, 32, 1, true),
      glassMat
    );
    flaskCone.position.y = 0.68;
    flaskCone.castShadow = true;
    flaskG.add(flaskCone);
    const flaskNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.42, 24, 1, true),
      glassMat
    );
    flaskNeck.position.y = 1.52;
    flaskG.add(flaskNeck);
    const flaskBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.05, 32), glassMat);
    flaskBottom.position.y = 0.06;
    flaskG.add(flaskBottom);
    const flaskWaterPivot = new THREE.Group();
    flaskWaterPivot.position.y = 0.76;
    const flaskWaterBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.41, 0.62, 0.66, 32),
      waterBodyMat
    );
    flaskWaterBody.position.y = -0.33;
    flaskWaterPivot.add(flaskWaterBody);
    const flaskSurface = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), waterSurfMat);
    flaskSurface.rotation.x = -Math.PI / 2;
    flaskWaterPivot.add(flaskSurface);
    flaskG.add(flaskWaterPivot);
    leftPivot.add(flaskG);
    vesselGroups.push(flaskG);
    waterLevelGroups.push(flaskWaterPivot);

    // Vessel 2: Cuvette large
    const basinG = new THREE.Group();
    const basinWall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 0.8, 0.78, 36, 1, true),
      glassMat
    );
    basinWall.position.y = 0.43;
    basinWall.castShadow = true;
    basinG.add(basinWall);
    const basinBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.05, 36), glassMat);
    basinBottom.position.y = 0.06;
    basinG.add(basinBottom);
    const basinWaterPivot = new THREE.Group();
    basinWaterPivot.position.y = 0.36;
    const basinWaterBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.77, 0.74, 0.28, 36),
      waterBodyMat
    );
    basinWaterBody.position.y = -0.14;
    basinWaterPivot.add(basinWaterBody);
    const basinSurface = new THREE.Mesh(new THREE.CircleGeometry(0.77, 36), waterSurfMat);
    basinSurface.rotation.x = -Math.PI / 2;
    basinWaterPivot.add(basinSurface);
    basinG.add(basinWaterPivot);
    leftPivot.add(basinG);
    vesselGroups.push(basinG);
    waterLevelGroups.push(basinWaterPivot);

    // Horizontal reference dashed laser line behind left vessel
    const horizonLine = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.022, 0.022),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 })
    );
    horizonLine.position.set(-1.55, tableY + 1.68, -0.75);
    scene.add(horizonLine);

    // Solid wooden cube on right tilting tray
    const woodCube = new THREE.Mesh(
      new THREE.BoxGeometry(0.88, 0.88, 0.88),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.72, metalness: 0.04 })
    );
    woodCube.position.y = 0.48;
    woodCube.castShadow = true;
    woodCube.receiveShadow = true;
    rightPivot.add(woodCube);

    // Crisp labels positioned cleanly below HUD pill
    const waterLabel = createDynamicLabel('Eau : surface 0.0° (Horizontale)', '#38bdf8');
    waterLabel.sprite.position.set(-1.55, tableY + 2.85, 0);
    waterLabel.sprite.scale.set(2.35, 0.42, 1);
    scene.add(waterLabel.sprite);

    const solidLabel = createDynamicLabel('Cube bois (solide) : 0°', '#fbbf24');
    solidLabel.sprite.position.set(1.65, tableY + 2.45, 0);
    solidLabel.sprite.scale.set(2.15, 0.42, 1);
    scene.add(solidLabel.sprite);

    return {
      scene,
      cameraPos: [0.1, 2.7, 6.6] as [number, number, number],
      targetPos: [0.05, 1.45, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const tiltDeg = Math.max(-30, Math.min(30, params.tiltAngle ?? 0));
        const vesselIdx = Math.max(0, Math.min(2, Math.round(params.vessel ?? 0)));
        const tiltRad = THREE.MathUtils.degToRad(tiltDeg);

        leftPivot.rotation.z = -tiltRad;
        rightPivot.rotation.z = -tiltRad;

        vesselGroups.forEach((g, idx) => {
          g.visible = idx === vesselIdx;
        });

        // Counter-rotate water surface so it ALWAYS remains strictly horizontal (0°)
        waterLevelGroups.forEach((wg) => {
          wg.rotation.z = tiltRad;
        });

        const surfaceHeights = [0.72, 0.76, 0.36];
        horizonLine.position.y = tableY + 0.96 + surfaceHeights[vesselIdx];

        waterSurfMat.uniforms.uTime.value = elapsed;
        waterSurfMat.uniforms.uAmplitude.value = 0.014;

        waterLabel.setText('Eau : surface 0.0° (Horizontale)', '#38bdf8');
        solidLabel.setText(
          `Cube solide : incliné ${tiltDeg.toFixed(0)}°`,
          Math.abs(tiltDeg) > 0 ? '#fbbf24' : '#34d399'
        );
      },
      dispose: disposeAll,
    };
  }

  // --------------------------------------------------------------------------
  // 2. SOUND-PROPAGATION-MEDIA — 2AP : Cloche + milieu (vide/air/eau/acier)
  // --------------------------------------------------------------------------
  if (labId === 'sound-propagation-media') {
    const bench = createWoodBench(9.0, 4.2, isReal, textures);
    scene.add(bench);
    const tableY = isReal ? 0.171 : 0.16;

    const metalTex = createBrushedMetalTexture('#94a3b8');
    textures.push(metalTex);
    const metalMat = new THREE.MeshStandardMaterial({
      map: metalTex,
      roughness: 0.3,
      metalness: 0.85,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.25,
      metalness: 0.88,
    });
    const glassMat = createGlassMaterial(1.52, 0xe0f2fe, 0.24);
    const waterMat = createRealisticWaterMaterial(0x0284c7, 0.65);

    const shadowL = createSoftContactShadow(0.95, 0.45);
    shadowL.position.set(-2.9, tableY + 0.004, 0);
    scene.add(shadowL);
    const shadowM = createSoftContactShadow(1.6, 0.42);
    shadowM.position.set(0, tableY + 0.004, 0);
    scene.add(shadowM);
    const shadowR = createSoftContactShadow(0.95, 0.45);
    shadowR.position.set(2.9, tableY + 0.004, 0);
    scene.add(shadowR);

    // Left: Brass electric bell source
    const bellGroup = new THREE.Group();
    bellGroup.position.set(-2.9, tableY, 0);
    const bellBase = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.14, 28), metalMat);
    bellBase.position.y = 0.07;
    bellBase.castShadow = true;
    bellGroup.add(bellBase);
    const bellDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.58),
      brassMat
    );
    bellDome.position.set(0, 0.78, 0);
    bellDome.castShadow = true;
    bellGroup.add(bellDome);
    const bellStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.72, 16), metalMat);
    bellStem.position.y = 0.44;
    bellGroup.add(bellStem);
    const clapperPivot = new THREE.Group();
    clapperPivot.position.set(0.46, 0.32, 0);
    const clapperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 12), metalMat);
    clapperArm.position.y = 0.27;
    clapperPivot.add(clapperArm);
    const clapperHead = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), brassMat);
    clapperHead.position.y = 0.55;
    clapperPivot.add(clapperHead);
    bellGroup.add(clapperPivot);
    scene.add(bellGroup);

    // Vacuum bell jar cover (visible only when medium === 0)
    const vacuumJar = new THREE.Group();
    vacuumJar.position.set(-2.9, tableY, 0);
    const jarWall = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.35, 32, 1, true), glassMat);
    jarWall.position.y = 0.72;
    vacuumJar.add(jarWall);
    const jarTop = new THREE.Mesh(
      new THREE.SphereGeometry(0.75, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      glassMat
    );
    jarTop.position.y = 1.39;
    vacuumJar.add(jarTop);
    scene.add(vacuumJar);

    // Center propagation media chambers
    const waterTank = new THREE.Group();
    waterTank.position.set(0, tableY + 0.72, 0);
    const tankGlass = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.25, 1.25), glassMat);
    tankGlass.castShadow = true;
    waterTank.add(tankGlass);
    const tankWater = new THREE.Mesh(new THREE.BoxGeometry(3.68, 1.08, 1.15), waterMat);
    tankWater.position.y = -0.05;
    waterTank.add(tankWater);
    scene.add(waterTank);

    const steelBar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 4.1, 24), metalMat);
    steelBar.rotation.z = Math.PI / 2;
    steelBar.position.set(0, tableY + 0.85, 0);
    steelBar.castShadow = true;
    scene.add(steelBar);

    // Right: Microphone / receiver with live VU meter
    const rxGroup = new THREE.Group();
    rxGroup.position.set(2.9, tableY, 0);
    const rxStand = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.14, 0.75), metalMat);
    rxStand.position.y = 0.07;
    rxStand.castShadow = true;
    rxGroup.add(rxStand);
    const rxPost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.75, 16), metalMat);
    rxPost.position.y = 0.48;
    rxGroup.add(rxPost);
    const micBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 0.55, 24),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.5 })
    );
    micBody.rotation.z = Math.PI / 2;
    micBody.position.set(-0.1, 0.88, 0);
    micBody.castShadow = true;
    rxGroup.add(micBody);
    const vuLedMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 1.0,
      roughness: 0.3,
    });
    const vuBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.45, 0.24), vuLedMat);
    vuBar.position.set(0.24, 1.02, 0);
    rxGroup.add(vuBar);
    scene.add(rxGroup);

    // Animated sound wavefront rings travelling left -> right
    const waveRings: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.45, 0.032, 12, 32),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.75,
        })
      );
      ring.rotation.y = Math.PI / 2;
      ring.position.set(-2.2, tableY + 0.88, 0);
      scene.add(ring);
      waveRings.push(ring);
    }

    const mediumLabel = createDynamicLabel('Milieu : Air (340 m/s)', '#38bdf8');
    mediumLabel.sprite.position.set(0, tableY + 2.45, 0);
    mediumLabel.sprite.scale.set(2.35, 0.42, 1);
    scene.add(mediumLabel.sprite);

    const statusLabel = createDynamicLabel('Son reçu · t = 1.00 s', '#34d399');
    statusLabel.sprite.position.set(2.7, tableY + 1.95, 0);
    statusLabel.sprite.scale.set(2.05, 0.4, 1);
    scene.add(statusLabel.sprite);

    return {
      scene,
      cameraPos: [0, 2.55, 6.9] as [number, number, number],
      targetPos: [0, 1.15, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const medIdx = Math.max(0, Math.min(3, Math.round(params.medium ?? 1)));
        const d = Math.max(10, Math.min(1000, params.distance ?? 340));
        const speeds = [0, 340, 1500, 5000];
        const names = ['Vide', 'Air', 'Eau', 'Acier'];
        const colors = [0xfb7185, 0x38bdf8, 0x22d3ee, 0xfbbf24];
        const v = speeds[medIdx];

        vacuumJar.visible = medIdx === 0;
        waterTank.visible = medIdx === 2;
        steelBar.visible = medIdx === 3;

        // Bell clapper always oscillates visually (even in vacuum!)
        if (playing) {
          clapperPivot.rotation.z = Math.sin(elapsed * 22) * 0.22;
        }

        const animSpeed = medIdx === 0 ? 0 : medIdx === 1 ? 1.2 : medIdx === 2 ? 2.6 : 4.6;
        waveRings.forEach((ring, i) => {
          ring.visible = medIdx !== 0;
          if (medIdx === 0) return;
          const phase = (elapsed * animSpeed * 0.35 + i / waveRings.length) % 1;
          ring.position.x = -2.2 + phase * 4.7;
          const s = 0.65 + Math.sin(phase * Math.PI) * 0.55;
          ring.scale.set(s, s, 1);
          const m = ring.material as THREE.MeshBasicMaterial;
          m.color.setHex(colors[medIdx]);
          m.opacity = (1 - phase) * 0.85;
        });

        if (medIdx === 0) {
          vuLedMat.color.setHex(0x475569);
          vuLedMat.emissive.setHex(0x0f172a);
          vuLedMat.emissiveIntensity = 0.1;
          mediumLabel.setText('Milieu : Vide (0 m/s)', '#fb7185');
          statusLabel.setText('Silence (aucun milieu)', '#fb7185');
        } else {
          const pulse = 0.6 + 0.5 * Math.abs(Math.sin(elapsed * 10));
          vuLedMat.color.setHex(0x34d399);
          vuLedMat.emissive.setHex(0x10b981);
          vuLedMat.emissiveIntensity = pulse;
          const t = d / v;
          mediumLabel.setText(`Milieu : ${names[medIdx]} (${v} m/s)`, '#38bdf8');
          statusLabel.setText(
            `Audible · t = ${t >= 0.1 ? `${t.toFixed(2)} s` : `${(t * 1000).toFixed(1)} ms`}`,
            '#34d399'
          );
        }
      },
      dispose: disposeAll,
    };
  }

  // --------------------------------------------------------------------------
  // 3. VERTICAL-UP-DOWN-MOTION — 2AP : Lanceur vertical + règle + stroboscopie
  // --------------------------------------------------------------------------
  if (labId === 'vertical-up-down-motion') {
    const bench = createWoodBench(6.8, 3.8, isReal, textures);
    scene.add(bench);
    const tableY = isReal ? 0.171 : 0.16;

    const metalTex = createBrushedMetalTexture('#94a3b8');
    const rulerTex = createRulerTexture(12);
    textures.push(metalTex, rulerTex);

    const metalMat = new THREE.MeshStandardMaterial({
      map: metalTex,
      roughness: 0.35,
      metalness: 0.78,
    });

    const shadow = createSoftContactShadow(1.0, 0.45);
    shadow.position.set(0, tableY + 0.004, 0);
    scene.add(shadow);

    // Launch pad base
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.78, 0.18, 28), metalMat);
    pad.position.set(0, tableY + 0.09, 0);
    pad.castShadow = true;
    pad.receiveShadow = true;
    scene.add(pad);

    // Tall graduated vertical scale tower (represents 0..12 m in 3.8 scene units)
    const scaleH = 3.8;
    const rulerBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, scaleH, 0.08),
      new THREE.MeshStandardMaterial({ map: rulerTex, roughness: 0.5 })
    );
    rulerBoard.position.set(-1.15, tableY + scaleH / 2 + 0.15, -0.2);
    rulerBoard.castShadow = true;
    scene.add(rulerBoard);

    // Apex horizontal marker indicator
    const apexMarker = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.035, 0.04),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 0.65,
      })
    );
    apexMarker.position.set(-0.35, tableY + 1.8, -0.15);
    scene.add(apexMarker);

    // Main animated ball
    const ballMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.32,
      metalness: 0.12,
    });
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.24, 28, 24), ballMat);
    ball.position.set(0, tableY + 0.42, 0);
    ball.castShadow = true;
    scene.add(ball);

    // Stroboscopic ghost spheres showing spacing (deceleration near top)
    const ghosts: THREE.Mesh[] = [];
    const ghostMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.32,
    });
    for (let i = 0; i < 8; i++) {
      const g = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), ghostMat);
      scene.add(g);
      ghosts.push(g);
    }

    // Velocity vector arrow next to the ball
    const arrowGroup = new THREE.Group();
    const arrowShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.55, 12),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5 })
    );
    arrowShaft.position.y = 0.275;
    arrowGroup.add(arrowShaft);
    const arrowHead = new THREE.Mesh(
      new THREE.ConeGeometry(0.085, 0.2, 16),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.5 })
    );
    arrowHead.position.y = 0.62;
    arrowGroup.add(arrowHead);
    scene.add(arrowGroup);

    const hMaxLabel = createDynamicLabel('h_max = 5.10 m · t_m = 1.02 s', '#34d399');
    hMaxLabel.sprite.position.set(1.55, tableY + 3.15, 0);
    hMaxLabel.sprite.scale.set(2.35, 0.42, 1);
    scene.add(hMaxLabel.sprite);

    const phaseLabel = createDynamicLabel('Montée ↑ (ralentit)', '#38bdf8');
    phaseLabel.sprite.position.set(1.55, tableY + 2.55, 0);
    phaseLabel.sprite.scale.set(2.05, 0.4, 1);
    scene.add(phaseLabel.sprite);

    let simT = 0;
    return {
      scene,
      cameraPos: [0.35, 2.75, 7.2] as [number, number, number],
      targetPos: [0.15, 2.05, 0] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const v0 = Math.max(2, Math.min(15, params.v0 ?? 10));
        const mass = Math.max(0.1, Math.min(2.0, params.mass ?? 0.5));
        const g = 9.81;
        const tRise = v0 / g;
        const tTotal = 2 * tRise;
        const hMax = (v0 * v0) / (2 * g);

        if (playing) {
          simT = (simT + dt) % (tTotal + 0.45);
        }
        const t = Math.min(simT, tTotal);
        const h = Math.max(0, v0 * t - 0.5 * g * t * t);
        const v = t < tTotal ? v0 - g * t : 0;

        // Map 0..12 m to 0..scaleH
        const mToUnit = scaleH / 12;
        const baseBallY = tableY + 0.42;
        const ballScale = 0.82 + (mass / 2.0) * 0.45;
        ball.scale.setScalar(ballScale);
        ball.position.y = baseBallY + h * mToUnit;

        apexMarker.position.y = baseBallY + hMax * mToUnit;

        // Update 8 stroboscopic points along the ascent
        ghosts.forEach((ghost, idx) => {
          const tg = ((idx + 1) / (ghosts.length + 1)) * tRise;
          const hg = Math.max(0, v0 * tg - 0.5 * g * tg * tg);
          ghost.position.set(0.45, baseBallY + hg * mToUnit, 0);
        });

        // Velocity arrow scales & flips with v
        const absV = Math.abs(v);
        arrowGroup.visible = absV > 0.4;
        arrowGroup.position.set(-0.5, ball.position.y, 0);
        arrowGroup.scale.set(1, Math.min(1.5, absV / 8), 1);
        arrowGroup.rotation.z = v >= 0 ? 0 : Math.PI;

        hMaxLabel.setText(`h_max = ${hMax.toFixed(2)} m · t_m = ${tRise.toFixed(2)} s`, '#34d399');
        if (Math.abs(v) < 0.8 && h > 0.2) {
          phaseLabel.setText('Sommet (v = 0 m/s)', '#fbbf24');
        } else if (v > 0) {
          phaseLabel.setText(`Montée ↑  v = ${v.toFixed(1)} m/s`, '#38bdf8');
        } else {
          phaseLabel.setText(`Chute ↓  v = ${Math.abs(v).toFixed(1)} m/s`, '#fb7185');
        }
      },
      dispose: disposeAll,
    };
  }

  // --------------------------------------------------------------------------
  // 4. WIND-WATER-TURBINE — 3AP : Éolienne / Roue à aubes + lampe électrique
  // --------------------------------------------------------------------------
  if (labId === 'wind-water-turbine') {
    const bench = createWoodBench(9.0, 4.4, isReal, textures);
    scene.add(bench);
    const tableY = isReal ? 0.171 : 0.16;

    const metalTex = createBrushedMetalTexture('#cbd5e1');
    const woodTex = createLabWoodTexture('#8d5524', '#5c3310');
    textures.push(metalTex, woodTex);

    const metalMat = new THREE.MeshStandardMaterial({
      map: metalTex,
      roughness: 0.28,
      metalness: 0.82,
    });
    const woodMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.72,
      metalness: 0.05,
    });
    const waterSurfMat = createWaterWaveShaderMaterial({
      deepColor: 0x0369a1,
      shallowColor: 0x38bdf8,
      opacity: 0.82,
      mode: 1,
    });
    const waterJetMat = createRealisticWaterMaterial(0x38bdf8, 0.76);

    const shadowTurb = createSoftContactShadow(1.3, 0.45);
    shadowTurb.position.set(-0.9, tableY + 0.004, 0);
    scene.add(shadowTurb);
    const shadowLamp = createSoftContactShadow(0.85, 0.45);
    shadowLamp.position.set(2.4, tableY + 0.004, 0);
    scene.add(shadowLamp);

    // --- WIND TURBINE ASSEMBLY (source === 0) ---
    const windGroup = new THREE.Group();
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 2.3, 20), metalMat);
    mast.position.set(-0.9, tableY + 1.15, 0);
    mast.castShadow = true;
    windGroup.add(mast);

    const nacelle = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 0.34), metalMat);
    nacelle.position.set(-0.9, tableY + 2.32, 0);
    nacelle.castShadow = true;
    windGroup.add(nacelle);

    const windRotor = new THREE.Group();
    windRotor.position.set(-0.9, tableY + 2.32, 0.24);
    const hub = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 20), metalMat);
    hub.rotation.x = Math.PI / 2;
    windRotor.add(hub);
    const bladeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.32, metalness: 0.15 });
    for (let i = 0; i < 3; i++) {
      const bWrap = new THREE.Group();
      bWrap.rotation.z = (i * Math.PI * 2) / 3;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 0.04), bladeMat);
      blade.position.y = 0.6;
      blade.castShadow = true;
      bWrap.add(blade);
      windRotor.add(bWrap);
    }
    windGroup.add(windRotor);

    // Animated wind stream ribbons
    const windRibbons: THREE.Mesh[] = [];
    const ribbonMat = new THREE.MeshBasicMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.65,
    });
    for (let i = 0; i < 6; i++) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.03, 0.03), ribbonMat);
      r.position.set(-3.2 + i * 0.6, tableY + 1.45 + (i % 3) * 0.55, 0.35 + (i % 2) * 0.25);
      windGroup.add(r);
      windRibbons.push(r);
    }
    scene.add(windGroup);

    // --- WATER WHEEL ASSEMBLY (source === 1) ---
    const waterGroup = new THREE.Group();
    const trough = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.48, 1.5),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, metalness: 0.3 })
    );
    trough.position.set(-1.1, tableY + 0.24, 0);
    trough.receiveShadow = true;
    waterGroup.add(trough);

    const troughSurface = new THREE.Mesh(new THREE.PlaneGeometry(3.25, 1.38, 28, 14), waterSurfMat);
    troughSurface.rotation.x = -Math.PI / 2;
    troughSurface.position.set(-1.1, tableY + 0.49, 0);
    waterGroup.add(troughSurface);

    // Water chute & animated jet
    const chute = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 0.45), metalMat);
    chute.position.set(-2.55, tableY + 2.15, 0);
    chute.rotation.z = -0.22;
    waterGroup.add(chute);

    const waterJet = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 1.35, 18), waterJetMat);
    waterJet.position.set(-1.68, tableY + 1.58, 0);
    waterJet.rotation.z = 0.35;
    waterGroup.add(waterJet);

    // Wooden paddle wheel
    const wheelRotor = new THREE.Group();
    wheelRotor.position.set(-0.9, tableY + 1.25, 0);
    const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.06, 12, 32), woodMat);
    wheelRim.castShadow = true;
    wheelRotor.add(wheelRim);
    const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.52, 20), metalMat);
    wheelHub.rotation.x = Math.PI / 2;
    wheelRotor.add(wheelHub);
    for (let i = 0; i < 8; i++) {
      const pWrap = new THREE.Group();
      pWrap.rotation.z = (i * Math.PI * 2) / 8;
      const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.06, 0.52), woodMat);
      paddle.position.x = 0.85;
      paddle.castShadow = true;
      pWrap.add(paddle);
      wheelRotor.add(pWrap);
    }
    waterGroup.add(wheelRotor);
    scene.add(waterGroup);

    // --- GENERATOR CABLES & LAMP ON RIGHT ---
    scene.add(
      createWire(
        [
          [-0.6, tableY + 0.35, 0.25],
          [0.8, tableY + 0.22, 0.35],
          [2.2, tableY + 0.22, 0.2],
        ],
        0xef4444
      )
    );
    scene.add(
      createWire(
        [
          [-0.6, tableY + 0.35, -0.25],
          [0.8, tableY + 0.22, -0.35],
          [2.2, tableY + 0.22, -0.2],
        ],
        0x3b82f6
      )
    );

    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.22, 24), woodMat);
    lampBase.position.set(2.4, tableY + 0.11, 0);
    lampBase.castShadow = true;
    scene.add(lampBase);
    const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.28, 20), metalMat);
    socket.position.set(2.4, tableY + 0.35, 0);
    scene.add(socket);

    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.4,
      roughness: 0.18,
      transparent: true,
      opacity: 0.92,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 20), bulbMat);
    bulb.position.set(2.4, tableY + 0.78, 0);
    scene.add(bulb);

    const bulbLight = new THREE.PointLight(0xfbbf24, 0.6, 7);
    bulbLight.position.set(2.4, tableY + 0.95, 0.4);
    scene.add(bulbLight);

    const turbLabel = createDynamicLabel('Éolienne · 176 tr/min · 20.5 W', '#38bdf8');
    turbLabel.sprite.position.set(-1.0, tableY + 3.45, 0);
    turbLabel.sprite.scale.set(2.4, 0.42, 1);
    scene.add(turbLabel.sprite);

    const lampLabel = createDynamicLabel('Lampe : 26 %', '#fbbf24');
    lampLabel.sprite.position.set(2.4, tableY + 1.65, 0);
    lampLabel.sprite.scale.set(1.75, 0.4, 1);
    scene.add(lampLabel.sprite);

    return {
      scene,
      cameraPos: [0.3, 2.95, 7.8] as [number, number, number],
      targetPos: [0.2, 1.65, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const source = Math.round(params.source ?? 0) === 1 ? 1 : 0;
        const v = Math.max(1, Math.min(15, params.flowSpeed ?? 8));

        windGroup.visible = source === 0;
        waterGroup.visible = source === 1;

        const k = source === 1 ? 0.12 : 0.04;
        const powerW = k * v * v * v;
        const rpm = source === 1 ? v * 16 : v * 22;
        const brightness = Math.min(100, (powerW / 80) * 100);

        if (playing) {
          const omega = (rpm / 60) * Math.PI * 0.45;
          windRotor.rotation.z -= dt * omega;
          wheelRotor.rotation.z -= dt * omega * 0.8;

          windRibbons.forEach((r, idx) => {
            r.position.x += dt * (1.2 + v * 0.45);
            if (r.position.x > 0.4) {
              r.position.x = -3.4 - (idx % 2) * 0.4;
            }
          });
        }

        waterSurfMat.uniforms.uTime.value = elapsed * (0.6 + v * 0.15);
        waterSurfMat.uniforms.uAmplitude.value = 0.015 + v * 0.002;
        waterJet.scale.set(0.65 + v * 0.05, 1, 0.65 + v * 0.05);

        const glow = brightness / 100;
        bulbMat.emissiveIntensity = 0.1 + glow * 2.4;
        bulbLight.intensity = 0.15 + glow * 3.8;

        turbLabel.setText(
          `${source === 1 ? 'Roue à eau' : 'Éolienne'} · ${rpm.toFixed(0)} tr/min · ${powerW.toFixed(1)} W`,
          '#38bdf8'
        );
        lampLabel.setText(
          `Lampe : ${brightness.toFixed(0)} %`,
          brightness >= 75 ? '#34d399' : brightness >= 30 ? '#fbbf24' : '#fb7185'
        );
      },
      dispose: disposeAll,
    };
  }

  // --------------------------------------------------------------------------
  // 5. AIR-MATTER-PROPERTIES — 3AP : Seringue + manomètre & ballon sur balance
  // --------------------------------------------------------------------------
  const bench = createWoodBench(9.0, 4.2, isReal, textures);
  scene.add(bench);
  const tableY = isReal ? 0.171 : 0.16;

  const metalTex = createBrushedMetalTexture('#94a3b8');
  const gaugeTex = createGaugeFaceTexture();
  textures.push(metalTex, gaugeTex);

  const metalMat = new THREE.MeshStandardMaterial({
    map: metalTex,
    roughness: 0.32,
    metalness: 0.8,
  });
  const glassMat = createGlassMaterial(1.52, 0xe0f2fe, 0.28);

  const shadowSyr = createSoftContactShadow(1.35, 0.45);
  shadowSyr.position.set(-1.6, tableY + 0.004, 0);
  scene.add(shadowSyr);
  const shadowBal = createSoftContactShadow(1.15, 0.45);
  shadowBal.position.set(2.05, tableY + 0.004, 0);
  scene.add(shadowBal);

  // --- LEFT STATION: SEALED SYRINGE + MANOMETER ---
  const syrY = tableY + 0.92;
  const syrClampL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.82, 0.55), metalMat);
  syrClampL.position.set(-2.6, tableY + 0.41, 0);
  syrClampL.castShadow = true;
  scene.add(syrClampL);
  const syrClampR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.82, 0.55), metalMat);
  syrClampR.position.set(-0.8, tableY + 0.41, 0);
  syrClampR.castShadow = true;
  scene.add(syrClampR);

  // Glass barrel (length 2.4 represents 0..60 mL from x = -2.8 to x = -0.4)
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 2.4, 28, 1, true), glassMat);
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(-1.6, syrY, 0);
  barrel.castShadow = true;
  scene.add(barrel);

  // Sealed red cap at left end (x = -2.8)
  const cap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.38, 0.14, 24),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 })
  );
  cap.rotation.z = Math.PI / 2;
  cap.position.set(-2.82, syrY, 0);
  scene.add(cap);

  // Movable rubber plunger + handle
  const plungerGroup = new THREE.Group();
  plungerGroup.position.set(-1.2, syrY, 0);
  const rubber = new THREE.Mesh(
    new THREE.CylinderGeometry(0.34, 0.34, 0.18, 24),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
  );
  rubber.rotation.z = Math.PI / 2;
  plungerGroup.add(rubber);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.5, 16), metalMat);
  rod.rotation.z = Math.PI / 2;
  rod.position.x = 0.78;
  plungerGroup.add(rod);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 24), metalMat);
  handle.rotation.z = Math.PI / 2;
  handle.position.x = 1.52;
  plungerGroup.add(handle);
  scene.add(plungerGroup);

  // Animated trapped air particles inside barrel
  const airParticles: { mesh: THREE.Mesh; phaseX: number; phaseY: number; phaseZ: number }[] = [];
  const pMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.65,
  });
  for (let i = 0; i < 18; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), pMat);
    scene.add(m);
    airParticles.push({
      mesh: m,
      phaseX: (i * 0.73) % 1,
      phaseY: i * 1.41,
      phaseZ: i * 2.17,
    });
  }

  // Analog pressure gauge connected above nozzle
  const gaugeGroup = new THREE.Group();
  gaugeGroup.position.set(-2.82, syrY + 0.92, 0);
  const gaugeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.55, 12), metalMat);
  gaugeStem.position.y = -0.52;
  gaugeGroup.add(gaugeStem);
  const gaugeBody = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 28), metalMat);
  gaugeBody.rotation.x = Math.PI / 2;
  gaugeGroup.add(gaugeBody);
  const gaugeFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.37, 28),
    new THREE.MeshBasicMaterial({ map: gaugeTex })
  );
  gaugeFace.position.z = 0.075;
  gaugeGroup.add(gaugeFace);
  const needlePivot = new THREE.Group();
  needlePivot.position.z = 0.085;
  const needle = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.28, 0.01),
    new THREE.MeshBasicMaterial({ color: 0xef4444 })
  );
  needle.position.y = 0.11;
  needlePivot.add(needle);
  gaugeGroup.add(needlePivot);
  scene.add(gaugeGroup);

  // --- RIGHT STATION: DIGITAL BALANCE + INFLATABLE BALL ---
  const scaleGroup = new THREE.Group();
  scaleGroup.position.set(2.05, tableY, 0);
  const scaleBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.28, 1.35),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.35 })
  );
  scaleBody.position.y = 0.14;
  scaleBody.castShadow = true;
  scaleBody.receiveShadow = true;
  scaleGroup.add(scaleBody);

  const scalePan = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 28), metalMat);
  scalePan.position.y = 0.34;
  scalePan.receiveShadow = true;
  scaleGroup.add(scalePan);

  const balloon = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 28, 24),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.38, metalness: 0.08 })
  );
  balloon.position.y = 0.82;
  balloon.castShadow = true;
  scaleGroup.add(balloon);
  scene.add(scaleGroup);

  const syrLabel = createDynamicLabel('Seringue : 40 mL · 1.01 bar', '#38bdf8');
  syrLabel.sprite.position.set(-1.6, tableY + 2.55, 0);
  syrLabel.sprite.scale.set(2.3, 0.42, 1);
  scene.add(syrLabel.sprite);

  const balLabel = createDynamicLabel('Balance : +2.60 g (2.0 L air)', '#34d399');
  balLabel.sprite.position.set(2.05, tableY + 2.3, 0);
  balLabel.sprite.scale.set(2.35, 0.42, 1);
  scene.add(balLabel.sprite);

  return {
    scene,
    cameraPos: [0.1, 2.55, 6.8] as [number, number, number],
    targetPos: [0.1, 1.15, 0] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>) => {
      const volMl = Math.max(10, Math.min(60, params.pistonVol ?? 40));
      const ballonL = Math.max(0, Math.min(5, params.ballonAir ?? 2));
      const pressure = (1.013 * 40) / volMl;
      const massG = 1.3 * ballonL;

      // Map volMl (10..60) to barrel X (-2.35 .. -0.45)
      const plungerX = -2.75 + (volMl / 60) * 2.3;
      plungerGroup.position.x = plungerX;

      // Animate air molecules inside [-2.70, plungerX - 0.14]
      const minX = -2.68;
      const maxX = Math.max(minX + 0.15, plungerX - 0.14);
      const speedMult = 1.2 + pressure * 1.1;
      airParticles.forEach((p) => {
        const u = 0.5 + 0.5 * Math.sin(elapsed * speedMult + p.phaseX * 12);
        p.mesh.position.set(
          minX + u * (maxX - minX),
          syrY + Math.sin(elapsed * speedMult * 1.3 + p.phaseY) * 0.22,
          Math.cos(elapsed * speedMult * 1.1 + p.phaseZ) * 0.22
        );
      });

      // Rotate pressure needle (0..4 bar -> +135° to -135°)
      const clampedP = Math.min(4.2, pressure);
      needlePivot.rotation.z = THREE.MathUtils.degToRad(135 - (clampedP / 4) * 270);

      // Inflate balloon & depress pan slightly with air mass
      const bScale = 0.55 + (ballonL / 5) * 0.72;
      balloon.scale.set(bScale, bScale * (ballonL < 0.2 ? 0.55 : 1), bScale);
      const panDrop = (ballonL / 5) * 0.035;
      scalePan.position.y = 0.34 - panDrop;
      balloon.position.y = scalePan.position.y + 0.03 + 0.45 * bScale * (ballonL < 0.2 ? 0.55 : 1);

      syrLabel.setText(
        `Seringue : ${volMl.toFixed(0)} mL · ${pressure.toFixed(2)} bar`,
        pressure > 1.8 ? '#fb7185' : '#38bdf8'
      );
      balLabel.setText(
        `Balance : +${massG.toFixed(2)} g (${ballonL.toFixed(1)} L air)`,
        massG >= 3.9 ? '#34d399' : '#fbbf24'
      );
    },
    dispose: disposeAll,
  };
}
