import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createMultimeter,
  createRealisticGenerator,
  createWire,
  disposeScene,
} from './sceneHelpers';

const UP_VEC = new THREE.Vector3(0, 1, 0);

// ============================================================================
// SHARED PROCEDURAL HELPERS
// ============================================================================

/** Reusable 3D vector arrow with crisp un-distorted cone head */
function createVectorArrow(
  color: number,
  shaftRadius = 0.04,
  headRadius = 0.11,
  headLength = 0.25
): {
  group: THREE.Group;
  material: THREE.MeshStandardMaterial;
  setVector: (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => void;
} {
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.48,
    roughness: 0.28,
    metalness: 0.18,
  });

  const shaftGeo = new THREE.CylinderGeometry(shaftRadius, shaftRadius, 1, 12);
  shaftGeo.translate(0, 0.5, 0);
  const shaft = new THREE.Mesh(shaftGeo, material);
  shaft.castShadow = true;

  const headGeo = new THREE.ConeGeometry(headRadius, headLength, 14);
  headGeo.translate(0, headLength / 2, 0);
  const head = new THREE.Mesh(headGeo, material);
  head.castShadow = true;

  group.add(shaft, head);
  addHiddenArrowGhost(group);

  const tmpDir = new THREE.Vector3();
  const setVector = (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => {
    if (!Number.isFinite(length) || length < 0.06 || dir.lengthSq() < 1e-8) {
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

/** Procedural circular protractor dial texture for the 3-forces equilibrium table */
function createProtractorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const cx = 256;
  const cy = 256;

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle radial rings
  ctx.strokeStyle = 'rgba(148,163,184,0.22)';
  ctx.lineWidth = 2;
  [85, 155, 218, 242].forEach((r) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Degree ticks every 5°
  for (let deg = 0; deg < 360; deg += 5) {
    const rad = (deg * Math.PI) / 180;
    const isMajor = deg % 30 === 0;
    const isMid = deg % 15 === 0;
    const r0 = isMajor ? 202 : isMid ? 214 : 224;
    const r1 = 240;
    ctx.strokeStyle = isMajor ? '#e2e8f0' : 'rgba(148,163,184,0.5)';
    ctx.lineWidth = isMajor ? 2.5 : 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * r0, cy + Math.sin(rad) * r0);
    ctx.lineTo(cx + Math.cos(rad) * r1, cy + Math.sin(rad) * r1);
    ctx.stroke();

    if (isMajor) {
      ctx.save();
      ctx.translate(cx + Math.cos(rad) * 182, cy + Math.sin(rad) * 182);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = 'bold 16px Inter, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${deg}°`, 0, 0);
      ctx.restore();
    }
  }

  // Crosshair
  ctx.strokeStyle = 'rgba(56,189,248,0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 160, cy);
  ctx.lineTo(cx + 160, cy);
  ctx.moveTo(cx, cy - 160);
  ctx.lineTo(cx, cy + 160);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural wound-wire rheostat coil texture */
function createRheostatCoilTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, 256, 128);
  for (let x = 0; x < 256; x += 6) {
    ctx.fillStyle = x % 12 === 0 ? '#94a3b8' : '#64748b';
    ctx.fillRect(x, 0, 4, 128);
    ctx.fillStyle = '#334155';
    ctx.fillRect(x + 4, 0, 2, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

/** Build a 3D laboratory dynamometer assembly oriented along +X from its hook at local (0,0,0) */
function createDynamometerAssembly(accentColor: number): {
  group: THREE.Group;
  plunger: THREE.Mesh;
  stringMesh: THREE.Mesh;
  setReadingRatio: (ratio: number, hookRadius: number, outerRadius: number) => void;
} {
  const group = new THREE.Group();

  // Taut string from center ring to hook
  const stringMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 1, 8),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45 })
  );
  stringMesh.rotation.z = Math.PI / 2;
  group.add(stringMesh);

  // Outer tubular body (oriented along +X)
  const bodyGroup = new THREE.Group();
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.095, 1.05, 18),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.3 })
  );
  barrel.rotation.z = Math.PI / 2;
  barrel.castShadow = true;

  // Color accent sleeve
  const sleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.102, 0.102, 0.24, 18),
    new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.28,
      roughness: 0.35,
      metalness: 0.2,
    })
  );
  sleeve.rotation.z = Math.PI / 2;
  sleeve.position.x = 0.22;

  // Transparent scale window
  const windowSleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.098, 0.098, 0.46, 18),
    createGlassMaterial(1.45, 0xdbeafe, 0.35)
  );
  windowSleeve.rotation.z = Math.PI / 2;
  windowSleeve.position.x = -0.16;

  // Sliding internal plunger/indicator
  const plunger = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.052, 0.45, 12),
    new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.35, metalness: 0.4 })
  );
  plunger.rotation.z = Math.PI / 2;
  plunger.position.x = -0.35;

  // Mounting clamp post at outer end
  const clamp = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.07, 0.48, 12),
    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.25 })
  );
  clamp.position.set(0.56, -0.22, 0);
  clamp.castShadow = true;

  bodyGroup.add(barrel, sleeve, windowSleeve, plunger, clamp);
  group.add(bodyGroup);

  const setReadingRatio = (ratio: number, hookRadius: number, outerRadius: number) => {
    const rClamped = Math.max(0.08, Math.min(1, ratio));
    const bodyCenter = outerRadius - 0.52;
    bodyGroup.position.x = bodyCenter;
    const hookX = bodyCenter - 0.52 - rClamped * 0.28;
    plunger.position.x = -0.32 - rClamped * 0.22;
    const strLen = Math.max(0.1, hookX - hookRadius);
    stringMesh.scale.set(1, strLen, 1);
    stringMesh.position.x = hookRadius + strLen / 2;
  };

  return { group, plunger, stringMesh, setReadingRatio };
}

// ============================================================================
// MAIN SCENE FACTORY
// ============================================================================

