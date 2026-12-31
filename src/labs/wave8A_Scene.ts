import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';
import {
  computeEsterControl,
  computeMagneticSuperposition,
  computePkaPredominance,
  computeSolidRotation,
} from './wave8A_Labs';

// ============================================================================
// LOCAL SHARED 3D APPARATUS HELPERS
// ============================================================================

/** Compact benchtop digital LCD instrument (Tachometer / pH-Meter / Kinetics / Teslameter) */
function createDigitalDisplayUnit(
  position: [number, number, number],
  header: string,
  accentDefault = '#38bdf8'
): {
  group: THREE.Group;
  texture: THREE.CanvasTexture;
  setLines: (line1: string, line2: string, accentHex?: string) => void;
} {
  const group = new THREE.Group();
  group.position.set(...position);

  const housing = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 0.72, 0.88),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.42 })
  );
  housing.position.y = 0.36;
  housing.castShadow = true;
  housing.receiveShadow = true;
  group.add(housing);

  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(1.28, 0.56, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.52, metalness: 0.25 })
  );
  bezel.position.set(0, 0.38, 0.43);
  group.add(bezel);

  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 144;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 0.48),
    new THREE.MeshBasicMaterial({ map: texture })
  );
  lcd.position.set(0, 0.38, 0.46);
  group.add(lcd);

  let lastKey = '';
  const setLines = (line1: string, line2: string, accentHex = accentDefault) => {
    const key = `${line1}|${line2}|${accentHex}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = '#04131c';
    ctx.fillRect(0, 0, 320, 144);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, 314, 138);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(header, 160, 28);

    ctx.fillStyle = accentHex;
    ctx.font = 'bold 38px JetBrains Mono, monospace';
    ctx.fillText(line1, 160, 82);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 22px JetBrains Mono, monospace';
    ctx.fillText(line2, 160, 124);

    texture.needsUpdate = true;
  };
  setLines('---', '---', accentDefault);

  return { group, texture, setLines };
}

/** Crisp 3D vector arrow aligned along +Y by default; call pointFromTo(origin, dir, length) */
function create3DArrow(colorHex: number, shaftRadius = 0.032, headRadius = 0.09, headLen = 0.24) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.35,
    roughness: 0.32,
    metalness: 0.22,
  });

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(shaftRadius, shaftRadius, 1, 12), mat);
  shaft.position.y = 0.5;
  shaft.castShadow = true;

  const head = new THREE.Mesh(new THREE.ConeGeometry(headRadius, headLen, 16), mat);
  head.position.y = 1.0 + headLen * 0.5;
  head.castShadow = true;

  group.add(shaft, head);
  addHiddenArrowGhost(group, 0.38);

  const upVec = new THREE.Vector3(0, 1, 0);
  const dirNorm = new THREE.Vector3();

  const setVector = (origin: THREE.Vector3, direction: THREE.Vector3, length: number) => {
    const clamped = Math.max(0.001, length);
    if (length < 0.06) {
      group.visible = false;
      return;
    }
    group.visible = true;
    group.position.copy(origin);
    dirNorm.copy(direction).normalize();
    group.quaternion.setFromUnitVectors(upVec, dirNorm);

    const shaftLen = Math.max(0.04, clamped - headLen);
    shaft.scale.set(1, shaftLen, 1);
    shaft.position.y = shaftLen * 0.5;
    head.position.y = shaftLen + headLen * 0.5;
  };

  return { group, mat, setVector };
}

/** Procedural circular 360-degree protractor dial texture for magnetic bench */
function createProtractorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const cx = 256;
  const cy = 256;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle concentric rings
  const grad = ctx.createRadialGradient(cx, cy, 18, cx, cy, 246);
  grad.addColorStop(0, '#1e293b');
  grad.addColorStop(0.75, '#131f34');
  grad.addColorStop(1, '#0b1324');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, 248, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(148,163,184,0.28)';
  ctx.lineWidth = 2;
  [90, 155, 220, 244].forEach((r) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Crosshairs
  ctx.strokeStyle = 'rgba(56,189,248,0.24)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 235, cy);
  ctx.lineTo(cx + 235, cy);
  ctx.moveTo(cx, cy - 235);
  ctx.lineTo(cx, cy + 235);
  ctx.stroke();

  // Degree ticks every 5°, major every 30°
  for (let deg = 0; deg < 360; deg += 5) {
    const rad = (deg * Math.PI) / 180;
    const isMajor = deg % 30 === 0;
    const isMid = deg % 15 === 0;
    const rOuter = 242;
    const rInner = isMajor ? 212 : isMid ? 222 : 230;
    ctx.strokeStyle = isMajor ? '#38bdf8' : 'rgba(203,213,225,0.5)';
    ctx.lineWidth = isMajor ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + rInner * Math.cos(rad), cy - rInner * Math.sin(rad));
    ctx.lineTo(cx + rOuter * Math.cos(rad), cy - rOuter * Math.sin(rad));
    ctx.stroke();

    if (isMajor && deg <= 180) {
      ctx.fillStyle = deg === 0 || deg === 90 || deg === 180 ? '#f8fafc' : '#94a3b8';
      ctx.font = 'bold 20px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const rTxt = 188;
      ctx.fillText(`${deg}°`, cx + rTxt * Math.cos(rad), cy - rTxt * Math.sin(rad));
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Procedural vertical scale texture for pulley falling mass */
function createVerticalRulerTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, 96, 512);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, 92, 508);

  for (let i = 0; i <= 36; i++) {
    const y = 24 + (i / 36) * 464;
    const major = i % 6 === 0;
    ctx.strokeStyle = major ? '#38bdf8' : '#94a3b8';
    ctx.lineWidth = major ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(6, y);
    ctx.lineTo(major ? 38 : 22, y);
    ctx.stroke();
    if (major) {
      const cm = (i / 36) * 180;
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 17px JetBrains Mono, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${Math.round(cm)}`, 44, y);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Procedural pH 1..13 scale texture for the 3D predominance axis */
function createPhAxisTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 512, 96);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, 508, 92);

  for (let p = 1; p <= 13; p++) {
    const x = 24 + ((p - 1) / 12) * 464;
    ctx.strokeStyle = p === 7 ? '#34d399' : '#94a3b8';
    ctx.lineWidth = p === 7 ? 3 : 2;
    ctx.beginPath();
    ctx.moveTo(x, 12);
    ctx.lineTo(x, 38);
    ctx.stroke();

    ctx.fillStyle = p === 7 ? '#34d399' : '#e2e8f0';
    ctx.font = 'bold 22px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${p}`, x, 72);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 8A (2BAC COMPLETION & 1BAC)
// ============================================================================

export function createWave8AScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  // ==========================================================================
  // 1. SOLID ROTATION DYNAMICS (2BAC PC & SM — S2)
  // ==========================================================================
  if (labId === 'solid-rotation-dynamics') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.4, 4.6);
    scene.add(table);

    const tableY = 0.16;
    const brushedTex = createBrushedMetalTexture('#94a3b8');
    const rulerTex = createVerticalRulerTexture();
    textures.push(brushedTex, rulerTex);

    const steelMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xcbd5e1,
      metalness: 0.78,
      roughness: 0.26,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.62,
      roughness: 0.36,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.82,
      roughness: 0.24,
    });

    const pulleyX = -0.75;
    const pulleyY = tableY + 3.05;

    // Ground contact shadows
    const standShadow = createSoftContactShadow(1.65, 0.44);
    standShadow.position.set(pulleyX, tableY + 0.006, 0);
    scene.add(standShadow);

    // Heavy portal stand base & twin vertical pillars supporting the horizontal axle
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.12, 1.5), darkMetalMat);
    basePlate.position.set(pulleyX - 0.1, tableY + 0.06, -0.15);
    basePlate.castShadow = true;
    basePlate.receiveShadow = true;
    scene.add(basePlate);

    // Rear tall column & horizontal cantilevered axle bracket
    const column = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.35, 0.24), steelMat);
    column.position.set(pulleyX - 0.85, tableY + 1.75, -0.45);
    column.castShadow = true;
    scene.add(column);

    const topArm = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.18, 0.26), darkMetalMat);
    topArm.position.set(pulleyX - 0.35, pulleyY, -0.45);
    topArm.castShadow = true;
    scene.add(topArm);

    const bearingHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.32, 24),
      darkMetalMat
    );
    bearingHousing.rotation.x = Math.PI / 2;
    bearingHousing.position.set(pulleyX, pulleyY, -0.34);
    bearingHousing.castShadow = true;
    scene.add(bearingHousing);

    const axleShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.92, 20),
      steelMat
    );
    axleShaft.rotation.x = Math.PI / 2;
    axleShaft.position.set(pulleyX, pulleyY, -0.1);
    axleShaft.castShadow = true;
    scene.add(axleShaft);

    // Rotating Pulley & Flywheel Assembly
    const pulleyGroup = new THREE.Group();
    pulleyGroup.position.set(pulleyX, pulleyY, 0.05);
    scene.add(pulleyGroup);

    const baseVisualR = 0.72; // visual radius when r = 10 cm (scales with radius param)
    const wheelCore = new THREE.Mesh(
      new THREE.CylinderGeometry(baseVisualR * 0.9, baseVisualR * 0.9, 0.14, 40),
      new THREE.MeshStandardMaterial({
        map: brushedTex,
        color: 0x94a3b8,
        metalness: 0.75,
        roughness: 0.28,
      })
    );
    wheelCore.rotation.x = Math.PI / 2;
    wheelCore.castShadow = true;
    pulleyGroup.add(wheelCore);

    // Front & back pulley flanges forming the rope groove
    [-0.095, 0.095].forEach((zOff) => {
      const flange = new THREE.Mesh(
        new THREE.TorusGeometry(baseVisualR, 0.036, 12, 42),
        steelMat
      );
      flange.position.z = zOff;
      flange.castShadow = true;
      pulleyGroup.add(flange);
    });

    // Brass inertia flywheel collar (scales in thickness & depth with inertiaJ)
    const inertiaRing = new THREE.Mesh(
      new THREE.TorusGeometry(baseVisualR * 0.72, 0.075, 16, 40),
      brassMat
    );
    inertiaRing.position.z = 0.05;
    inertiaRing.castShadow = true;
    pulleyGroup.add(inertiaRing);

    // 6 spokes + high-contrast radial angle indicator stripe
    for (let i = 0; i < 6; i++) {
      const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, baseVisualR * 1.65, 0.06),
        darkMetalMat
      );
      spoke.rotation.z = (i * Math.PI) / 3;
      spoke.position.z = 0.08;
      spoke.castShadow = true;
      pulleyGroup.add(spoke);
    }

    const indexStripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, baseVisualR * 0.84, 0.04),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.9,
        roughness: 0.25,
      })
    );
    indexStripe.position.set(0, baseVisualR * 0.42, 0.12);
    pulleyGroup.add(indexStripe);

    const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.26, 20), brassMat);
    hubCap.rotation.x = Math.PI / 2;
    hubCap.castShadow = true;
    pulleyGroup.add(hubCap);

    // Vertical braided cord + hanging mass assembly
    const ropeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.75,
      metalness: 0.05,
    });
    const ropeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 10), ropeMat);
    ropeMesh.castShadow = true;
    scene.add(ropeMesh);

    const massGroup = new THREE.Group();
    scene.add(massGroup);

    const hookRing = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.016, 10, 18), steelMat);
    hookRing.position.y = 0.22;
    massGroup.add(hookRing);

    const weightCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.26, 0.36, 24),
      brassMat
    );
    weightCyl.castShadow = true;
    weightCyl.receiveShadow = true;
    massGroup.add(weightCyl);

    const weightCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.255, 0.255, 0.05, 24),
      darkMetalMat
    );
    weightCap.position.y = 0.18;
    weightCap.castShadow = true;
    massGroup.add(weightCap);

    // Rubber landing pad on bench below hanging mass
    const padMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.4, 0.06, 24),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9, metalness: 0.05 })
    );
    padMesh.position.set(pulleyX + baseVisualR, tableY + 0.03, 0.05);
    padMesh.receiveShadow = true;
    scene.add(padMesh);

    // Vertical graduated metric scale post beside the falling mass
    const scalePost = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 2.85, 0.06),
      new THREE.MeshStandardMaterial({ map: rulerTex, roughness: 0.5, metalness: 0.15 })
    );
    scalePost.position.set(pulleyX + 1.48, tableY + 1.48, -0.18);
    scalePost.castShadow = true;
    scene.add(scalePost);

    // 3D Force Vector Arrows (Weight P, Tension T on mass, Tangential Tension T' on pulley)
    const arrowP = create3DArrow(0xfb7185, 0.032, 0.088, 0.22);
    const arrowT = create3DArrow(0xfbbf24, 0.03, 0.085, 0.21);
    const arrowTang = create3DArrow(0x38bdf8, 0.028, 0.08, 0.2);
    scene.add(arrowP.group, arrowT.group, arrowTang.group);

    // Benchtop digital tachometer / dynamics readout
    const tacho = createDigitalDisplayUnit([2.45, tableY, 0.55], 'TACHYMÈTRE · RFD', '#38bdf8');
    scene.add(tacho.group);

    const tachoShadow = createSoftContactShadow(0.95, 0.38);
    tachoShadow.position.set(2.45, tableY + 0.006, 0.55);
    scene.add(tachoShadow);

    // Crisp live labels positioned cleanly below top HUD pill
    const lblPulley = createDynamicLabel('Poulie : J_Δ = 0,015 kg·m² · r = 10 cm', '#38bdf8');
    lblPulley.sprite.scale.set(2.65, 0.42, 1);
    lblPulley.sprite.position.set(pulleyX, tableY + 4.18, 0.25);
    scene.add(lblPulley.sprite);

    const lblForces = createDynamicLabel('P = 4,91 N · T = 3,68 N', '#fbbf24');
    lblForces.sprite.scale.set(2.25, 0.38, 1);
    lblForces.sprite.position.set(pulleyX + 1.65, tableY + 2.45, 0.35);
    scene.add(lblForces.sprite);

    const lblStatus = createDynamicLabel('θ̈ = 24,5 rad/s² · a = 2,45 m/s²', '#34d399');
    lblStatus.sprite.scale.set(2.45, 0.4, 1);
    lblStatus.sprite.position.set(2.45, tableY + 1.28, 0.55);
    scene.add(lblStatus.sprite);

    const originTmp = new THREE.Vector3();
    const downDir = new THREE.Vector3(0, -1, 0);
    const upDir = new THREE.Vector3(0, 1, 0);

    return {
      scene,
      cameraPos: [0.55, 2.75, 7.9] as [number, number, number],
      targetPos: [0.45, 1.85, 0.0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const s = computeSolidRotation(
          params.mass ?? 0.5,
          params.radius ?? 10,
          params.inertiaJ ?? 0.015,
          elapsed
        );

        // Scale pulley smoothly with radius (5..20 cm)
        const rScale = 0.65 + ((s.rCm - 5) / 15) * 0.62;
        pulleyGroup.scale.set(rScale, rScale, 1);
        const curVisualR = baseVisualR * rScale;

        // Scale brass inertia collar depth/thickness with inertiaJ
        const jNorm = (s.J - 0.005) / 0.045;
        inertiaRing.scale.set(1, 1, 0.45 + jNorm * 2.1);

        // Physical drop animation driven cleanly by elapsed (freezes cleanly on pause!)
        const hDropPhys = 1.8; // m
        const tFall = Math.sqrt((2 * hDropPhys) / Math.max(s.a, 0.08));
        const holdPause = 0.55;
        const cycleT = tFall + holdPause;
        const safeElapsed = Number.isFinite(elapsed) ? Math.max(0, elapsed) : 0;
        const tCycle = safeElapsed % cycleT;
        const tActive = Math.min(tCycle, tFall);

        const dropFrac = Math.min(1, (0.5 * s.a * tActive * tActive) / hDropPhys);
        const thetaAnim = 0.5 * s.alpha * tActive * tActive;
        const omegaAnim = s.alpha * tActive;

        // Clockwise rotation when hanging mass on right drops (-Z rotation)
        pulleyGroup.rotation.z = -thetaAnim;

        // Update rope & hanging mass coordinates
        const ropeX = pulleyX + curVisualR;
        const massTopY = pulleyY - 0.38;
        const massBotY = tableY + 0.32;
        const massY = THREE.MathUtils.lerp(massTopY, massBotY, dropFrac);

        const massScale = 0.72 + ((s.m - 0.1) / 1.9) * 0.55;
        massGroup.position.set(ropeX, massY, 0.05);
        massGroup.scale.set(massScale, massScale, massScale);

        const ropeTopY = pulleyY;
        const ropeEndY = massY + 0.22 * massScale;
        const ropeLen = Math.max(0.08, ropeTopY - ropeEndY);
        ropeMesh.scale.set(1, ropeLen, 1);
        ropeMesh.position.set(ropeX, ropeEndY + ropeLen * 0.5, 0.05);

        padMesh.position.x = ropeX;
        scalePost.position.x = ropeX + 0.78;

        // Update 3D force arrows (scaled proportionally to force magnitude)
        const fScale = 0.075;
        const pLen = THREE.MathUtils.clamp(s.weight * fScale, 0.35, 1.45);
        const tLen = THREE.MathUtils.clamp(s.tension * fScale, 0.28, 1.35);

        originTmp.set(ropeX - 0.26 * massScale, massY, 0.18);
        arrowP.setVector(originTmp, downDir, pLen);

        originTmp.set(ropeX + 0.26 * massScale, massY + 0.1 * massScale, 0.18);
        arrowT.setVector(originTmp, upDir, tLen);

        originTmp.set(ropeX + 0.04, pulleyY, 0.22);
        arrowTang.setVector(originTmp, downDir, tLen * 0.75);

        // Update digital tachometer & labels
        const inGoal = isReal && s.m <= 1.0 + 1e-6 && s.alpha >= 28.0 && s.alpha <= 36.0;
        const accent = inGoal ? '#4ade80' : '#38bdf8';

        tacho.setLines(
          `θ̈ ${s.alpha.toFixed(1)} rad/s²`,
          `ω ${omegaAnim.toFixed(1)} · T ${s.tension.toFixed(2)} N`,
          accent
        );

        lblPulley.setText(
          `Poulie : r = ${s.rCm} cm · J_Δ = ${s.J.toFixed(3)} kg·m²`,
          '#38bdf8'
        );
        lblForces.setText(
          `P = ${s.weight.toFixed(2)} N  |  T = ${s.tension.toFixed(2)} N`,
          '#fbbf24'
        );
        lblStatus.setText(
          inGoal
            ? `TREUIL CALIBRÉ ! θ̈ = ${s.alpha.toFixed(2)} rad/s²`
            : `a = ${s.a.toFixed(2)} m/s² · M_Δ = ${s.torque.toFixed(3)} N·m`,
          inGoal ? '#4ade80' : '#34d399'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. ACID-BASE pKa & PREDOMINANCE DIAGRAM (2BAC PC, SVT, SM — S1)
  // ==========================================================================
  if (labId === 'acid-base-pka-predominance') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.2, 4.6);
    scene.add(table);

    const tableY = 0.16;
    const brushedTex = createBrushedMetalTexture('#94a3b8');
    const phAxisTex = createPhAxisTexture();
    textures.push(brushedTex, phAxisTex);

    const steelMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xcbd5e1,
      metalness: 0.78,
      roughness: 0.25,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.58,
      roughness: 0.38,
    });

    const beakerX = -0.65;
    const beakerZ = 0.25;

    const stirrerShadow = createSoftContactShadow(1.35, 0.44);
    stirrerShadow.position.set(beakerX, tableY + 0.006, beakerZ);
    scene.add(stirrerShadow);

    // Magnetic stirrer base unit
    const stirrerBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.95, 0.34, 1.85),
      darkMetalMat
    );
    stirrerBody.position.set(beakerX, tableY + 0.17, beakerZ);
    stirrerBody.castShadow = true;
    stirrerBody.receiveShadow = true;
    scene.add(stirrerBody);

    const plateTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.82, 0.85, 0.06, 32),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.1 })
    );
    plateTop.position.set(beakerX, tableY + 0.37, beakerZ);
    plateTop.receiveShadow = true;
    scene.add(plateTop);

    const stirrerKnob = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.12, 0.12, 18),
      steelMat
    );
    stirrerKnob.rotation.x = Math.PI / 2;
    stirrerKnob.position.set(beakerX + 0.62, tableY + 0.17, beakerZ + 0.96);
    scene.add(stirrerKnob);

    const ledGreen = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 10, 10),
      new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x22c55e,
        emissiveIntensity: 1.3,
      })
    );
    ledGreen.position.set(beakerX - 0.65, tableY + 0.17, beakerZ + 0.94);
    scene.add(ledGreen);

    // Borosilicate glass beaker (createGlassMaterial with 3 args, IOR 1.52 first!)
    const beakerBaseY = tableY + 0.4;
    const beakerR = 0.72;
    const beakerH = 1.62;
    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);

    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR, beakerR * 0.96, beakerH, 36, 1, true),
      glassMat
    );
    beakerWall.position.set(beakerX, beakerBaseY + beakerH * 0.5, beakerZ);
    scene.add(beakerWall);

    const beakerLip = new THREE.Mesh(
      new THREE.TorusGeometry(beakerR, 0.025, 10, 36),
      glassMat
    );
    beakerLip.rotation.x = Math.PI / 2;
    beakerLip.position.set(beakerX, beakerBaseY + beakerH, beakerZ);
    scene.add(beakerLip);

    const beakerBottom = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR * 0.96, beakerR * 0.96, 0.04, 32),
      glassMat
    );
    beakerBottom.position.set(beakerX, beakerBaseY + 0.02, beakerZ);
    scene.add(beakerBottom);

    // Aqueous solution cylinder + animated shader meniscus
    const liqH = 1.15;
    const liqMat = createLiquidMaterial(0xfacc15, 0.68, 0.06);
    const liqMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR * 0.91, beakerR * 0.89, liqH, 32),
      liqMat
    );
    liqMesh.position.set(beakerX, beakerBaseY + 0.04 + liqH * 0.5, beakerZ);
    scene.add(liqMesh);

    const meniscusMat = createWaterWaveShaderMaterial({
      deepColor: 0xf59e0b,
      shallowColor: 0xfacc15,
      opacity: 0.72,
      mode: 2,
    });
    meniscusMat.uniforms.uAmplitude.value = 0.018;
    const meniscus = new THREE.Mesh(new THREE.CircleGeometry(beakerR * 0.905, 32), meniscusMat);
    meniscus.rotation.x = -Math.PI / 2;
    meniscus.position.set(beakerX, beakerBaseY + 0.04 + liqH, beakerZ);
    scene.add(meniscus);

    // PTFE magnetic stir bar spinning at beaker bottom
    const stirBar = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.045, 0.34, 8, 14),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.05 })
    );
    stirBar.rotation.z = Math.PI / 2;
    stirBar.position.set(beakerX, beakerBaseY + 0.09, beakerZ);
    stirBar.castShadow = true;
    scene.add(stirBar);

    // 28 microscopic species (AH intact vs A- deprotonated) floating in the solution
    const speciesCount = 28;
    interface SpeciesPair {
      core: THREE.Mesh;
      coreMat: THREE.MeshStandardMaterial;
      proton: THREE.Mesh;
      protonMat: THREE.MeshStandardMaterial;
      r: number;
      angle: number;
      y: number;
    }
    const species: SpeciesPair[] = [];
    const coreGeo = new THREE.SphereGeometry(0.056, 12, 12);
    const protonGeo = new THREE.SphereGeometry(0.032, 10, 10);

    for (let i = 0; i < speciesCount; i++) {
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0x92400e,
        emissiveIntensity: 0.35,
        roughness: 0.28,
      });
      const protonMat = new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.25,
        roughness: 0.22,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      const proton = new THREE.Mesh(protonGeo, protonMat);
      core.castShadow = true;
      scene.add(core, proton);

      const layer = Math.floor(i / 7);
      const frac = (i % 7) / 7;
      species.push({
        core,
        coreMat,
        proton,
        protonMat,
        r: 0.14 + (i % 4) * 0.125,
        angle: frac * Math.PI * 2 + layer * 0.9,
        y: beakerBaseY + 0.24 + layer * 0.23,
      });
    }

    // Retort stand & glass pH probe dipping into beaker
    const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.75, 14), steelMat);
    standRod.position.set(beakerX - 1.25, tableY + 1.38, beakerZ - 0.15);
    standRod.castShadow = true;
    scene.add(standRod);

    const probeArm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.92, 10), steelMat);
    probeArm.rotation.z = Math.PI / 2;
    probeArm.position.set(beakerX - 0.8, tableY + 2.38, beakerZ - 0.05);
    probeArm.castShadow = true;
    scene.add(probeArm);

    const probeBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 1.48, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.4 })
    );
    probeBody.position.set(beakerX - 0.36, tableY + 1.75, beakerZ + 0.05);
    probeBody.castShadow = true;
    scene.add(probeBody);

    const probeBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.062, 14, 14),
      createGlassMaterial(1.52, 0x38bdf8, 0.45)
    );
    probeBulb.position.set(beakerX - 0.36, tableY + 0.99, beakerZ + 0.05);
    scene.add(probeBulb);

    // Benchtop digital pH-meter & cable
    const phMeter = createDigitalDisplayUnit([2.25, tableY, 0.45], 'pH-MÈTRE · pKa', '#38bdf8');
    scene.add(phMeter.group);

    const meterShadow = createSoftContactShadow(0.95, 0.38);
    meterShadow.position.set(2.25, tableY + 0.006, 0.45);
    scene.add(meterShadow);

    const probeWire = createWire(
      [
        [beakerX - 0.36, tableY + 2.48, beakerZ + 0.05],
        [beakerX + 0.55, tableY + 2.35, beakerZ - 0.25],
        [1.45, tableY + 1.15, 0.1],
        [1.65, tableY + 0.42, 0.45],
      ],
      0x334155,
      0.026
    );
    scene.add(probeWire);

    // Elevated 3D Horizontal Predominance Axis Bar (pH 1..13) behind beaker
    const axisY = tableY + 2.35;
    const axisZ = -1.25;
    const axisW = 5.6;
    const axisCenterX = 0.35;
    const axisLeftX = axisCenterX - axisW * 0.5;

    [-axisW * 0.46, axisW * 0.46].forEach((dx) => {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, axisY - tableY, 12), steelMat);
      pillar.position.set(axisCenterX + dx, tableY + (axisY - tableY) * 0.5, axisZ);
      pillar.castShadow = true;
      scene.add(pillar);
    });

    const axisBoard = new THREE.Mesh(
      new THREE.BoxGeometry(axisW + 0.24, 0.72, 0.08),
      new THREE.MeshStandardMaterial({ map: phAxisTex, roughness: 0.45, metalness: 0.15 })
    );
    axisBoard.position.set(axisCenterX, axisY - 0.18, axisZ - 0.06);
    axisBoard.castShadow = true;
    scene.add(axisBoard);

    // Acid-zone & Base-zone colored 3D bars along top of predominance board
    const acidBarMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xb45309,
      emissiveIntensity: 0.45,
      roughness: 0.3,
    });
    const baseBarMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0369a1,
      emissiveIntensity: 0.45,
      roughness: 0.3,
    });

    const acidBar = new THREE.Mesh(new THREE.BoxGeometry(1, 0.12, 0.1), acidBarMat);
    acidBar.position.set(axisCenterX, axisY + 0.24, axisZ + 0.02);
    const baseBar = new THREE.Mesh(new THREE.BoxGeometry(1, 0.12, 0.1), baseBarMat);
    baseBar.position.set(axisCenterX, axisY + 0.24, axisZ + 0.02);
    scene.add(acidBar, baseBar);

    // Golden pKa ring marker & glowing pH cursor bead
    const pkaMarker = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.38, 0.16),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 0.9,
      })
    );
    pkaMarker.position.set(axisCenterX, axisY + 0.24, axisZ + 0.05);
    scene.add(pkaMarker);

    const phCursor = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 18, 18),
      new THREE.MeshStandardMaterial({
        color: 0xfb7185,
        emissive: 0xe11d48,
        emissiveIntensity: 0.95,
        roughness: 0.2,
      })
    );
    phCursor.position.set(axisCenterX, axisY + 0.24, axisZ + 0.14);
    phCursor.castShadow = true;
    scene.add(phCursor);

    // Crisp labels below top HUD pill
    const lblAxis = createDynamicLabel('Diagramme de prédominance · pKa = 4,8', '#34d399');
    lblAxis.sprite.scale.set(2.85, 0.42, 1);
    lblAxis.sprite.position.set(axisCenterX, axisY + 0.82, axisZ + 0.15);
    scene.add(lblAxis.sprite);

    const lblBeaker = createDynamicLabel('α(AH) = 50,0 % · α(A⁻) = 50,0 %', '#fbbf24');
    lblBeaker.sprite.scale.set(2.55, 0.4, 1);
    lblBeaker.sprite.position.set(beakerX, beakerBaseY + beakerH + 0.55, beakerZ + 0.2);
    scene.add(lblBeaker.sprite);

    const lblDom = createDynamicLabel('Espèce prédominante : Égalité', '#38bdf8');
    lblDom.sprite.scale.set(2.45, 0.4, 1);
    lblDom.sprite.position.set(2.25, tableY + 1.28, 0.45);
    scene.add(lblDom.sprite);

    const cAcid = new THREE.Color();
    const cMid = new THREE.Color();
    const cBase = new THREE.Color();
    const cLive = new THREE.Color();

    return {
      scene,
      cameraPos: [0.35, 2.85, 7.6] as [number, number, number],
      targetPos: [0.35, 1.55, -0.15] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const d = computePkaPredominance(params.couple ?? 0, params.ph ?? 4.8);
        const safeElapsed = Number.isFinite(elapsed) ? elapsed : 0;

        // Smooth solution color transition around pKa (acid -> mid -> base)
        cAcid.setHex(d.info.acidColorHex);
        cMid.setHex(d.info.midColorHex);
        cBase.setHex(d.info.baseColorHex);
        if (d.alphaA <= 0.5) {
          cLive.copy(cAcid).lerp(cMid, d.alphaA * 2);
        } else {
          cLive.copy(cMid).lerp(cBase, (d.alphaA - 0.5) * 2);
        }
        liqMat.color.copy(cLive);
        meniscusMat.uniforms.uTime.value = safeElapsed;
        meniscusMat.uniforms.uDeepColor.value.copy(cLive);
        meniscusMat.uniforms.uShallowColor.value.copy(cLive);

        // Rotate magnetic stir bar using elapsed (freezes cleanly on pause!)
        stirBar.rotation.y = safeElapsed * 6.5;

        // Update 28 microscopic species matching alpha(AH) and alpha(A-)
        const countAH = Math.round(d.alphaAH * speciesCount);
        species.forEach((sp, idx) => {
          const ang = sp.angle + safeElapsed * (0.65 + (idx % 4) * 0.16);
          const x = beakerX + Math.cos(ang) * sp.r;
          const z = beakerZ + Math.sin(ang) * sp.r;
          const y = sp.y + Math.sin(safeElapsed * 1.6 + idx) * 0.035;
          sp.core.position.set(x, y, z);

          const isAcidForm = idx < countAH;
          if (isAcidForm) {
            sp.coreMat.color.setHex(d.info.acidColorHex);
            sp.coreMat.emissive.setHex(d.info.acidColorHex);
            sp.coreMat.emissiveIntensity = 0.25;
            sp.protonMat.color.setHex(0xf8fafc);
            sp.protonMat.emissive.setHex(0xf8fafc);
            sp.protonMat.emissiveIntensity = 0.2;
            sp.proton.position.set(x + 0.068, y + 0.025, z);
          } else {
            sp.coreMat.color.setHex(d.info.baseColorHex);
            sp.coreMat.emissive.setHex(d.info.baseColorHex);
            sp.coreMat.emissiveIntensity = 0.48;
            sp.protonMat.color.setHex(0x38bdf8);
            sp.protonMat.emissive.setHex(0x0284c7);
            sp.protonMat.emissiveIntensity = 0.65;
            const sep = ang + 2.1;
            sp.proton.position.set(
              beakerX + Math.cos(sep) * Math.min(0.55, sp.r + 0.15),
              y + Math.cos(safeElapsed * 1.8 + idx) * 0.06,
              beakerZ + Math.sin(sep) * Math.min(0.55, sp.r + 0.15)
            );
          }
        });

        // Update elevated 3D predominance axis bars & cursors
        const pkaFrac = (d.pKa - 1) / 12;
        const phFrac = (d.pH - 1) / 12;
        const acidW = Math.max(0.1, pkaFrac * axisW);
        const baseW = Math.max(0.1, (1 - pkaFrac) * axisW);

        acidBar.scale.set(acidW, 1, 1);
        acidBar.position.x = axisLeftX + acidW * 0.5;
        acidBarMat.color.setHex(d.info.acidColorHex);
        acidBarMat.emissive.setHex(d.info.acidColorHex);

        baseBar.scale.set(baseW, 1, 1);
        baseBar.position.x = axisLeftX + acidW + baseW * 0.5;
        baseBarMat.color.setHex(d.info.baseColorHex);
        baseBarMat.emissive.setHex(d.info.baseColorHex);

        pkaMarker.position.x = axisLeftX + pkaFrac * axisW;
        phCursor.position.x = axisLeftX + phFrac * axisW;

        // Digital meter & labels
        const inGoal =
          isReal && d.info.index === 2 && d.pH >= 8.0 - 1e-6 && d.pH <= 10.0 + 1e-6 && d.pctA >= 90.0;
        const accent = inGoal
          ? '#4ade80'
          : d.zone === 'acid'
            ? '#fbbf24'
            : d.zone === 'base'
              ? '#38bdf8'
              : '#34d399';

        phMeter.setLines(
          `pH ${d.pH.toFixed(1)}  (pKa ${d.pKa.toFixed(1)})`,
          `AH ${d.pctAH.toFixed(0)}% · A⁻ ${d.pctA.toFixed(0)}%`,
          accent
        );

        lblAxis.setText(
          `${d.info.coupleLabel} · pKa = ${d.pKa.toFixed(1)}`,
          '#34d399'
        );
        lblBeaker.setText(
          `α(AH) = ${d.pctAH.toFixed(1)} %  |  α(A⁻) = ${d.pctA.toFixed(1)} %`,
          accent
        );
        lblDom.setText(
          inGoal
            ? `BBT BLEU VALIDÉ ! α(In⁻) = ${d.pctA.toFixed(1)} %`
            : `Prédomine : ${d.predominantFr}`,
          accent
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. ANHYDRIDE ESTERIFICATION & SAPONIFICATION CONTROL (2BAC PC & SM — S2)
  // ==========================================================================
  if (labId === 'anhydride-esterification-control') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.8, 4.8);
    scene.add(table);

    const tableY = 0.16;
    const brushedTex = createBrushedMetalTexture('#94a3b8');
    textures.push(brushedTex);

    const steelMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xcbd5e1,
      metalness: 0.78,
      roughness: 0.25,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.62,
      roughness: 0.36,
    });
    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);

    interface RefluxStation {
      liqMat: THREE.MeshPhysicalMaterial;
      coilMat: THREE.MeshStandardMaterial;
      bubbles: THREE.Mesh[];
      drops: THREE.Mesh[];
      yieldCol: THREE.Mesh;
      yieldColMat: THREE.MeshStandardMaterial;
      colBaseY: number;
      colMaxH: number;
      xPos: number;
    }

    const buildRefluxStation = (xPos: number, colOffsetX: number, initColor: number): RefluxStation => {
      const shadow = createSoftContactShadow(1.35, 0.42);
      shadow.position.set(xPos, tableY + 0.006, 0);
      scene.add(shadow);

      // Retort stand
      const standBase = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.08, 1.25), darkMetalMat);
      standBase.position.set(xPos - 0.15, tableY + 0.04, -0.25);
      standBase.castShadow = true;
      standBase.receiveShadow = true;
      scene.add(standBase);

      const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 3.85, 12), steelMat);
      standRod.position.set(xPos - 0.78, tableY + 1.96, -0.25);
      standRod.castShadow = true;
      scene.add(standRod);

      [1.82, 3.15].forEach((cy) => {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.82, 10), steelMat);
        arm.rotation.z = Math.PI / 2;
        arm.position.set(xPos - 0.39, tableY + cy, -0.12);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.026, 8, 20), darkMetalMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(xPos, tableY + cy, 0);
        scene.add(arm, ring);
      });

      // Heating mantle + glowing heating ring
      const mantle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.76, 0.56, 28),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.45 })
      );
      mantle.position.set(xPos, tableY + 0.34, 0);
      mantle.castShadow = true;
      mantle.receiveShadow = true;
      scene.add(mantle);

      const coilMat = new THREE.MeshStandardMaterial({
        color: 0xf97316,
        emissive: 0xea580c,
        emissiveIntensity: 0.9,
      });
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.032, 10, 28), coilMat);
      coil.rotation.x = Math.PI / 2;
      coil.position.set(xPos, tableY + 0.63, 0);
      scene.add(coil);

      // Round-bottom borosilicate flask + liquid
      const flaskY = tableY + 1.02;
      const flaskBulb = new THREE.Mesh(new THREE.SphereGeometry(0.56, 28, 24), glassMat);
      flaskBulb.position.set(xPos, flaskY, 0);
      scene.add(flaskBulb);

      const flaskNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.52, 20), glassMat);
      flaskNeck.position.set(xPos, flaskY + 0.68, 0);
      scene.add(flaskNeck);

      const liqMat = createLiquidMaterial(initColor, 0.76, 0.06);
      const liqHem = new THREE.Mesh(
        new THREE.SphereGeometry(0.5, 24, 18, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55),
        liqMat
      );
      liqHem.position.set(xPos, flaskY, 0);
      scene.add(liqHem);

      const liqCap = new THREE.Mesh(new THREE.CircleGeometry(0.49, 24), liqMat);
      liqCap.rotation.x = -Math.PI / 2;
      liqCap.position.set(xPos, flaskY + 0.08, 0);
      scene.add(liqCap);

      // Vertical Liebig water-cooled condenser
      const condOuter = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.2, 1.85, 24, 1, true),
        createGlassMaterial(1.52, 0xbae6fd, 0.26)
      );
      condOuter.position.set(xPos, flaskY + 1.82, 0);
      scene.add(condOuter);

      const condInner = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 2.05, 16, 1, true),
        glassMat
      );
      condInner.position.set(xPos, flaskY + 1.82, 0);
      scene.add(condInner);

      // Cooling water jacket tint
      const jacketWater = new THREE.Mesh(
        new THREE.CylinderGeometry(0.185, 0.185, 1.78, 20),
        new THREE.MeshPhysicalMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.22,
          roughness: 0.05,
          depthWrite: false,
        })
      );
      jacketWater.position.set(xPos, flaskY + 1.82, 0);
      scene.add(jacketWater);

      // Simmering bubbles & reflux droplets
      const bubbles: THREE.Mesh[] = [];
      const bGeo = new THREE.SphereGeometry(0.036, 8, 8);
      const bMat = new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        transparent: true,
        opacity: 0.72,
        roughness: 0.1,
      });
      for (let i = 0; i < 8; i++) {
        const b = new THREE.Mesh(bGeo, bMat);
        b.position.set(
          xPos + Math.cos(i * 1.9) * 0.24,
          flaskY - 0.35 + (i % 4) * 0.1,
          Math.sin(i * 1.9) * 0.24
        );
        scene.add(b);
        bubbles.push(b);
      }

      const drops: THREE.Mesh[] = [];
      const dGeo = new THREE.SphereGeometry(0.034, 8, 8);
      const dMat = new THREE.MeshStandardMaterial({
        color: 0x7dd3fc,
        emissive: 0x0284c7,
        emissiveIntensity: 0.35,
      });
      for (let i = 0; i < 5; i++) {
        const d = new THREE.Mesh(dGeo, dMat);
        d.position.set(xPos, flaskY + 0.9 + i * 0.34, 0);
        scene.add(d);
        drops.push(d);
      }

      // Graduated 3D Yield Column (0..100%) beside the reactor
      const colX = xPos + colOffsetX;
      const colBaseY = tableY + 0.14;
      const colMaxH = 2.15;

      const colPedestal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.32, 0.14, 20),
        darkMetalMat
      );
      colPedestal.position.set(colX, tableY + 0.07, 0.35);
      colPedestal.castShadow = true;
      scene.add(colPedestal);

      const colGlass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.2, colMaxH + 0.18, 24, 1, true),
        createGlassMaterial(1.52, 0xeef8ff, 0.25)
      );
      colGlass.position.set(colX, colBaseY + (colMaxH + 0.18) * 0.5, 0.35);
      scene.add(colGlass);

      // 67% equilibrium ring & 100% total ring
      const ring67 = new THREE.Mesh(
        new THREE.TorusGeometry(0.215, 0.015, 8, 24),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b })
      );
      ring67.rotation.x = Math.PI / 2;
      ring67.position.set(colX, colBaseY + colMaxH * 0.67, 0.35);

      const ring100 = new THREE.Mesh(
        new THREE.TorusGeometry(0.215, 0.015, 8, 24),
        new THREE.MeshBasicMaterial({ color: 0x34d399 })
      );
      ring100.rotation.x = Math.PI / 2;
      ring100.position.set(colX, colBaseY + colMaxH, 0.35);
      scene.add(ring67, ring100);

      const yieldColMat = new THREE.MeshStandardMaterial({
        color: initColor,
        emissive: initColor,
        emissiveIntensity: 0.35,
        roughness: 0.22,
        transparent: true,
        opacity: 0.88,
      });
      const yieldCol = new THREE.Mesh(
        new THREE.CylinderGeometry(0.175, 0.175, 1, 20),
        yieldColMat
      );
      yieldCol.position.set(colX, colBaseY + 0.5, 0.35);
      yieldCol.castShadow = true;
      scene.add(yieldCol);

      return {
        liqMat,
        coilMat,
        bubbles,
        drops,
        yieldCol,
        yieldColMat,
        colBaseY,
        colMaxH,
        xPos,
      };
    };

    const leftStation = buildRefluxStation(-2.35, 1.05, 0xf59e0b); // Reference: Carboxylic acid (67%)
    const rightStation = buildRefluxStation(0.95, 1.05, 0x10b981); // Active pathway

    // Front benchtop digital Kinetics Monitor
    const monitor = createDigitalDisplayUnit([3.45, tableY, 0.72], 'CONTRÔLE RENDEMENT', '#34d399');
    scene.add(monitor.group);

    const monShadow = createSoftContactShadow(0.95, 0.38);
    monShadow.position.set(3.45, tableY + 0.006, 0.72);
    scene.add(monShadow);

    // Crisp labels below HUD pill
    const lblLeft = createDynamicLabel('Témoin Acide : η = 42,1 % (max 67 %)', '#fbbf24');
    lblLeft.sprite.scale.set(2.55, 0.4, 1);
    lblLeft.sprite.position.set(-1.95, tableY + 3.92, 0.3);
    scene.add(lblLeft.sprite);

    const lblRight = createDynamicLabel('Anhydride : η = 99,6 % (Totale)', '#34d399');
    lblRight.sprite.scale.set(2.55, 0.4, 1);
    lblRight.sprite.position.set(1.35, tableY + 3.92, 0.3);
    scene.add(lblRight.sprite);

    const lblMonitor = createDynamicLabel('t = 20 min · t₁/₂ = 2,5 min', '#38bdf8');
    lblMonitor.sprite.scale.set(2.35, 0.38, 1);
    lblMonitor.sprite.position.set(3.45, tableY + 1.28, 0.72);
    scene.add(lblMonitor.sprite);

    const animateStation = (
      st: RefluxStation,
      yieldPct: number,
      vigor: number,
      colorHex: number,
      elapsed: number
    ) => {
      st.liqMat.color.setHex(colorHex);
      st.yieldColMat.color.setHex(colorHex);
      st.yieldColMat.emissive.setHex(colorHex);

      const h = Math.max(0.03, (yieldPct / 100) * st.colMaxH);
      st.yieldCol.scale.set(1, h, 1);
      st.yieldCol.position.y = st.colBaseY + h * 0.5;

      st.coilMat.emissiveIntensity = 0.75 + 0.35 * Math.sin(elapsed * 3.0 * vigor);

      const flaskY = tableY + 1.02;
      st.bubbles.forEach((b, i) => {
        const prog = ((elapsed * (0.65 * vigor) + i * 0.17) % 1 + 1) % 1;
        const angle = i * 1.9 + elapsed * 0.7;
        const r = 0.12 + (i % 3) * 0.11;
        b.position.set(
          st.xPos + Math.cos(angle) * r,
          flaskY - 0.38 + prog * 0.44,
          Math.sin(angle) * r
        );
      });

      st.drops.forEach((d, i) => {
        const prog = ((elapsed * (0.55 * vigor) + i * 0.21) % 1 + 1) % 1;
        d.position.set(
          st.xPos + Math.sin(i * 2.1) * 0.025,
          flaskY + 2.55 - prog * 1.85,
          Math.cos(i * 2.1) * 0.025
        );
      });
    };

    return {
      scene,
      cameraPos: [0.65, 3.05, 8.6] as [number, number, number],
      targetPos: [0.5, 1.8, 0.1] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const c = computeEsterControl(params.reagent ?? 1, params.timeMin ?? 20);
        const safeElapsed = Number.isFinite(elapsed) ? elapsed : 0;

        // Left station always shows reference carboxylic acid (67% ceiling)
        animateStation(leftStation, c.etaAcidNow, 1.0, 0xf59e0b, safeElapsed);

        // Right station shows active selected pathway
        const rightColor =
          c.pathway.index === 1 ? 0x10b981 : c.pathway.index === 2 ? 0x38bdf8 : 0xf59e0b;
        const rightVigor = c.pathway.index === 1 ? 2.1 : c.pathway.index === 2 ? 1.15 : 1.0;
        animateStation(rightStation, c.etaNow, rightVigor, rightColor, safeElapsed);

        const inGoal = isReal && c.pathway.index === 1 && c.tMin <= 15 && c.etaNow >= 95.0;
        const accent = inGoal
          ? '#4ade80'
          : c.pathway.index === 1
            ? '#34d399'
            : c.pathway.index === 2
              ? '#38bdf8'
              : '#fbbf24';

        monitor.setLines(
          `η ${c.etaNow.toFixed(1)} %`,
          `t ${c.tMin} min · ${c.pathway.isTotal ? 'TOTALE' : 'LIMITÉE'}`,
          accent
        );

        lblLeft.setText(
          `Témoin Acide : η = ${c.etaAcidNow.toFixed(1)} % (max 67 %)`,
          '#fbbf24'
        );
        lblRight.setText(
          `${c.pathway.shortFr} : η = ${c.etaNow.toFixed(1)} % (${c.pathway.isTotal ? '100 %' : '67 %'})`,
          accent
        );
        lblMonitor.setText(
          inGoal
            ? `ASPIRINE VALIDÉE ! η = ${c.etaNow.toFixed(1)} % en ${c.tMin} min`
            : `t₁/₂ = ${c.pathway.tHalfMin.toFixed(1)} min · Gain +${Math.max(0, c.etaNow - c.etaAcidNow).toFixed(1)} %`,
          accent
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. MAGNETIC FIELD SUPERPOSITION (1BAC Sc. Ex & SM — S2)
  // ==========================================================================
  const scene = createBaseLabScene();
  const table = createLabTable(9.8, 5.0);
  scene.add(table);

  const tableY = 0.16;
  const brushedTex = createBrushedMetalTexture('#94a3b8');
  const protractorTex = createProtractorTexture();
  textures.push(brushedTex, protractorTex);

  const steelMat = new THREE.MeshStandardMaterial({
    map: brushedTex,
    color: 0xcbd5e1,
    metalness: 0.78,
    roughness: 0.25,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.82,
    roughness: 0.24,
  });
  const northMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    roughness: 0.35,
    metalness: 0.25,
  });
  const southMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.35,
    metalness: 0.25,
  });

  const centerX = -0.45;
  const centerZ = 0.15;

  // Circular 360° Protractor Bench
  const dialR = 2.05;
  const dialBase = new THREE.Mesh(
    new THREE.CylinderGeometry(dialR + 0.08, dialR + 0.12, 0.12, 48),
    brassMat
  );
  dialBase.position.set(centerX, tableY + 0.06, centerZ);
  dialBase.castShadow = true;
  dialBase.receiveShadow = true;
  scene.add(dialBase);

  const dialFace = new THREE.Mesh(
    new THREE.CircleGeometry(dialR, 48),
    new THREE.MeshStandardMaterial({ map: protractorTex, roughness: 0.55, metalness: 0.12 })
  );
  dialFace.rotation.x = -Math.PI / 2;
  dialFace.position.set(centerX, tableY + 0.125, centerZ);
  dialFace.receiveShadow = true;
  scene.add(dialFace);

  // Central Magnetic Compass with borosilicate glass dome (3 args, IOR 1.52 first!)
  const compassY = tableY + 0.13;
  const compassRim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.6, 0.16, 32),
    brassMat
  );
  compassRim.position.set(centerX, compassY + 0.08, centerZ);
  compassRim.castShadow = true;
  scene.add(compassRim);

  const compassFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.51, 0.51, 0.04, 32),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6, metalness: 0.1 })
  );
  compassFloor.position.set(centerX, compassY + 0.14, centerZ);
  scene.add(compassFloor);

  const pivotPin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.035, 0.22, 12),
    brassMat
  );
  pivotPin.position.set(centerX, compassY + 0.22, centerZ);
  scene.add(pivotPin);

  // Magnetic Needle Group (aligned along +X at rotation.y = 0)
  const needleGroup = new THREE.Group();
  needleGroup.position.set(centerX, compassY + 0.29, centerZ);
  scene.add(needleGroup);

  const northHalf = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.44, 4), northMat);
  northHalf.rotation.z = -Math.PI / 2; // tip points along +X
  northHalf.position.x = 0.22;
  northHalf.scale.set(0.5, 1, 1);
  northHalf.castShadow = true;

  const southHalf = new THREE.Mesh(
    new THREE.ConeGeometry(0.075, 0.44, 4),
    new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.3, metalness: 0.55 })
  );
  southHalf.rotation.z = Math.PI / 2; // tip points along -X
  southHalf.position.x = -0.22;
  southHalf.scale.set(0.5, 1, 1);
  southHalf.castShadow = true;

  const needleCap = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), brassMat);
  needleGroup.add(northHalf, southHalf, needleCap);

  const compassDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.52, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.48),
    createGlassMaterial(1.52, 0xeef8ff, 0.24)
  );
  compassDome.position.set(centerX, compassY + 0.16, centerZ);
  scene.add(compassDome);

  // Ring of 20 subtle iron-filing mini-needles aligning with the resultant field
  const filings: THREE.Mesh[] = [];
  const filingGeo = new THREE.BoxGeometry(0.16, 0.02, 0.032);
  const filingMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.72,
    roughness: 0.32,
  });
  for (let i = 0; i < 20; i++) {
    const ang = (i / 20) * Math.PI * 2;
    const rad = i % 2 === 0 ? 1.02 : 1.38;
    const f = new THREE.Mesh(filingGeo, filingMat);
    f.position.set(centerX + Math.cos(ang) * rad, tableY + 0.14, centerZ - Math.sin(ang) * rad);
    f.castShadow = true;
    scene.add(f);
    filings.push(f);
  }

  // Helper to build a realistic painted Red/Blue Bar Magnet aligned along +X (North at +X)
  const buildBarMagnet = () => {
    const grp = new THREE.Group();
    const northBlock = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.26, 0.34), northMat);
    northBlock.position.x = 0.29;
    northBlock.castShadow = true;
    northBlock.receiveShadow = true;

    const southBlock = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.26, 0.34), southMat);
    southBlock.position.x = -0.29;
    southBlock.castShadow = true;
    southBlock.receiveShadow = true;

    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.27, 0.35), steelMat);
    grp.add(northBlock, southBlock, seam);
    return grp;
  };

  // Magnet 1 fixed on -X rail (North faces center -> produces B1 along +X = 0°)
  const rail1 = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.05, 0.18), steelMat);
  rail1.position.set(centerX - 2.6, tableY + 0.025, centerZ);
  rail1.receiveShadow = true;
  scene.add(rail1);

  const magnet1 = buildBarMagnet();
  magnet1.position.set(centerX - 2.55, tableY + 0.22, centerZ);
  scene.add(magnet1);

  // Magnet 2 mounted on pivoting radial arm (rotates by angle alpha around center)
  const arm2Pivot = new THREE.Group();
  arm2Pivot.position.set(centerX, tableY, centerZ);
  scene.add(arm2Pivot);

  const rail2 = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.05, 0.18), steelMat);
  rail2.position.set(-2.6, 0.025, 0);
  rail2.receiveShadow = true;
  arm2Pivot.add(rail2);

  const magnet2 = buildBarMagnet();
  magnet2.position.set(-2.55, 0.22, 0);
  arm2Pivot.add(magnet2);

  // Floating 3D Vector Parallelogram above compass (B1, B2, Resultant B = B1 + B2)
  const vecY = tableY + 0.78;
  const arrowB1 = create3DArrow(0xf43f5e, 0.032, 0.09, 0.22);
  const arrowB2 = create3DArrow(0x38bdf8, 0.032, 0.09, 0.22);
  const arrowBRes = create3DArrow(0x34d399, 0.04, 0.11, 0.26);
  scene.add(arrowB1.group, arrowB2.group, arrowBRes.group);

  // Parallelogram construction lines (tip of B1 -> tip of B, tip of B2 -> tip of B)
  const paraLineGeo = new THREE.BufferGeometry();
  const paraPositions = new Float32Array(4 * 3);
  paraLineGeo.setAttribute('position', new THREE.BufferAttribute(paraPositions, 3));
  const paraLineMat = new THREE.LineBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.75,
  });
  const paraLines = new THREE.LineSegments(paraLineGeo, paraLineMat);
  scene.add(paraLines);

  // Benchtop digital Teslameter
  const teslaMeter = createDigitalDisplayUnit([3.25, tableY, 0.75], 'TESLAMÈTRE · 1BAC', '#34d399');
  scene.add(teslaMeter.group);

  const teslaShadow = createSoftContactShadow(0.95, 0.38);
  teslaShadow.position.set(3.25, tableY + 0.006, 0.75);
  scene.add(teslaShadow);

  // Crisp dynamic labels below HUD pill
  const lblB1 = createDynamicLabel('B₁ = 8,0 mT (0°)', '#fb7185');
  lblB1.sprite.scale.set(1.95, 0.36, 1);
  scene.add(lblB1.sprite);

  const lblB2 = createDynamicLabel('B₂ = 6,0 mT (90°)', '#38bdf8');
  lblB2.sprite.scale.set(1.95, 0.36, 1);
  scene.add(lblB2.sprite);

  const lblBRes = createDynamicLabel('B = 10,00 mT · θ = 36,9°', '#34d399');
  lblBRes.sprite.scale.set(2.45, 0.4, 1);
  scene.add(lblBRes.sprite);

  const lblTop = createDynamicLabel('Superposition : B = B₁ + B₂ · α = 90°', '#fbbf24');
  lblTop.sprite.scale.set(2.75, 0.42, 1);
  lblTop.sprite.position.set(centerX + 0.4, tableY + 2.85, centerZ - 0.6);
  scene.add(lblTop.sprite);

  const vecOrigin = new THREE.Vector3(centerX, vecY, centerZ);
  const dir1 = new THREE.Vector3(1, 0, 0);
  const dir2 = new THREE.Vector3();
  const dirRes = new THREE.Vector3();

  return {
    scene,
    cameraPos: [0.6, 4.45, 6.85] as [number, number, number],
    targetPos: [0.15, 0.65, 0.1] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>) => {
      const m = computeMagneticSuperposition(
        params.b1 ?? 8,
        params.b2 ?? 6,
        params.angleDeg ?? 90
      );
      const safeElapsed = Number.isFinite(elapsed) ? elapsed : 0;

      // Slide magnets radially so stronger B means physically closer magnet
      const dist1 = 3.05 - ((m.b1 - 1) / 19) * 0.72;
      const dist2 = 3.05 - ((m.b2 - 1) / 19) * 0.72;
      magnet1.position.x = centerX - dist1;
      arm2Pivot.rotation.y = m.alphaRad;
      magnet2.position.x = -dist2;

      // Orient compass needle toward resultant B (subtle realistic micro-oscillation via elapsed)
      const wobble = m.bRes > 0.2 ? Math.sin(safeElapsed * 3.8) * 0.018 : Math.sin(safeElapsed * 1.4) * 0.25;
      needleGroup.rotation.y = m.thetaRad + wobble;

      // Align iron filings with resultant field
      filings.forEach((f, idx) => {
        f.rotation.y = m.thetaRad + Math.sin(safeElapsed * 2.0 + idx) * 0.02;
      });

      // Update 3D Vector Parallelogram
      const vScale = 0.092; // 10 mT -> 0.92 scene units
      const len1 = Math.max(0.24, m.b1 * vScale);
      const len2 = Math.max(0.24, m.b2 * vScale);
      const lenRes = m.bRes * vScale;

      dir2.set(Math.cos(m.alphaRad), 0, -Math.sin(m.alphaRad));
      dirRes.set(m.bx, 0, -m.by);

      arrowB1.setVector(vecOrigin, dir1, len1);
      arrowB2.setVector(vecOrigin, dir2, len2);
      if (m.bRes >= 0.15) {
        arrowBRes.setVector(vecOrigin, dirRes, Math.max(0.18, lenRes));
      } else {
        arrowBRes.group.visible = false;
      }

      // Parallelogram dashed guide lines
      const tip1X = centerX + dir1.x * len1;
      const tip1Z = centerZ + dir1.z * len1;
      const tip2X = centerX + dir2.x * len2;
      const tip2Z = centerZ + dir2.z * len2;
      const tipRX = centerX + m.bx * vScale;
      const tipRZ = centerZ - m.by * vScale;

      paraPositions[0] = tip1X;
      paraPositions[1] = vecY;
      paraPositions[2] = tip1Z;
      paraPositions[3] = tipRX;
      paraPositions[4] = vecY;
      paraPositions[5] = tipRZ;

      paraPositions[6] = tip2X;
      paraPositions[7] = vecY;
      paraPositions[8] = tip2Z;
      paraPositions[9] = tipRX;
      paraPositions[10] = vecY;
      paraPositions[11] = tipRZ;
      paraLineGeo.attributes.position.needsUpdate = true;

      // Update vector labels cleanly above arrow tips
      lblB1.setText(`B₁ = ${m.b1.toFixed(1)} mT`, '#fb7185');
      lblB1.sprite.position.set(tip1X + 0.15, vecY + 0.36, tip1Z + 0.25);

      lblB2.setText(`B₂ = ${m.b2.toFixed(1)} mT`, '#38bdf8');
      lblB2.sprite.position.set(tip2X, vecY + 0.42, tip2Z - 0.18);

      const inGoal =
        isReal &&
        Math.abs(m.alphaDeg - 90) <= 5 &&
        m.thetaDeg >= 43.0 &&
        m.thetaDeg <= 47.0 &&
        m.bRes >= 13.5 &&
        m.bRes <= 14.8;
      const accent = inGoal ? '#4ade80' : '#34d399';

      lblBRes.setText(
        m.bRes < 0.1
          ? 'B = 0,00 mT (Annulation !)'
          : `B = ${m.bRes.toFixed(2)} mT · θ = ${m.thetaDeg.toFixed(1)}°`,
        accent
      );
      lblBRes.sprite.position.set(
        m.bRes < 0.1 ? centerX : tipRX + 0.2,
        vecY + 0.72,
        m.bRes < 0.1 ? centerZ : tipRZ
      );

      lblTop.setText(
        inGoal
          ? `ÉTALONNAGE RÉUSSI ! θ = ${m.thetaDeg.toFixed(1)}° · B = ${m.bRes.toFixed(1)} mT`
          : `Superposition B = B₁ + B₂ · α = ${m.alphaDeg}°`,
        inGoal ? '#4ade80' : '#fbbf24'
      );

      teslaMeter.setLines(
        `B ${m.bRes.toFixed(2)} mT`,
        `θ ${m.thetaDeg.toFixed(1)}° · α ${m.alphaDeg}°`,
        accent
      );
    },
    dispose: () => {
      textures.forEach((t) => t.dispose());
      disposeScene(scene);
    },
  };
}
