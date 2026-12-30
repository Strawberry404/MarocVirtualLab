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
  createRealisticResistor,
  createWire,
  disposeScene,
} from './sceneHelpers';

const UP_VEC = new THREE.Vector3(0, 1, 0);

// ============================================================================
// PROCEDURAL TEXTURES & HELPERS
// ============================================================================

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

/** Graduated cylinder scale texture (0..100 mL) */
function createCylinderScaleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 1024);

  // Draw ticks on front face (around x = 256)
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.92)';
  ctx.fillStyle = 'rgba(241, 245, 249, 0.96)';
  ctx.font = 'bold 24px Inter, monospace';
  ctx.textBaseline = 'middle';

  const topPad = 64;
  const botPad = 64;
  const usableH = 1024 - topPad - botPad;

  for (let ml = 0; ml <= 100; ml += 2) {
    const y = 1024 - botPad - (ml / 100) * usableH;
    const isMajor = ml % 10 === 0;
    const isMid = ml % 5 === 0 && !isMajor;
    const tickW = isMajor ? 72 : isMid ? 46 : 26;

    ctx.lineWidth = isMajor ? 3.5 : 2;
    ctx.beginPath();
    ctx.moveTo(256 - tickW / 2, y);
    ctx.lineTo(256 + tickW / 2, y);
    ctx.stroke();

    if (isMajor && ml > 0) {
      ctx.textAlign = 'left';
      ctx.fillText(`${ml}`, 256 + tickW / 2 + 12, y);
    }
  }

  ctx.textAlign = 'center';
  ctx.font = 'bold 26px Inter, sans-serif';
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('100 mL · 20°C', 256, 32);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Analog ammeter dial face texture (0..100 divisions) */
function createAmmeterDialTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 512, 384);

  // Subtle instrument border
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 496, 368);

  const cx = 256;
  const cy = 328;
  const rOuter = 232;
  const rInner = 196;

  // Anti-parallax mirror band
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx, cy, rInner - 20, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();

  // Main scale arc
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, rOuter, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();

  // Ticks 0..100
  ctx.font = 'bold 22px Inter, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 100; i += 2) {
    const t = i / 100;
    const ang = Math.PI * 1.18 + t * Math.PI * 0.64;
    const isMajor = i % 20 === 0;
    const isMid = i % 10 === 0 && !isMajor;
    const r0 = isMajor ? rInner - 6 : isMid ? rInner + 6 : rInner + 16;

    ctx.strokeStyle = i >= 80 ? '#dc2626' : '#0f172a';
    ctx.lineWidth = isMajor ? 3.5 : 1.8;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    ctx.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
    ctx.stroke();

    if (isMajor) {
      const rTxt = rOuter + 26;
      ctx.fillStyle = i >= 80 ? '#dc2626' : '#0f172a';
      ctx.fillText(`${i}`, cx + Math.cos(ang) * rTxt, cy + Math.sin(ang) * rTxt);
    }
  }

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 44px Inter, sans-serif';
  ctx.fillText('A', cx, 200);
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 20px Inter, monospace';
  ctx.fillText('DC · N = 100 div', cx, 244);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Green/yellow striped Earth wire texture */
function createEarthStripeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#eab308';
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = '#16a34a';
  for (let x = -64; x < 320; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 24, 0);
    ctx.lineTo(x + 56, 64);
    ctx.lineTo(x + 32, 64);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 1);
  return tex;
}

/** Radial glow sprite texture for lamp / focus spot */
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

// ============================================================================
// MAIN SCENE FACTORY
// ============================================================================