export function createWave5LyceeAScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  // ==========================================================================
  // 1. THREE FORCES EQUILIBRIUM — Force table + suspended ring + 3 dynamometers
  // ==========================================================================
  if (labId === 'three-forces-equilibrium') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.2, 5.4);
    scene.add(table);

    const tableTopY = 0.16;
    const dialY = 0.62;
    const planeY = 1.05;
    const rimR = 2.45;

    // Pedestal & circular force table
    const standCol = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.42, dialY - tableTopY, 24),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.3 })
    );
    standCol.position.y = tableTopY + (dialY - tableTopY) / 2;
    standCol.castShadow = true;
    scene.add(standCol);

    const protTex = createProtractorTexture();
    textures.push(protTex);
    const dialRimMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.78, roughness: 0.25 });
    const dialTopMat = new THREE.MeshStandardMaterial({ map: protTex, roughness: 0.48, metalness: 0.12 });
    const forceDisk = new THREE.Mesh(new THREE.CylinderGeometry(rimR, rimR + 0.05, 0.1, 48), [
      dialRimMat,
      dialTopMat,
      dialRimMat,
    ]);
    forceDisk.position.y = dialY;
    forceDisk.receiveShadow = true;
    forceDisk.castShadow = true;
    scene.add(forceDisk);

    // Metallic outer ring
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(rimR, 0.045, 14, 64),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.22 })
    );
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = dialY + 0.05;
    scene.add(outerRing);

    // Central suspended brass equilibrium ring + inner plate
    const centerGroup = new THREE.Group();
    centerGroup.position.set(0, planeY, 0);
    const brassRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.042, 16, 36),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.84, roughness: 0.22 })
    );
    brassRing.rotation.x = Math.PI / 2;
    brassRing.castShadow = true;
    const centerDot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 0.05, 16),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 0.55,
      })
    );
    centerGroup.add(brassRing, centerDot);
    scene.add(centerGroup);

    // Three dynamometers
    const dyn1 = createDynamometerAssembly(0x38bdf8);
    const dyn2 = createDynamometerAssembly(0xf59e0b);
    const dyn3 = createDynamometerAssembly(0x34d399);
    dyn1.group.position.y = planeY;
    dyn2.group.position.y = planeY;
    dyn3.group.position.y = planeY;
    scene.add(dyn1.group, dyn2.group, dyn3.group);

    // Three glowing force vectors above the plane
    const arrow1 = createVectorArrow(0x38bdf8, 0.042, 0.11, 0.25);
    const arrow2 = createVectorArrow(0xf59e0b, 0.042, 0.11, 0.25);
    const arrow3 = createVectorArrow(0x34d399, 0.042, 0.11, 0.25);
    scene.add(arrow1.group, arrow2.group, arrow3.group);

    // Dynamic labels (scale.x >= 1.45)
    const lblF1 = createDynamicLabel('F1 = 5.0 N', '#38bdf8');
    lblF1.sprite.scale.set(1.5, 0.34, 1);
    const lblF2 = createDynamicLabel('F2 = 5.0 N', '#fbbf24');
    lblF2.sprite.scale.set(1.5, 0.34, 1);
    const lblF3 = createDynamicLabel('F3 = 5.00 N', '#34d399');
    lblF3.sprite.scale.set(1.6, 0.34, 1);
    const lblStatus = createDynamicLabel('ΣF = 0 · ÉQUILIBRE', '#4ade80');
    lblStatus.sprite.scale.set(2.3, 0.4, 1);
    lblStatus.sprite.position.set(0, 2.35, 0);
    scene.add(lblF1.sprite, lblF2.sprite, lblF3.sprite, lblStatus.sprite);

    const originVec = new THREE.Vector3(0, planeY + 0.12, 0);
    const dir1 = new THREE.Vector3();
    const dir2 = new THREE.Vector3();
    const dir3 = new THREE.Vector3();

    return {
      scene,
      cameraPos: [0, 4.9, 5.4] as [number, number, number],
      targetPos: [0, 0.85, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const f1 = params.f1 ?? 5;
        const f2 = params.f2 ?? 5;
        const angle12 = params.angle12 ?? 120;
        const rad12 = (angle12 * Math.PI) / 180;

        // Place F1 at angle 0 (along +X), F2 at angle12 in XZ plane (-Z is sin)
        const a1 = 0;
        const a2 = rad12;
        const rx = f1 * Math.cos(a1) + f2 * Math.cos(a2);
        const rz = f1 * Math.sin(a1) + f2 * Math.sin(a2);
        const f3 = Math.hypot(rx, rz);
        const a3 = Math.atan2(-rz, -rx);

        // Micro-settle vibration when playing
        const jitter = playing ? Math.sin(elapsed * 4.5) * 0.008 : 0;
        centerGroup.position.set(jitter, planeY, jitter * 0.6);

        // Rotate dynamometers around Y (Three.js rotation.y = theta maps +X to (cos theta, 0, -sin theta))
        dyn1.group.rotation.y = a1;
        dyn2.group.rotation.y = a2;
        dyn3.group.rotation.y = a3;

        dyn1.setReadingRatio(f1 / 12, 0.22, rimR);
        dyn2.setReadingRatio(f2 / 12, 0.22, rimR);
        dyn3.setReadingRatio(Math.min(1, f3 / 15), 0.22, rimR);

        // Force vectors
        const scaleLen = 0.16;
        dir1.set(Math.cos(a1), 0, -Math.sin(a1));
        dir2.set(Math.cos(a2), 0, -Math.sin(a2));
        dir3.set(Math.cos(a3), 0, -Math.sin(a3));

        const len1 = Math.max(0.45, Math.min(2.05, f1 * scaleLen));
        const len2 = Math.max(0.45, Math.min(2.05, f2 * scaleLen));
        const len3 = Math.max(0.45, Math.min(2.15, f3 * scaleLen));

        arrow1.setVector(originVec, dir1, len1);
        arrow2.setVector(originVec, dir2, len2);
        arrow3.setVector(originVec, dir3, len3);

        // Position labels near arrow tips
        lblF1.sprite.position.set(dir1.x * (len1 + 0.45), planeY + 0.48, dir1.z * (len1 + 0.45));
        lblF2.sprite.position.set(dir2.x * (len2 + 0.45), planeY + 0.48, dir2.z * (len2 + 0.45));
        lblF3.sprite.position.set(dir3.x * (len3 + 0.45), planeY + 0.48, dir3.z * (len3 + 0.45));

        lblF1.setText(`F1 = ${f1.toFixed(1)} N`, '#38bdf8');
        lblF2.setText(`F2 = ${f2.toFixed(1)} N`, '#fbbf24');
        lblF3.setText(`F3 = ${f3.toFixed(2)} N`, '#34d399');

        const inGoal = isReal && Math.abs(f1 - 6) < 0.1 && Math.abs(f2 - 8) < 0.1 && f3 >= 9.8 && f3 <= 10.2;
        lblStatus.setText(
          inGoal ? `OBJECTIF OK · F3 = ${f3.toFixed(2)} N` : `ΣF = 0 · α = ${angle12}° · F3 = ${f3.toFixed(2)} N`,
          inGoal ? '#4ade80' : '#38bdf8'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. ACTIVE DIPOLE & POUILLET'S LAW — Generator + Rheostat + A & V meters
  // ==========================================================================
  if (labId === 'active-dipole-pouillet') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.4, 4.8);
    scene.add(table);

    const benchY = 0.16;

    // 1. DC Laboratory Generator on left
    const gen = createRealisticGenerator([-2.8, benchY, 0.25]);
    scene.add(gen.group);

    // 2. Digital Voltmeter (across generator) & Ammeter (in series)
    const voltmeter = createMultimeter([-2.8, benchY, -1.35], 'VOLTMÈTRE (U)');
    const ammeter = createMultimeter([0.1, benchY, -1.35], 'AMPÈREMÈTRE (I)');
    scene.add(voltmeter.group, ammeter.group);

    // 3. Variable Sliding Rheostat on right
    const rheoGroup = new THREE.Group();
    rheoGroup.position.set(2.35, benchY, 0.25);

    const rheoBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 0.16, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.25 })
    );
    rheoBase.position.y = 0.08;
    rheoBase.castShadow = true;
    rheoBase.receiveShadow = true;
    rheoGroup.add(rheoBase);

    // End support brackets
    const bracketMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.72, roughness: 0.3 });
    [-1.05, 1.05].forEach((bx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.9, 0.56), bracketMat);
      leg.position.set(bx, 0.55, 0);
      leg.castShadow = true;
      rheoGroup.add(leg);
    });

    // Wound-wire ceramic coil drum
    const coilTex = createRheostatCoilTexture();
    textures.push(coilTex);
    const coilDrum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 1.98, 24),
      new THREE.MeshStandardMaterial({ map: coilTex, roughness: 0.45, metalness: 0.55 })
    );
    coilDrum.rotation.z = Math.PI / 2;
    coilDrum.position.y = 0.58;
    coilDrum.castShadow = true;
    rheoGroup.add(coilDrum);

    // Top chrome slide rail
    const slideRail = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.038, 2.2, 14),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.16 })
    );
    slideRail.rotation.z = Math.PI / 2;
    slideRail.position.y = 0.96;
    rheoGroup.add(slideRail);

    // Sliding wiper carriage (moves along X with rLoad)
    const wiperGroup = new THREE.Group();
    wiperGroup.position.set(0, 0.96, 0);
    const wiperKnob = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.22, 0.34),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.25 })
    );
    wiperKnob.position.y = 0.08;
    wiperKnob.castShadow = true;
    const wiperContact = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.22, 0.12),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.2 })
    );
    wiperContact.position.y = -0.14;
    wiperGroup.add(wiperKnob, wiperContact);
    rheoGroup.add(wiperGroup);

    // Terminal posts on rheostat
    const termMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.8, roughness: 0.25 });
    const termL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 12), termMat);
    termL.position.set(-1.12, 0.25, 0.3);
    const termR = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 12), termMat);
    termR.position.set(1.12, 0.25, 0.3);
    rheoGroup.add(termL, termR);
    scene.add(rheoGroup);

    // 4. Insulated laboratory wires
    const wirePosToAmm = createWire(
      [
        gen.posTerminal,
        [-2.0, 0.32, 0.85],
        [-1.0, 0.26, -0.5],
        [-0.25, 0.42, -1.15],
      ],
      0xef4444
    );
    const wireAmmToRheo = createWire(
      [
        [0.45, 0.42, -1.15],
        [1.1, 0.28, -0.5],
        [1.23, 0.42, 0.55],
      ],
      0xf59e0b
    );
    const wireRheoToNeg = createWire(
      [
        [3.47, 0.42, 0.55],
        [3.45, 0.26, 1.38],
        [0.2, 0.24, 1.48],
        [-2.45, 0.28, 1.25],
        gen.negTerminal,
      ],
      0x1e293b
    );
    const wireVoltPos = createWire(
      [
        gen.posTerminal,
        [-3.45, 0.34, 0.55],
        [-3.15, 0.42, -1.15],
      ],
      0x38bdf8,
      0.024
    );
    const wireVoltNeg = createWire(
      [
        gen.negTerminal,
        [-2.1, 0.34, -0.3],
        [-2.45, 0.42, -1.15],
      ],
      0x64748b,
      0.024
    );
    scene.add(wirePosToAmm, wireAmmToRheo, wireRheoToNeg, wireVoltPos, wireVoltNeg);

    // Animated current arrows along main loop
    const currentLoopCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(...gen.posTerminal),
        new THREE.Vector3(-1.0, 0.28, -0.45),
        new THREE.Vector3(0.45, 0.42, -1.1),
        new THREE.Vector3(1.23, 0.42, 0.55),
        new THREE.Vector3(3.47, 0.42, 0.55),
        new THREE.Vector3(0.2, 0.26, 1.48),
        new THREE.Vector3(...gen.negTerminal),
      ],
      false
    );
    const currentArrows = createCurrentArrows(currentLoopCurve, 10);
    scene.add(currentArrows.group);
    let currentPhase = 0;

    // Crisp dynamic labels
    const lblGen = createDynamicLabel('E = 9.0 V · r = 2.0 Ω', '#38bdf8');
    lblGen.sprite.scale.set(2.05, 0.38, 1);
    lblGen.sprite.position.set(-2.8, 1.78, 0.25);

    const lblRheo = createDynamicLabel('Rhéostat R = 10 Ω', '#fbbf24');
    lblRheo.sprite.scale.set(1.9, 0.38, 1);
    lblRheo.sprite.position.set(2.35, 1.78, 0.25);

    const lblPower = createDynamicLabel('η = 83.3% · Pu = 5.63 W', '#34d399');
    lblPower.sprite.scale.set(2.35, 0.4, 1);
    lblPower.sprite.position.set(0.0, 2.35, -0.2);

    scene.add(lblGen.sprite, lblRheo.sprite, lblPower.sprite);

    return {
      scene,
      cameraPos: [0.1, 3.6, 6.4] as [number, number, number],
      targetPos: [0.0, 0.85, -0.15] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const E = params.emf ?? 9;
        const r = Math.max(0.5, params.rInt ?? 2);
        const R = Math.max(2, params.rLoad ?? 10);

        const I = E / (R + r);
        const U = E - r * I;
        const eff = (U / E) * 100;
        const Pu = U * I;

        gen.setVoltage(E, 'V');
        ammeter.setReading(`${I.toFixed(3)} A`, '#fbbf24');
        voltmeter.setReading(`${U.toFixed(2)} V`, '#38bdf8');

        // Move rheostat wiper smoothly across coil (-0.85 to +0.85)
        const rNorm = Math.max(0, Math.min(1, (R - 2) / 48));
        wiperGroup.position.x = -0.85 + rNorm * 1.7;

        // Animate current arrows
        if (playing) {
          currentPhase = (currentPhase + dt * Math.min(1.6, 0.18 + I * 0.28)) % 1;
        }
        currentArrows.update(currentPhase, I > 0.01);

        const inGoal = isReal && Math.abs(E - 12) < 0.1 && Math.abs(r - 4) < 0.1 && Pu >= 8.9 && Math.abs(R - 4) <= 0.5;
        lblGen.setText(`E = ${E.toFixed(1)} V · r = ${r.toFixed(1)} Ω`, '#38bdf8');
        lblRheo.setText(`R = ${R.toFixed(0)} Ω · I = ${I.toFixed(2)} A`, '#fbbf24');
        lblPower.setText(
          inGoal ? `PUISSANCE MAX OK · Pu = ${Pu.toFixed(2)} W` : `η = ${eff.toFixed(1)}% · Pu = ${Pu.toFixed(2)} W`,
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
  // 3. VSEPR MOLECULAR GEOMETRY — Gleaming 3D molecules + orbital lone-pair lobes
  // ==========================================================================
  if (labId === 'vsepr-molecular-geometry') {
    const scene = createBaseLabScene();

    // Sleek circular scientific display pedestal
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 2.0, 0.24, 48),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.3 })
    );
    pedestal.position.y = 0.12;
    pedestal.receiveShadow = true;
    pedestal.castShadow = true;
    scene.add(pedestal);

    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.72, 0.032, 12, 64),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.85,
      })
    );
    haloRing.rotation.x = Math.PI / 2;
    haloRing.position.y = 0.25;
    scene.add(haloRing);

    const molRoot = new THREE.Group();
    molRoot.position.set(0, 1.85, 0);
    scene.add(molRoot);

    // Reusable CPK materials
    const matO = new THREE.MeshPhysicalMaterial({ color: 0xef4444, roughness: 0.18, metalness: 0.1, clearcoat: 0.9 });
    const matC = new THREE.MeshPhysicalMaterial({ color: 0x334155, roughness: 0.22, metalness: 0.25, clearcoat: 0.8 });
    const matN = new THREE.MeshPhysicalMaterial({ color: 0x3b82f6, roughness: 0.18, metalness: 0.12, clearcoat: 0.9 });
    const matH = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.2, metalness: 0.08, clearcoat: 0.85 });
    const matBond = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.65, roughness: 0.25 });
    const matLobe = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      emissive: 0xd97706,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.32,
      roughness: 0.12,
      transmission: 0.35,
      depthWrite: false,
    });
    const matElectron = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfacc15,
      emissiveIntensity: 1.1,
    });

    const addAtom = (parent: THREE.Group, pos: THREE.Vector3, radius: number, mat: THREE.Material) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 32), mat);
      m.position.copy(pos);
      m.castShadow = true;
      parent.add(m);
    };

    const addBond = (parent: THREE.Group, a: THREE.Vector3, b: THREE.Vector3, doubleBond = false) => {
      const dir = new THREE.Vector3().subVectors(b, a);
      const len = dir.length();
      if (!doubleBond) {
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 1, 14), matBond);
        cyl.castShadow = true;
        setBeamBetween(cyl, a, b);
        parent.add(cyl);
      } else {
        const perp = new THREE.Vector3(0, 1, 0);
        if (Math.abs(dir.clone().normalize().dot(perp)) > 0.9) perp.set(0, 0, 1);
        perp.crossVectors(dir, perp).normalize().multiplyScalar(0.095);
        [-1, 1].forEach((sgn) => {
          const offset = perp.clone().multiplyScalar(sgn);
          const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 1, 12), matBond);
          cyl.castShadow = true;
          setBeamBetween(cyl, a.clone().add(offset), b.clone().add(offset));
          parent.add(cyl);
        });
      }
      return len;
    };

    const addLonePairLobe = (parent: THREE.Group, dirVec: THREE.Vector3) => {
      const lobeGroup = new THREE.Group();
      const d = dirVec.clone().normalize();
      lobeGroup.quaternion.setFromUnitVectors(UP_VEC, d);

      const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 24), matLobe);
      lobe.scale.set(0.75, 1.48, 0.75);
      lobe.position.y = 0.85;

      // Pair of glowing electrons inside the orbital lobe
      const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), matElectron);
      e1.position.set(-0.12, 1.02, 0);
      const e2 = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), matElectron);
      e2.position.set(0.12, 1.02, 0);

      lobeGroup.add(lobe, e1, e2);
      parent.add(lobeGroup);
    };

    const origin0 = new THREE.Vector3(0, 0, 0);

    // Build all 4 molecules + separate lone-pair groups
    const molGroups: THREE.Group[] = [];
    const lonePairGroups: THREE.Group[] = [];

    // 0: H2O (AX2E2, 104.5°)
    {
      const g = new THREE.Group();
      const lp = new THREE.Group();
      addAtom(g, origin0, 0.48, matO);
      const halfRad = ((104.5 / 2) * Math.PI) / 180;
      const bondLen = 1.35;
      const h1 = new THREE.Vector3(Math.sin(halfRad) * bondLen, -Math.cos(halfRad) * bondLen, 0);
      const h2 = new THREE.Vector3(-Math.sin(halfRad) * bondLen, -Math.cos(halfRad) * bondLen, 0);
      addAtom(g, h1, 0.3, matH);
      addAtom(g, h2, 0.3, matH);
      addBond(g, origin0, h1);
      addBond(g, origin0, h2);

      // 2 lone pair lobes pointing upward & out in YZ plane
      const lpHalf = ((109.5 / 2) * Math.PI) / 180;
      addLonePairLobe(lp, new THREE.Vector3(0, Math.cos(lpHalf), Math.sin(lpHalf)));
      addLonePairLobe(lp, new THREE.Vector3(0, Math.cos(lpHalf), -Math.sin(lpHalf)));
      g.add(lp);
      molRoot.add(g);
      molGroups.push(g);
      lonePairGroups.push(lp);
    }

    // 1: CH4 (AX4, 109.5° regular tetrahedron)
    {
      const g = new THREE.Group();
      const lp = new THREE.Group();
      addAtom(g, origin0, 0.46, matC);
      const bondLen = 1.45;
      const dirs = [
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(Math.sqrt(8 / 9), -1 / 3, 0),
        new THREE.Vector3(-Math.sqrt(2 / 9), -1 / 3, Math.sqrt(2 / 3)),
        new THREE.Vector3(-Math.sqrt(2 / 9), -1 / 3, -Math.sqrt(2 / 3)),
      ];
      dirs.forEach((d) => {
        const p = d.clone().normalize().multiplyScalar(bondLen);
        addAtom(g, p, 0.3, matH);
        addBond(g, origin0, p);
      });
      g.add(lp);
      molRoot.add(g);
      molGroups.push(g);
      lonePairGroups.push(lp);
    }

    // 2: NH3 (AX3E1, 107° trigonal pyramidal)
    {
      const g = new THREE.Group();
      const lp = new THREE.Group();
      addAtom(g, origin0, 0.47, matN);
      const bondLen = 1.38;
      // Cone angle from -Y axis so H-N-H = 107°: sin(theta) = sin(53.5°) / sin(60°)
      const sinTheta = Math.sin((53.5 * Math.PI) / 180) / Math.sin(Math.PI / 3);
      const cosTheta = Math.sqrt(Math.max(0.01, 1 - sinTheta * sinTheta));
      for (let k = 0; k < 3; k++) {
        const phi = (k * 2 * Math.PI) / 3;
        const p = new THREE.Vector3(
          Math.cos(phi) * sinTheta * bondLen,
          -cosTheta * bondLen,
          Math.sin(phi) * sinTheta * bondLen
        );
        addAtom(g, p, 0.3, matH);
        addBond(g, origin0, p);
      }
      addLonePairLobe(lp, new THREE.Vector3(0, 1, 0));
      g.add(lp);
      molRoot.add(g);
      molGroups.push(g);
      lonePairGroups.push(lp);
    }

    // 3: CO2 (AX2, 180° linear with double bonds)
    {
      const g = new THREE.Group();
      const lp = new THREE.Group();
      addAtom(g, origin0, 0.46, matC);
      const o1 = new THREE.Vector3(-1.55, 0, 0);
      const o2 = new THREE.Vector3(1.55, 0, 0);
      addAtom(g, o1, 0.44, matO);
      addAtom(g, o2, 0.44, matO);
      addBond(g, origin0, o1, true);
      addBond(g, origin0, o2, true);
      g.add(lp);
      molRoot.add(g);
      molGroups.push(g);
      lonePairGroups.push(lp);
    }

    const META = [
      { label: 'H2O · AX2E2 · Coudée', angle: 'Angle H-O-H = 104.5° (Polaire)', color: '#38bdf8' },
      { label: 'CH4 · AX4 · Tétraédrique', angle: 'Angle H-C-H = 109.5° (Apolaire)', color: '#34d399' },
      { label: 'NH3 · AX3E1 · Pyramidale', angle: 'Angle H-N-H = 107.0° (Polaire)', color: '#a855f7' },
      { label: 'CO2 · AX2 · Linéaire', angle: 'Angle O=C=O = 180.0° (Apolaire)', color: '#f59e0b' },
    ];

    const lblTitle = createDynamicLabel('H2O · AX2E2 · Coudée', '#38bdf8');
    lblTitle.sprite.scale.set(2.35, 0.4, 1);
    lblTitle.sprite.position.set(0, 3.62, 0);

    const lblAngle = createDynamicLabel('Angle H-O-H = 104.5°', '#fbbf24');
    lblAngle.sprite.scale.set(2.45, 0.38, 1);
    lblAngle.sprite.position.set(0, 0.48, 0);

    scene.add(lblTitle.sprite, lblAngle.sprite);

    let spinY = 0.4;

    return {
      scene,
      cameraPos: [0, 2.6, 6.5] as [number, number, number],
      targetPos: [0, 2.0, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const idx = Math.max(0, Math.min(3, Math.round(params.molecule ?? 0)));
        const showLP = Math.round(params.showLonePairs ?? 1) === 1;

        molGroups.forEach((g, i) => {
          g.visible = i === idx;
        });
        lonePairGroups.forEach((lp, i) => {
          lp.visible = i === idx && showLP;
        });

        if (playing) {
          spinY += dt * 0.55;
        }
        molRoot.rotation.y = spinY;
        molRoot.position.y = 1.85 + Math.sin(elapsed * 1.8) * 0.06;

        const m = META[idx] ?? META[0];
        const inGoal = isReal && idx === 0 && showLP;
        lblTitle.setText(inGoal ? 'OBJECTIF OK · H2O (AX2E2)' : m.label, inGoal ? '#4ade80' : m.color);
        lblAngle.setText(m.angle, '#fbbf24');
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. CONDUCTIMETRY OF IONIC SOLUTIONS — Beaker + Pt cell + Conductimeter
  // ==========================================================================
  if (labId === 'conductimetry-solution') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.0, 4.8);
    scene.add(table);

    const benchY = 0.16;
    const beakerX = -1.25;

    // Retort stand & clamp behind beaker
    const standBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.08, 1.0),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.35 })
    );
    standBase.position.set(beakerX - 0.55, benchY + 0.04, -0.75);
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    const standRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 3.1, 14),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
    );
    standRod.position.set(beakerX - 0.95, benchY + 1.58, -0.75);
    standRod.castShadow = true;
    const clampArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 1.25, 12),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.25 })
    );
    clampArm.rotation.z = Math.PI / 2;
    clampArm.position.set(beakerX - 0.35, benchY + 2.45, -0.35);
    scene.add(standBase, standRod, clampArm);

    // Borosilicate glass beaker
    const beakerR = 0.95;
    const beakerH = 1.95;
    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.26);
    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR, beakerR * 0.96, beakerH, 36, 1, true),
      glassMat
    );
    beakerWall.position.set(beakerX, benchY + beakerH / 2 + 0.02, 0);
    const beakerBase = new THREE.Mesh(new THREE.CylinderGeometry(beakerR * 0.96, beakerR * 0.96, 0.06, 36), glassMat);
    beakerBase.position.set(beakerX, benchY + 0.04, 0);
    const beakerRim = new THREE.Mesh(new THREE.TorusGeometry(beakerR, 0.024, 12, 42), glassMat);
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(beakerX, benchY + beakerH + 0.02, 0);
    scene.add(beakerWall, beakerBase, beakerRim);

    // Liquid inside beaker
    const liquidH = 1.42;
    const liquidMat = createLiquidMaterial(0x38bdf8, 0.38, 0.06);
    const liquidMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR * 0.92, beakerR * 0.9, liquidH, 36),
      liquidMat
    );
    liquidMesh.position.set(beakerX, benchY + 0.08 + liquidH / 2, 0);
    scene.add(liquidMesh);

    // Platinum parallel-plate conductivity cell immersed in liquid
    const cellGroup = new THREE.Group();
    cellGroup.position.set(beakerX, benchY + 1.55, 0);

    const probeBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 1.35, 18),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.3 })
    );
    probeBody.position.y = 0.72;
    probeBody.castShadow = true;
    cellGroup.add(probeBody);

    const ptMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.12 });
    const plateL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.62, 0.42), ptMat);
    const plateR = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.62, 0.42), ptMat);
    plateL.position.set(-0.22, -0.58, 0);
    plateR.position.set(0.22, -0.58, 0);
    plateL.castShadow = true;
    plateR.castShadow = true;

    const leadL = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.65, 8), ptMat);
    leadL.position.set(-0.22, -0.02, 0);
    const leadR = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.65, 8), ptMat);
    leadR.position.set(0.22, -0.02, 0);
    cellGroup.add(plateL, plateR, leadL, leadR);
    scene.add(cellGroup);

    // Animated drifting ions inside the solution
    const ionCount = 24;
    const cationMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.6 });
    const anionMat = new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.6 });
    const ions: { mesh: THREE.Mesh; baseAngle: number; radius: number; yOff: number; sign: number }[] = [];
    for (let i = 0; i < ionCount; i++) {
      const sign = i % 2 === 0 ? 1 : -1;
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), sign > 0 ? cationMat : anionMat);
      const baseAngle = (i / ionCount) * Math.PI * 2;
      const radius = 0.25 + ((i * 37) % 10) * 0.052;
      const yOff = 0.25 + ((i * 23) % 10) * 0.11;
      scene.add(mesh);
      ions.push({ mesh, baseAngle, radius, yOff, sign });
    }

    // Digital Conductimeter on right
    const meter = createMultimeter([2.15, benchY, 0.15], 'CONDUCTIMÈTRE');
    scene.add(meter.group);

    // Coaxial leads from cell top to conductimeter
    const cable1 = createWire(
      [
        [beakerX - 0.05, benchY + 2.9, 0],
        [0.45, benchY + 2.4, -0.25],
        [1.82, benchY + 0.35, 0.38],
      ],
      0xef4444,
      0.026
    );
    const cable2 = createWire(
      [
        [beakerX + 0.05, benchY + 2.9, 0],
        [0.55, benchY + 2.25, 0.2],
        [2.48, benchY + 0.35, 0.38],
      ],
      0x1e293b,
      0.026
    );
    scene.add(cable1, cable2);

    // Crisp dynamic labels
    const lblSol = createDynamicLabel('NaCl · C = 10 mmol/L', '#38bdf8');
    lblSol.sprite.scale.set(2.1, 0.38, 1);
    lblSol.sprite.position.set(beakerX, benchY + 3.45, 0);

    const lblSigma = createDynamicLabel('σ = 126.4 mS/m · G = 1.26 mS', '#34d399');
    lblSigma.sprite.scale.set(2.45, 0.4, 1);
    lblSigma.sprite.position.set(2.15, benchY + 1.95, 0.15);

    scene.add(lblSol.sprite, lblSigma.sprite);

    const EL_META = [
      { name: 'NaCl', lam: 12.64, liqColor: 0x38bdf8, catColor: 0x38bdf8, anColor: 0x34d399 },
      { name: 'HCl', lam: 42.63, liqColor: 0xf43f5e, catColor: 0xf43f5e, anColor: 0x34d399 },
      { name: 'NaOH', lam: 24.91, liqColor: 0xa855f7, catColor: 0x38bdf8, anColor: 0xc084fc },
    ];

    return {
      scene,
      cameraPos: [0.3, 3.3, 6.8] as [number, number, number],
      targetPos: [0.3, 1.5, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const C = Math.max(1, params.conc ?? 10);
        const elIdx = Math.max(0, Math.min(2, Math.round(params.electrolyte ?? 0)));
        const k = Math.max(0.5, params.cellK ?? 1.0);
        const meta = EL_META[elIdx] ?? EL_META[0];

        const sigma = meta.lam * C; // mS/m
        const G = sigma * k * 0.01; // mS

        // Update cell plate visual geometry from k = S/L
        const plateScale = 0.72 + (k / 2.0) * 0.52;
        plateL.scale.set(1, plateScale, plateScale);
        plateR.scale.set(1, plateScale, plateScale);
        const sep = 0.28 - (k - 0.5) * 0.06;
        plateL.position.x = -sep;
        plateR.position.x = sep;
        leadL.position.x = -sep;
        leadR.position.x = sep;

        // Solution tint & ion visibility proportional to concentration
        liquidMat.color.setHex(meta.liqColor);
        liquidMat.opacity = 0.22 + (C / 20) * 0.28;
        cationMat.color.setHex(meta.catColor);
        cationMat.emissive.setHex(meta.catColor);
        anionMat.color.setHex(meta.anColor);
        anionMat.emissive.setHex(meta.anColor);

        const visibleIons = Math.max(4, Math.round((C / 20) * ionCount));
        const speed = playing ? 0.65 + (meta.lam / 45) * 1.1 : 0;
        ions.forEach((ion, i) => {
          ion.mesh.visible = i < visibleIons;
          if (!ion.mesh.visible) return;
          const oscX = Math.sin(elapsed * speed * 2.2 + ion.baseAngle) * 0.14 * ion.sign;
          const x = beakerX + Math.cos(ion.baseAngle + elapsed * 0.35 * ion.sign) * ion.radius + oscX;
          const z = Math.sin(ion.baseAngle + elapsed * 0.35 * ion.sign) * ion.radius;
          const y = benchY + 0.14 + ion.yOff + Math.sin(elapsed * 1.5 + i) * 0.04;
          ion.mesh.position.set(x, y, z);
        });

        meter.setReading(`${G.toFixed(2)} mS`, '#34d399');

        const inGoal = isReal && elIdx === 0 && Math.abs(k - 1.0) < 0.05 && G >= 1.8 && G <= 2.0;
        lblSol.setText(`${meta.name} · C = ${C} mmol/L · k = ${k.toFixed(1)} cm`, '#38bdf8');
        lblSigma.setText(
          inGoal ? `DOSAGE OK · G = ${G.toFixed(3)} mS` : `σ = ${sigma.toFixed(1)} mS/m · G = ${G.toFixed(2)} mS`,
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
  // 5. REDOX REACTIONS — Beaker + metal strip gaining deposit + color shift
  // ==========================================================================
  const scene = createBaseLabScene();
  const table = createLabTable(8.8, 4.6);
  scene.add(table);

  const benchY = 0.16;

  // Borosilicate glass beaker centered on bench
  const beakerR = 1.15;
  const beakerH = 2.25;
  const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.26);
  const beakerWall = new THREE.Mesh(
    new THREE.CylinderGeometry(beakerR, beakerR * 0.96, beakerH, 40, 1, true),
    glassMat
  );
  beakerWall.position.set(0, benchY + beakerH / 2 + 0.02, 0);
  const beakerBase = new THREE.Mesh(new THREE.CylinderGeometry(beakerR * 0.96, beakerR * 0.96, 0.07, 40), glassMat);
  beakerBase.position.set(0, benchY + 0.04, 0);
  const beakerRim = new THREE.Mesh(new THREE.TorusGeometry(beakerR, 0.028, 12, 48), glassMat);
  beakerRim.rotation.x = Math.PI / 2;
  beakerRim.position.set(0, benchY + beakerH + 0.02, 0);
  scene.add(beakerWall, beakerBase, beakerRim);

  // Electrolyte solution whose color shifts smoothly with advancement
  const liquidH = 1.65;
  const liquidMat = createLiquidMaterial(0x0284c7, 0.56, 0.06);
  const liquidMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(beakerR * 0.92, beakerR * 0.9, liquidH, 40),
    liquidMat
  );
  liquidMesh.position.set(0, benchY + 0.08 + liquidH / 2, 0);
  scene.add(liquidMesh);

  // Wooden/acrylic support bar resting across beaker rim
  const supportBar = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.09, 0.24),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.5, metalness: 0.25 })
  );
  supportBar.position.set(0, benchY + beakerH + 0.06, 0);
  supportBar.castShadow = true;
  scene.add(supportBar);

  // Immersed metal strip (Zn or Cu)
  const stripMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.28 });
  const metalStrip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.05, 0.06), stripMat);
  metalStrip.position.set(0, benchY + 1.28, 0);
  metalStrip.castShadow = true;
  scene.add(metalStrip);

  // Growing metallic deposit layer + crystalline grains on the submerged portion of the strip
  const depositGroup = new THREE.Group();
  depositGroup.position.set(0, benchY + 0.85, 0);
  const depositMat = new THREE.MeshStandardMaterial({
    color: 0xc2410c,
    metalness: 0.78,
    roughness: 0.35,
  });
  const depositCoat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.22, 0.09), depositMat);
  depositCoat.castShadow = true;
  depositGroup.add(depositCoat);

  const grains: THREE.Mesh[] = [];
  for (let i = 0; i < 28; i++) {
    const gMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.055 + (i % 3) * 0.018, 0), depositMat);
    const side = i % 2 === 0 ? 1 : -1;
    const gx = ((i * 19) % 10 - 4.5) * 0.052;
    const gy = ((i * 29) % 12 - 5.5) * 0.095;
    const gz = side * (0.048 + (i % 4) * 0.01);
    gMesh.position.set(gx, gy, gz);
    gMesh.castShadow = true;
    depositGroup.add(gMesh);
    grains.push(gMesh);
  }
  scene.add(depositGroup);

  // Floating solution ions
  const ionSpheres: { mesh: THREE.Mesh; angle: number; r: number; y: number }[] = [];
  const ionMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.55 });
  for (let i = 0; i < 16; i++) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), ionMat);
    scene.add(mesh);
    ionSpheres.push({
      mesh,
      angle: (i / 16) * Math.PI * 2,
      r: 0.45 + (i % 4) * 0.14,
      y: benchY + 0.3 + (i % 6) * 0.22,
    });
  }

  // Dynamic labels
  const lblEq = createDynamicLabel('Zn(s) + Cu2+ → Zn2+ + Cu(s)', '#38bdf8');
  lblEq.sprite.scale.set(2.55, 0.4, 1);
  lblEq.sprite.position.set(0, benchY + 3.05, 0);

  const lblDeposit = createDynamicLabel('Dépôt Cu : 0.91 g · t = 10 min', '#fbbf24');
  lblDeposit.sprite.scale.set(2.4, 0.38, 1);
  lblDeposit.sprite.position.set(2.45, benchY + 1.55, 0);

  scene.add(lblEq.sprite, lblDeposit.sprite);

  const blueColor = new THREE.Color(0x0284c7);
  const clearColor = new THREE.Color(0xdbeafe);
  const tmpColor = new THREE.Color();

  return {
    scene,
    cameraPos: [0.4, 2.75, 5.2] as [number, number, number],
    targetPos: [0.3, 1.35, 0] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const cIdx = Math.max(0, Math.min(1, Math.round(params.couple ?? 0)));
      const C0 = Math.max(0.05, params.conc0 ?? 0.2);
      const tMin = Math.max(0, params.timeMin ?? 10);

      const n0 = C0 * 0.1;
      const xMax = cIdx === 0 ? n0 : n0 / 2;
      const frac = 1 - Math.exp(-tMin / 8.0);
      const x = xMax * frac;
      const mDeposit = cIdx === 0 ? x * 63.5 : 2 * x * 107.9;

      // Strip & deposit PBR materials
      if (cIdx === 0) {
        // Zn strip + reddish copper deposit; solution shifts blue -> clear
        stripMat.color.setHex(0x94a3b8);
        depositMat.color.setHex(0xc2410c);
        depositMat.metalness = 0.72;
        depositMat.roughness = 0.38;

        const blueIntensity = Math.min(1, (C0 / 0.35) * (1 - frac));
        tmpColor.copy(clearColor).lerp(blueColor, blueIntensity);
        liquidMat.color.copy(tmpColor);
        liquidMat.opacity = 0.22 + blueIntensity * 0.44;
      } else {
        // Cu strip + glittering silver deposit; solution shifts clear -> blue
        stripMat.color.setHex(0xd97706);
        depositMat.color.setHex(0xf1f5f9);
        depositMat.metalness = 0.96;
        depositMat.roughness = 0.12;

        const blueIntensity = Math.min(1, (C0 / 0.45) * frac);
        tmpColor.copy(clearColor).lerp(blueColor, blueIntensity);
        liquidMat.color.copy(tmpColor);
        liquidMat.opacity = 0.22 + blueIntensity * 0.46;
      }

      // Scale deposit coat and reveal crystal grains progressively
      const growFactor = Math.min(1, frac * (0.65 + C0 * 0.9));
      depositGroup.visible = tMin > 0;
      depositCoat.scale.set(1 + growFactor * 0.16, 1, 0.4 + growFactor * 1.35);
      const visibleGrains = Math.round(growFactor * grains.length);
      grains.forEach((gr, idx) => {
        gr.visible = idx < visibleGrains;
        gr.scale.setScalar(0.55 + growFactor * 0.85);
      });

      // Animate solution ions
      ionMat.color.copy(tmpColor);
      ionMat.emissive.copy(tmpColor);
      const speed = playing ? 0.55 : 0;
      ionSpheres.forEach((ion, idx) => {
        const a = ion.angle + elapsed * speed * (idx % 2 === 0 ? 1 : -1);
        ion.mesh.position.set(
          Math.cos(a) * ion.r,
          ion.y + Math.sin(elapsed * 1.4 + idx) * 0.05,
          Math.sin(a) * ion.r
        );
      });

      const inGoal = isReal && cIdx === 0 && Math.abs(C0 - 0.3) < 0.01 && mDeposit >= 1.5;
      lblEq.setText(
        cIdx === 0 ? 'Zn(s) + Cu2+ → Zn2+ + Cu(s)' : 'Cu(s) + 2 Ag+ → Cu2+ + 2 Ag(s)',
        cIdx === 0 ? '#38bdf8' : '#e2e8f0'
      );
      lblDeposit.setText(
        inGoal
          ? `RÉCUPÉRATION OK · m(Cu) = ${mDeposit.toFixed(2)} g`
          : `Dépôt ${cIdx === 0 ? 'Cu' : 'Ag'} : ${mDeposit.toFixed(2)} g · t = ${tMin} min`,
        inGoal ? '#4ade80' : '#fbbf24'
      );
    },
    dispose: () => {
      textures.forEach((t) => t.dispose());
      disposeScene(scene);
    },
  };
}
