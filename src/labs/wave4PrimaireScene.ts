import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createDynamicLabel,
  createFlameShaderMaterial,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createWire,
  disposeScene,
} from './sceneHelpers';

// ============================================================================
// SHARED PROCEDURAL TEXTURES & HELPERS
// ============================================================================

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  grad.addColorStop(0, 'rgba(2, 6, 23, 0.56)');
  grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.22)');
  grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createContactShadow(
  tex: THREE.CanvasTexture,
  w: number,
  d: number,
  x: number,
  y: number,
  z: number,
  opacity = 0.85
): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity,
      depthWrite: false,
    })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  return mesh;
}

function createWoodTexture(baseHex = '#8d5327', grainHex = '#5f3213'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 60; i++) {
    const y = (i / 60) * 256;
    ctx.strokeStyle = i % 4 === 0 ? grainHex : 'rgba(255, 235, 200, 0.08)';
    ctx.lineWidth = i % 6 === 0 ? 2.2 : 1.0;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      ctx.lineTo(x, y + Math.sin(x * 0.02 + i * 0.5) * 3.0);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createBench(
  width: number,
  depth: number,
  isReal: boolean,
  textures: THREE.Texture[]
): THREE.Group {
  const group = new THREE.Group();
  group.add(createLabTable(width, depth));
  if (isReal) {
    const woodTex = createWoodTexture('#7c4a26', '#542e14');
    textures.push(woodTex);
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.08, 0.018, depth - 0.08),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.68, metalness: 0.05 })
    );
    slab.position.y = 0.162;
    slab.receiveShadow = true;
    group.add(slab);
  }
  return group;
}

function createOneeFaceplateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 496, 496);

  // Header band
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(24, 24, 464, 72);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 34px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ONEE · COMPTEUR kWh', 256, 60);

  // Technical spec markings
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 22px Inter, monospace';
  ctx.fillText('220 V ~ 50 Hz · 10(30) A', 256, 132);
  ctx.font = '18px Inter, monospace';
  ctx.fillStyle = '#475569';
  ctx.fillText('C = 2,5 Wh/tr · CLASSE 2', 256, 448);
  ctx.fillText('MAROC — RÉSEAU DOMESTIQUE', 256, 478);

  // Window cutout dark recess visual
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(58, 168, 396, 195);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 4;
  ctx.strokeRect(58, 168, 396, 195);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createDiskTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(0, 0, 256, 256);

  // Radial brushed sheen
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, '#f8fafc');
  grad.addColorStop(0.7, '#94a3b8');
  grad.addColorStop(1, '#e2e8f0');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(128, 128, 126, 0, Math.PI * 2);
  ctx.fill();

  // High-contrast red index stripe so spinning speed is crystal clear
  ctx.fillStyle = '#ef4444';
  ctx.fillRect(118, 0, 20, 128);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(124, 128, 8, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function computeFinTemp(xM: number, L: number, k: number, tSource: number, tAmb = 20): number {
  const m = Math.sqrt((4 * 12) / (k * 0.012));
  const mL = m * L;
  const ratio = mL > 20 ? Math.exp(-m * xM) : Math.cosh(m * (L - xM)) / Math.cosh(mL);
  return tAmb + (tSource - tAmb) * ratio;
}

// ============================================================================
// MAIN SCENE FACTORY
// ============================================================================

export function createWave4PrimaireScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];
  const shadowTex = createContactShadowTexture();
  textures.push(shadowTex);

  const disposeAll = () => {
    textures.forEach((t) => t.dispose());
    disposeScene(scene);
  };

  // --------------------------------------------------------------------------
  // 1. THERMAL-CONDUCTION — Bloc chauffant + tige + 4 plots de cire fondants
  // --------------------------------------------------------------------------
  if (labId === 'thermal-conduction') {
    const bench = createBench(9.0, 4.4, isReal, textures);
    scene.add(bench);
    const tableY = isReal ? 0.171 : 0.16;

    const rodY = tableY + 1.55;
    const rodStartX = -2.2;
    const rodLen = 4.6; // represents 40 cm

    // Heated brass furnace block on left
    const furnaceGroup = new THREE.Group();
    furnaceGroup.position.set(rodStartX - 0.55, tableY, 0);
    scene.add(furnaceGroup);

    const furnaceBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.22, 1.35),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35 })
    );
    furnaceBase.position.y = 0.11;
    furnaceBase.castShadow = true;
    furnaceBase.receiveShadow = true;
    furnaceGroup.add(furnaceBase);

    const brassBlockMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      emissive: 0xef4444,
      emissiveIntensity: 0.35,
      metalness: 0.78,
      roughness: 0.26,
    });
    const brassBlock = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.95, 0.95), brassBlockMat);
    brassBlock.position.set(0.05, 1.52, 0);
    brassBlock.castShadow = true;
    furnaceGroup.add(brassBlock);

    // Support tripod legs under brass block
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.82,
      roughness: 0.25,
    });
    [
      [-0.42, -0.38],
      [0.42, -0.38],
      [-0.42, 0.38],
      [0.42, 0.38],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 1.05, 12), steelMat);
      leg.position.set(lx, 0.65, lz);
      leg.castShadow = true;
      furnaceGroup.add(leg);
    });

    // Bunsen burner + procedural volumetric flame heating the brass block
    const burnerBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.14, 0.45, 16),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.75, roughness: 0.3 })
    );
    burnerBarrel.position.set(0.05, 0.44, 0);
    burnerBarrel.castShadow = true;
    furnaceGroup.add(burnerBarrel);

    const flameMat = createFlameShaderMaterial();
    const flameMesh = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.68, 20, 12, true), flameMat);
    flameMesh.position.set(0.05, 0.92, 0);
    furnaceGroup.add(flameMesh);

    const heatLight = new THREE.PointLight(0xff6b2b, 1.4, 5.5);
    heatLight.position.set(rodStartX - 0.3, rodY - 0.2, 0.6);
    scene.add(heatLight);

    // Right ceramic insulated end clamp
    const rightStand = new THREE.Group();
    rightStand.position.set(rodStartX + rodLen + 0.15, tableY, 0);
    const standFoot = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.14, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.5 })
    );
    standFoot.position.y = 0.07;
    standFoot.castShadow = true;
    const standPost = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 1.62, 14), steelMat);
    standPost.position.y = 0.86;
    standPost.castShadow = true;
    const ceramicJaw = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.34, 0.34),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6, metalness: 0.05 })
    );
    ceramicJaw.position.y = 1.55;
    ceramicJaw.castShadow = true;
    rightStand.add(standFoot, standPost, ceramicJaw);
    scene.add(rightStand);

    // Stainless drip tray under wax beads
    const dripTray = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.06, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.72, roughness: 0.32 })
    );
    dripTray.position.set(rodStartX + rodLen * 0.5, tableY + 0.03, 0);
    dripTray.receiveShadow = true;
    scene.add(dripTray);

    scene.add(
      createContactShadow(shadowTex, 1.8, 1.7, rodStartX - 0.55, tableY + 0.005, 0, 0.75),
      createContactShadow(shadowTex, 4.7, 1.2, rodStartX + rodLen * 0.5, tableY + 0.005, 0, 0.65)
    );

    // Segmented rod (20 segments) so heat wave visibly glows red -> orange along x
    const SEG_COUNT = 20;
    const segLen = rodLen / SEG_COUNT;
    const rodSegMats: THREE.MeshStandardMaterial[] = [];
    const rodSegs: THREE.Mesh[] = [];
    const woodTex = createWoodTexture('#a1622e', '#6f3e17');
    textures.push(woodTex);

    for (let i = 0; i < SEG_COUNT; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xb87333,
        metalness: 0.85,
        roughness: 0.25,
      });
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.115, 0.115, segLen + 0.008, 20),
        mat
      );
      seg.rotation.z = Math.PI / 2;
      seg.position.set(rodStartX + (i + 0.5) * segLen, rodY, 0);
      seg.castShadow = true;
      scene.add(seg);
      rodSegMats.push(mat);
      rodSegs.push(seg);
    }

    // 4 Wax beads with brass pins at 8, 16, 24, 32 cm (fractions 0.2, 0.4, 0.6, 0.8)
    const waxFracs = [0.2, 0.4, 0.6, 0.8];
    const waxBeads: {
      group: THREE.Group;
      waxMesh: THREE.Mesh;
      waxMat: THREE.MeshStandardMaterial;
      xWorld: number;
      xM: number;
    }[] = [];

    waxFracs.forEach((f) => {
      const xWorld = rodStartX + f * rodLen;
      const g = new THREE.Group();
      g.position.set(xWorld, rodY - 0.14, 0);

      const waxMat = new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.06,
        roughness: 0.42,
        metalness: 0.04,
      });
      const waxMesh = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 14), waxMat);
      waxMesh.scale.set(1, 1.25, 1);
      waxMesh.castShadow = true;

      const pin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.016, 0.28, 8),
        new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.8, roughness: 0.25 })
      );
      pin.position.y = -0.17;
      pin.castShadow = true;
      g.add(waxMesh, pin);
      scene.add(g);

      waxBeads.push({ group: g, waxMesh, waxMat, xWorld, xM: f * 0.4 });
    });

    // Dynamic labels (scale.x >= 1.1)
    const sourceLabel = createDynamicLabel('Source : 85 °C', '#fb923c');
    sourceLabel.sprite.position.set(rodStartX - 0.55, rodY + 1.05, 0);
    sourceLabel.sprite.scale.set(1.75, 0.37, 1);
    scene.add(sourceLabel.sprite);

    const rodLabel = createDynamicLabel('Cuivre · k = 400 W/(m·K)', '#fbbf24');
    rodLabel.sprite.position.set(rodStartX + rodLen * 0.5, rodY + 0.72, 0);
    rodLabel.sprite.scale.set(2.1, 0.4, 1);
    scene.add(rodLabel.sprite);

    const endLabel = createDynamicLabel('Bout : 53.0 °C', '#38bdf8');
    endLabel.sprite.position.set(rodStartX + rodLen + 0.1, rodY + 1.05, 0);
    endLabel.sprite.scale.set(1.75, 0.37, 1);
    scene.add(endLabel.sprite);

    const matSpecs = [
      { name: 'Cuivre', k: 400, alpha: 1.11e-4, color: 0xc87533, metalness: 0.86, roughness: 0.24, map: null as THREE.Texture | null, opacity: 1 },
      { name: 'Aluminium', k: 237, alpha: 9.7e-5, color: 0xcbd5e1, metalness: 0.82, roughness: 0.26, map: null as THREE.Texture | null, opacity: 1 },
      { name: 'Verre', k: 1.0, alpha: 4.5e-7, color: 0xbae6fd, metalness: 0.08, roughness: 0.1, map: null as THREE.Texture | null, opacity: 0.65 },
      { name: 'Bois', k: 0.15, alpha: 1.0e-7, color: 0xa1622e, metalness: 0.04, roughness: 0.78, map: woodTex as THREE.Texture | null, opacity: 1 },
    ];

    let heatTimer = 0;
    let lastKey = '';
    const baseCol = new THREE.Color();
    const hotOrange = new THREE.Color(0xf97316);
    const hotRed = new THREE.Color(0xef4444);

    return {
      scene,
      cameraPos: [0.3, 2.8, 6.8] as [number, number, number],
      targetPos: [0.1, 1.35, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const matIdx = Math.max(0, Math.min(3, Math.round(params.material ?? 0)));
        const tSource = Math.max(40, Math.min(100, params.tempSource ?? 85));
        const spec = matSpecs[matIdx];

        const paramKey = `${matIdx}-${tSource}`;
        if (paramKey !== lastKey) {
          lastKey = paramKey;
          heatTimer = 0;
        }
        if (playing) {
          heatTimer = (heatTimer + dt) % 14;
        }

        // Update flame shader & furnace glow
        flameMat.uniforms.uTime.value = elapsed;
        flameMat.uniforms.uComplete.value = 0.35 + ((tSource - 40) / 60) * 0.65;
        const heatNorm = (tSource - 40) / 60;
        flameMesh.scale.set(0.8 + heatNorm * 0.35, 0.7 + heatNorm * 0.5, 0.8 + heatNorm * 0.35);
        brassBlockMat.emissiveIntensity = 0.15 + heatNorm * 0.65;
        heatLight.intensity = 0.9 + heatNorm * 1.1;

        // Progressive heat wave along the rod segments
        const waveFrontFrac = Math.min(1, heatTimer / 8.5);
        for (let i = 0; i < SEG_COUNT; i++) {
          const frac = (i + 0.5) / SEG_COUNT;
          const xM = frac * 0.4;
          const tSteady = computeFinTemp(xM, 0.4, spec.k, tSource, 20);
          // Smooth arrival of thermal wave
          const arrival = Math.max(0, Math.min(1, (waveFrontFrac - frac * 0.75) / 0.28));
          const tNow = 20 + (tSteady - 20) * arrival;
          const glowFrac = Math.max(0, Math.min(1, (tNow - 30) / 65));

          const m = rodSegMats[i];
          m.map = spec.map;
          m.metalness = spec.metalness;
          m.roughness = spec.roughness;
          m.transparent = spec.opacity < 1;
          m.opacity = spec.opacity;

          baseCol.setHex(spec.color);
          if (glowFrac > 0.02) {
            baseCol.lerp(glowFrac > 0.6 ? hotRed : hotOrange, glowFrac * 0.65);
          }
          m.color.copy(baseCol);
          m.emissive.copy(glowFrac > 0.55 ? hotRed : hotOrange);
          m.emissiveIntensity = glowFrac * 0.72;
        }

        // Wax beads melting & dropping onto drip tray
        waxBeads.forEach((b, idx) => {
          const tSteady = computeFinTemp(b.xM, 0.4, spec.k, tSource, 20);
          const willMelt = tSteady >= 52;
          const meltTriggerTime = 1.6 + idx * 1.65;

          if (!willMelt || heatTimer < meltTriggerTime) {
            b.group.position.set(b.xWorld, rodY - 0.14, 0);
            b.group.rotation.z = 0;
            b.waxMesh.scale.set(1, 1.25, 1);
            b.waxMat.emissiveIntensity = willMelt && heatTimer > meltTriggerTime - 0.8 ? 0.35 : 0.05;
          } else {
            const fallT = heatTimer - meltTriggerTime;
            const dropY = Math.max(tableY + 0.11, rodY - 0.14 - 0.5 * 9.81 * fallT * fallT);
            b.group.position.set(b.xWorld, dropY, 0);
            b.group.rotation.z = Math.min(Math.PI / 2, fallT * 3.8);
            const landed = dropY <= tableY + 0.12;
            b.waxMesh.scale.set(landed ? 1.45 : 1.0, landed ? 0.42 : 1.25, landed ? 1.45 : 1.0);
            b.waxMat.emissiveIntensity = landed ? 0.04 : 0.25;
          }
        });

        const tEnd = computeFinTemp(0.4, 0.4, spec.k, tSource, 20);
        sourceLabel.setText(`Source : ${tSource.toFixed(0)} °C`, '#fb923c');
        rodLabel.setText(
          `${spec.name} · k = ${spec.k >= 10 ? spec.k.toFixed(0) : spec.k.toFixed(2)} W/(m·K)`,
          spec.k >= 100 ? '#fbbf24' : '#38bdf8'
        );
        endLabel.setText(
          `Bout : ${tEnd.toFixed(1)} °C`,
          tEnd >= 50 ? '#fb7185' : '#34d399'
        );
      },
      dispose: disposeAll,
    };
  }

  // --------------------------------------------------------------------------
  // 2. BICYCLE-DYNAMO — Roue de vélo + aimant tournant + bobine + phare
  // --------------------------------------------------------------------------
  if (labId === 'bicycle-dynamo') {
    const bench = createBench(9.0, 4.4, isReal, textures);
    scene.add(bench);
    const tableY = isReal ? 0.171 : 0.16;

    // Bicycle wheel on stand (left)
    const wheelCenter = new THREE.Vector3(-2.3, tableY + 1.55, 0);
    const wheelGroup = new THREE.Group();
    wheelGroup.position.copy(wheelCenter);
    scene.add(wheelGroup);

    // Tire + aluminum rim
    const tire = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.11, 16, 48),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85, metalness: 0.05 })
    );
    tire.castShadow = true;
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(1.06, 0.045, 12, 48),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
    );
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.26, 16),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 })
    );
    hub.rotation.x = Math.PI / 2;
    wheelGroup.add(tire, rim, hub);

    // 12 spokes + 1 bright yellow reflector marker to make rotation speed super obvious
    const spokeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 2.08, 6), spokeMat);
      spoke.rotation.z = ang;
      wheelGroup.add(spoke);
    }
    const reflector = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.09, 0.05),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.45 })
    );
    reflector.position.set(0.76, 0, 0);
    wheelGroup.add(reflector);

    // Fork stand holding the wheel
    const forkMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.32 });
    const forkBase = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 0.9), forkMat);
    forkBase.position.set(wheelCenter.x, tableY + 0.07, 0);
    forkBase.castShadow = true;
    const forkLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 1.52, 12), forkMat);
    forkLeft.position.set(wheelCenter.x, tableY + 0.82, 0.22);
    const forkRight = forkLeft.clone();
    forkRight.position.z = -0.22;
    scene.add(forkBase, forkLeft, forkRight);

    // Dynamo cutaway assembly in center (contacting right edge of tire)
    const dynamoX = -0.45;
    const dynamoY = tableY + 1.55;
    const dynamoGroup = new THREE.Group();
    dynamoGroup.position.set(dynamoX, dynamoY, 0);
    scene.add(dynamoGroup);

    // Support pedestal for dynamo
    const dynStand = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.16, 0.95), forkMat);
    dynStand.position.set(dynamoX, tableY + 0.08, 0);
    dynStand.castShadow = true;
    const dynPost = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 1.0, 12), forkMat);
    dynPost.position.set(dynamoX, tableY + 0.6, 0);
    scene.add(dynStand, dynPost);

    // Roller touching tire
    const roller = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.22, 18),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.32 })
    );
    roller.rotation.z = Math.PI / 2;
    roller.position.set(-0.56, 0, 0);
    dynamoGroup.add(roller);

    // Drive shaft
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 1.05, 12),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.88, roughness: 0.2 })
    );
    shaft.rotation.z = Math.PI / 2;
    shaft.position.set(-0.15, 0, 0);
    dynamoGroup.add(shaft);

    // Spinning N/S Magnet Rotor
    const magnetRotor = new THREE.Group();
    magnetRotor.position.set(0.12, 0, 0);
    const northHalf = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.24, 0.22),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.35 })
    );
    northHalf.position.y = 0.12;
    const southHalf = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.24, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35, metalness: 0.35 })
    );
    southHalf.position.y = -0.12;
    magnetRotor.add(northHalf, southHalf);
    dynamoGroup.add(magnetRotor);

    // Copper coil stator around magnet rotor
    const coilGroup = new THREE.Group();
    coilGroup.position.set(0.12, 0, 0);
    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.88,
      roughness: 0.22,
    });
    const coilRings: THREE.Mesh[] = [];
    for (let i = 0; i < 7; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.042, 12, 32), copperMat);
      ring.rotation.y = Math.PI / 2;
      ring.position.x = -0.24 + i * 0.08;
      coilGroup.add(ring);
      coilRings.push(ring);
    }
    dynamoGroup.add(coilGroup);

    // Transparent cutaway acrylic housing
    const housing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 0.92, 24, 1, true),
      createGlassMaterial(0.28)
    );
    housing.rotation.z = Math.PI / 2;
    housing.position.set(0.12, 0, 0);
    dynamoGroup.add(housing);

    // Headlight bulb assembly (right)
    const lampX = 2.45;
    const lampY = tableY + 1.35;
    const lampGroup = new THREE.Group();
    lampGroup.position.set(lampX, lampY, 0);
    scene.add(lampGroup);

    const lampBase = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.16, 0.9), forkMat);
    lampBase.position.set(0, -1.27, 0);
    lampBase.castShadow = true;
    const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.15, 12), forkMat);
    lampStem.position.set(0, -0.62, 0);
    const reflectorHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.24, 0.56, 24),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.24 })
    );
    reflectorHousing.rotation.z = -Math.PI / 2;
    reflectorHousing.position.set(-0.1, 0, 0);
    reflectorHousing.castShadow = true;

    const bulbMat = new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      emissive: 0xfef08a,
      emissiveIntensity: 0.05,
      roughness: 0.18,
      metalness: 0.05,
    });
    const bulbSphere = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 16), bulbMat);
    bulbSphere.position.set(0.12, 0, 0);

    const lens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.44, 0.44, 0.05, 24),
      createGlassMaterial(0.32)
    );
    lens.rotation.z = Math.PI / 2;
    lens.position.set(0.2, 0, 0);

    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const lightBeam = new THREE.Mesh(new THREE.ConeGeometry(0.95, 2.2, 24, 1, true), beamMat);
    lightBeam.rotation.z = Math.PI / 2;
    lightBeam.position.set(1.32, 0, 0);

    const bulbLight = new THREE.PointLight(0xfde047, 0, 7.0);
    bulbLight.position.set(0.45, 0, 0);

    lampGroup.add(lampBase, lampStem, reflectorHousing, bulbSphere, lens, lightBeam, bulbLight);

    // Insulated wires connecting dynamo coil to headlight
    scene.add(
      createWire(
        [
          [dynamoX + 0.35, dynamoY - 0.42, 0.2],
          [0.85, tableY + 0.32, 0.35],
          [lampX - 0.2, lampY - 0.35, 0.2],
        ],
        0xef4444
      ),
      createWire(
        [
          [dynamoX + 0.35, dynamoY - 0.42, -0.2],
          [0.85, tableY + 0.32, -0.35],
          [lampX - 0.2, lampY - 0.35, -0.2],
        ],
        0x3b82f6
      ),
      createContactShadow(shadowTex, 2.1, 1.3, wheelCenter.x, tableY + 0.005, 0, 0.7),
      createContactShadow(shadowTex, 1.5, 1.2, dynamoX, tableY + 0.005, 0, 0.65),
      createContactShadow(shadowTex, 1.3, 1.1, lampX, tableY + 0.005, 0, 0.65)
    );

    const wheelLabel = createDynamicLabel('Roue : 15 km/h', '#38bdf8');
    wheelLabel.sprite.position.set(wheelCenter.x, tableY + 3.05, 0);
    wheelLabel.sprite.scale.set(1.75, 0.37, 1);
    scene.add(wheelLabel.sprite);

    const dynamoLabel = createDynamicLabel('Dynamo · 250 spires', '#fbbf24');
    dynamoLabel.sprite.position.set(dynamoX + 0.1, tableY + 2.55, 0);
    dynamoLabel.sprite.scale.set(1.9, 0.38, 1);
    scene.add(dynamoLabel.sprite);

    const lampLabel = createDynamicLabel('Phare : 4.1 V · 1.4 W', '#34d399');
    lampLabel.sprite.position.set(lampX, tableY + 2.35, 0);
    lampLabel.sprite.scale.set(1.95, 0.38, 1);
    scene.add(lampLabel.sprite);

    return {
      scene,
      cameraPos: [0.35, 2.95, 7.2] as [number, number, number],
      targetPos: [0.2, 1.4, 0] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const speedKmh = Math.max(0, Math.min(30, params.speed ?? 15));
        const coils = Math.max(100, Math.min(500, params.coils ?? 250));

        const vMs = speedKmh / 3.6;
        const freq = vMs / (2 * Math.PI * 0.025);
        const uMax = coils * 1.4e-4 * 2 * Math.PI * freq;
        const uEff = uMax / Math.SQRT2;
        const powerW = (uEff * uEff) / 12;

        if (playing && speedKmh > 0) {
          const wheelOmega = speedKmh * 0.28;
          wheelGroup.rotation.z -= dt * wheelOmega;
          roller.rotation.x += dt * wheelOmega * 3.8;
          magnetRotor.rotation.x += dt * wheelOmega * 3.8;
        }

        // Scale coil thickness slightly with N (100..500)
        const coilScale = 0.78 + ((coils - 100) / 400) * 0.55;
        coilRings.forEach((r) => r.scale.set(1, 1, coilScale));

        // Bulb brightness scales with power
        const glowNorm = Math.min(1.3, powerW / 3.5);
        bulbMat.emissiveIntensity = speedKmh === 0 ? 0.02 : 0.15 + glowNorm * 2.2;
        bulbMat.emissive.setHex(uEff > 12 ? 0xffffff : 0xfef08a);
        bulbLight.intensity = speedKmh === 0 ? 0 : glowNorm * 2.4;
        beamMat.opacity = speedKmh === 0 ? 0 : Math.min(0.42, glowNorm * 0.34);

        wheelLabel.setText(`Roue : ${speedKmh.toFixed(0)} km/h`, '#38bdf8');
        dynamoLabel.setText(`Dynamo · ${coils.toFixed(0)} spires`, '#fbbf24');
        lampLabel.setText(
          speedKmh === 0
            ? 'Phare : Éteint (0 V)'
            : `Phare : ${uEff.toFixed(1)} V · ${powerW.toFixed(1)} W`,
          speedKmh === 0 ? '#94a3b8' : uEff > 12 ? '#fb7185' : '#34d399'
        );
      },
      dispose: disposeAll,
    };
  }

  // --------------------------------------------------------------------------
  // 3. DISSOLUTION-FACTORS — Bécher + agitateur magnétique + sucre qui fond
  // --------------------------------------------------------------------------
  if (labId === 'dissolution-factors') {
    const bench = createBench(8.4, 4.4, isReal, textures);
    scene.add(bench);
    const tableY = isReal ? 0.171 : 0.16;

    // Magnetic hotplate stirrer + integrated digital balance base
    const plateGroup = new THREE.Group();
    plateGroup.position.set(0, tableY, 0);
    scene.add(plateGroup);

    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.42, 2.3),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.45 })
    );
    chassis.position.y = 0.21;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    plateGroup.add(chassis);

    const heaterRingMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: 0xf97316,
      emissiveIntensity: 0.05,
      roughness: 0.35,
      metalness: 0.2,
    });
    const ceramicTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.98, 0.08, 32),
      heaterRingMat
    );
    ceramicTop.position.set(0, 0.46, 0);
    ceramicTop.receiveShadow = true;
    plateGroup.add(ceramicTop);

    // Front control knobs
    [-0.65, 0.65].forEach((kx, idx) => {
      const knob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.12, 0.12, 16),
        new THREE.MeshStandardMaterial({
          color: idx === 0 ? 0xef4444 : 0x38bdf8,
          roughness: 0.35,
          metalness: 0.3,
        })
      );
      knob.rotation.x = Math.PI / 2;
      knob.position.set(kx, 0.22, 1.18);
      plateGroup.add(knob);
    });

    // Borosilicate glass beaker
    const beakerBottomY = tableY + 0.5;
    const beakerGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 0.82, 1.85, 32, 1, true),
      createGlassMaterial(0.32)
    );
    beakerGlass.position.set(0, beakerBottomY + 0.92, 0);
    scene.add(beakerGlass);

    const beakerRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.86, 0.028, 12, 36),
      createGlassMaterial(0.55)
    );
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(0, beakerBottomY + 1.84, 0);
    scene.add(beakerRim);

    // Water volume inside beaker
    const waterMat = createLiquidMaterial(0x38bdf8, 0.52);
    const waterMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.79, 0.77, 1.25, 32), waterMat);
    waterMesh.position.set(0, beakerBottomY + 0.65, 0);
    scene.add(waterMesh);

    // Water surface vortex rings (visible when stirring)
    const vortexGroup = new THREE.Group();
    vortexGroup.position.set(0, beakerBottomY + 1.27, 0);
    const vortexMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    });
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.16 + i * 0.2, 0.21 + i * 0.2, 24),
        vortexMat
      );
      ring.rotation.x = -Math.PI / 2;
      vortexGroup.add(ring);
    }
    scene.add(vortexGroup);

    // PTFE magnetic stir bar at bottom of beaker
    const stirBar = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.055, 0.42, 8, 14),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.05 })
    );
    stirBar.rotation.z = Math.PI / 2;
    stirBar.position.set(0, beakerBottomY + 0.09, 0);
    stirBar.castShadow = true;
    scene.add(stirBar);

    // Sugar solute: lump cube vs 30 fine powder grains
    const sugarMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.55,
      metalness: 0.04,
    });
    const sugarCube = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), sugarMat);
    sugarCube.position.set(0.18, beakerBottomY + 0.28, 0.05);
    sugarCube.castShadow = true;
    scene.add(sugarCube);

    const powderGrains: { mesh: THREE.Mesh; radius: number; angle: number; heightOffset: number }[] = [];
    for (let i = 0; i < 28; i++) {
      const g = new THREE.Mesh(new THREE.OctahedronGeometry(0.052, 0), sugarMat);
      const r = 0.14 + ((i * 37) % 100) / 180;
      const ang = (i / 28) * Math.PI * 2;
      const hOff = 0.12 + ((i * 19) % 100) / 140;
      g.position.set(Math.cos(ang) * r, beakerBottomY + hOff, Math.sin(ang) * r);
      scene.add(g);
      powderGrains.push({ mesh: g, radius: r, angle: ang, heightOffset: hOff });
    }

    // Thermometer dipped on the right side
    const thermoStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 2.0, 12),
      createGlassMaterial(0.55)
    );
    thermoStem.position.set(0.58, beakerBottomY + 1.25, -0.2);
    thermoStem.rotation.z = -0.14;
    const thermoBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 0.35 })
    );
    thermoBulb.position.set(0.45, beakerBottomY + 0.28, -0.2);
    scene.add(thermoStem, thermoBulb);

    scene.add(createContactShadow(shadowTex, 3.2, 2.8, 0, tableY + 0.005, 0, 0.72));

    const statusLabel = createDynamicLabel('Dissolution : 0 %', '#34d399');
    statusLabel.sprite.position.set(0, beakerBottomY + 2.38, 0);
    statusLabel.sprite.scale.set(2.05, 0.4, 1);
    scene.add(statusLabel.sprite);

    const balanceLabel = createDynamicLabel('Balance : 120.0 g (conservée)', '#38bdf8');
    balanceLabel.sprite.position.set(0, tableY + 0.24, 1.55);
    balanceLabel.sprite.scale.set(2.15, 0.38, 1);
    scene.add(balanceLabel.sprite);

    const factorLabel = createDynamicLabel('25 °C · Repos · Morceau', '#fbbf24');
    factorLabel.sprite.position.set(2.1, beakerBottomY + 1.3, 0);
    factorLabel.sprite.scale.set(2.0, 0.38, 1);
    scene.add(factorLabel.sprite);

    let dissTimer = 0;
    let lastKey = '';

    return {
      scene,
      cameraPos: [0.5, 2.85, 6.2] as [number, number, number],
      targetPos: [0.2, 1.25, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const temp = Math.max(10, Math.min(80, params.temp ?? 25));
        const stirring = Math.round(params.stirring ?? 0) === 1 ? 1 : 0;
        const grain = Math.round(params.grain ?? 0) === 1 ? 1 : 0;

        const key = `${temp}-${stirring}-${grain}`;
        if (key !== lastKey) {
          lastKey = key;
          dissTimer = 0;
        }

        const fTemp = Math.max(0.65, 1 + 0.035 * (temp - 20));
        const tDiss = 120 / (fTemp * (stirring === 1 ? 2.5 : 1.0) * (grain === 1 ? 2.8 : 1.0));
        // Visual playback scaled nicely so even slow dissolution animates noticeably
        const visualDuration = Math.max(3.5, Math.min(18, tDiss * 0.22));
        if (playing) {
          dissTimer = (dissTimer + dt) % (visualDuration * 1.25);
        }
        const progress = Math.min(1, dissTimer / visualDuration);
        const remainScale = Math.max(0.001, 1 - progress);

        // Hotplate thermal glow
        const heatNorm = Math.max(0, (temp - 25) / 55);
        heaterRingMat.emissiveIntensity = heatNorm * 0.85;

        // Stirring bar & vortex
        vortexGroup.visible = stirring === 1;
        if (playing && stirring === 1) {
          stirBar.rotation.y += dt * 14;
          vortexGroup.rotation.y += dt * 6;
        }

        // Sugar cube vs fine powder shrinking animation
        sugarCube.visible = grain === 0 && remainScale > 0.02;
        if (sugarCube.visible) {
          const s = Math.pow(remainScale, 0.5);
          sugarCube.scale.set(s, s, s);
          const orbit = stirring === 1 ? elapsed * 3.8 : 0;
          const r = stirring === 1 ? 0.28 : 0.16;
          sugarCube.position.set(
            Math.cos(orbit) * r,
            beakerBottomY + 0.14 + s * 0.18 + (stirring === 1 ? Math.sin(elapsed * 5) * 0.05 : 0),
            Math.sin(orbit) * r
          );
          if (playing && stirring === 1) {
            sugarCube.rotation.y += dt * 3;
          }
        }

        powderGrains.forEach((p, idx) => {
          p.mesh.visible = grain === 1 && remainScale > 0.02;
          if (!p.mesh.visible) return;
          const s = Math.pow(remainScale, 0.55);
          p.mesh.scale.set(s, s, s);
          const ang = p.angle + (stirring === 1 ? elapsed * (4.5 + (idx % 4) * 0.6) : elapsed * 0.25);
          const yLift =
            stirring === 1
              ? 0.22 + ((p.heightOffset + elapsed * 0.35) % 0.85)
              : 0.1 + p.heightOffset * 0.28;
          p.mesh.position.set(
            Math.cos(ang) * p.radius,
            beakerBottomY + yLift,
            Math.sin(ang) * p.radius
          );
        });

        const pct = Math.round(progress * 100);
        statusLabel.setText(
          pct >= 99 ? `Dissous ! (t = ${tDiss.toFixed(1)} s)` : `Dissolution : ${pct} % (t = ${tDiss.toFixed(1)} s)`,
          pct >= 99 ? '#34d399' : '#38bdf8'
        );
        factorLabel.setText(
          `${temp.toFixed(0)} °C · ${stirring === 1 ? 'Agitation' : 'Repos'} · ${grain === 1 ? 'Poudre' : 'Morceau'}`,
          '#fbbf24'
        );
      },
      dispose: disposeAll,
    };
  }

  // --------------------------------------------------------------------------
  // 4. HOME-ELECTRICITY-METER — Compteur ONEE à disque + appareil 3D
  // --------------------------------------------------------------------------
  const bench = createBench(9.0, 4.4, isReal, textures);
  scene.add(bench);
  const tableY = isReal ? 0.171 : 0.16;

  // Wall backing board for Moroccan ONEE meter (left)
  const meterX = -1.95;
  const wallBoard = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 3.0, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72, metalness: 0.12 })
  );
  wallBoard.position.set(meterX, tableY + 1.5, -0.38);
  wallBoard.receiveShadow = true;
  wallBoard.castShadow = true;
  scene.add(wallBoard);

  // ONEE meter polycarbonate box
  const faceTex = createOneeFaceplateTexture();
  textures.push(faceTex);
  const boxSideMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.42,
    metalness: 0.12,
  });
  const boxFrontMat = new THREE.MeshStandardMaterial({
    map: faceTex,
    roughness: 0.35,
    metalness: 0.08,
  });
  const meterBox = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.05, 0.62), [
    boxSideMat,
    boxSideMat,
    boxSideMat,
    boxSideMat,
    boxFrontMat,
    boxSideMat,
  ]);
  meterBox.position.set(meterX, tableY + 1.58, 0);
  meterBox.castShadow = true;
  scene.add(meterBox);

  // Glass window cover over the Ferraris disk
  const glassWin = new THREE.Mesh(
    new THREE.PlaneGeometry(1.36, 0.78),
    createGlassMaterial(0.28)
  );
  glassWin.position.set(meterX, tableY + 1.52, 0.33);
  scene.add(glassWin);

  // Spinning aluminum Ferraris induction disk inside window
  const diskTex = createDiskTexture();
  textures.push(diskTex);
  const diskMat = new THREE.MeshStandardMaterial({
    map: diskTex,
    metalness: 0.78,
    roughness: 0.22,
  });
  const ferrarisDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.045, 32), diskMat);
  ferrarisDisk.position.set(meterX, tableY + 1.48, 0.26);
  ferrarisDisk.rotation.x = 0.24; // slight tilt so user sees the spinning red index stripe clearly
  scene.add(ferrarisDisk);

  // Blinking pulse LED on meter front
  const pulseLedMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xef4444,
    emissiveIntensity: 0.2,
  });
  const pulseLed = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), pulseLedMat);
  pulseLed.position.set(meterX + 0.56, tableY + 1.02, 0.32);
  scene.add(pulseLed);

  // Appliance pedestal (right)
  const appX = 1.95;
  const appPedestal = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.22, 1.8),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.48, metalness: 0.38 })
  );
  appPedestal.position.set(appX, tableY + 0.11, 0);
  appPedestal.castShadow = true;
  appPedestal.receiveShadow = true;
  scene.add(appPedestal);

  // Insulated power wires connecting meter to appliance pedestal
  scene.add(
    createWire(
      [
        [meterX + 0.45, tableY + 0.56, 0.15],
        [0, tableY + 0.26, 0.32],
        [appX - 0.95, tableY + 0.24, 0.15],
      ],
      0xef4444
    ),
    createWire(
      [
        [meterX + 0.25, tableY + 0.56, -0.15],
        [0, tableY + 0.26, -0.22],
        [appX - 0.95, tableY + 0.24, -0.15],
      ],
      0x3b82f6
    ),
    createContactShadow(shadowTex, 2.7, 1.5, meterX, tableY + 0.005, 0, 0.7),
    createContactShadow(shadowTex, 2.6, 2.1, appX, tableY + 0.005, 0, 0.72)
  );

  const appBaseY = tableY + 0.22;

  // 0: LED Lamp (10 W)
  const ledGroup = new THREE.Group();
  ledGroup.position.set(appX, appBaseY, 0);
  const ledSocket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.32, 0.38, 20),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.75, roughness: 0.28 })
  );
  ledSocket.position.y = 0.19;
  const ledBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 24, 18),
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x34d399,
      emissiveIntensity: 1.1,
      roughness: 0.2,
    })
  );
  ledBulb.position.y = 0.72;
  ledBulb.castShadow = true;
  ledGroup.add(ledSocket, ledBulb);
  scene.add(ledGroup);

  // 1: Television (100 W)
  const tvGroup = new THREE.Group();
  tvGroup.position.set(appX, appBaseY, 0);
  const tvStand = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.18, 0.45),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.6, roughness: 0.35 })
  );
  tvStand.position.y = 0.09;
  const tvFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 1.1, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.4 })
  );
  tvFrame.position.y = 0.76;
  tvFrame.castShadow = true;
  const tvScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.58, 0.94),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.95,
      roughness: 0.15,
    })
  );
  tvScreen.position.set(0, 0.76, 0.07);
  tvGroup.add(tvStand, tvFrame, tvScreen);
  scene.add(tvGroup);

  // 2: Steam Iron (1500 W)
  const ironGroup = new THREE.Group();
  ironGroup.position.set(appX, appBaseY, 0);
  const soleplate = new THREE.Mesh(
    new THREE.BoxGeometry(1.25, 0.1, 0.62),
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: 0xf97316,
      emissiveIntensity: 0.65,
      metalness: 0.82,
      roughness: 0.22,
    })
  );
  soleplate.position.y = 0.06;
  soleplate.castShadow = true;
  const ironBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 0.42, 0.56),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.32, metalness: 0.15 })
  );
  ironBody.position.set(-0.04, 0.32, 0);
  ironBody.castShadow = true;
  const ironHandle = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.06, 12, 24, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
  );
  ironHandle.position.set(-0.08, 0.52, 0);
  ironGroup.add(soleplate, ironBody, ironHandle);
  scene.add(ironGroup);

  // 3: Electric Water Heater (2000 W)
  const heaterGroup = new THREE.Group();
  heaterGroup.position.set(appX, appBaseY, 0);
  const tank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 1.55, 28),
    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.32, metalness: 0.22 })
  );
  tank.position.y = 0.82;
  tank.castShadow = true;
  const heaterBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.565, 0.565, 0.22, 28),
    new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xef4444,
      emissiveIntensity: 0.85,
      roughness: 0.3,
    })
  );
  heaterBand.position.y = 0.38;
  heaterGroup.add(tank, heaterBand);
  scene.add(heaterGroup);

  const applianceGroups = [ledGroup, tvGroup, ironGroup, heaterGroup];
  const appMeta = [
    { name: 'Lampe LED', powerW: 10 },
    { name: 'Téléviseur', powerW: 100 },
    { name: 'Fer à repasser', powerW: 1500 },
    { name: 'Chauffe-eau', powerW: 2000 },
  ];

  const meterLabel = createDynamicLabel('Compteur : 9.0 kWh/mois', '#38bdf8');
  meterLabel.sprite.position.set(meterX, tableY + 2.95, 0.15);
  meterLabel.sprite.scale.set(2.15, 0.4, 1);
  scene.add(meterLabel.sprite);

  const costLabel = createDynamicLabel('Facture ONEE : 9.9 MAD/mois', '#34d399');
  costLabel.sprite.position.set(0, tableY + 2.45, 0.2);
  costLabel.sprite.scale.set(2.2, 0.4, 1);
  scene.add(costLabel.sprite);

  const appLabel = createDynamicLabel('Téléviseur · 100 W · 3 h/j', '#fbbf24');
  appLabel.sprite.position.set(appX, tableY + 2.15, 0);
  appLabel.sprite.scale.set(2.1, 0.4, 1);
  scene.add(appLabel.sprite);

  return {
    scene,
    cameraPos: [0.15, 2.85, 7.1] as [number, number, number],
    targetPos: [0, 1.35, 0] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const appIdx = Math.max(0, Math.min(3, Math.round(params.appliance ?? 1)));
      const hours = Math.max(1, Math.min(10, params.hours ?? 3));
      const meta = appMeta[appIdx];

      applianceGroups.forEach((g, idx) => {
        g.visible = idx === appIdx;
      });

      // Ferraris disk spins proportionally to power (log-boosted slightly so 10W still visibly creeps)
      const spinOmega = 0.45 + (meta.powerW / 2000) * 12.5;
      if (playing) {
        ferrarisDisk.rotation.y -= dt * spinOmega;
      }

      // Blinking pulse LED proportional to power
      const pulseFreq = 1.2 + (meta.powerW / 2000) * 9.0;
      const pulse = Math.sin(elapsed * pulseFreq * Math.PI) > 0.35 ? 1.6 : 0.1;
      pulseLedMat.emissiveIntensity = pulse;

      const eMonth = (meta.powerW / 1000) * hours * 30;
      const costMad = eMonth * 1.1;

      meterLabel.setText(
        `Compteur : ${eMonth < 10 ? eMonth.toFixed(1) : eMonth.toFixed(0)} kWh/mois`,
        eMonth > 120 ? '#fb7185' : '#38bdf8'
      );
      costLabel.setText(
        `Facture ONEE : ${costMad.toFixed(1)} MAD/mois`,
        costMad > 130 ? '#fb7185' : costMad > 40 ? '#fbbf24' : '#34d399'
      );
      appLabel.setText(
        `${meta.name} · ${meta.powerW} W · ${hours.toFixed(0)} h/j`,
        meta.powerW >= 1000 ? '#fb923c' : '#34d399'
      );
    },
    dispose: disposeAll,
  };
}