export function createWave4CollegeScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  // ==========================================================================
  // 1. VOLUME DISPLACEMENT — Éprouvette graduée + ménisque + pierre sur fil
  // ==========================================================================
  if (labId === 'volume-displacement') {
    const scene = createBaseLabScene();
    const table = createLabTable(8.4, 4.4);
    scene.add(table);
    const tableY = 0.16;

    // Retort stand (left of cylinder)
    const standGroup = new THREE.Group();
    const standBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.12, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.45 })
    );
    standBase.position.set(-1.35, tableY + 0.06, 0);
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    standGroup.add(standBase);

    const metalMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.22 });
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 5.2, 16), metalMat);
    rod.position.set(-1.85, tableY + 2.66, 0);
    rod.castShadow = true;
    standGroup.add(rod);

    const clampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.05, 14), metalMat);
    clampArm.rotation.z = Math.PI / 2;
    clampArm.position.set(-0.9, tableY + 4.95, 0);
    clampArm.castShadow = true;
    standGroup.add(clampArm);

    const clampBoss = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.24, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.4 })
    );
    clampBoss.position.set(-1.85, tableY + 4.95, 0);
    standGroup.add(clampBoss);
    scene.add(standGroup);

    // Borosilicate graduated cylinder (centered at x = 0)
    const cylH = 3.6;
    const cylR = 0.62;
    const cylBottomY = tableY + 0.14;

    const hexBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.02, 0.14, 6),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.35, metalness: 0.25 })
    );
    hexBase.position.set(0, tableY + 0.07, 0);
    hexBase.castShadow = true;
    hexBase.receiveShadow = true;
    scene.add(hexBase);

    const glassCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(cylR, cylR, cylH, 40, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.24)
    );
    glassCyl.position.set(0, cylBottomY + cylH / 2, 0);
    glassCyl.castShadow = true;
    scene.add(glassCyl);

    // Top glass rim
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(cylR, 0.032, 12, 40),
      createGlassMaterial(1.52, 0xf8fafc, 0.55)
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, cylBottomY + cylH, 0);
    scene.add(rim);

    // Graduation overlay
    const scaleTex = createCylinderScaleTexture();
    textures.push(scaleTex);
    const scaleCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(cylR + 0.008, cylR + 0.008, cylH, 40, 1, true),
      new THREE.MeshBasicMaterial({ map: scaleTex, transparent: true, depthWrite: false })
    );
    scaleCyl.position.set(0, cylBottomY + cylH / 2, 0);
    scaleCyl.rotation.y = -Math.PI / 2;
    scene.add(scaleCyl);

    // Water column (unit height, scaled dynamically)
    const waterGeo = new THREE.CylinderGeometry(cylR - 0.035, cylR - 0.035, 1, 36);
    waterGeo.translate(0, 0.5, 0);
    const waterMat = createLiquidMaterial(0x0ea5e9, 0.68, 0.06);
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.set(0, cylBottomY + 0.02, 0);
    scene.add(waterMesh);

    // Concave meniscus ring at top of water
    const meniscusRing = new THREE.Mesh(
      new THREE.TorusGeometry(cylR - 0.055, 0.032, 12, 36),
      new THREE.MeshPhysicalMaterial({
        color: 0x7dd3fc,
        transparent: true,
        opacity: 0.85,
        roughness: 0.05,
        clearcoat: 1.0,
      })
    );
    meniscusRing.rotation.x = Math.PI / 2;
    scene.add(meniscusRing);

    // Horizontal eye-level parallax sight line
    const sightRing = new THREE.Mesh(
      new THREE.TorusGeometry(cylR + 0.08, 0.012, 8, 40),
      new THREE.MeshBasicMaterial({ color: 0x34d399 })
    );
    sightRing.rotation.x = Math.PI / 2;
    scene.add(sightRing);

    // V1 reference marker ring
    const v1Ring = new THREE.Mesh(
      new THREE.TorusGeometry(cylR + 0.06, 0.01, 8, 40),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    v1Ring.rotation.x = Math.PI / 2;
    scene.add(v1Ring);

    // Stone / mineral solid suspended on a thread
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x78716c,
      roughness: 0.82,
      metalness: 0.14,
      flatShading: true,
    });
    const stoneMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 1), stoneMat);
    stoneMesh.castShadow = true;
    stoneMesh.receiveShadow = true;
    scene.add(stoneMesh);

    const threadGeo = new THREE.CylinderGeometry(0.01, 0.01, 1, 8);
    const threadMesh = new THREE.Mesh(
      threadGeo,
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.7 })
    );
    scene.add(threadMesh);

    // Labels (scale.x >= 1.5)
    const lblV1 = createDynamicLabel('V₁ = 40 mL', '#fbbf24');
    lblV1.sprite.scale.set(1.65, 0.35, 1);
    const lblV2 = createDynamicLabel('V₂ = 58 mL', '#38bdf8');
    lblV2.sprite.scale.set(1.65, 0.35, 1);
    const lblDiff = createDynamicLabel('V_solide = 18 cm³', '#34d399');
    lblDiff.sprite.scale.set(2.1, 0.4, 1);
    lblDiff.sprite.position.set(0, tableY + 4.55, 0);
    scene.add(lblV1.sprite, lblV2.sprite, lblDiff.sprite);

    let smoothImmersed = 1;
    let smoothLevel = 58;
    const clampAnchor = new THREE.Vector3(0, tableY + 4.95, 0);
    const stoneTop = new THREE.Vector3();

    const mlToY = (ml: number) => {
      const pad = cylH * (64 / 1024);
      const usable = cylH - 2 * pad;
      return cylBottomY + pad + (Math.max(0, Math.min(100, ml)) / 100) * usable;
    };

    return {
      scene,
      cameraPos: [0.6, 3.2, 7.1] as [number, number, number],
      targetPos: [-0.2, 2.4, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const v1 = Math.max(20, Math.min(60, params.v1 ?? 40));
        const vSolid = Math.max(5, Math.min(35, params.solidVolume ?? 18));
        const targetImm = Math.round(params.immersed ?? 1) === 1 ? 1 : 0;

        const lerpRate = Math.min(1, dt * 4.5);
        smoothImmersed += (targetImm - smoothImmersed) * lerpRate;

        const targetLevel = v1 + vSolid * smoothImmersed;
        smoothLevel += (targetLevel - smoothLevel) * lerpRate;

        // Stone scale reflects volume^(1/3)
        const stoneScale = 0.62 + Math.cbrt(vSolid / 35) * 0.65;
        stoneMesh.scale.set(stoneScale * 0.92, stoneScale * 1.1, stoneScale * 0.88);

        const yOut = cylBottomY + cylH + 0.55;
        const yIn = cylBottomY + 0.42 + stoneScale * 0.14;
        const stoneY = yOut + (yIn - yOut) * smoothImmersed + (playing ? Math.sin(elapsed * 2.1) * 0.015 * (1 - smoothImmersed) : 0);
        stoneMesh.position.set(0, stoneY, 0);
        if (playing) {
          stoneMesh.rotation.y += dt * 0.25 * (1 - smoothImmersed * 0.7);
        }

        stoneTop.set(0, stoneY + stoneScale * 0.3, 0);
        setBeamBetween(threadMesh, clampAnchor, stoneTop);

        const waterTopY = mlToY(smoothLevel);
        const waterH = Math.max(0.05, waterTopY - (cylBottomY + 0.02));
        waterMesh.scale.set(1, waterH, 1);

        meniscusRing.position.set(0, waterTopY + 0.02, 0);
        sightRing.position.set(0, waterTopY, 0);
        const v1Y = mlToY(v1);
        v1Ring.position.set(0, v1Y, 0);

        lblV1.sprite.position.set(-1.55, v1Y, 0.2);
        lblV1.setText(`V₁ = ${v1.toFixed(0)} mL`, '#fbbf24');

        lblV2.sprite.position.set(1.65, waterTopY, 0.2);
        lblV2.setText(`V₂ = ${smoothLevel.toFixed(0)} mL`, '#38bdf8');

        const disp = targetImm === 1 ? vSolid : 0;
        const inRealGoal = isReal && targetImm === 1 && Math.abs(v1 - 40) < 0.5 && v1 + vSolid >= 64 && v1 + vSolid <= 66;
        lblDiff.setText(
          inRealGoal
            ? `VALIDE · V_solide = ${disp.toFixed(0)} cm³`
            : targetImm === 1
              ? `V_solide = V₂ − V₁ = ${disp.toFixed(0)} cm³`
              : 'Solide hors de l’eau',
          inRealGoal ? '#4ade80' : targetImm === 1 ? '#34d399' : '#fbbf24'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. DC AMMETER & CURRENT — Générateur + lampe + ampèremètre à aiguille + flux I & e⁻
  // ==========================================================================
  if (labId === 'dc-ammeter-current') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.2, 4.8);
    scene.add(table);
    const tableY = 0.16;

    const gen = createRealisticGenerator([-2.7, tableY, -0.75]);
    scene.add(gen.group);

    const resistor = createRealisticResistor([0.1, tableY, -1.15]);
    scene.add(resistor.group);

    // Incandescent lamp on porcelain socket
    const lampGroup = new THREE.Group();
    lampGroup.position.set(2.75, tableY, -0.35);
    const socketBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.52, 0.18, 24),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.1 })
    );
    socketBase.position.y = 0.09;
    socketBase.castShadow = true;
    const brassCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.26, 0.26, 20),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 })
    );
    brassCollar.position.y = 0.28;
    const bulbGlass = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 24, 24),
      createGlassMaterial(1.5, 0xfffbeb, 0.32)
    );
    bulbGlass.position.y = 0.72;
    bulbGlass.castShadow = true;

    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.5,
      roughness: 0.2,
    });
    const filament = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 8, 18, Math.PI), filamentMat);
    filament.position.set(0, 0.68, 0);
    const lampLight = new THREE.PointLight(0xfde047, 1.5, 5.5);
    lampLight.position.set(0, 0.75, 0);

    const glowTex = createGlowSpriteTexture('rgba(254,249,195,0.95)', 'rgba(250,204,21,0.4)');
    textures.push(glowTex);
    const lampGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    lampGlow.position.set(0, 0.72, 0);
    lampGlow.scale.set(1.4, 1.4, 1);
    lampGroup.add(socketBase, brassCollar, bulbGlass, filament, lampLight, lampGlow);
    scene.add(lampGroup);

    // Custom 3D Analog Needle Ammeter
    const ammeterGroup = new THREE.Group();
    ammeterGroup.position.set(0.05, tableY, 1.15);

    const meterCase = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 1.25, 0.95),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.35 })
    );
    meterCase.position.y = 0.625;
    meterCase.castShadow = true;
    meterCase.receiveShadow = true;
    ammeterGroup.add(meterCase);

    const dialTex = createAmmeterDialTexture();
    textures.push(dialTex);
    const dialPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.56, 1.02),
      new THREE.MeshBasicMaterial({ map: dialTex })
    );
    dialPlane.position.set(0, 0.68, 0.482);
    ammeterGroup.add(dialPlane);

    // Rotating needle pivot
    const needlePivot = new THREE.Group();
    needlePivot.position.set(0, 0.32, 0.495);
    const needleGeo = new THREE.BoxGeometry(0.028, 0.66, 0.012);
    needleGeo.translate(0, 0.33, 0);
    const needleMesh = new THREE.Mesh(
      needleGeo,
      new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x991b1b, emissiveIntensity: 0.35 })
    );
    const pivotCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.03, 14),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6, roughness: 0.3 })
    );
    pivotCap.rotation.x = Math.PI / 2;
    needlePivot.add(needleMesh, pivotCap);
    ammeterGroup.add(needlePivot);

    // Front glass cover
    const meterGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(1.62, 1.08),
      createGlassMaterial(1.5, 0xffffff, 0.16)
    );
    meterGlass.position.set(0, 0.68, 0.515);
    ammeterGroup.add(meterGlass);

    // Red (+) & Black (COM) terminals on top
    const termR = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.16, 12),
      new THREE.MeshStandardMaterial({ color: 0xef4444 })
    );
    termR.position.set(-0.62, 1.32, 0.15);
    const termB = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 0.16, 12),
      new THREE.MeshStandardMaterial({ color: 0x0f172a })
    );
    termB.position.set(0.62, 1.32, 0.15);
    ammeterGroup.add(termR, termB);
    scene.add(ammeterGroup);

    // Insulated circuit wires
    const wire1Pts: [number, number, number][] = [
      [-3.05, tableY + 0.28, -0.09],
      [-3.05, tableY + 0.38, -1.15],
      [-0.62, tableY + 0.36, -1.15],
    ];
    const wire2Pts: [number, number, number][] = [
      [0.82, tableY + 0.36, -1.15],
      [2.2, tableY + 0.36, -1.15],
      [2.45, tableY + 0.22, -0.35],
    ];
    const wire3Pts: [number, number, number][] = [
      [2.95, tableY + 0.22, -0.35],
      [3.2, tableY + 0.38, 1.3],
      [0.67, tableY + 1.36, 1.3],
    ];
    const wire4Pts: [number, number, number][] = [
      [-0.57, tableY + 1.36, 1.3],
      [-2.55, tableY + 0.45, 1.3],
      [-2.55, tableY + 0.28, -0.09],
    ];
    scene.add(
      createWire(wire1Pts, 0xef4444, 0.035),
      createWire(wire2Pts, 0xf59e0b, 0.035),
      createWire(wire3Pts, 0x3b82f6, 0.035),
      createWire(wire4Pts, 0x1e293b, 0.035)
    );

    // Closed loop path for dual arrows (red conventional I + cyan electrons e⁻)
    const loopPts = [
      new THREE.Vector3(-3.05, tableY + 0.46, -0.3),
      new THREE.Vector3(-2.6, tableY + 0.46, -1.15),
      new THREE.Vector3(0.1, tableY + 0.56, -1.15),
      new THREE.Vector3(2.45, tableY + 0.46, -0.95),
      new THREE.Vector3(3.15, tableY + 0.46, 0.45),
      new THREE.Vector3(2.1, tableY + 0.66, 1.3),
      new THREE.Vector3(0.05, tableY + 1.52, 1.3),
      new THREE.Vector3(-2.35, tableY + 0.56, 1.15),
    ];
    const loopCurve = new THREE.CatmullRomCurve3(loopPts, true, 'catmullrom', 0.25);

    const conventionalArrows = createCurrentArrows(loopCurve, 10, 0xef4444); // Red I (+ -> -)
    const electronArrows = createCurrentArrows(loopCurve, 10, 0x22d3ee); // Cyan e- (- -> +)
    scene.add(conventionalArrows.group, electronArrows.group);

    // Crisp dynamic labels
    const lblI = createDynamicLabel('I = 120.0 mA', '#38bdf8');
    lblI.sprite.scale.set(1.85, 0.38, 1);
    lblI.sprite.position.set(0.05, tableY + 2.0, 1.15);

    const lblConv = createDynamicLabel('I (+ → −) Rouge', '#f87171');
    lblConv.sprite.scale.set(1.75, 0.35, 1);
    lblConv.sprite.position.set(-2.4, tableY + 1.7, -0.75);

    const lblElec = createDynamicLabel('e⁻ (− → +) Cyan', '#22d3ee');
    lblElec.sprite.scale.set(1.75, 0.35, 1);
    lblElec.sprite.position.set(2.65, tableY + 1.75, -0.35);
    scene.add(lblI.sprite, lblConv.sprite, lblElec.sprite);

    let flowPhase = 0;
    let smoothAngle = 0;

    return {
      scene,
      cameraPos: [0.2, 4.2, 6.9] as [number, number, number],
      targetPos: [0.0, 0.85, 0.0] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const U = Math.max(1.5, Math.min(12, params.voltage ?? 6));
        const R = Math.max(10, Math.min(200, params.resistance ?? 50));
        const reversed = Math.round(params.polarity ?? 0) === 1;

        const I_A = U / R;
        const I_mA = I_A * 1000;
        const calibreA = I_A <= 0.2 ? 0.2 : I_A <= 0.5 ? 0.5 : 1.5;
        const frac = Math.min(1, I_A / calibreA);

        gen.setVoltage(U, 'V');
        resistor.setResistance(R);

        // Needle angle sweeps from +0.32*PI (left, 0 div) to -0.32*PI (right, 100 div)
        const targetAng = (0.32 - frac * 0.64) * Math.PI;
        smoothAngle += (targetAng - smoothAngle) * Math.min(1, dt * 7);
        needlePivot.rotation.z = smoothAngle;

        // Lamp brightness proportional to electrical power
        const brightness = Math.min(1.6, Math.pow(I_A / 0.35, 0.75));
        filamentMat.emissiveIntensity = 0.2 + brightness * 2.2;
        lampLight.intensity = 0.15 + brightness * 2.2;
        const glowScale = 0.6 + brightness * 1.15;
        lampGlow.scale.set(glowScale, glowScale, 1);

        if (playing) {
          const speed = 0.08 + Math.min(0.6, I_A * 0.55);
          flowPhase = (flowPhase + dt * speed) % 1;
        }
        // Conventional I goes clockwise in Direct (reverse = false) and counter-clockwise in Reversed
        conventionalArrows.update(reversed ? 1 - flowPhase : flowPhase, true, reversed);
        // Electrons e⁻ always go in the exact opposite direction of I
        electronArrows.update(reversed ? flowPhase : 1 - flowPhase, true, !reversed);

        const inGoal = isReal && !reversed && I_mA >= 140 && I_mA <= 160;
        lblI.setText(
          inGoal ? `OK · I = ${I_mA.toFixed(1)} mA` : `I = ${I_mA.toFixed(1)} mA (Cal. ${calibreA} A)`,
          inGoal ? '#4ade80' : '#38bdf8'
        );
        lblConv.setText(reversed ? 'I (+ → −) Inversé' : 'I (+ → −) Direct', '#f87171');
        lblElec.setText(reversed ? 'e⁻ (− → +) Horaire' : 'e⁻ (− → +) Antihoraire', '#22d3ee');
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. EYE OPTICS & CORRECTION — Œil 3D en coupe + lunettes amovibles + rayons
  // ==========================================================================
  if (labId === 'eye-optics-loupe') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.4, 4.4);
    scene.add(table);
    const tableY = 0.16;
    const axisY = tableY + 1.65;

    // Optical bench rail
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 0.14, 0.55),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.28 })
    );
    rail.position.set(0, tableY + 0.07, 0);
    rail.receiveShadow = true;
    scene.add(rail);

    // 3D Cutaway Eyeball centered at x = 1.65 (front lens at x = 0.55, retina at x = 2.85 -> 17 mm scale)
    const eyeCenterX = 1.7;
    const lensX = 0.55;
    const retinaX = 2.85; // lens-to-retina distance = 2.30 scene units = 17.0 mm
    const mmToUnits = (retinaX - lensX) / 17.0;
    const eyeRadius = 1.2;

    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(eyeCenterX, axisY, 0);

    // Pedestal supporting the eye model
    const eyeStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.22, axisY - eyeRadius - tableY, 16),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
    );
    eyeStand.position.set(eyeCenterX, tableY + (axisY - eyeRadius - tableY) / 2, 0);
    eyeStand.castShadow = true;
    scene.add(eyeStand);

    // Outer sclera cutaway (back half visible from +Z camera)
    const scleraGeo = new THREE.SphereGeometry(eyeRadius, 36, 28, Math.PI, Math.PI, 0, Math.PI);
    const scleraMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.38,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    const sclera = new THREE.Mesh(scleraGeo, scleraMat);
    sclera.castShadow = true;
    eyeGroup.add(sclera);

    // Inner choroid dark reddish layer
    const choroid = new THREE.Mesh(
      new THREE.SphereGeometry(eyeRadius - 0.05, 32, 24, Math.PI, Math.PI, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x450a0a, roughness: 0.7, side: THREE.BackSide })
    );
    eyeGroup.add(choroid);

    // Glowing curved retina screen at +X back wall
    const retinaMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
      roughness: 0.4,
      side: THREE.DoubleSide,
    });
    const retinaArc = new THREE.Mesh(
      new THREE.SphereGeometry(eyeRadius - 0.075, 28, 20, -Math.PI / 4, Math.PI / 2, Math.PI / 4, Math.PI / 2),
      retinaMat
    );
    retinaArc.rotation.y = Math.PI; // face toward -X incoming rays
    eyeGroup.add(retinaArc);

    // Transparent cornea dome on -X side
    const cornea = new THREE.Mesh(
      new THREE.SphereGeometry(0.68, 28, 20, 0, Math.PI * 2, 0, Math.PI / 2),
      createGlassMaterial(1.38, 0xe0f2fe, 0.3)
    );
    cornea.rotation.z = Math.PI / 2;
    cornea.position.set(-eyeRadius + 0.12, 0, 0);
    eyeGroup.add(cornea);

    // Iris ring
    const iris = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.56, 28),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4, side: THREE.DoubleSide })
    );
    iris.rotation.y = Math.PI / 2;
    iris.position.set(-eyeRadius + 0.02, 0, 0);
    eyeGroup.add(iris);

    // Biconvex crystalline lens
    const crystalLens = new THREE.Mesh(
      new THREE.SphereGeometry(0.54, 24, 24),
      createGlassMaterial(1.42, 0xbae6fd, 0.52)
    );
    crystalLens.scale.set(0.34, 1.0, 0.85);
    crystalLens.position.set(lensX - eyeCenterX, 0, 0);
    eyeGroup.add(crystalLens);
    scene.add(eyeGroup);

    // Dynamic retina focus / blur disc
    const focusSpotMat = new THREE.MeshBasicMaterial({
      color: 0x4ade80,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    const focusSpot = new THREE.Mesh(new THREE.CircleGeometry(0.18, 24), focusSpotMat);
    focusSpot.rotation.y = -Math.PI / 2;
    focusSpot.position.set(retinaX - 0.03, axisY, 0);
    scene.add(focusSpot);

    // Focal point glowing orb F'
    const focalOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 1.4 })
    );
    scene.add(focalOrb);

    // Removable corrective glasses lens at x = -0.95
    const corrX = -0.95;
    const corrGroup = new THREE.Group();
    corrGroup.position.set(corrX, axisY, 0);

    const frameRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.045, 12, 36),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.82, roughness: 0.22 })
    );
    frameRim.rotation.y = Math.PI / 2;
    frameRim.castShadow = true;
    corrGroup.add(frameRim);

    const corrMat = createGlassMaterial(1.52, 0x38bdf8, 0.48);
    // Converging (biconvex) mesh
    const convLensMesh = new THREE.Mesh(new THREE.SphereGeometry(0.66, 24, 24), corrMat);
    convLensMesh.scale.set(0.24, 1.0, 1.0);
    // Diverging (biconcave visual: thick rim cylinder + thin center)
    const divLensGroup = new THREE.Group();
    const divRim = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.22, 28, 1, true), corrMat);
    divRim.rotation.z = Math.PI / 2;
    const divCore = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.05, 28), corrMat);
    divCore.rotation.z = Math.PI / 2;
    divLensGroup.add(divRim, divCore);

    corrGroup.add(convLensMesh, divLensGroup);
    scene.add(corrGroup);

    // Light source collimator bar on the left
    const sourceBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 1.4, 0.8),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.5 })
    );
    sourceBox.position.set(-3.6, axisY, 0);
    sourceBox.castShadow = true;
    scene.add(sourceBox);

    // 5 Light rays (segment 1: source -> corr, segment 2: corr -> eye lens, segment 3: eye lens -> retina/beyond)
    const rayOffsets = [-0.46, -0.23, 0, 0.23, 0.46];
    const rayMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });
    const rayGeo = new THREE.CylinderGeometry(0.018, 0.018, 1, 8);

    const segs1: THREE.Mesh[] = [];
    const segs2: THREE.Mesh[] = [];
    const segs3: THREE.Mesh[] = [];
    const photons: THREE.Mesh[] = [];
    const photonGeo = new THREE.SphereGeometry(0.045, 10, 10);
    const photonMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    rayOffsets.forEach(() => {
      const m1 = new THREE.Mesh(rayGeo, rayMat);
      const m2 = new THREE.Mesh(rayGeo, rayMat);
      const m3 = new THREE.Mesh(rayGeo, rayMat);
      const ph = new THREE.Mesh(photonGeo, photonMat);
      scene.add(m1, m2, m3, ph);
      segs1.push(m1);
      segs2.push(m2);
      segs3.push(m3);
      photons.push(ph);
    });

    // Labels (scale.x >= 1.5)
    const lblMain = createDynamicLabel('Netteté : 100 %', '#4ade80');
    lblMain.sprite.scale.set(2.0, 0.4, 1);
    lblMain.sprite.position.set(0.3, axisY + 1.85, 0);

    const lblCorr = createDynamicLabel('Sans lunettes', '#94a3b8');
    lblCorr.sprite.scale.set(1.75, 0.36, 1);
    lblCorr.sprite.position.set(corrX, axisY + 1.15, 0);

    const lblRetina = createDynamicLabel('Rétine (17 mm)', '#fbbf24');
    lblRetina.sprite.scale.set(1.75, 0.36, 1);
    lblRetina.sprite.position.set(retinaX + 0.55, axisY - 1.2, 0.3);
    scene.add(lblMain.sprite, lblCorr.sprite, lblRetina.sprite);

    let smoothCorrY = axisY + 2.2;
    const pA = new THREE.Vector3();
    const pB = new THREE.Vector3();
    const pC = new THREE.Vector3();
    const pD = new THREE.Vector3();

    return {
      scene,
      cameraPos: [0.1, 2.5, 6.8] as [number, number, number],
      targetPos: [0.3, 1.75, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const eyeIdx = Math.round(params.eyeType ?? 0);
        const corrIdx = Math.round(params.correction ?? 0);

        const cEye = eyeIdx === 1 ? 1000 / 17 + 7.0 : eyeIdx === 2 ? 1000 / 17 - 6.0 : 1000 / 17;
        const cCorr = corrIdx === 1 ? -7.0 : corrIdx === 2 ? 6.0 : 0;
        const fConvMm = 1000 / (cEye + cCorr);
        const deltaMm = fConvMm - 17.0;
        const sharpness = Math.round(100 * Math.exp(-(deltaMm * deltaMm) / 2.2));

        // Crystalline lens curvature feedback
        const lensThick = eyeIdx === 1 ? 0.44 : eyeIdx === 2 ? 0.25 : 0.34;
        crystalLens.scale.set(lensThick, 1.0, 0.85);

        // Slide corrective lens in/out
        const targetCorrY = corrIdx === 0 ? axisY + 2.3 : axisY;
        smoothCorrY += (targetCorrY - smoothCorrY) * Math.min(1, dt * 6);
        corrGroup.position.y = smoothCorrY;
        corrGroup.visible = smoothCorrY < axisY + 2.15;
        convLensMesh.visible = corrIdx === 2;
        divLensGroup.visible = corrIdx === 1;

        const focusX = lensX + fConvMm * mmToUnits;
        focalOrb.position.set(Math.min(retinaX + 0.85, focusX), axisY, 0.04);

        // Update 5 optical rays
        const corrDeflect = corrIdx === 1 ? 0.16 : corrIdx === 2 ? -0.14 : 0;
        const uPh = playing ? (elapsed * 0.55) % 1 : 0.5;

        rayOffsets.forEach((y0, idx) => {
          const yAtEye = y0 * (1 + corrDeflect);
          const slope = -yAtEye / Math.max(0.4, focusX - lensX);
          const endX = Math.max(retinaX, Math.min(retinaX + 0.75, focusX));
          const yAtEnd = yAtEye + slope * (endX - lensX);

          pA.set(-3.38, axisY + y0, 0.05);
          pB.set(corrX, axisY + y0, 0.05);
          pC.set(lensX, axisY + yAtEye, 0.05);
          pD.set(endX, axisY + yAtEnd, 0.05);

          setBeamBetween(segs1[idx], pA, pB);
          setBeamBetween(segs2[idx], pB, pC);
          setBeamBetween(segs3[idx], pC, pD);

          // Moving photon bead along the ray
          if (uPh < 0.35) {
            photons[idx].position.lerpVectors(pA, pB, uPh / 0.35);
          } else if (uPh < 0.6) {
            photons[idx].position.lerpVectors(pB, pC, (uPh - 0.35) / 0.25);
          } else {
            photons[idx].position.lerpVectors(pC, pD, (uPh - 0.6) / 0.4);
          }
        });

        // Focus spot blur on retina
        const blurScale = 0.25 + Math.min(2.6, Math.abs(deltaMm) * 1.15);
        focusSpot.scale.setScalar(blurScale);
        const sharpColor = sharpness >= 95 ? 0x4ade80 : sharpness >= 45 ? 0xfbbf24 : 0xf43f5e;
        focusSpotMat.color.setHex(sharpColor);
        focusSpotMat.opacity = sharpness >= 95 ? 0.95 : 0.48;

        const inGoal = isReal && eyeIdx === 1 && corrIdx === 1;
        lblMain.setText(
          inGoal
            ? `CORRECTION OK · Netteté ${sharpness}%`
            : `F’ = ${fConvMm.toFixed(1)} mm · Netteté ${sharpness}%`,
          sharpness >= 95 ? '#4ade80' : '#f43f5e'
        );
        lblCorr.setText(
          corrIdx === 1 ? 'Lentille divergente (−)' : corrIdx === 2 ? 'Lentille convergente (+)' : 'Sans lunettes',
          corrIdx === 0 ? '#94a3b8' : '#38bdf8'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. HOME ELECTRICAL PANEL — Tableau mural + Phase/Neutre/Terre + Disjoncteur
  // ==========================================================================
  if (labId === 'home-electrical-panel') {
    const scene = createBaseLabScene();

    // Wall backdrop
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(9.6, 5.4, 0.3),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85, metalness: 0.05 })
    );
    wall.position.set(0, 2.7, -1.2);
    wall.receiveShadow = true;
    scene.add(wall);

    // Breaker panel enclosure (mounted on wall)
    const panelGroup = new THREE.Group();
    panelGroup.position.set(-1.35, 2.65, -0.82);

    const enclosure = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 2.7, 0.48),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.38, metalness: 0.12 })
    );
    enclosure.castShadow = true;
    enclosure.receiveShadow = true;
    panelGroup.add(enclosure);

    const innerRecess = new THREE.Mesh(
      new THREE.BoxGeometry(2.85, 2.25, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55, metalness: 0.3 })
    );
    innerRecess.position.set(0, -0.05, 0.22);
    panelGroup.add(innerRecess);

    // Main Circuit Breaker Module
    const breakerBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 1.35, 0.34),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.15 })
    );
    breakerBody.position.set(-0.62, 0.05, 0.36);
    breakerBody.castShadow = true;
    panelGroup.add(breakerBody);

    // Flipping toggle switch pivot
    const switchPivot = new THREE.Group();
    switchPivot.position.set(-0.62, 0.05, 0.54);
    const leverMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.3, metalness: 0.15 });
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.34), leverMat);
    lever.position.set(0, 0, 0.14);
    lever.castShadow = true;
    switchPivot.add(lever);
    panelGroup.add(switchPivot);

    // Differential test button (yellow)
    const diffBtn = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.18, 0.1),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 })
    );
    diffBtn.position.set(-0.22, 0.42, 0.55);
    panelGroup.add(diffBtn);

    // Digital panel display (P, I, 220V)
    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 256;
    lcdCanvas.height = 192;
    const lcdCtx = lcdCanvas.getContext('2d')!;
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    textures.push(lcdTex);
    const lcdMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.22, 0.92),
      new THREE.MeshBasicMaterial({ map: lcdTex })
    );
    lcdMesh.position.set(0.68, 0.22, 0.27);
    panelGroup.add(lcdMesh);

    // Warning / Status LED + PointLight
    const ledMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x22c55e,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    });
    const ledDome = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), ledMat);
    ledDome.position.set(0.68, -0.62, 0.32);
    const ledLight = new THREE.PointLight(0x22c55e, 1.5, 4.5);
    ledLight.position.set(0.68, -0.62, 0.65);
    panelGroup.add(ledDome, ledLight);

    scene.add(panelGroup);

    // Wall Socket (2P+T) on the right
    const socketGroup = new THREE.Group();
    socketGroup.position.set(2.45, 2.35, -0.95);
    const socketPlate = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 1.15, 0.18),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })
    );
    socketPlate.castShadow = true;
    const holeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });
    const holeL = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.1, 14), holeMat);
    holeL.rotation.x = Math.PI / 2;
    holeL.position.set(-0.24, 0, 0.06);
    const holeR = holeL.clone();
    holeR.position.set(0.24, 0, 0.06);
    const earthPin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.24, 12),
      new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.85, roughness: 0.2 })
    );
    earthPin.rotation.x = Math.PI / 2;
    earthPin.position.set(0, 0.24, 0.15);
    socketGroup.add(socketPlate, holeL, holeR, earthPin);
    scene.add(socketGroup);

    // Color-coded cables: Phase (Red), Neutral (Blue), Earth (Green/Yellow striped)
    const phaseWire = createWire(
      [
        [-1.95, 1.38, -0.58],
        [-1.95, 0.72, -0.58],
        [2.21, 0.72, -0.58],
        [2.21, 2.35, -0.82],
      ],
      0xef4444,
      0.052
    );
    const neutralWire = createWire(
      [
        [-1.55, 1.38, -0.58],
        [-1.55, 0.96, -0.58],
        [2.69, 0.96, -0.58],
        [2.69, 2.35, -0.82],
      ],
      0x2563eb,
      0.052
    );
    scene.add(phaseWire, neutralWire);

    // Earth cable with green-yellow striped texture
    const earthCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.15, 1.38, -0.58),
      new THREE.Vector3(-1.15, 1.2, -0.58),
      new THREE.Vector3(2.45, 1.2, -0.58),
      new THREE.Vector3(2.45, 2.59, -0.82),
    ]);
    const earthTex = createEarthStripeTexture();
    textures.push(earthTex);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.45,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });
    const earthCable = new THREE.Mesh(new THREE.TubeGeometry(earthCurve, 44, 0.052, 10, false), earthMat);
    earthCable.castShadow = true;
    scene.add(earthCable);

    // Crisp labels (scale.x >= 1.5)
    const lblState = createDynamicLabel('DISJONCTEUR ARMÉ (ON)', '#4ade80');
    lblState.sprite.scale.set(2.3, 0.42, 1);
    lblState.sprite.position.set(-1.35, 4.4, -0.5);

    const lblWires = createDynamicLabel('Phase (R) · Neutre (B) · Terre (V/J)', '#fbbf24');
    lblWires.sprite.scale.set(2.7, 0.38, 1);
    lblWires.sprite.position.set(0.5, 0.35, -0.35);

    const lblSocket = createDynamicLabel('Prise 220 V / 50 Hz', '#38bdf8');
    lblSocket.sprite.scale.set(1.85, 0.36, 1);
    lblSocket.sprite.position.set(2.45, 3.35, -0.6);
    scene.add(lblState.sprite, lblWires.sprite, lblSocket.sprite);

    let smoothLeverX = -0.55; // UP = ON
    let lastLcdKey = '';

    return {
      scene,
      cameraPos: [0.3, 2.6, 6.2] as [number, number, number],
      targetPos: [0.1, 2.25, -0.6] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>) => {
        const P = Math.max(500, Math.min(5500, params.powerLoad ?? 2200));
        const Imax = Math.max(10, Math.min(25, params.breakerMax ?? 16));
        const earthFault = Math.round(params.earthFault ?? 0) === 1;

        const I = P / 220;
        const overload = I > Imax;
        const tripped = overload || earthFault;

        // Flip breaker lever smoothly
        const targetRotX = tripped ? 0.58 : -0.55;
        smoothLeverX += (targetRotX - smoothLeverX) * Math.min(1, dt * 10);
        switchPivot.rotation.x = smoothLeverX;
        leverMat.color.setHex(tripped ? 0xdc2626 : 0x16a34a);

        // Warning LED flashing when tripped
        if (tripped) {
          const blink = 0.55 + 0.45 * Math.sin(elapsed * 10);
          ledMat.color.setHex(0xef4444);
          ledMat.emissive.setHex(0xef4444);
          ledMat.emissiveIntensity = 0.8 + blink * 1.8;
          ledLight.color.setHex(0xef4444);
          ledLight.intensity = 1.0 + blink * 2.2;
        } else {
          ledMat.color.setHex(0x22c55e);
          ledMat.emissive.setHex(0x22c55e);
          ledMat.emissiveIntensity = 1.25;
          ledLight.color.setHex(0x22c55e);
          ledLight.intensity = 1.2;
        }

        // Earth fault visual highlight on Earth cable
        if (earthFault) {
          earthMat.emissive.setHex(0xf97316);
          earthMat.emissiveIntensity = 0.35 + 0.35 * Math.sin(elapsed * 9);
        } else {
          earthMat.emissive.setHex(0x000000);
          earthMat.emissiveIntensity = 0;
        }

        // Update LCD panel
        const lcdKey = `${P}_${Imax}_${tripped ? 1 : 0}`;
        if (lcdKey !== lastLcdKey) {
          lastLcdKey = lcdKey;
          lcdCtx.fillStyle = tripped ? '#2a0808' : '#051a12';
          lcdCtx.fillRect(0, 0, 256, 192);
          lcdCtx.strokeStyle = tripped ? '#ef4444' : '#22c55e';
          lcdCtx.lineWidth = 6;
          lcdCtx.strokeRect(3, 3, 250, 186);

          lcdCtx.fillStyle = '#94a3b8';
          lcdCtx.font = 'bold 20px Inter, monospace';
          lcdCtx.textAlign = 'center';
          lcdCtx.fillText('220 V · 50 Hz', 128, 34);

          lcdCtx.fillStyle = tripped ? '#fca5a5' : '#4ade80';
          lcdCtx.font = 'bold 38px JetBrains Mono, monospace';
          lcdCtx.fillText(`${I.toFixed(1)} A`, 128, 88);

          lcdCtx.fillStyle = '#e2e8f0';
          lcdCtx.font = 'bold 22px Inter, monospace';
          lcdCtx.fillText(`P = ${P} W`, 128, 130);
          lcdCtx.fillStyle = '#fbbf24';
          lcdCtx.fillText(`Calibre : ${Imax} A`, 128, 166);
          lcdTex.needsUpdate = true;
        }

        const inGoal = isReal && !earthFault && P >= 3000 && I <= Imax;
        lblState.setText(
          inGoal
            ? `SECURISE · ${P} W (${I.toFixed(1)} A)`
            : earthFault
              ? 'COUPURE · FUITE TERRE'
              : overload
                ? `SURCHARGE · ${I.toFixed(1)} A > ${Imax} A`
                : `DISJONCTEUR ON · ${I.toFixed(1)} A`,
          tripped ? '#f87171' : '#4ade80'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 5. ACID-METAL REACTION — Portoir tubes à essai + bulles H₂ + Fe²⁺ vert pâle
  // ==========================================================================
  const scene = createBaseLabScene();
  const table = createLabTable(8.4, 4.4);
  scene.add(table);
  const tableY = 0.16;

  // Wooden test tube rack
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.72, metalness: 0.05 });
  const rackBase = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.16, 1.25), woodMat);
  rackBase.position.set(0, tableY + 0.08, 0);
  rackBase.castShadow = true;
  rackBase.receiveShadow = true;
  scene.add(rackBase);

  const rackTop = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.12, 1.15), woodMat);
  rackTop.position.set(0, tableY + 1.55, 0);
  rackTop.castShadow = true;
  scene.add(rackTop);

  [-2.05, 2.05].forEach((x) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.45, 14), woodMat);
    pillar.position.set(x, tableY + 0.82, 0);
    pillar.castShadow = true;
    scene.add(pillar);
  });

  // Main central reaction test tube (larger hero tube)
  const tubeR = 0.38;
  const tubeH = 3.1;
  const tubeBottomY = tableY + 0.22;

  const mainGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(tubeR, tubeR, tubeH, 32, 1, true),
    createGlassMaterial(1.52, 0xeef8ff, 0.24)
  );
  mainGlass.position.set(0, tubeBottomY + tubeH / 2, 0);
  mainGlass.castShadow = true;
  scene.add(mainGlass);

  const tubeBottomHem = new THREE.Mesh(
    new THREE.SphereGeometry(tubeR, 28, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    createGlassMaterial(1.52, 0xeef8ff, 0.28)
  );
  tubeBottomHem.position.set(0, tubeBottomY, 0);
  scene.add(tubeBottomHem);

  const tubeRim = new THREE.Mesh(
    new THREE.TorusGeometry(tubeR, 0.025, 10, 32),
    createGlassMaterial(1.52, 0xf8fafc, 0.55)
  );
  tubeRim.rotation.x = Math.PI / 2;
  tubeRim.position.set(0, tubeBottomY + tubeH, 0);
  scene.add(tubeRim);

  // Reference decorative tubes on left & right of rack
  [-1.35, 1.35].forEach((rx, i) => {
    const refTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 2.4, 24, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.22)
    );
    refTube.position.set(rx, tableY + 1.4, 0);
    const refLiq = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.19, 1.15, 20),
      createLiquidMaterial(i === 0 ? 0xe0f2fe : 0xdbeafe, 0.55)
    );
    refLiq.position.set(rx, tableY + 0.8, 0);
    scene.add(refTube, refLiq);
  });

  // HCl solution inside main test tube
  const liqH = 1.75;
  const acidMat = createLiquidMaterial(0xe0f2fe, 0.62, 0.06);
  const acidBody = new THREE.Mesh(
    new THREE.CylinderGeometry(tubeR - 0.03, tubeR - 0.03, liqH, 28),
    acidMat
  );
  acidBody.position.set(0, tubeBottomY + liqH / 2, 0);
  scene.add(acidBody);

  const acidMeniscus = new THREE.Mesh(
    new THREE.TorusGeometry(tubeR - 0.045, 0.02, 10, 28),
    new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.7, roughness: 0.05 })
  );
  acidMeniscus.rotation.x = Math.PI / 2;
  acidMeniscus.position.set(0, tubeBottomY + liqH, 0);
  scene.add(acidMeniscus);

  // Metallic strip inside the HCl solution
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.88,
    roughness: 0.26,
  });
  const metalStrip = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.95, 0.05), metalMat);
  metalStrip.position.set(0, tubeBottomY + 0.48, 0);
  metalStrip.rotation.z = 0.16;
  metalStrip.castShadow = true;
  scene.add(metalStrip);

  // Pool of 36 rising H₂ gas bubbles (0 visible for Cu!)
  const BUBBLE_COUNT = 36;
  const bubbleGeo = new THREE.SphereGeometry(0.036, 10, 10);
  const bubbleMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    emissive: 0xbae6fd,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.82,
    roughness: 0.05,
  });
  const bubbles: { mesh: THREE.Mesh; offset: number; angle: number; rad: number; speedMult: number }[] = [];
  for (let i = 0; i < BUBBLE_COUNT; i++) {
    const mesh = new THREE.Mesh(bubbleGeo, bubbleMat);
    scene.add(mesh);
    bubbles.push({
      mesh,
      offset: i / BUBBLE_COUNT,
      angle: (i * 2.39996) % (Math.PI * 2),
      rad: 0.05 + ((i * 17) % 100) / 100 * 0.22,
      speedMult: 0.75 + ((i * 31) % 100) / 100 * 0.6,
    });
  }

  // Labels (scale.x >= 1.5)
  const lblEq = createDynamicLabel('Fe + 2H⁺ → Fe²⁺ + H₂↑', '#34d399');
  lblEq.sprite.scale.set(2.45, 0.42, 1);
  lblEq.sprite.position.set(0, tubeBottomY + tubeH + 0.35, 0);

  const lblMetal = createDynamicLabel('Fer (Fe) · HCl 1.5 mol/L', '#38bdf8');
  lblMetal.sprite.scale.set(2.15, 0.38, 1);
  lblMetal.sprite.position.set(-2.2, tableY + 2.55, 0.2);

  const lblH2 = createDynamicLabel('H₂ : Pop ! · Fe²⁺ Vert pâle', '#fbbf24');
  lblH2.sprite.scale.set(2.15, 0.38, 1);
  lblH2.sprite.position.set(2.2, tableY + 2.55, 0.2);
  scene.add(lblEq.sprite, lblMetal.sprite, lblH2.sprite);

  const clearColor = new THREE.Color(0xe0f2fe);
  const ironGreenColor = new THREE.Color(0x4ade80);
  const curLiqColor = new THREE.Color(0xe0f2fe);

  const METAL_STYLES = [
    { name: 'Fer (Fe)', color: 0x64748b, rate: 0.55, eq: 'Fe + 2H⁺ → Fe²⁺ + H₂↑', h2: 'H₂ : Pop ! · Fe²⁺ Vert' },
    { name: 'Zinc (Zn)', color: 0x94a3b8, rate: 0.85, eq: 'Zn + 2H⁺ → Zn²⁺ + H₂↑', h2: 'H₂ : Pop ! · Incolore' },
    { name: 'Aluminium (Al)', color: 0xe2e8f0, rate: 1.25, eq: '2Al + 6H⁺ → 2Al³⁺ + 3H₂↑', h2: 'H₂ : Vive ! · Incolore' },
    { name: 'Cuivre (Cu)', color: 0xd97706, rate: 0, eq: 'Cu + H⁺ → Aucune réaction', h2: '0 bulle H₂ · Inerte' },
  ];

  let bubbleClock = 0;

  return {
    scene,
    cameraPos: [0.2, 2.7, 7.0] as [number, number, number],
    targetPos: [0, 1.8, 0] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const mIdx = Math.round(params.metal ?? 0);
      const C = Math.max(0.5, Math.min(3.0, params.acidConc ?? 1.5));
      const style = METAL_STYLES[mIdx] ?? METAL_STYLES[0];

      metalMat.color.setHex(style.color);

      // Smooth color shift toward pale green for Fe²⁺
      const targetColor = mIdx === 0 ? ironGreenColor : clearColor;
      const greenBlend = mIdx === 0 ? Math.min(0.75, 0.25 + (C / 3.0) * 0.45) : 0;
      const desired = clearColor.clone().lerp(targetColor, greenBlend);
      curLiqColor.lerp(desired, Math.min(1, dt * 3.5));
      acidMat.color.copy(curLiqColor);

      // Animate rising H₂ bubbles (strictly 0 bubbles for Cu!)
      const activeCount =
        style.rate === 0 ? 0 : Math.min(BUBBLE_COUNT, Math.round(8 + style.rate * (C / 1.5) * 18));

      if (playing && style.rate > 0) {
        bubbleClock += dt * (0.45 + style.rate * (C / 1.5) * 0.55);
      }

      bubbles.forEach((b, idx) => {
        if (idx >= activeCount) {
          b.mesh.visible = false;
          return;
        }
        b.mesh.visible = true;
        const u = (b.offset + bubbleClock * b.speedMult) % 1;
        const y = tubeBottomY + 0.18 + u * (liqH - 0.22);
        const wobbleX = Math.cos(b.angle + elapsed * 3.0 + idx) * b.rad * (0.4 + 0.6 * u);
        const wobbleZ = Math.sin(b.angle + elapsed * 2.6 + idx) * b.rad * (0.4 + 0.6 * u);
        b.mesh.position.set(wobbleX, y, wobbleZ);
        const s = 0.55 + u * 0.75;
        b.mesh.scale.setScalar(s);
      });

      const inGoal = isReal && mIdx === 0 && C >= 2.0;
      lblEq.setText(inGoal ? 'OK · Fe + 2H⁺ → Fe²⁺ + H₂↑' : style.eq, style.rate === 0 ? '#f97316' : '#34d399');
      lblMetal.setText(`${style.name} · HCl ${C.toFixed(1)} mol/L`, '#38bdf8');
      lblH2.setText(style.h2, style.rate === 0 ? '#f87171' : '#fbbf24');
    },
    dispose: () => {
      textures.forEach((t) => t.dispose());
      disposeScene(scene);
    },
  };
}
