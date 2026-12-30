import * as THREE from 'three';
import { LabMode } from '../../types/lab';
import { stepElasticPendulum, stepProjectileRK4, stepSimplePendulum } from '../../physics/mechanics';
import {
  createBrushedMetalTexture,
  createGlowingBeamMaterial,
  createLabWoodTexture,
  createSoftContactShadow,
} from '../realisticShaders';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createDynamicLabel,
  createLabTable,
  createTextSprite,
  disposeScene,
} from '../sceneHelpers';

function createArrow3D(color: number): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    roughness: 0.28,
    metalness: 0.35,
  });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 12), mat);
  shaft.rotation.z = -Math.PI / 2;
  shaft.position.x = 0.5;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 14), mat);
  tip.rotation.z = -Math.PI / 2;
  tip.position.x = 1.12;
  group.add(shaft, tip);
  addHiddenArrowGhost(group);
  return group;
}

/** Procedural graduated steel ruler texture for the elastic pendulum backdrop */
function createRulerScaleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 160);
  grad.addColorStop(0, '#334155');
  grad.addColorStop(0.5, '#1e293b');
  grad.addColorStop(1, '#0f172a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 160);

  // Subtle metallic horizontal grain
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
  ctx.lineWidth = 1;
  for (let y = 4; y < 160; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Border trim
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 1020, 156);

  // Center equilibrium highlight line
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(512, 0);
  ctx.lineTo(512, 160);
  ctx.stroke();

  // Graduations from -60 cm to +60 cm
  ctx.font = 'bold 22px Inter, monospace';
  ctx.textAlign = 'center';
  const halfSpan = 460;
  for (let i = -24; i <= 24; i++) {
    const x = 512 + (i / 24) * halfSpan;
    const isMajor = i % 4 === 0;
    const isMid = i % 2 === 0;
    const tickH = i === 0 ? 54 : isMajor ? 42 : isMid ? 28 : 16;
    ctx.strokeStyle = i === 0 ? '#fbbf24' : isMajor ? '#e2e8f0' : '#94a3b8';
    ctx.lineWidth = i === 0 ? 4 : isMajor ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(x, 160);
    ctx.lineTo(x, 160 - tickH);
    ctx.stroke();

    if (isMajor) {
      ctx.fillStyle = i === 0 ? '#fde68a' : '#cbd5e1';
      const cm = (i / 4) * 10;
      ctx.fillText(i === 0 ? '0' : `${cm > 0 ? '+' : ''}${cm}`, x, 86);
    }
  }
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 16px Inter, sans-serif';
  ctx.fillText('Échelle d’élongation x (cm)', 512, 34);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Procedural translucent graduated protractor backdrop for simple pendulum */
function createProtractorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);

  const cx = 256;
  const cy = 64;
  const outerR = 212;
  const innerR = 148;

  // Semi-transparent glass arc body (-70° to +70° around downward vertical)
  const startA = Math.PI / 2 - (70 * Math.PI) / 180;
  const endA = Math.PI / 2 + (70 * Math.PI) / 180;

  ctx.beginPath();
  ctx.arc(cx, cy, outerR, startA, endA);
  ctx.arc(cx, cy, innerR, endA, startA, true);
  ctx.closePath();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.52)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.72)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Subtle brass inner rim
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, startA, endA);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Degree tick marks every 5°, major every 15°
  ctx.font = 'bold 18px Inter, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let deg = -60; deg <= 60; deg += 5) {
    const rad = Math.PI / 2 + (deg * Math.PI) / 180;
    const isMajor = deg % 15 === 0;
    const r0 = outerR;
    const r1 = outerR - (deg === 0 ? 32 : isMajor ? 24 : 13);

    ctx.strokeStyle = deg === 0 ? '#fbbf24' : isMajor ? '#f8fafc' : '#94a3b8';
    ctx.lineWidth = deg === 0 ? 3.5 : isMajor ? 2.5 : 1.3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * r0, cy + Math.sin(rad) * r0);
    ctx.lineTo(cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1);
    ctx.stroke();

    if (isMajor) {
      const rTxt = outerR - 42;
      ctx.fillStyle = deg === 0 ? '#fde68a' : '#e2e8f0';
      ctx.fillText(`${Math.abs(deg)}°`, cx + Math.cos(rad) * rTxt, cy + Math.sin(rad) * rTxt);
    }
  }

  // Center vertical plumb reference line
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy + outerR + 18);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMechanicsScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';

  if (labId === 'projectile') {
    const brushedMetalTex = createBrushedMetalTexture('#94a3b8');
    const brushedDarkMetalTex = createBrushedMetalTexture('#475569');
    const woodCourtTex = isReal ? createLabWoodTexture('#8a4b1f', '#663412') : null;
    if (woodCourtTex) {
      woodCourtTex.repeat.set(4, 2);
    }

    // Launcher platform with brushed metallic trim & soft contact shadow
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.2, 1.35),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0x7c2d12 : 0x475569,
        map: isReal ? undefined : brushedDarkMetalTex,
        metalness: isReal ? 0.25 : 0.78,
        roughness: isReal ? 0.58 : 0.26,
      })
    );
    pad.position.set(-4.5, 0.1, 0);
    pad.castShadow = true;
    pad.receiveShadow = true;
    scene.add(pad);

    const padShadow = createSoftContactShadow(1.05, 0.48);
    padShadow.position.set(-4.5, 0.005, 0);
    scene.add(padShadow);

    // Realistic metallic cannon / launcher barrel + telescopic height column
    const scale = 0.34;
    const gunMetalMat = new THREE.MeshPhysicalMaterial({
      color: isReal ? 0x334155 : 0x64748b,
      map: brushedDarkMetalTex,
      metalness: 0.88,
      roughness: 0.22,
      clearcoat: 0.5,
      clearcoatRoughness: 0.18,
    });
    const brassTrimMat = new THREE.MeshPhysicalMaterial({
      color: 0xd97706,
      metalness: 0.9,
      roughness: 0.18,
      clearcoat: 0.8,
      clearcoatRoughness: 0.12,
    });

    // Telescopic pedestal column beneath launcher pivot
    const pedestalCol = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.14, 1, 18),
      new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        map: brushedMetalTex,
        metalness: 0.85,
        roughness: 0.22,
      })
    );
    pedestalCol.castShadow = true;
    pedestalCol.receiveShadow = true;
    scene.add(pedestalCol);

    const launcherPivot = new THREE.Group();
    launcherPivot.position.set(-4.5, 0.22, 0);
    scene.add(launcherPivot);

    // Trunnion cheeks & brass elevation axle
    const cheekGeo = new THREE.BoxGeometry(0.32, 0.3, 0.06);
    const cheekFront = new THREE.Mesh(cheekGeo, gunMetalMat);
    cheekFront.position.set(0, -0.06, 0.18);
    cheekFront.castShadow = true;
    const cheekBack = cheekFront.clone();
    cheekBack.position.z = -0.18;
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.44, 16), brassTrimMat);
    axle.rotation.x = Math.PI / 2;
    axle.castShadow = true;
    launcherPivot.add(cheekFront, cheekBack, axle);

    // Rotating cannon barrel assembly (local +X points along launch direction)
    const barrelGroup = new THREE.Group();
    launcherPivot.add(barrelGroup);

    const barrelBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.145, 0.96, 22), gunMetalMat);
    barrelBody.rotation.z = -Math.PI / 2;
    barrelBody.position.x = 0.28;
    barrelBody.castShadow = true;
    barrelBody.receiveShadow = true;

    const muzzleCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.1, 22), brassTrimMat);
    muzzleCollar.rotation.z = -Math.PI / 2;
    muzzleCollar.position.x = 0.74;
    muzzleCollar.castShadow = true;

    const muzzleBore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.088, 0.04, 18),
      new THREE.MeshBasicMaterial({ color: 0x020617 })
    );
    muzzleBore.rotation.z = -Math.PI / 2;
    muzzleBore.position.x = 0.785;

    const breechCap = new THREE.Mesh(new THREE.SphereGeometry(0.145, 18, 14), brassTrimMat);
    breechCap.position.x = -0.2;
    breechCap.castShadow = true;

    const barrelBand = new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.142, 0.07, 20), brassTrimMat);
    barrelBand.rotation.z = -Math.PI / 2;
    barrelBand.position.x = 0.24;

    barrelGroup.add(barrelBody, muzzleCollar, muzzleBore, breechCap, barrelBand);

    // Ground range track & concentric target rings in lab mode
    let targetGroup: THREE.Group | null = null;
    if (!isReal) {
      const rangeTrack = new THREE.Mesh(
        new THREE.BoxGeometry(13.6, 0.04, 2.2),
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          map: createLabWoodTexture('#1e293b', '#0f172a'),
          roughness: 0.68,
          metalness: 0.22,
        })
      );
      rangeTrack.position.set(0.8, 0.01, 0);
      rangeTrack.receiveShadow = true;
      scene.add(rangeTrack);

      const trimRailMat = new THREE.MeshStandardMaterial({
        color: 0xcbd5e1,
        map: brushedMetalTex,
        metalness: 0.85,
        roughness: 0.22,
      });
      [-1.08, 1.08].forEach((zOff) => {
        const edgeRail = new THREE.Mesh(new THREE.BoxGeometry(13.64, 0.055, 0.055), trimRailMat);
        edgeRail.position.set(0.8, 0.035, zOff);
        edgeRail.castShadow = true;
        edgeRail.receiveShadow = true;
        scene.add(edgeRail);
      });

      // Realistic concentric ground target rings positioned at predicted impact point
      targetGroup = new THREE.Group();
      targetGroup.position.set(2.0, 0.036, 0);

      const targetBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.74, 0.78, 0.025, 36),
        new THREE.MeshStandardMaterial({
          color: 0x334155,
          map: brushedDarkMetalTex,
          metalness: 0.72,
          roughness: 0.3,
        })
      );
      targetBase.receiveShadow = true;
      targetGroup.add(targetBase);

      const ringSpecs: [number, number, number, number][] = [
        [0.54, 0.7, 0xef4444, 0.35],
        [0.36, 0.54, 0xf8fafc, 0.15],
        [0.18, 0.36, 0xef4444, 0.4],
        [0.0, 0.18, 0xfbbf24, 0.7],
      ];
      ringSpecs.forEach(([rIn, rOut, hex, emissiveInt]) => {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(rIn, rOut, 36),
          new THREE.MeshStandardMaterial({
            color: hex,
            emissive: hex,
            emissiveIntensity: emissiveInt,
            roughness: 0.35,
            metalness: 0.2,
          })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.016;
        targetGroup!.add(ring);
      });

      const targetShadow = createSoftContactShadow(0.92, 0.38);
      targetShadow.position.y = -0.004;
      targetGroup.add(targetShadow);
      scene.add(targetGroup);
    }

    const launcherLabel = createDynamicLabel('v₀ = 15 m/s, α = 45°', '#38bdf8');
    launcherLabel.sprite.scale.set(2.2, 0.44, 1);
    launcherLabel.sprite.position.set(-4.1, 1.35, 0);
    scene.add(launcherLabel.sprite);

    // Distance reached, under the target (the drawing scale changes with the range)
    const rangeLabel = createDynamicLabel('x = 0.0 m', '#fbbf24');
    rangeLabel.sprite.scale.set(1.5, 0.36, 1);
    rangeLabel.sprite.position.set(2.0, -0.35, 1.2);
    rangeLabel.sprite.visible = !isReal;
    scene.add(rangeLabel.sprite);

    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(isReal ? 0.26 : 0.22, 28, 28),
      new THREE.MeshPhysicalMaterial({
        color: isReal ? 0xf97316 : 0x38bdf8,
        emissive: isReal ? 0xc2410c : 0x0284c7,
        emissiveIntensity: 0.35,
        metalness: isReal ? 0.08 : 0.85,
        roughness: isReal ? 0.48 : 0.14,
        clearcoat: isReal ? 0.2 : 1.0,
        clearcoatRoughness: 0.1,
      })
    );
    ball.castShadow = true;
    ball.receiveShadow = true;
    scene.add(ball);

    // Dynamic ground contact shadow directly beneath the flying ball
    const ballShadow = createSoftContactShadow(0.36, 0.45);
    ballShadow.position.set(-4.5, 0.048, 0);
    scene.add(ballShadow);

    // Live 3D velocity vector arrow attached to projectile
    const velArrow = createArrow3D(0x22d3ee);
    scene.add(velArrow);

    // Glowing volumetric parabolic trajectory ribbon (TubeGeometry + glowing shader) + luminous beads
    const beamMat = createGlowingBeamMaterial(isReal ? 0xfb923c : 0xfbbf24, 0.72);
    let trailTube: THREE.Mesh | null = null;
    const beadCount = 24;
    const beadGeo = new THREE.SphereGeometry(0.055, 10, 10);
    const beadMat = new THREE.MeshBasicMaterial({
      color: isReal ? 0xfed7aa : 0xfef08a,
      transparent: true,
      opacity: 0.9,
    });
    const trailBeads: THREE.Mesh[] = [];
    for (let i = 0; i < beadCount; i++) {
      const bead = new THREE.Mesh(beadGeo, beadMat);
      scene.add(bead);
      trailBeads.push(bead);
    }

    let rimMat: THREE.MeshStandardMaterial | null = null;
    let rimLight: THREE.PointLight | null = null;

    // Real-world basketball hoop & backboard at x = 14 m, y = 3.05 m
    if (isReal) {
      const targetX = -4.5 + 14 * scale;
      const rimY = 0.22 + 3.05 * scale;
      const court = new THREE.Mesh(
        new THREE.BoxGeometry(14, 0.06, 4.5),
        new THREE.MeshStandardMaterial({
          color: 0xa16207,
          map: woodCourtTex ?? undefined,
          roughness: 0.55,
          metalness: 0.08,
        })
      );
      court.position.set(0.2, 0.01, 0);
      court.receiveShadow = true;
      scene.add(court);

      // White basketball court markings
      const lineMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
      const sidelineFront = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.008, 0.06), lineMat);
      sidelineFront.position.set(0.2, 0.044, 2.05);
      const sidelineBack = sidelineFront.clone();
      sidelineBack.position.z = -2.05;
      const baselineLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.008, 4.16), lineMat);
      baselineLeft.position.set(-6.6, 0.044, 0);
      const baselineRight = baselineLeft.clone();
      baselineRight.position.x = 7.0;
      const centerLine = baselineLeft.clone();
      centerLine.position.x = 0.2;
      const centerCircle = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.78, 32), lineMat);
      centerCircle.rotation.x = -Math.PI / 2;
      centerCircle.position.set(0.2, 0.045, 0);
      const threePtArc = new THREE.Mesh(new THREE.RingGeometry(2.0, 2.06, 32, 1, Math.PI / 2, Math.PI), lineMat);
      threePtArc.rotation.x = -Math.PI / 2;
      threePtArc.position.set(targetX, 0.045, 0);
      const keyLineTop = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.008, 0.05), lineMat);
      keyLineTop.position.set(targetX - 0.92, 0.044, -0.78);
      const keyLineBot = keyLineTop.clone();
      keyLineBot.position.z = 0.78;
      const freeThrowLine = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.008, 1.61), lineMat);
      freeThrowLine.position.set(targetX - 1.85, 0.044, 0);
      scene.add(
        sidelineFront,
        sidelineBack,
        baselineLeft,
        baselineRight,
        centerLine,
        centerCircle,
        threePtArc,
        keyLineTop,
        keyLineBot,
        freeThrowLine
      );

      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.1, rimY + 0.8, 16),
        new THREE.MeshStandardMaterial({
          color: 0x475569,
          map: brushedDarkMetalTex,
          metalness: 0.82,
          roughness: 0.24,
        })
      );
      pole.position.set(targetX + 0.55, (rimY + 0.8) / 2, 0);
      pole.castShadow = true;
      pole.receiveShadow = true;
      scene.add(pole);

      const poleShadow = createSoftContactShadow(0.65, 0.45);
      poleShadow.position.set(targetX + 0.55, 0.046, 0);
      scene.add(poleShadow);

      const board = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.35, 1.8),
        new THREE.MeshPhysicalMaterial({
          color: 0xf8fafc,
          roughness: 0.12,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
          ior: 1.52,
        })
      );
      board.position.set(targetX + 0.42, rimY + 0.4, 0);
      board.castShadow = true;
      board.receiveShadow = true;
      scene.add(board);

      rimMat = new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xb91c1c,
        emissiveIntensity: 0.4,
        metalness: 0.72,
        roughness: 0.28,
      });
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 12, 24), rimMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(targetX, rimY, 0);
      rim.castShadow = true;
      rim.receiveShadow = true;
      scene.add(rim);

      // Conical white openwork basketball net under the rim
      const net = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.17, 0.5, 14, 4, true),
        new THREE.MeshBasicMaterial({
          color: 0xf8fafc,
          wireframe: true,
          transparent: true,
          opacity: 0.88,
        })
      );
      net.position.set(targetX, rimY - 0.26, 0);
      scene.add(net);

      rimLight = new THREE.PointLight(0x10b981, 0, 5);
      rimLight.position.set(targetX, rimY + 0.25, 0.4);
      scene.add(rimLight);

      const hoopLabel = createTextSprite('Panier (14m, 3.05m)', '#fb923c');
      hoopLabel.position.set(targetX, rimY + 1.45, 0);
      scene.add(hoopLabel);
    }

    // Real-time 2D RK4 Projectile State
    let px = 0;
    let py = 0;
    let pvx = 0;
    let pvy = 0;
    let bounces = 0;
    let inHoopDrop = false;
    let restTimer = 0;
    let lastV0 = -1;
    let lastAlpha = -1;
    let lastG = -1;
    let lastH0 = -1;
    let lastElapsed = -1;

    return {
      scene,
      cameraPos: [-0.5, 4.2, 13.0] as [number, number, number],
      targetPos: [-0.5, 1.5, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const a = (params.alpha * Math.PI) / 180;
        const vx0 = params.v0 * Math.cos(a);
        const vy0 = params.v0 * Math.sin(a);
        const tFlight = (vy0 + Math.sqrt(vy0 * vy0 + 2 * params.g * params.h0)) / params.g;

        const t14 = vx0 > 0.01 ? 14 / vx0 : -1;
        const y14 = t14 > 0 ? params.h0 + vy0 * t14 - 0.5 * params.g * t14 * t14 : -10;
        const scored = isReal && Math.abs(y14 - 3.05) <= 0.45 && t14 > 0 && t14 < tFlight;

        // Lab mode: long or high shots (v₀ up to 30 m/s, Moon gravity) are drawn at a smaller scale, so the
        // whole flight stays in view. Real mode keeps its scale: the hoop stands at 14 m.
        const apex = params.h0 + (vy0 * vy0) / (2 * params.g);
        const view = isReal ? scale : Math.min(scale, 9 / Math.max(vx0 * tFlight, 1), 5.4 / Math.max(apex, 1));

        // Animate glowing beam shimmer
        beamMat.uniforms.uTime.value = elapsed;

        // Orient cannon barrel and adjust pedestal height to match h0 & alpha
        const launchY = 0.22 + params.h0 * view;
        launcherPivot.position.set(-4.5, launchY, 0);
        barrelGroup.rotation.z = a;
        const colH = Math.max(0.08, launchY - 0.2);
        pedestalCol.scale.set(1, colH, 1);
        pedestalCol.position.set(-4.5, 0.2 + colH / 2, 0);

        const resetBall = () => {
          px = 0;
          py = params.h0;
          pvx = vx0;
          pvy = vy0;
          bounces = 0;
          inHoopDrop = false;
          restTimer = 0;
        };

        const paramsChanged =
          params.v0 !== lastV0 ||
          params.alpha !== lastAlpha ||
          params.g !== lastG ||
          params.h0 !== lastH0 ||
          elapsed < lastElapsed;

        if (paramsChanged) {
          resetBall();
          lastV0 = params.v0;
          lastAlpha = params.alpha;
          lastG = params.g;
          lastH0 = params.h0;

          // Rebuild glowing volumetric trajectory ribbon & beads
          const tTrailEnd = scored ? t14 : tFlight;
          const pts: THREE.Vector3[] = [];
          for (let i = 0; i <= 48; i++) {
            const ti = (i / 48) * tTrailEnd;
            pts.push(
              new THREE.Vector3(
                -4.5 + vx0 * ti * view,
                0.22 + Math.max(0, params.h0 + vy0 * ti - 0.5 * params.g * ti * ti) * view,
                0
              )
            );
          }
          if (scored) {
            pts.push(new THREE.Vector3(-4.5 + 14 * scale, 0.22, 0));
          }

          if (trailTube) {
            scene.remove(trailTube);
            trailTube.geometry.dispose();
          }
          if (pts.length >= 2) {
            const curve = new THREE.CatmullRomCurve3(pts);
            trailTube = new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.042, 8, false), beamMat);
            scene.add(trailTube);

            for (let i = 0; i < beadCount; i++) {
              const u = (i + 0.5) / beadCount;
              const p = curve.getPointAt(u);
              trailBeads[i].position.copy(p);
              trailBeads[i].visible = true;
            }
          }

          // Place concentric ground target rings at theoretical landing point in lab mode
          if (targetGroup) {
            const impactX = -4.5 + vx0 * tFlight * view;
            targetGroup.position.x = THREE.MathUtils.clamp(impactX, -3.2, 6.8);
            rangeLabel.setText(`x = ${(vx0 * tFlight).toFixed(1)} m`, '#fbbf24');
            rangeLabel.sprite.position.x = targetGroup.position.x;
          }
        }
        lastElapsed = elapsed;

        if (playing && dt > 0) {
          const stepDt = Math.min(dt, 0.05);
          if (restTimer > 0) {
            restTimer += stepDt;
            if (restTimer >= 0.75) {
              resetBall();
            }
          } else {
            const next = stepProjectileRK4(px, py, pvx, pvy, params.g, stepDt, 0);

            // Clean vertical drop through the basketball hoop & net when shot succeeds in real mode
            if (scored && !inHoopDrop && next.x >= 14) {
              inHoopDrop = true;
              px = 14;
              py = Math.max(0, next.y);
              pvx = 0;
              pvy = Math.min(next.vy, -0.4);
            } else {
              px = next.x;
              py = next.y;
              pvx = next.vx;
              pvy = next.vy;
            }

            // Realistic damped elastic bounce on the ground (vy = -vy * 0.45)
            if (py <= 0) {
              py = 0;
              if (Math.abs(pvy) > 0.85 && bounces < 3) {
                pvy = -pvy * 0.45;
                pvx = pvx * 0.72;
                bounces += 1;
              } else {
                pvy = 0;
                pvx = 0;
                restTimer = 0.001;
              }
            }
          }
        }

        const ballX = -4.5 + px * view;
        const ballY = 0.22 + Math.max(0, py) * view;
        ball.position.set(ballX, ballY, 0);

        // Update dynamic ground contact shadow beneath the projectile
        ballShadow.position.x = ballX;
        const shadowScale = THREE.MathUtils.clamp(1.15 - Math.max(0, py) * 0.045, 0.45, 1.15);
        ballShadow.scale.set(shadowScale, shadowScale, 1);

        // Update instantaneous 3D velocity vector arrow
        const speed = Math.hypot(pvx, pvy);
        if (speed > 0.45) {
          velArrow.visible = true;
          velArrow.position.set(ballX, ballY, 0.08);
          velArrow.rotation.z = Math.atan2(pvy, pvx);
          const vLen = THREE.MathUtils.clamp(speed * 0.065, 0.32, 1.65);
          velArrow.scale.set(vLen, 0.85, 0.85);
        } else {
          velArrow.visible = false;
        }

        // Subtle pulse along trajectory beads
        for (let i = 0; i < beadCount; i++) {
          const pulse = 0.82 + 0.32 * Math.sin(elapsed * 4.5 - i * 0.55);
          trailBeads[i].scale.setScalar(pulse);
        }

        launcherLabel.setText(`v₀ = ${params.v0} m/s, α = ${params.alpha}°`, isReal ? '#fb923c' : '#38bdf8');
        launcherLabel.sprite.position.y = Math.max(1.35, 0.95 + params.h0 * view);

        if (rimMat && rimLight) {
          if (scored) {
            rimMat.color.setHex(0x10b981);
            rimMat.emissive.setHex(0x10b981);
            rimMat.emissiveIntensity = 1.6;
            rimLight.intensity = 4.0;
          } else {
            rimMat.color.setHex(0xef4444);
            rimMat.emissive.setHex(0xb91c1c);
            rimMat.emissiveIntensity = 0.4;
            rimLight.intensity = 0;
          }
        }
      },
      dispose: () => disposeScene(scene),
    };
  }

  if (labId === 'elastic-pendulum') {
    const brushedMetalTex = createBrushedMetalTexture('#94a3b8');
    const brushedDarkTex = createBrushedMetalTexture('#475569');
    const benchWoodTex = createLabWoodTexture('#422c1d', '#2b1b11');

    scene.add(createLabTable(9.4, 3.4));

    // Warm wood laboratory bench mat inlay beneath the rail apparatus
    const woodPad = new THREE.Mesh(
      new THREE.BoxGeometry(8.6, 0.025, 2.35),
      new THREE.MeshStandardMaterial({
        map: benchWoodTex,
        roughness: 0.62,
        metalness: 0.08,
      })
    );
    woodPad.position.set(0.1, 0.172, 0);
    woodPad.receiveShadow = true;
    scene.add(woodPad);

    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 1.6, 1.5),
      new THREE.MeshStandardMaterial({
        color: 0x64748b,
        map: brushedDarkTex,
        metalness: 0.82,
        roughness: 0.24,
      })
    );
    wall.position.set(-3.8, 0.96, 0);
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);

    // Grounded bench mounting flange under the anchor wall & end stop
    const bracketMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      map: brushedDarkTex,
      metalness: 0.82,
      roughness: 0.25,
    });
    const wallFlange = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 1.72), bracketMat);
    wallFlange.position.set(-3.8, 0.21, 0);
    wallFlange.castShadow = true;
    wallFlange.receiveShadow = true;
    const endFlange = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 1.24), bracketMat);
    endFlange.position.set(3.95, 0.21, 0);
    endFlange.castShadow = true;
    endFlange.receiveShadow = true;
    scene.add(wallFlange, endFlange);

    // Soft radial contact shadows grounding wall, end stop, and sliding mass
    const wallShadow = createSoftContactShadow(0.95, 0.45);
    wallShadow.position.set(-3.8, 0.188, 0);
    const endShadow = createSoftContactShadow(0.7, 0.42);
    endShadow.position.set(3.95, 0.188, 0);
    const massShadow = createSoftContactShadow(0.78, 0.46);
    massShadow.position.set(0.5, 0.188, 0);
    scene.add(wallShadow, endShadow, massShadow);

    // Smooth gleaming chrome guide rails + end bracket
    const railMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      map: brushedMetalTex,
      metalness: 0.94,
      roughness: 0.12,
      clearcoat: 0.85,
      clearcoatRoughness: 0.08,
    });
    const railFront = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 7.6, 16), railMat);
    railFront.rotation.z = Math.PI / 2;
    railFront.position.set(0.15, 0.34, 0.34);
    railFront.castShadow = true;
    railFront.receiveShadow = true;
    const railBack = railFront.clone();
    railBack.position.set(0.15, 0.34, -0.34);
    const endStop = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.55, 1.0), bracketMat);
    endStop.position.set(3.95, 0.44, 0);
    endStop.castShadow = true;
    endStop.receiveShadow = true;
    scene.add(railFront, railBack, endStop);

    // Graduated ruler backdrop mounted behind the rails
    const rulerTex = createRulerScaleTexture();
    const rulerBoard = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.68, 0.06),
      new THREE.MeshStandardMaterial({
        map: rulerTex,
        roughness: 0.35,
        metalness: 0.45,
      })
    );
    rulerBoard.position.set(0.5, 0.68, -0.78);
    rulerBoard.castShadow = true;
    rulerBoard.receiveShadow = true;
    scene.add(rulerBoard);

    // Real-world automotive suspension chassis + wheel
    let wheelGroup: THREE.Group | null = null;
    if (isReal) {
      const chassisBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 1.65, 1.75),
        new THREE.MeshStandardMaterial({
          color: 0x475569,
          map: brushedDarkTex,
          metalness: 0.78,
          roughness: 0.28,
        })
      );
      chassisBar.position.set(-3.95, 0.98, 0);
      chassisBar.castShadow = true;
      chassisBar.receiveShadow = true;
      scene.add(chassisBar);

      const chassisAccent = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.45, 1.78),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.55, roughness: 0.28 })
      );
      chassisAccent.position.set(-3.66, 0.98, 0);
      chassisAccent.castShadow = true;
      chassisAccent.receiveShadow = true;
      scene.add(chassisAccent);

      wheelGroup = new THREE.Group();
      const tire = new THREE.Mesh(
        new THREE.TorusGeometry(0.58, 0.2, 16, 28),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72, metalness: 0.15 })
      );
      tire.castShadow = true;
      tire.receiveShadow = true;
      const sidewallRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.46, 0.03, 10, 28),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.75 })
      );
      sidewallRing.position.z = 0.16;
      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, 0.28, 20),
        new THREE.MeshStandardMaterial({
          color: 0xe2e8f0,
          map: brushedMetalTex,
          metalness: 0.88,
          roughness: 0.18,
        })
      );
      hub.rotation.x = Math.PI / 2;
      hub.castShadow = true;
      hub.receiveShadow = true;
      const spokeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.74, roughness: 0.26 });
      for (let s = 0; s < 5; s++) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.56, 0.3), spokeMat);
        spoke.rotation.z = (s / 5) * Math.PI;
        spoke.castShadow = true;
        spoke.receiveShadow = true;
        wheelGroup.add(spoke);
      }
      wheelGroup.add(tire, sidewallRing, hub);
      wheelGroup.position.set(0.5, 0.8, -0.74);
      scene.add(wheelGroup);

      const suspLabel = createTextSprite('Amortisseur Auto', '#38bdf8');
      suspLabel.position.set(-1.75, 2.38, 0);
      scene.add(suspLabel);
    }

    // Machined brass carriage bob with specular clearcoat highlight & chrome slide bushings
    const massGroup = new THREE.Group();
    massGroup.position.set(0.5, 0.64, 0);
    scene.add(massGroup);

    const massBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.76, 0.86),
      new THREE.MeshPhysicalMaterial({
        color: isReal ? 0x0ea5e9 : 0xd97706,
        map: brushedMetalTex,
        metalness: isReal ? 0.78 : 0.9,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      })
    );
    massBody.castShadow = true;
    massBody.receiveShadow = true;
    massGroup.add(massBody);

    // Top specular machined cap + spring attachment eye
    const capRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.28, 0.08, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0xfbbf24,
        metalness: 0.94,
        roughness: 0.12,
        clearcoat: 1.0,
      })
    );
    capRing.position.y = 0.42;
    capRing.castShadow = true;
    massGroup.add(capRing);

    // Chrome slide bushings riding the front & back rails
    [-0.34, 0.34].forEach((zOff) => {
      const bushing = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.94, 14), railMat);
      bushing.rotation.z = Math.PI / 2;
      bushing.position.set(0, -0.3, zOff);
      bushing.castShadow = true;
      massGroup.add(bushing);
    });

    const eqMarker = createTextSprite('x = 0', '#fbbf24');
    eqMarker.scale.set(1.25, 0.28, 1);
    eqMarker.position.set(0.5, 2.16, 0);
    scene.add(eqMarker);

    const massLabel = createDynamicLabel('m = 0.5 kg', isReal ? '#38bdf8' : '#fde68a');
    massLabel.sprite.scale.set(1.25, 0.3, 1);
    massLabel.sprite.position.set(0.5, 0.64, 0.58);
    scene.add(massLabel.sprite);

    const springLabel = createDynamicLabel('k = 20 N/m', '#e2e8f0');
    springLabel.sprite.scale.set(1.3, 0.32, 1);
    springLabel.sprite.position.set(-1.6, 1.18, 0);
    scene.add(springLabel.sprite);

    // Restoring force arrow F = -k*x
    const forceArrow = createArrow3D(0xf43f5e);
    forceArrow.position.set(0.5, 1.24, 0);
    scene.add(forceArrow);

    const forceLabel = createTextSprite('F = -kx', '#fb7185');
    forceLabel.scale.set(1.3, 0.28, 1);
    forceLabel.position.set(0.5, 1.54, 0);
    scene.add(forceLabel);

    // Gleaming 3D chrome helical spring coils (dynamic TubeGeometry)
    const chromeSpringMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1f5f9,
      metalness: 0.96,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    let springMesh: THREE.Mesh | null = null;
    let lastEndX = -999;

    // Smooth kinetic energy trail beads tracking recent positions colored by Ec
    const keTrailCount = 22;
    const keHistory: { x: number; keNorm: number }[] = [];
    const keBeadGeo = new THREE.SphereGeometry(0.062, 10, 10);
    const keBeads: THREE.Mesh[] = [];
    for (let i = 0; i < keTrailCount; i++) {
      const m = new THREE.Mesh(
        keBeadGeo,
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0,
        })
      );
      m.position.set(0.5, 0.25, 0.52);
      scene.add(m);
      keBeads.push(m);
    }
    const keLowColor = new THREE.Color(0x0ea5e9);
    const keHighColor = new THREE.Color(0xfbbf24);

    // Real-time RK4 ODE state for m*x'' + b*x' + k*x = 0
    let xState = 0.4;
    let vState = 0;
    let lastX0 = -1;
    let lastM = -1;
    let lastK = -1;
    let lastB = -1;
    let lastEl = -1;
    let trailAccum = 0;

    return {
      scene,
      cameraPos: [-0.35, 3.5, 9.2] as [number, number, number],
      targetPos: [-0.35, 0.85, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        if (
          params.x0 !== lastX0 ||
          params.m !== lastM ||
          params.k !== lastK ||
          params.b !== lastB ||
          elapsed < lastEl
        ) {
          xState = params.x0;
          vState = 0;
          keHistory.length = 0;
          lastX0 = params.x0;
          lastM = params.m;
          lastK = params.k;
          lastB = params.b;
        }
        lastEl = elapsed;

        if (playing && dt > 0) {
          const stepDt = Math.min(dt, 0.05);
          const next = stepElasticPendulum(xState, vState, params.m, params.k, params.b, stepDt);
          xState = next.x;
          vState = next.v;

          trailAccum += stepDt;
          if (trailAccum >= 0.032) {
            trailAccum = 0;
            const emMax = Math.max(0.001, 0.5 * params.k * params.x0 * params.x0);
            const keNorm = THREE.MathUtils.clamp((0.5 * params.m * vState * vState) / emMax, 0, 1);
            keHistory.unshift({ x: 0.5 + xState * 3.0, keNorm });
            if (keHistory.length > keTrailCount) keHistory.pop();
          }
        }

        const x = xState;
        const massX = 0.5 + x * 3.0;
        massGroup.position.x = massX;
        massShadow.position.x = massX;
        massLabel.sprite.position.x = massX;
        massLabel.setText(`m = ${params.m.toFixed(1)} kg`, isReal ? '#38bdf8' : '#fde68a');
        springLabel.sprite.position.x = (-3.6 + (massX - 0.45)) / 2;
        springLabel.setText(`k = ${params.k} N/m`, '#e2e8f0');
        if (wheelGroup) {
          wheelGroup.position.x = massX;
          wheelGroup.rotation.z = -x * 4.5;
        }

        // Update kinetic energy trail beads along the front rail
        for (let i = 0; i < keTrailCount; i++) {
          const bead = keBeads[i];
          const mat = bead.material as THREE.MeshBasicMaterial;
          if (i < keHistory.length) {
            const h = keHistory[i];
            const fade = 1 - i / keTrailCount;
            bead.position.set(h.x, 0.24 + h.keNorm * 0.26, 0.56);
            bead.scale.setScalar(0.55 + fade * 0.75 * (0.65 + h.keNorm * 0.6));
            mat.color.copy(keLowColor).lerp(keHighColor, h.keNorm);
            mat.opacity = fade * 0.85;
            bead.visible = true;
          } else {
            bead.visible = false;
          }
        }

        // Update restoring force arrow F = -k * x
        const F = -params.k * x;
        const absF = Math.abs(F);
        if (absF > 0.08) {
          forceArrow.visible = true;
          forceLabel.visible = true;
          const arrowLen = Math.min(1.8, Math.max(0.25, absF * 0.14));
          forceArrow.position.set(massX, 1.24, 0);
          forceArrow.rotation.y = F >= 0 ? 0 : Math.PI;
          forceArrow.scale.set(arrowLen, 1, 1);
          forceLabel.position.set(massX + (F >= 0 ? arrowLen * 0.65 : -arrowLen * 0.65), 1.54, 0);
        } else {
          forceArrow.visible = false;
          forceLabel.visible = false;
        }

        // Rebuild gleaming 3D chrome helical spring only when endX changes noticeably
        const startX = -3.6;
        const endX = Math.max(-3.1, massX - 0.45);
        if (Math.abs(endX - lastEndX) > 0.003) {
          lastEndX = endX;
          const coils = 14;
          const pts: THREE.Vector3[] = [];
          const segs = 84;
          for (let i = 0; i <= segs; i++) {
            const u = i / segs;
            const sx = startX + u * (endX - startX);
            const ang = u * coils * Math.PI * 2;
            const taper = i <= 2 || i >= segs - 2 ? 0 : 1;
            const r = 0.21 * taper;
            pts.push(new THREE.Vector3(sx, 0.64 + Math.sin(ang) * r, Math.cos(ang) * r));
          }
          const springCurve = new THREE.CatmullRomCurve3(pts);
          const nextGeo = new THREE.TubeGeometry(springCurve, 96, 0.028, 6, false);
          if (springMesh) {
            springMesh.geometry.dispose();
            springMesh.geometry = nextGeo;
          } else {
            springMesh = new THREE.Mesh(nextGeo, chromeSpringMat);
            springMesh.castShadow = true;
            springMesh.receiveShadow = true;
            scene.add(springMesh);
          }
        }
      },
      dispose: () => disposeScene(scene),
    };
  }

  // Simple pendulum (with true RK4 integration + graduated protractor + machined brass bob + kinetic energy trail)
  const brushedMetalTex = createBrushedMetalTexture('#94a3b8');
  const woodWalnutTex = createLabWoodTexture('#4a250d', '#2e1506');

  // Grounded laboratory plinth base with metallic trim rail, wood/metal finish & soft contact shadow
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.16, 1.4),
    new THREE.MeshStandardMaterial({
      color: isReal ? 0x6b3410 : 0x334155,
      map: isReal ? woodWalnutTex : brushedMetalTex,
      metalness: isReal ? 0.12 : 0.65,
      roughness: isReal ? 0.52 : 0.3,
    })
  );
  plinth.position.set(0, 0.08, 0);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  scene.add(plinth);

  const plinthShadow = createSoftContactShadow(2.05, 0.48);
  plinthShadow.position.set(0, 0.004, 0);
  scene.add(plinthShadow);

  const plinthTrimMat = new THREE.MeshPhysicalMaterial({
    color: isReal ? 0xd97706 : 0xcbd5e1,
    map: brushedMetalTex,
    metalness: 0.88,
    roughness: 0.18,
    clearcoat: 0.7,
  });
  const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(3.24, 0.05, 0.05), plinthTrimMat);
  plinthTrim.position.set(0, 0.14, 0.71);
  plinthTrim.castShadow = true;
  scene.add(plinthTrim);

  const frameBar = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.16, 0.24),
    new THREE.MeshStandardMaterial({
      color: isReal ? 0x78350f : 0x64748b,
      map: isReal ? woodWalnutTex : brushedMetalTex,
      metalness: isReal ? 0.18 : 0.82,
      roughness: isReal ? 0.42 : 0.22,
    })
  );
  frameBar.position.set(0, 4.2, 0);
  frameBar.castShadow = true;
  frameBar.receiveShadow = true;
  scene.add(frameBar);

  const legGeo = new THREE.CylinderGeometry(0.07, 0.09, 4.12, 18);
  const legMat = new THREE.MeshStandardMaterial({
    color: isReal ? 0x78350f : 0x94a3b8,
    map: isReal ? woodWalnutTex : brushedMetalTex,
    metalness: isReal ? 0.15 : 0.84,
    roughness: isReal ? 0.42 : 0.22,
  });
  const legL = new THREE.Mesh(legGeo, legMat);
  legL.position.set(-1.15, 2.14, 0);
  legL.castShadow = true;
  legL.receiveShadow = true;
  const legR = legL.clone();
  legR.position.set(1.15, 2.14, 0);
  scene.add(legL, legR);

  [-1.15, 1.15].forEach((lx) => {
    const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.08, 16), plinthTrimMat);
    socket.position.set(lx, 0.19, 0);
    socket.castShadow = true;
    socket.receiveShadow = true;
    scene.add(socket);
  });

  // Graduated transparent protractor backdrop mounted right behind the pivot
  const protractorTex = createProtractorTexture();
  const protractorMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.35, 2.35),
    new THREE.MeshBasicMaterial({
      map: protractorTex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  protractorMesh.position.set(0, 3.28, -0.14);
  scene.add(protractorMesh);

  // Real mode: Grandfather clock dial in the background
  let minuteHand: THREE.Mesh | null = null;
  if (isReal) {
    const clockBack = new THREE.Mesh(
      new THREE.BoxGeometry(2.45, 4.4, 0.18),
      new THREE.MeshStandardMaterial({
        color: 0x5c2b0c,
        map: woodWalnutTex,
        roughness: 0.62,
      })
    );
    clockBack.position.set(0, 2.2, -0.55);
    clockBack.castShadow = true;
    clockBack.receiveShadow = true;
    scene.add(clockBack);

    const dial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.88, 0.88, 0.08, 32),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.35 })
    );
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0, 3.65, -0.42);
    dial.castShadow = true;
    dial.receiveShadow = true;
    scene.add(dial);

    const bezel = new THREE.Mesh(
      new THREE.TorusGeometry(0.9, 0.06, 12, 32),
      new THREE.MeshPhysicalMaterial({
        color: 0xd97706,
        metalness: 0.9,
        roughness: 0.18,
        clearcoat: 0.9,
      })
    );
    bezel.position.set(0, 3.65, -0.38);
    bezel.castShadow = true;
    bezel.receiveShadow = true;
    scene.add(bezel);

    // 12 hour tick marks
    const tickMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
    for (let h = 0; h < 12; h++) {
      const ang = (h / 12) * Math.PI * 2;
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.03), tickMat);
      tick.position.set(Math.sin(ang) * 0.72, 3.65 + Math.cos(ang) * 0.72, -0.37);
      tick.rotation.z = -ang;
      scene.add(tick);
    }

    const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.03), tickMat);
    hourHand.position.set(0.14, 3.74, -0.35);
    hourHand.rotation.z = -0.6;
    scene.add(hourHand);

    minuteHand = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.62, 0.03), tickMat);
    minuteHand.position.set(0, 3.65, -0.34);
    scene.add(minuteHand);

    const clockLabel = createTextSprite('Horloge à balancier', '#fde68a');
    clockLabel.position.set(0, 4.92, -0.25);
    scene.add(clockLabel);
  }

  const pendulumLabel = createDynamicLabel('L = 1.0 m, θ₀ = 25°', isReal ? '#fbbf24' : '#38bdf8');
  pendulumLabel.sprite.scale.set(1.95, 0.4, 1);
  pendulumLabel.sprite.position.set(0, isReal ? 5.42 : 4.68, 0);
  scene.add(pendulumLabel.sprite);

  const pivot = new THREE.Group();
  pivot.position.set(0, 4.15, 0);
  scene.add(pivot);

  const pivotClevis = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.28, 16), plinthTrimMat);
  pivotClevis.rotation.x = Math.PI / 2;
  pivotClevis.castShadow = true;
  pivot.add(pivotClevis);

  // Gleaming chrome suspension rod
  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.026, 1, 14),
    new THREE.MeshPhysicalMaterial({
      color: isReal ? 0xfbbf24 : 0xf1f5f9,
      metalness: 0.96,
      roughness: 0.1,
      clearcoat: 1.0,
    })
  );
  rod.position.y = -0.5;
  rod.castShadow = true;
  rod.receiveShadow = true;
  pivot.add(rod);

  // Machined brass bob assembly with specular clearcoat highlight + equatorial lathe band
  const bobGroup = new THREE.Group();
  bobGroup.position.y = -1;
  pivot.add(bobGroup);

  const bob = new THREE.Mesh(
    new THREE.SphereGeometry(0.285, 32, 32),
    new THREE.MeshPhysicalMaterial({
      color: 0xeab308,
      emissive: 0x92400e,
      emissiveIntensity: 0.18,
      metalness: 0.92,
      roughness: 0.13,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    })
  );
  bob.castShadow = true;
  bob.receiveShadow = true;
  bobGroup.add(bob);

  const bobEquator = new THREE.Mesh(
    new THREE.TorusGeometry(0.285, 0.018, 10, 32),
    new THREE.MeshStandardMaterial({
      color: isReal ? 0xfef08a : 0x38bdf8,
      emissive: isReal ? 0xd97706 : 0x0284c7,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.18,
    })
  );
  bobEquator.rotation.x = Math.PI / 2;
  bobGroup.add(bobEquator);

  const bobCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.085, 0.09, 16),
    new THREE.MeshStandardMaterial({ color: 0xfde68a, metalness: 0.92, roughness: 0.18 })
  );
  bobCollar.position.y = 0.28;
  bobGroup.add(bobCollar);

  // Dynamic soft shadow on the plinth tracking horizontally under the swinging bob
  const bobGroundShadow = createSoftContactShadow(0.36, 0.42);
  bobGroundShadow.position.set(0, 0.165, 0);
  scene.add(bobGroundShadow);

  // Trajectory arc line
  const arcLine = new THREE.Line(
    new THREE.BufferGeometry(),
    new THREE.LineDashedMaterial({ color: 0xfbbf24, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0.65 })
  );
  scene.add(arcLine);

  // Smooth fading kinetic energy trail behind the swinging bob
  const trailCount = 26;
  const trailHistory: { x: number; y: number; keNorm: number }[] = [];
  const trailBeadGeo = new THREE.SphereGeometry(0.058, 10, 10);
  const trailBeads: THREE.Mesh[] = [];
  for (let i = 0; i < trailCount; i++) {
    const bead = new THREE.Mesh(
      trailBeadGeo,
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0,
      })
    );
    scene.add(bead);
    trailBeads.push(bead);
  }
  const trailLowCol = new THREE.Color(0x38bdf8);
  const trailHighCol = new THREE.Color(0xfbbf24);

  // RK4 integration state for nonlinear simple pendulum: d²θ/dt² = -(g/L)*sin(θ)
  let theta = 0;
  let omega = 0;
  let lastTheta0 = -1;
  let lastL = -1;
  let lastG = -1;
  let lastElapsed = -1;
  let trailTimer = 0;

  return {
    scene,
    cameraPos: [0, 3.0, 8.2] as [number, number, number],
    targetPos: [0, 2.55, 0] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const Lvis = Math.min(3.05, Math.max(1.0, params.L * 1.0));
      rod.scale.y = Lvis;
      rod.position.y = -Lvis / 2;
      bobGroup.position.y = -Lvis;
      pendulumLabel.setText(`L = ${params.L.toFixed(1)} m, θ₀ = ${params.theta0}°`, isReal ? '#fbbf24' : '#38bdf8');

      const th0 = (params.theta0 * Math.PI) / 180;
      const paramsChanged =
        params.theta0 !== lastTheta0 || params.L !== lastL || params.g !== lastG || elapsed < lastElapsed;

      if (paramsChanged) {
        theta = th0;
        omega = 0;
        trailHistory.length = 0;
        lastTheta0 = params.theta0;
        lastL = params.L;
        lastG = params.g;

        // Rebuild trajectory arc
        const arcPts: THREE.Vector3[] = [];
        const steps = 40;
        for (let i = 0; i <= steps; i++) {
          const a = -th0 + (i / steps) * (2 * th0);
          arcPts.push(new THREE.Vector3(Math.sin(a) * Lvis, 4.15 - Math.cos(a) * Lvis, 0));
        }
        arcLine.geometry.setFromPoints(arcPts);
        arcLine.computeLineDistances();
      }
      lastElapsed = elapsed;

      if (playing && dt > 0) {
        const stepDt = Math.min(dt, 0.05);
        const next = stepSimplePendulum(theta, omega, params.L, params.g, stepDt);
        theta = next.theta;
        omega = next.omega;

        trailTimer += stepDt;
        if (trailTimer >= 0.025) {
          trailTimer = 0;
          const omegaMaxSq = Math.max(0.001, (2 * params.g / Math.max(0.1, params.L)) * (1 - Math.cos(th0)));
          const keNorm = THREE.MathUtils.clamp((omega * omega) / omegaMaxSq, 0, 1);
          trailHistory.unshift({
            x: Math.sin(theta) * Lvis,
            y: 4.15 - Math.cos(theta) * Lvis,
            keNorm,
          });
          if (trailHistory.length > trailCount) trailHistory.pop();
        }
      }

      pivot.rotation.z = theta;

      // Track bob shadow on plinth
      const bobX = Math.sin(theta) * Lvis;
      const bobY = 4.15 - Math.cos(theta) * Lvis;
      bobGroundShadow.position.x = bobX;
      const shScale = THREE.MathUtils.clamp(1.25 - bobY * 0.14, 0.55, 1.15);
      bobGroundShadow.scale.set(shScale, shScale, 1);

      // Update kinetic energy trail beads
      for (let i = 0; i < trailCount; i++) {
        const bead = trailBeads[i];
        const mat = bead.material as THREE.MeshBasicMaterial;
        if (i < trailHistory.length) {
          const pt = trailHistory[i];
          const fade = 1 - i / trailCount;
          bead.position.set(pt.x, pt.y, -0.04);
          bead.scale.setScalar(0.45 + fade * 0.85 * (0.65 + pt.keNorm * 0.6));
          mat.color.copy(trailLowCol).lerp(trailHighCol, pt.keNorm);
          mat.opacity = fade * 0.85;
          bead.visible = true;
        } else {
          bead.visible = false;
        }
      }

      if (minuteHand) {
        minuteHand.rotation.z = -elapsed * 0.25;
      }
    },
    dispose: () => disposeScene(scene),
  };
}
