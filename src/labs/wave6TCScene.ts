import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createMultimeter,
  createRealisticGenerator,
  createRealisticResistor,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createRealisticWaterMaterial,
  createSoftContactShadow,
} from './realisticShaders';
import { PERIODIC_ELEMENTS_18, formatShellStructure } from './wave6TCLabs';

// ============================================================================
// PROCEDURAL CANVAS HELPERS
// ============================================================================

/** Draw a crisp periodic element tile texture */
function createElementTileTexture(
  z: number,
  symbol: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 160, 160);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 148, 148);

  // Atomic number Z
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 28px Inter, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(String(z), 16, 14);

  // Element symbol
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 68px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(symbol, 80, 92);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Dynamic live canvas for the Op-Amp transfer / waveform monitor */
function createOpAmpMonitor(): {
  mesh: THREE.Mesh;
  texture: THREE.CanvasTexture;
  updateScreen: (uE: number, uS: number, av: number, isSat: boolean) => void;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 240;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.3, 1.42),
    new THREE.MeshBasicMaterial({ map: texture })
  );

  let lastKey = '';
  const updateScreen = (uE: number, uS: number, av: number, isSat: boolean) => {
    const key = `${uE.toFixed(2)}_${uS.toFixed(2)}_${av.toFixed(2)}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = '#06111e';
    ctx.fillRect(0, 0, 384, 240);

    // Subtle oscilloscope grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.lineWidth = 1;
    for (let x = 24; x < 384; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x, 228);
      ctx.stroke();
    }
    for (let y = 24; y < 240; y += 32) {
      ctx.beginPath();
      ctx.moveTo(12, y);
      ctx.lineTo(372, y);
      ctx.stroke();
    }

    // Center axes
    const cx = 192;
    const cy = 120;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(16, cy);
    ctx.lineTo(368, cy);
    ctx.moveTo(cx, 16);
    ctx.lineTo(cx, 224);
    ctx.stroke();

    // ±15V saturation rails
    const yPosRail = cy - (15 / 18) * 95;
    const yNegRail = cy + (15 / 18) * 95;
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.75)';
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(18, yPosRail);
    ctx.lineTo(366, yPosRail);
    ctx.moveTo(18, yNegRail);
    ctx.lineTo(366, yNegRail);
    ctx.stroke();
    ctx.setLineDash([]);

    // Transfer curve U_s(U_e)
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const ue = -5 + (i / 60) * 10;
      const us = Math.max(-15, Math.min(15, av * ue));
      const px = cx + (ue / 5) * 162;
      const py = cy - (us / 18) * 95;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Operating point dot
    const dotX = cx + (uE / 5) * 162;
    const dotY = cy - (uS / 18) * 95;
    ctx.fillStyle = isSat ? '#f43f5e' : '#34d399';
    ctx.beginPath();
    ctx.arc(dotX, dotY, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Header overlay
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 15px Inter, monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`Av = ${av.toFixed(1)}`, 18, 28);
    ctx.fillStyle = isSat ? '#fb7185' : '#4ade80';
    ctx.textAlign = 'right';
    ctx.fillText(`Us = ${uS >= 0 ? '+' : ''}${uS.toFixed(1)} V`, 366, 28);

    texture.needsUpdate = true;
  };

  updateScreen(2, 8, 4, false);
  return { mesh, texture, updateScreen };
}

// ============================================================================
// MAIN SCENE FACTORY
// ============================================================================

export function createWave6TCScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  // ==========================================================================
  // 1. TRANSISTOR NPN — TO-92 Transistor + Breadboard + 2 Multimeters + LED Lamp
  // ==========================================================================
  if (labId === 'transistor-switch-amp') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.4, 5.0);
    scene.add(table);

    const benchY = 0.16;
    const brushedTex = createBrushedMetalTexture('#94a3b8');
    textures.push(brushedTex);

    // Contact shadows
    [
      [-3.1, 0, 1.1],
      [0, 0.1, 1.2],
      [3.0, 0, 1.0],
    ].forEach(([x, z, r]) => {
      const sh = createSoftContactShadow(r, 0.36);
      sh.position.set(x, benchY + 0.004, z);
      scene.add(sh);
    });

    // Left: DC Power Supply V_CC = 12 V
    const gen = createRealisticGenerator([-3.1, benchY, -0.35]);
    gen.setVoltage(12);
    scene.add(gen.group);

    // Center: Prototyping PCB board with large 3D TO-92 NPN Transistor
    const pcb = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.12, 2.0),
      new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.45, metalness: 0.18 })
    );
    pcb.position.set(0, benchY + 0.06, 0.15);
    pcb.castShadow = true;
    pcb.receiveShadow = true;
    scene.add(pcb);

    // Copper PCB traces
    const traceMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.85,
      roughness: 0.25,
    });
    [
      [-0.85, 0.15, 0.7, 0.06],
      [0.85, -0.25, 0.7, 0.06],
      [0.85, 0.55, 0.7, 0.06],
    ].forEach(([tx, tz, w, d]) => {
      const tr = new THREE.Mesh(new THREE.BoxGeometry(w, 0.015, d), traceMat);
      tr.position.set(tx, benchY + 0.128, tz);
      scene.add(tr);
    });

    // TO-92 Transistor Body (D-shaped cylinder + flat front face)
    const transistorGroup = new THREE.Group();
    transistorGroup.position.set(0, benchY + 0.12, 0.15);
    const leadMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.2,
    });
    // 3 metallic leads: E (-0.28), B (0), C (+0.28)
    [-0.28, 0, 0.28].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.62, 12), leadMat);
      leg.position.set(lx, 0.31, 0);
      leg.castShadow = true;
      transistorGroup.add(leg);
    });

    // Molded epoxy TO-92 package
    const pkgMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.38,
      metalness: 0.12,
    });
    const pkgBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.85, 24, 1, false, 0, Math.PI),
      pkgMat
    );
    pkgBody.rotation.y = Math.PI;
    pkgBody.position.set(0, 1.0, 0);
    pkgBody.castShadow = true;
    const pkgFlat = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.85, 0.22), pkgMat);
    pkgFlat.position.set(0, 1.0, 0.11);
    pkgFlat.castShadow = true;
    transistorGroup.add(pkgBody, pkgFlat);

    // Front silkscreen plate ("NPN 2N2222  E  B  C")
    const silkCanvas = document.createElement('canvas');
    silkCanvas.width = 256;
    silkCanvas.height = 256;
    const sCtx = silkCanvas.getContext('2d')!;
    sCtx.fillStyle = '#0f172a';
    sCtx.fillRect(0, 0, 256, 256);
    sCtx.fillStyle = '#e2e8f0';
    sCtx.font = 'bold 42px Inter, monospace';
    sCtx.textAlign = 'center';
    sCtx.fillText('NPN', 128, 72);
    sCtx.fillStyle = '#38bdf8';
    sCtx.font = 'bold 30px Inter, monospace';
    sCtx.fillText('2N2222', 128, 128);
    sCtx.fillStyle = '#fbbf24';
    sCtx.font = 'bold 36px Inter, monospace';
    sCtx.fillText('E    B    C', 128, 210);
    const silkTex = new THREE.CanvasTexture(silkCanvas);
    silkTex.colorSpace = THREE.SRGBColorSpace;
    textures.push(silkTex);

    const silkFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.76, 0.76),
      new THREE.MeshBasicMaterial({ map: silkTex })
    );
    silkFace.position.set(0, 1.0, 0.225);
    transistorGroup.add(silkFace);
    scene.add(transistorGroup);

    // Collector Load Lamp / High-power LED Assembly on the right
    const lampGroup = new THREE.Group();
    lampGroup.position.set(2.9, benchY, -0.2);

    const socket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.48, 0.28, 24),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 })
    );
    socket.position.y = 0.14;
    socket.castShadow = true;
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.3, 0.26, 20),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.8, roughness: 0.22 })
    );
    collar.position.y = 0.38;
    collar.castShadow = true;

    const bulbGlass = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 28, 24),
      createGlassMaterial(1.5, 0xfffbeb, 0.35)
    );
    bulbGlass.position.y = 0.92;
    bulbGlass.castShadow = true;

    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.2,
      roughness: 0.2,
    });
    const filament = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 16), filamentMat);
    filament.position.y = 0.9;

    const lampLight = new THREE.PointLight(0xfbbf24, 0, 7.5);
    lampLight.position.set(0, 0.95, 0);

    lampGroup.add(socket, collar, bulbGlass, filament, lampLight);
    scene.add(lampGroup);

    // Two Digital Multimeters: I_B (front-left) and I_C (front-right)
    const meterIB = createMultimeter([-2.3, benchY, 1.45], 'I_B (mA)');
    const meterIC = createMultimeter([2.35, benchY, 1.45], 'I_C (mA)');
    scene.add(meterIB.group, meterIC.group);

    // Wires connecting Generator -> Transistor -> Lamp -> Meters
    scene.add(
      createWire(
        [
          [-2.35, benchY + 0.35, -0.35],
          [-1.5, benchY + 0.42, -0.35],
          [-0.28, benchY + 0.22, 0.15],
        ],
        0x38bdf8
      ),
      createWire(
        [
          [-2.3, benchY + 0.2, 0.95],
          [-1.1, benchY + 0.26, 0.6],
          [0, benchY + 0.22, 0.15],
        ],
        0xf59e0b
      ),
      createWire(
        [
          [0.28, benchY + 0.22, 0.15],
          [1.5, benchY + 0.32, 0.05],
          [2.5, benchY + 0.28, -0.2],
        ],
        0xef4444
      ),
      createWire(
        [
          [2.9, benchY + 0.28, 0.25],
          [2.6, benchY + 0.26, 0.85],
          [2.35, benchY + 0.2, 0.95],
        ],
        0x22c55e
      )
    );

    // Animated current arrows along collector branch
    const collectorCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.35, benchY + 0.34, 0.14),
      new THREE.Vector3(1.45, benchY + 0.38, 0.02),
      new THREE.Vector3(2.45, benchY + 0.34, -0.18),
    ]);
    const collectorArrows = createCurrentArrows(collectorCurve, 6, 0x34d399);
    scene.add(collectorArrows.group);
    let arrowPhase = 0;

    // Crisp floating labels (scale.x >= 1.1, y <= 2.55)
    const lblStatus = createDynamicLabel('LINÉAIRE · I_C = 40.0 mA', '#38bdf8');
    lblStatus.sprite.position.set(0, 2.38, 0);
    lblStatus.sprite.scale.set(2.15, 0.44, 1);

    const lblLamp = createDynamicLabel('LAMPE : 33 %', '#fbbf24');
    lblLamp.sprite.position.set(2.9, 1.78, -0.2);
    lblLamp.sprite.scale.set(1.5, 0.34, 1);

    scene.add(lblStatus.sprite, lblLamp.sprite);

    return {
      scene,
      cameraPos: [0, 3.8, 6.2] as [number, number, number],
      targetPos: [0, 0.85, 0.1] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const uBE = params.uBE ?? 0.7;
        const iB = params.iB ?? 0.4;
        const beta = params.beta ?? 100;

        const blocked = uBE < 0.6;
        const iBEff = blocked ? 0 : iB;
        const iCLin = beta * iBEff;
        const saturated = !blocked && iCLin >= 120;
        const iC = blocked ? 0 : Math.min(120, iCLin);
        const normIC = iC / 120;

        // Update lamp glow & point light
        filamentMat.emissiveIntensity = blocked ? 0.05 : 0.35 + normIC * 3.4;
        filamentMat.color.setHex(blocked ? 0x475569 : saturated ? 0xffffff : 0xfde047);
        lampLight.intensity = blocked ? 0 : 0.6 + normIC * 4.5;

        // Update multimeters
        meterIB.setReading(`${iBEff.toFixed(2)} mA`, blocked ? '#94a3b8' : '#fbbf24');
        meterIC.setReading(`${iC.toFixed(1)} mA`, saturated ? '#4ade80' : '#38bdf8');

        // Animate collector current arrows
        if (playing && !blocked && normIC > 0.01) {
          arrowPhase = (arrowPhase + dt * (0.25 + normIC * 1.15)) % 1;
        }
        collectorArrows.update(arrowPhase, !blocked && normIC > 0.01);

        const inGoal = isReal && !blocked && saturated;
        lblStatus.setText(
          inGoal
            ? `SATURATION OK · I_C = 120 mA`
            : blocked
            ? `BLOQUÉ (U_BE < 0.6 V) · I_C = 0 mA`
            : saturated
            ? `SATURÉ · I_C = 120.0 mA (max)`
            : `LINÉAIRE · I_C = β·I_B = ${iC.toFixed(1)} mA`,
          inGoal || saturated ? '#4ade80' : blocked ? '#fb7185' : '#38bdf8'
        );
        lblLamp.setText(
          blocked ? 'LAMPE : ÉTEINTE' : `LAMPE : ${Math.round(normIC * 100)} %`,
          blocked ? '#94a3b8' : saturated ? '#4ade80' : '#fbbf24'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. OP-AMP AMPLIFIER — LM741 DIP-8 IC + R1/R2 IEC Resistors + Transfer Monitor
  // ==========================================================================
  if (labId === 'op-amp-amplifier') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.6, 5.0);
    scene.add(table);

    const benchY = 0.16;
    const brushedTex = createBrushedMetalTexture('#cbd5e1');
    textures.push(brushedTex);

    // Main Electronic Breadboard / PCB
    const pcb = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 0.14, 3.0),
      new THREE.MeshStandardMaterial({ color: 0x0f2942, roughness: 0.42, metalness: 0.22 })
    );
    pcb.position.set(-1.1, benchY + 0.07, 0.25);
    pcb.castShadow = true;
    pcb.receiveShadow = true;
    scene.add(pcb);

    // LM741 DIP-8 IC Package in center of PCB
    const icGroup = new THREE.Group();
    icGroup.position.set(-1.1, benchY + 0.14, 0.25);

    const icBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.34, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.35, metalness: 0.15 })
    );
    icBody.position.y = 0.28;
    icBody.castShadow = true;
    icGroup.add(icBody);

    // Pin-1 orientation notch & white dot
    const pinDot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 0.02, 12),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 })
    );
    pinDot.position.set(-0.52, 0.455, 0.25);
    icGroup.add(pinDot);

    // Top silkscreen "LM741 AOP ±15V"
    const icCanvas = document.createElement('canvas');
    icCanvas.width = 256;
    icCanvas.height = 140;
    const iCtx = icCanvas.getContext('2d')!;
    iCtx.fillStyle = '#0f172a';
    iCtx.fillRect(0, 0, 256, 140);
    iCtx.fillStyle = '#f8fafc';
    iCtx.font = 'bold 38px Inter, monospace';
    iCtx.textAlign = 'center';
    iCtx.fillText('LM741', 128, 56);
    iCtx.fillStyle = '#38bdf8';
    iCtx.font = 'bold 26px Inter, monospace';
    iCtx.fillText('AOP ±15 V', 128, 108);
    const icTex = new THREE.CanvasTexture(icCanvas);
    icTex.colorSpace = THREE.SRGBColorSpace;
    textures.push(icTex);

    const icTop = new THREE.Mesh(
      new THREE.PlaneGeometry(1.28, 0.72),
      new THREE.MeshBasicMaterial({ map: icTex })
    );
    icTop.rotation.x = -Math.PI / 2;
    icTop.position.y = 0.455;
    icGroup.add(icTop);

    // 8 metallic DIP pins (4 per side)
    const pinMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.2,
    });
    for (let i = 0; i < 4; i++) {
      const px = -0.45 + i * 0.3;
      [-0.48, 0.48].forEach((pz) => {
        const pin = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.28, 0.08), pinMat);
        pin.position.set(px, 0.14, pz);
        pin.castShadow = true;
        icGroup.add(pin);
      });
    }
    scene.add(icGroup);

    // Realistic IEC Resistors R1 and R2 on the PCB
    const res1 = createRealisticResistor([-2.45, benchY + 0.14, 1.15]);
    res1.group.scale.setScalar(0.75);
    const res2 = createRealisticResistor([0.25, benchY + 0.14, -0.65]);
    res2.group.scale.setScalar(0.75);
    scene.add(res1.group, res2.group);

    // Feedback & input wires
    scene.add(
      createWire(
        [
          [-3.2, benchY + 0.2, 0.25],
          [-2.2, benchY + 0.32, 0.25],
          [-1.55, benchY + 0.28, 0.65],
        ],
        0x38bdf8
      ),
      createWire(
        [
          [-1.8, benchY + 0.28, 1.15],
          [-1.25, benchY + 0.32, 0.72],
        ],
        0xf59e0b
      ),
      createWire(
        [
          [-0.65, benchY + 0.28, -0.2],
          [-0.35, benchY + 0.35, -0.65],
        ],
        0x34d399
      ),
      createWire(
        [
          [0.9, benchY + 0.3, -0.65],
          [1.4, benchY + 0.32, 0.15],
          [1.9, benchY + 0.3, 0.35],
        ],
        0xef4444
      )
    );

    // Right: Laboratory Oscilloscope / Transfer Curve Monitor
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(2.85, benchY, 0.05);
    monitorGroup.rotation.y = -0.26;

    const casing = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 1.85, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.35 })
    );
    casing.position.y = 0.94;
    casing.castShadow = true;
    casing.receiveShadow = true;
    monitorGroup.add(casing);

    const monitor = createOpAmpMonitor();
    textures.push(monitor.texture);
    monitor.mesh.position.set(0, 1.0, 0.435);
    monitorGroup.add(monitor.mesh);

    // Status LED on oscilloscope bezel (green = linear, red = saturated)
    const satLedMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x34d399,
      emissiveIntensity: 1.4,
    });
    const satLed = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 12), satLedMat);
    satLed.position.set(1.08, 0.18, 0.44);
    monitorGroup.add(satLed);
    scene.add(monitorGroup);

    // Labels
    const lblStatus = createDynamicLabel('LINÉAIRE · Av = 4.0 · Us = +8.0 V', '#34d399');
    lblStatus.sprite.position.set(-0.2, 2.38, 0);
    lblStatus.sprite.scale.set(2.35, 0.44, 1);

    const lblR1 = createDynamicLabel('R₁ = 2.0 kΩ', '#fbbf24');
    lblR1.sprite.position.set(-2.45, 0.95, 1.35);
    lblR1.sprite.scale.set(1.25, 0.3, 1);

    const lblR2 = createDynamicLabel('R₂ = 6.0 kΩ', '#38bdf8');
    lblR2.sprite.position.set(0.25, 0.95, -0.85);
    lblR2.sprite.scale.set(1.25, 0.3, 1);

    scene.add(lblStatus.sprite, lblR1.sprite, lblR2.sprite);

    return {
      scene,
      cameraPos: [0.2, 3.6, 6.4] as [number, number, number],
      targetPos: [0.1, 0.9, 0.1] as [number, number, number],
      update: (_dt: number, _elapsed: number, params: Record<string, number>) => {
        const uE = params.uE ?? 2;
        const r1 = Math.max(0.5, params.r1 ?? 2);
        const r2 = Math.max(0.5, params.r2 ?? 6);
        const av = 1 + r2 / r1;
        const uSLin = av * uE;
        const uS = Math.max(-15, Math.min(15, uSLin));
        const isSat = Math.abs(uSLin) >= 15;

        res1.setResistance(r1 * 1000);
        res2.setResistance(r2 * 1000);
        monitor.updateScreen(uE, uS, av, isSat);

        satLedMat.color.setHex(isSat ? 0xf43f5e : 0x34d399);
        satLedMat.emissive.setHex(isSat ? 0xf43f5e : 0x34d399);

        lblR1.setText(`R₁ = ${r1.toFixed(1)} kΩ`, '#fbbf24');
        lblR2.setText(`R₂ = ${r2.toFixed(0)} kΩ`, '#38bdf8');

        const inGoal = isReal && Math.abs(uE - 2.0) <= 0.15 && uS >= 9.5 && uS <= 10.5 && !isSat;
        lblStatus.setText(
          inGoal
            ? `OBJECTIF OK · Av = ${av.toFixed(1)} · Us = +${uS.toFixed(1)} V`
            : isSat
            ? `SATURÉ · Us = ${uS > 0 ? '+15.0' : '-15.0'} V (Av=${av.toFixed(1)})`
            : `LINÉAIRE · Av = ${av.toFixed(2)} · Us = ${uS >= 0 ? '+' : ''}${uS.toFixed(1)} V`,
          inGoal ? '#4ade80' : isSat ? '#fb7185' : '#38bdf8'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. HYDRODISTILLATION & SEPARATING FUNNEL — Heating Mantle + Condenser + Phases
  // ==========================================================================
  if (labId === 'extraction-hydrodistillation') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.8, 4.8);
    scene.add(table);

    const benchY = 0.16;
    const glassMat = createGlassMaterial(1.48, 0xe0f2fe, 0.28);
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.78,
      roughness: 0.26,
    });

    // Left: Heating Mantle + Round-bottom Boiling Flask
    const mantle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.85, 0.56, 28),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.35 })
    );
    mantle.position.set(-2.75, benchY + 0.28, 0);
    mantle.castShadow = true;
    scene.add(mantle);

    const heaterGlowMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xea580c,
      emissiveIntensity: 1.2,
    });
    const heaterRing = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.055, 12, 28), heaterGlowMat);
    heaterRing.rotation.x = Math.PI / 2;
    heaterRing.position.set(-2.75, benchY + 0.58, 0);
    scene.add(heaterRing);

    const flaskGlass = new THREE.Mesh(new THREE.SphereGeometry(0.68, 28, 24), glassMat);
    flaskGlass.position.set(-2.75, benchY + 1.02, 0);
    flaskGlass.castShadow = true;
    scene.add(flaskGlass);

    // Simmering water + petals inside flask
    const boilLiquidMat = createRealisticWaterMaterial(0x38bdf8, 0.72);
    const boilLiquid = new THREE.Mesh(
      new THREE.SphereGeometry(0.62, 24, 18, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58),
      boilLiquidMat
    );
    boilLiquid.position.set(-2.75, benchY + 1.02, 0);
    scene.add(boilLiquid);

    // Plant petals floating in flask
    const petalMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.65 });
    const petals: THREE.Mesh[] = [];
    for (let i = 0; i < 14; i++) {
      const p = new THREE.Mesh(new THREE.DodecahedronGeometry(0.065, 0), petalMat);
      const a = (i / 14) * Math.PI * 2;
      p.position.set(
        -2.75 + Math.cos(a) * (0.18 + (i % 3) * 0.12),
        benchY + 0.96,
        Math.sin(a) * (0.18 + (i % 3) * 0.12)
      );
      scene.add(p);
      petals.push(p);
    }

    // Vertical distillation column neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 1.05, 18), glassMat);
    neck.position.set(-2.75, benchY + 2.02, 0);
    neck.castShadow = true;
    scene.add(neck);

    // Angled Liebig Condenser (inner vapor tube + outer cooling water jacket)
    const condGroup = new THREE.Group();
    condGroup.position.set(-0.55, benchY + 1.88, 0);
    condGroup.rotation.z = -0.34;

    const innerTube = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.65, 16), glassMat);
    innerTube.rotation.z = Math.PI / 2;
    innerTube.castShadow = true;

    const jacketWaterMat = createLiquidMaterial(0x0284c7, 0.48);
    const jacketWater = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 2.75, 20),
      jacketWaterMat
    );
    jacketWater.rotation.z = Math.PI / 2;

    const outerJacket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.25, 2.8, 22),
      glassMat
    );
    outerJacket.rotation.z = Math.PI / 2;
    outerJacket.castShadow = true;

    condGroup.add(innerTube, jacketWater, outerJacket);
    scene.add(condGroup);

    // Support stand for condenser
    const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 12), metalMat);
    standRod.position.set(-0.55, benchY + 1.2, -0.55);
    standRod.castShadow = true;
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.7), metalMat);
    standBase.position.set(-0.55, benchY + 0.04, -0.55);
    scene.add(standRod, standBase);

    // Right: Receiving Separating Funnel (Ampoule à décanter) showing 2 clear phases
    const funnelX = 2.35;
    const funnelStand = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 12), metalMat);
    funnelStand.position.set(funnelX + 0.72, benchY + 1.2, 0);
    funnelStand.castShadow = true;
    const funnelRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.035, 10, 24), metalMat);
    funnelRing.rotation.x = Math.PI / 2;
    funnelRing.position.set(funnelX, benchY + 1.25, 0);
    scene.add(funnelStand, funnelRing);

    const funnelCone = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.35, 28, 1, true), glassMat);
    funnelCone.rotation.x = Math.PI;
    funnelCone.position.set(funnelX, benchY + 1.05, 0);
    funnelCone.castShadow = true;
    const funnelTop = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), glassMat);
    funnelTop.position.set(funnelX, benchY + 1.72, 0);
    scene.add(funnelCone, funnelTop);

    // Bottom Aqueous Phase (Hydrosol)
    const hydrosolMat = createLiquidMaterial(0x38bdf8, 0.55);
    const hydrosolMesh = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.75, 24), hydrosolMat);
    hydrosolMesh.rotation.x = Math.PI;
    hydrosolMesh.position.set(funnelX, benchY + 0.85, 0);
    scene.add(hydrosolMesh);

    // Top Organic Phase (Essential Oil floating on top, ρ < 1)
    const oilMat = createLiquidMaterial(0xf59e0b, 0.86);
    const oilMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.38, 0.22, 24), oilMat);
    oilMesh.position.set(funnelX, benchY + 1.34, 0);
    scene.add(oilMesh);

    // Animated steam / distillate droplets
    const steamSpheres: THREE.Mesh[] = [];
    const steamMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.45,
      roughness: 0.9,
    });
    for (let i = 0; i < 12; i++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), steamMat);
      scene.add(s);
      steamSpheres.push(s);
    }

    const dropMat = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.15 });
    const dropMesh = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), dropMat);
    scene.add(dropMesh);

    // Labels
    const lblStatus = createDynamicLabel('HYDRODISTILLATION · 100 °C', '#38bdf8');
    lblStatus.sprite.position.set(-0.2, 2.65, 0);
    lblStatus.sprite.scale.set(2.3, 0.44, 1);

    const lblPhases = createDynamicLabel('HUILE ESS. (HAUT) / HYDROLAT', '#fbbf24');
    lblPhases.sprite.position.set(funnelX, 2.38, 0);
    lblPhases.sprite.scale.set(1.9, 0.38, 1);

    scene.add(lblStatus.sprite, lblPhases.sprite);

    return {
      scene,
      cameraPos: [0, 3.2, 6.9] as [number, number, number],
      targetPos: [-0.2, 1.25, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const temp = params.heaterTemp ?? 100;
        const cooling = Math.round(params.coolingWater ?? 1) === 1;
        const plantIdx = Math.round(params.plant ?? 0);

        const boilFactor = temp < 80 ? 0 : Math.min(1.08, Math.pow((temp - 80) / 20, 1.35));
        const condEff = temp < 80 ? 0 : cooling ? (temp > 105 ? 0.88 : 0.94) : 0.14;
        const yieldScale = Math.max(0.05, boilFactor * condEff);

        // Heater glow
        const heatNorm = Math.max(0, (temp - 40) / 70);
        heaterGlowMat.emissiveIntensity = 0.15 + heatNorm * 2.4;

        // Plant colors (orange blossom = golden amber, lavender = violet)
        const oilColor = plantIdx === 1 ? 0xa855f7 : 0xf59e0b;
        petalMat.color.setHex(plantIdx === 1 ? 0xc084fc : 0xfde047);
        oilMat.color.setHex(oilColor);
        dropMat.color.setHex(oilColor);

        // Cooling water jacket visibility
        jacketWaterMat.opacity = cooling ? 0.56 : 0.06;
        jacketWaterMat.color.setHex(cooling ? 0x0ea5e9 : 0x64748b);

        // Scale collected layers in separating funnel
        hydrosolMesh.visible = yieldScale > 0.08;
        oilMesh.visible = yieldScale > 0.08;
        hydrosolMesh.scale.set(0.5 + yieldScale * 0.5, 0.35 + yieldScale * 0.72, 0.5 + yieldScale * 0.5);
        const oilThick = (plantIdx === 1 ? 1.35 : 0.95) * (0.25 + yieldScale * 0.95);
        oilMesh.scale.set(0.65 + yieldScale * 0.35, oilThick, 0.65 + yieldScale * 0.35);
        oilMesh.position.y = benchY + 1.05 + yieldScale * 0.36;

        // Animate petals simmering & steam/drops
        const tAnim = playing ? elapsed : 0;
        petals.forEach((p, idx) => {
          const jitter = boilFactor > 0.05 ? Math.sin(tAnim * 6 + idx) * 0.05 * boilFactor : 0;
          p.position.y = benchY + 0.94 + jitter;
        });

        // Escaping steam when boiling & cooling water OFF, or gentle vapor inside neck
        steamSpheres.forEach((s, idx) => {
          const active = boilFactor > 0.08;
          s.visible = active;
          if (!active) return;
          const phase = (tAnim * 0.9 + idx / steamSpheres.length) % 1;
          if (!cooling) {
            // Plume escaping out of condenser tip
            s.position.set(
              1.35 + phase * 0.75 + Math.sin(tAnim * 3 + idx) * 0.12,
              benchY + 1.45 + phase * 1.15,
              Math.cos(tAnim * 2.5 + idx) * 0.12
            );
            s.scale.setScalar(0.6 + phase * 1.2);
          } else {
            // Vapor traveling inside neck
            s.position.set(
              -2.75 + Math.sin(idx) * 0.04,
              benchY + 1.55 + phase * 0.95,
              Math.cos(idx) * 0.04
            );
            s.scale.setScalar(0.55);
          }
        });

        // Falling distillate droplet into funnel
        dropMesh.visible = boilFactor > 0.1 && cooling;
        if (dropMesh.visible) {
          const dPhase = (tAnim * 1.8) % 1;
          dropMesh.position.set(funnelX - 0.15, benchY + 1.9 - dPhase * 0.45, 0);
        }

        const inGoal = isReal && plantIdx === 1 && cooling && temp >= 95 && temp <= 105;
        lblStatus.setText(
          inGoal
            ? `EXTRACTION OK · Lavande (${temp} °C)`
            : !cooling && boilFactor > 0.1
            ? `ALERTE : EAU FROIDE COUPÉE (Vapeur perdue)`
            : `${plantIdx === 1 ? 'Lavande' : "Fleur d'oranger"} · T = ${temp} °C`,
          inGoal ? '#4ade80' : !cooling && boilFactor > 0.1 ? '#fb7185' : '#38bdf8'
        );
        lblPhases.setText(
          yieldScale < 0.1
            ? 'EN ATTENTE D’ÉBULLITION'
            : plantIdx === 1
            ? 'HE Lavande (ρ=0.88) / Eau'
            : 'Néroli (ρ=0.87) / Eau',
          plantIdx === 1 ? '#c084fc' : '#fbbf24'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. PERIODIC TABLE 3D (Z = 1..18) — 3×8 Glowing Tiles + Live 3D Bohr Atom
  // ==========================================================================
  if (labId === 'periodic-table-3d') {
    const scene = createBaseLabScene();
    const table = createLabTable(10.2, 5.2);
    scene.add(table);

    const benchY = 0.16;

    // Left/Center: 3D Architectural Periodic Table (3 periods × 8 groups)
    const boardGroup = new THREE.Group();
    boardGroup.position.set(-1.55, benchY + 0.08, 0.15);

    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.14, 2.55),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.4 })
    );
    plinth.position.y = 0.07;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    boardGroup.add(plinth);

    const tileMeshes: Record<number, { mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; baseY: number }> = {};
    for (let z = 1; z <= 18; z++) {
      const el = PERIODIC_ELEMENTS_18[z];
      const tex = createElementTileTexture(el.z, el.symbol, el.color);
      textures.push(tex);

      const sideMat = new THREE.MeshStandardMaterial({
        color: el.hex,
        emissive: el.hex,
        emissiveIntensity: 0.15,
        roughness: 0.35,
        metalness: 0.4,
      });
      const topMat = new THREE.MeshStandardMaterial({
        map: tex,
        emissive: new THREE.Color(el.hex),
        emissiveIntensity: 0.1,
        roughness: 0.3,
        metalness: 0.15,
      });

      const tile = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.22, 0.58), [
        sideMat,
        sideMat,
        topMat,
        sideMat,
        sideMat,
        sideMat,
      ]);
      const colX = (el.group - 4.5) * 0.66;
      const rowZ = (el.period - 2) * 0.72;
      const baseY = 0.25;
      tile.position.set(colX, baseY, rowZ);
      tile.castShadow = true;
      tile.receiveShadow = true;
      boardGroup.add(tile);
      tileMeshes[z] = { mesh: tile, mat: sideMat, baseY };
    }
    scene.add(boardGroup);

    // Right: Live Rotating 3D Bohr Atom Model (Nucleus + K, L, M shells + 18 electrons)
    const atomGroup = new THREE.Group();
    atomGroup.position.set(2.95, benchY + 1.38, 0.1);
    scene.add(atomGroup);

    // Pedestal under atom
    const atomBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.9, 0.12, 28),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.28 })
    );
    atomBase.position.set(2.95, benchY + 0.06, 0.1);
    atomBase.castShadow = true;
    scene.add(atomBase);

    const nucleusMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.45,
      roughness: 0.3,
      metalness: 0.2,
    });
    const nucleus = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 20), nucleusMat);
    nucleus.castShadow = true;
    atomGroup.add(nucleus);

    // 3 concentric orbital rings (K, L, M)
    const shellRadii = [0.58, 0.95, 1.32];
    const shellColors = [0x38bdf8, 0xfbbf24, 0x34d399];
    const shellRings: THREE.Mesh[] = [];
    const shellElectrons: THREE.Mesh[][] = [[], [], []];

    shellRadii.forEach((r, sIdx) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.016, 10, 48),
        new THREE.MeshStandardMaterial({
          color: shellColors[sIdx],
          emissive: shellColors[sIdx],
          emissiveIntensity: 0.4,
        })
      );
      atomGroup.add(ring);
      shellRings.push(ring);

      const maxE = sIdx === 0 ? 2 : 8;
      const eMat = new THREE.MeshStandardMaterial({
        color: shellColors[sIdx],
        emissive: shellColors[sIdx],
        emissiveIntensity: 0.85,
        roughness: 0.2,
      });
      for (let i = 0; i < maxE; i++) {
        const eMesh = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 12), eMat);
        eMesh.castShadow = true;
        atomGroup.add(eMesh);
        shellElectrons[sIdx].push(eMesh);
      }
    });

    // Crisp labels
    const lblStatus = createDynamicLabel('Na (Z=11) · (K)² (L)⁸ (M)¹', '#38bdf8');
    lblStatus.sprite.position.set(0.3, 2.55, 0);
    lblStatus.sprite.scale.set(2.4, 0.44, 1);

    const lblIon = createDynamicLabel('Période 3 · Groupe 1 · Ion Na⁺', '#fbbf24');
    lblIon.sprite.position.set(2.95, 0.52, 0.95);
    lblIon.sprite.scale.set(1.9, 0.36, 1);

    scene.add(lblStatus.sprite, lblIon.sprite);

    return {
      scene,
      cameraPos: [0.3, 4.4, 6.6] as [number, number, number],
      targetPos: [0.3, 0.9, 0.15] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const z = Math.max(1, Math.min(18, Math.round(params.atomicZ ?? 11)));
        const el = PERIODIC_ELEMENTS_18[z];

        // Lift & glow selected tile
        for (let zi = 1; zi <= 18; zi++) {
          const entry = tileMeshes[zi];
          const isSel = zi === z;
          entry.mesh.position.y = entry.baseY + (isSel ? 0.28 : 0);
          entry.mat.emissiveIntensity = isSel ? 0.95 : 0.12;
        }

        // Nucleus color & size subtly reflect element
        nucleusMat.color.setHex(el.hex);
        nucleusMat.emissive.setHex(el.hex);
        nucleus.scale.setScalar(0.85 + (z / 18) * 0.45);

        // Update K, L, M shells & orbiting electrons
        const tAnim = playing ? elapsed : 0;
        el.shells.forEach((count, sIdx) => {
          shellRings[sIdx].visible = count > 0;
          const r = shellRadii[sIdx];
          const speed = (1.5 - sIdx * 0.35) * (sIdx % 2 === 0 ? 1 : -1);
          shellElectrons[sIdx].forEach((eMesh, eIdx) => {
            eMesh.visible = eIdx < count;
            if (eMesh.visible) {
              const angle = (eIdx / Math.max(1, count)) * Math.PI * 2 + tAnim * speed;
              eMesh.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
            }
          });
        });

        atomGroup.rotation.y = Math.sin(tAnim * 0.4) * 0.32;

        const inGoal = isReal && z === 17;
        lblStatus.setText(
          inGoal
            ? `BRAVO ! Cl (Z=17) · Halogène Période 3`
            : `${el.symbol} (Z=${z}) · ${formatShellStructure(el.shells)}`,
          inGoal ? '#4ade80' : el.color
        );
        lblIon.setText(
          `P${el.period} · G${el.group} · ${el.ionFr}`,
          el.color
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 5. CHEMICAL STOICHIOMETRY BILAN — Glass Reactor + 4 Live 3D Mole Columns
  // ==========================================================================
  const scene = createBaseLabScene();
  const table = createLabTable(9.6, 5.0);
  scene.add(table);

  const benchY = 0.16;
  const glassMat = createGlassMaterial(1.48, 0xe0f2fe, 0.25);

  // Left: Cylindrical Glass Chemical Reactor with animated gas molecules
  const reactorX = -2.35;
  const reactorBase = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.26, 0.18, 32),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.28 })
  );
  reactorBase.position.set(reactorX, benchY + 0.09, 0);
  reactorBase.castShadow = true;
  scene.add(reactorBase);

  const reactorVessel = new THREE.Mesh(
    new THREE.CylinderGeometry(1.12, 1.12, 2.05, 32, 1, true),
    glassMat
  );
  reactorVessel.position.set(reactorX, benchY + 1.2, 0);
  reactorVessel.castShadow = true;
  const reactorCap = new THREE.Mesh(
    new THREE.CylinderGeometry(1.16, 1.16, 0.12, 32),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
  );
  reactorCap.position.set(reactorX, benchY + 2.24, 0);
  scene.add(reactorVessel, reactorCap);

  // Animated 3D molecule particles inside reactor (CH4 amber, O2 rose, CO2 sky, H2O emerald)
  const speciesColors = [0xf59e0b, 0xf43f5e, 0x38bdf8, 0x34d399];
  const molParticles: { mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; seed: number }[] = [];
  for (let i = 0; i < 24; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: speciesColors[i % 4],
      emissive: speciesColors[i % 4],
      emissiveIntensity: 0.35,
      roughness: 0.25,
    });
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), mat);
    m.castShadow = true;
    scene.add(m);
    molParticles.push({ mesh: m, mat, seed: i * 1.37 });
  }

  // Right: 4 Graduated 3D Stoichiometric Mole Columns (CH4, O2, CO2, H2O)
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 0.18, 1.8),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.35 })
  );
  plinth.position.set(1.85, benchY + 0.09, 0);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  scene.add(plinth);

  const barDefs = [
    { name: 'CH₄', color: 0xf59e0b, hexStr: '#f59e0b', x: 0.35 },
    { name: 'O₂', color: 0xf43f5e, hexStr: '#f43f5e', x: 1.35 },
    { name: 'CO₂', color: 0x38bdf8, hexStr: '#38bdf8', x: 2.35 },
    { name: 'H₂O', color: 0x34d399, hexStr: '#34d399', x: 3.35 },
  ];

  const barMeshes: THREE.Mesh[] = [];
  const barLabels: { sprite: THREE.Sprite; setText: (t: string, c?: string) => void }[] = [];

  barDefs.forEach((b) => {
    // Transparent graduated cylinder sheath
    const sheath = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.05, 20), glassMat);
    sheath.position.set(b.x, benchY + 1.2, 0);
    scene.add(sheath);

    // Dynamic mole bar column
    const barGeo = new THREE.CylinderGeometry(0.26, 0.26, 1, 20);
    barGeo.translate(0, 0.5, 0);
    const bar = new THREE.Mesh(
      barGeo,
      new THREE.MeshStandardMaterial({
        color: b.color,
        emissive: b.color,
        emissiveIntensity: 0.35,
        roughness: 0.3,
        metalness: 0.2,
      })
    );
    bar.position.set(b.x, benchY + 0.19, 0);
    bar.castShadow = true;
    scene.add(bar);
    barMeshes.push(bar);

    const lbl = createDynamicLabel(`${b.name}: 0.0`, b.hexStr);
    lbl.sprite.position.set(b.x, benchY + 0.45, 1.05);
    lbl.sprite.scale.set(1.18, 0.28, 1);
    scene.add(lbl.sprite);
    barLabels.push(lbl);
  });

  const lblStatus = createDynamicLabel('x_max = 1.50 mol · O₂ limitant', '#34d399');
  lblStatus.sprite.position.set(0.2, 2.65, 0);
  lblStatus.sprite.scale.set(2.4, 0.44, 1);
  scene.add(lblStatus.sprite);

  return {
    scene,
    cameraPos: [0.1, 3.6, 6.6] as [number, number, number],
    targetPos: [0.1, 1.05, 0] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const nA = params.nA ?? 2.0;
      const nB = params.nB ?? 3.0;
      const xMax = Math.min(nA, nB / 2);
      const isStoich = Math.abs(nA - nB / 2) < 0.05;

      const nfCH4 = Math.max(0, nA - xMax);
      const nfO2 = Math.max(0, nB - 2 * xMax);
      const nfCO2 = xMax;
      const nfH2O = 2 * xMax;

      const vals = [nfCH4, nfO2, nfCO2, nfH2O];
      const maxScale = Math.max(8, nA, nB, nfH2O);

      vals.forEach((v, idx) => {
        const h = Math.max(0.04, (v / maxScale) * 1.95);
        barMeshes[idx].scale.set(1, h, 1);
        barLabels[idx].setText(`${barDefs[idx].name}: ${v.toFixed(2)}`, barDefs[idx].hexStr);
      });

      // Update reactor particle colors proportionally to final species composition
      const totalMoles = Math.max(0.01, nfCH4 + nfO2 + nfCO2 + nfH2O);
      const c1 = Math.round((nfCH4 / totalMoles) * molParticles.length);
      const c2 = c1 + Math.round((nfO2 / totalMoles) * molParticles.length);
      const c3 = c2 + Math.round((nfCO2 / totalMoles) * molParticles.length);

      const tAnim = playing ? elapsed : 0;
      molParticles.forEach((p, idx) => {
        const spIdx = idx < c1 ? 0 : idx < c2 ? 1 : idx < c3 ? 2 : 3;
        p.mat.color.setHex(speciesColors[spIdx]);
        p.mat.emissive.setHex(speciesColors[spIdx]);

        const angle = p.seed + tAnim * (0.8 + (idx % 3) * 0.25);
        const rad = 0.28 + ((idx * 17) % 10) * 0.068;
        const yOff = 0.35 + ((Math.sin(tAnim * 1.2 + p.seed) + 1) * 0.5) * 1.45;
        p.mesh.position.set(
          reactorX + Math.cos(angle) * rad,
          benchY + yOff,
          Math.sin(angle) * rad
        );
      });

      const inGoal = isReal && isStoich && xMax >= 2.0;
      const limText = isStoich
        ? 'Mélange stœchiométrique'
        : nA < nB / 2
        ? 'CH₄ limitant'
        : 'O₂ limitant';
      lblStatus.setText(
        inGoal
          ? `STŒCHIOMÉTRIE OK · x_max = ${xMax.toFixed(2)} mol`
          : `x_max = ${xMax.toFixed(2)} mol · ${limText}`,
        inGoal || isStoich ? '#4ade80' : '#fbbf24'
      );
    },
    dispose: () => {
      textures.forEach((t) => t.dispose());
      disposeScene(scene);
    },
  };
}
