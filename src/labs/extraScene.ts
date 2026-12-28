import * as THREE from 'three';
import { LabMode } from '../types/lab';
import { stepLaplaceRail } from '../physics/electromagnetism';
import { stepVerticalFall } from '../physics/mechanics';
import {
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createRealisticGenerator,
  createTextSprite,
  createWire,
  disposeScene,
} from './sceneHelpers';

function createVerticalArrow(color: number, pointDown = true): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    roughness: 0.3,
  });
  const dir = pointDown ? -1 : 1;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 12), mat);
  shaft.position.y = dir * 0.5;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 14), mat);
  tip.rotation.x = pointDown ? Math.PI : 0;
  tip.position.y = dir * 1.12;
  group.add(shaft, tip);
  return group;
}

function createHorizontalArrow(color: number): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.5,
    roughness: 0.3,
  });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 12), mat);
  shaft.rotation.z = -Math.PI / 2;
  shaft.position.x = 0.5;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.3, 14), mat);
  tip.rotation.z = -Math.PI / 2;
  tip.position.x = 1.14;
  group.add(shaft, tip);
  return group;
}

function createPrismGeometry(apexDeg: number): THREE.ExtrudeGeometry {
  const A = (apexDeg * Math.PI) / 180;
  const halfA = A / 2;
  const height = 1.75;
  const halfBase = Math.tan(halfA) * height;
  const yTop = height * 0.58;
  const yBot = yTop - height;

  const shape = new THREE.Shape();
  shape.moveTo(0, yTop);
  shape.lineTo(-halfBase, yBot);
  shape.lineTo(halfBase, yBot);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.4, bevelEnabled: false });
  geo.translate(0, 0, -0.7);
  return geo;
}

export function createExtraScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';

  // 1. AMPLITUDE MODULATION (AM) — 3D Radio Oscillator/Antenna + Live Animated 3D AM Wave & Envelope
  if (labId === 'amplitude-modulation') {
    scene.add(createLabTable(9.6, 4.4));

    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.2,
    });

    if (isReal) {
      // Radio broadcast tower (left)
      const towerGroup = new THREE.Group();
      const segColors = [0xef4444, 0xf8fafc, 0xef4444, 0xf8fafc];
      for (let i = 0; i < 4; i++) {
        const rBot = 0.55 - i * 0.1;
        const rTop = 0.45 - i * 0.1;
        const seg = new THREE.Mesh(
          new THREE.CylinderGeometry(rTop, rBot, 0.72, 6, 1, true),
          new THREE.MeshStandardMaterial({ color: segColors[i], wireframe: true })
        );
        seg.position.y = 0.52 + i * 0.72;
        towerGroup.add(seg);
      }
      const mast = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.05, 0.75, 10),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8 })
      );
      mast.position.y = 3.4;
      towerGroup.add(mast);

      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), beaconMat);
      beacon.position.y = 3.82;
      towerGroup.add(beacon);
      towerGroup.position.set(-3.6, 0, 0);
      scene.add(towerGroup);

      const tLabel = createTextSprite('Tour Radio AM', '#fca5a5');
      tLabel.position.set(-3.6, 4.25, 0);
      scene.add(tLabel);

      // Stylized AM Radio Receiver (right)
      const radio = new THREE.Mesh(
        new THREE.BoxGeometry(1.3, 0.95, 0.65),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.6, metalness: 0.2 })
      );
      radio.position.set(3.6, 0.65, 0);
      scene.add(radio);

      const grille = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.58, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 })
      );
      grille.position.set(3.35, 0.65, 0.34);
      const dial = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.24, 0.06),
        new THREE.MeshStandardMaterial({ color: 0xfef3c7, emissive: 0xfbbf24, emissiveIntensity: 0.5 })
      );
      dial.position.set(3.92, 0.78, 0.34);
      const rxAnt = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02, 0.03, 1.5, 8),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9 })
      );
      rxAnt.position.set(4.05, 1.85, -0.15);
      rxAnt.rotation.z = -0.18;
      scene.add(grille, dial, rxAnt);

      const rLabel = createTextSprite('Récepteur AM', '#fde68a');
      rLabel.position.set(3.6, 2.75, 0);
      scene.add(rLabel);
    } else {
      // Lab mode: AM Oscillator/Modulator Box + Emitting Antenna
      const oscBox = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 1.05, 1.0),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.5 })
      );
      oscBox.position.set(-3.55, 0.68, 0);
      scene.add(oscBox);

      const oscScreen = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.45, 0.05),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.7 })
      );
      oscScreen.position.set(-3.55, 0.8, 0.51);
      scene.add(oscScreen);

      const antenna = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.055, 2.0, 12),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
      );
      antenna.position.set(-3.55, 2.15, 0);
      scene.add(antenna);

      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), beaconMat);
      tip.position.set(-3.55, 3.2, 0);
      scene.add(tip);

      const oLabel = createTextSprite('Modulateur AM', '#38bdf8');
      oLabel.position.set(-3.55, 3.65, 0);
      scene.add(oLabel);
    }

    // Center axis baseline for the 3D AM wave
    const baseline = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-2.6, 1.85, 0),
        new THREE.Vector3(2.8, 1.85, 0),
      ]),
      new THREE.LineDashedMaterial({ color: 0x64748b, dashSize: 0.16, gapSize: 0.1 })
    );
    baseline.computeLineDistances();
    scene.add(baseline);

    // Animated 3D AM carrier wave + upper & lower envelope curves
    const waveMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
    const envMat = new THREE.LineBasicMaterial({ color: 0xfbbf24 });
    const carrierLine = new THREE.Line(new THREE.BufferGeometry(), waveMat);
    const upperEnvLine = new THREE.Line(new THREE.BufferGeometry(), envMat);
    const lowerEnvLine = new THREE.Line(new THREE.BufferGeometry(), envMat);
    scene.add(carrierLine, upperEnvLine, lowerEnvLine);

    // Emitting radio rings around antenna tip
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 });
    const rings: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.018, 8, 28), ringMat);
      r.position.set(-3.55, isReal ? 3.82 : 3.2, 0);
      scene.add(r);
      rings.push(r);
    }

    const waveLabel = createTextSprite('Onde modulée u(t)', '#38bdf8');
    waveLabel.position.set(0.1, 3.6, 0);
    scene.add(waveLabel);

    const modIndexLabel = createDynamicLabel('m = 0.50', '#22c55e');
    modIndexLabel.sprite.scale.set(2.05, 0.38, 1);
    modIndexLabel.sprite.position.set(0.1, 3.12, 0);
    scene.add(modIndexLabel.sprite);

    let wavePhase = 0;
    return {
      scene,
      cameraPos: [-0.2, 3.3, 10.6] as [number, number, number],
      targetPos: [-0.2, 1.85, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const m = params.m;
        const ratio = params.ratio;
        const overMod = m >= 1;

        modIndexLabel.setText(
          overMod ? `m = ${m.toFixed(2)} Surmodulation !` : `m = ${m.toFixed(2)}`,
          overMod ? '#ef4444' : '#22c55e'
        );

        if (playing) wavePhase += dt * 3.2;

        // Color feedback: turns RED when overmodulated (m >= 1)
        const mainColor = overMod ? 0xef4444 : 0x38bdf8;
        const envColor = overMod ? 0xfb7185 : 0xfbbf24;
        waveMat.color.setHex(mainColor);
        envMat.color.setHex(envColor);
        ringMat.color.setHex(mainColor);
        beaconMat.color.setHex(mainColor);
        beaconMat.emissive.setHex(mainColor);
        beaconMat.emissiveIntensity = 0.8 + 0.6 * Math.sin(elapsed * 8);

        // Animate expanding radio rings
        rings.forEach((r, idx) => {
          const p = (elapsed * 0.9 + idx / 3) % 1;
          const s = 0.6 + p * 2.4;
          r.scale.set(s, s, 1);
          r.rotation.y = Math.PI / 2;
        });

        const N = 220;
        const xStart = -2.6;
        const xEnd = 2.8;
        const y0 = 1.85;
        const baseAmp = 0.55;
        const carrierPts: THREE.Vector3[] = [];
        const upPts: THREE.Vector3[] = [];
        const lowPts: THREE.Vector3[] = [];

        for (let i = 0; i <= N; i++) {
          const u = i / N;
          const x = xStart + u * (xEnd - xStart);
          const envVal = 1 + m * Math.cos(2 * Math.PI * 2 * u - wavePhase);
          const carrierVal = envVal * Math.cos(2 * Math.PI * 2 * ratio * u - wavePhase * ratio * 0.35);
          carrierPts.push(new THREE.Vector3(x, y0 + carrierVal * baseAmp, 0));
          upPts.push(new THREE.Vector3(x, y0 + envVal * baseAmp, 0.04));
          lowPts.push(new THREE.Vector3(x, y0 - envVal * baseAmp, 0.04));
        }

        carrierLine.geometry.setFromPoints(carrierPts);
        upperEnvLine.geometry.setFromPoints(upPts);
        lowerEnvLine.geometry.setFromPoints(lowPts);
      },
      dispose: () => disposeScene(scene),
    };
  }

  // 2. RESISTOR ASSOCIATION (Series & Parallel) — Realistic Generator, Live Labels, Red/Black Wires & Current Arrows
  if (labId === 'resistor-association') {
    scene.add(createLabTable(9.2, 4.6));

    const gen = createRealisticGenerator([-2.8, 0.16, 0]);
    scene.add(gen.group);

    const gLabel = createTextSprite(isReal ? 'Tableau / Alim CC' : 'Générateur CC', '#38bdf8');
    gLabel.position.set(-2.8, 1.55, 0);
    scene.add(gLabel);

    const makeResistor = (bandHex: number) => {
      const grp = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 1.1, 18),
        new THREE.MeshStandardMaterial({ color: 0xd9b382, roughness: 0.55 })
      );
      body.rotation.z = Math.PI / 2;
      grp.add(body);
      [bandHex, 0x92400e, 0xfbbf24].forEach((c, idx) => {
        const b = new THREE.Mesh(
          new THREE.CylinderGeometry(0.228, 0.228, 0.08, 18),
          new THREE.MeshStandardMaterial({ color: c })
        );
        b.rotation.z = Math.PI / 2;
        b.position.x = -0.28 + idx * 0.26;
        grp.add(b);
      });
      return grp;
    };

    const r1 = makeResistor(0xef4444);
    const r2 = makeResistor(0x38bdf8);
    scene.add(r1, r2);

    const l1 = createDynamicLabel('R₁ = 100 Ω', '#fbbf24');
    l1.sprite.scale.set(1.45, 0.34, 1);
    const l2 = createDynamicLabel('R₂ = 100 Ω', '#38bdf8');
    l2.sprite.scale.set(1.45, 0.34, 1);
    const reqLabel = createDynamicLabel('Req = 200.0 Ω', '#34d399');
    reqLabel.sprite.scale.set(1.7, 0.38, 1);
    reqLabel.sprite.position.set(0.45, 2.05, -0.2);
    scene.add(l1.sprite, l2.sprite, reqLabel.sprite);

    if (isReal) {
      // Stylized power strip / multiprise bar
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(3.4, 0.14, 2.3),
        new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.5 })
      );
      strip.position.set(0.45, 0.22, 0);
      scene.add(strip);
      const stripLabel = createTextSprite('Multiprise / Circuit', '#94a3b8');
      stripLabel.position.set(0.45, 1.65, 1.35);
      scene.add(stripLabel);
    }

    const pTerm = gen.posTerminal;
    const nTerm = gen.negTerminal;

    // Series wires: Red (+) from posTerminal -> resistors, Black (-) back to negTerminal
    const seriesRedPts: [number, number, number][] = [
      pTerm,
      [pTerm[0] - 0.3, 0.44, pTerm[2] + 0.15],
      [-3.55, 0.52, -1.05],
      [-0.4, 0.55, -1.05],
      [1.3, 0.55, -1.05],
      [2.55, 0.52, -1.05],
    ];
    const seriesBlackPts: [number, number, number][] = [
      [2.55, 0.52, -1.05],
      [2.55, 0.52, 1.25],
      [nTerm[0], 0.52, 1.25],
      nTerm,
    ];
    const seriesWireGroup = new THREE.Group();
    seriesWireGroup.add(createWire(seriesRedPts, 0xef4444, 0.036), createWire(seriesBlackPts, 0x1e293b, 0.036));
    scene.add(seriesWireGroup);

    // Parallel wires: Red (+) to split & R1/R2, Black (-) from merge back to negTerminal
    const parRedMainPts: [number, number, number][] = [
      pTerm,
      [pTerm[0] - 0.3, 0.44, pTerm[2] + 0.15],
      [-3.55, 0.52, -0.9],
      [-1.1, 0.52, -0.9],
      [0.45, 0.55, -0.9],
      [2.0, 0.52, -0.9],
    ];
    const parRedBranch2Pts: [number, number, number][] = [
      [-1.1, 0.52, -0.9],
      [-1.1, 0.52, 0.45],
      [0.45, 0.55, 0.45],
    ];
    const parBlackBranch2Pts: [number, number, number][] = [
      [0.45, 0.55, 0.45],
      [2.0, 0.52, 0.45],
      [2.0, 0.52, -0.9],
    ];
    const parBlackMainPts: [number, number, number][] = [
      [2.0, 0.52, -0.9],
      [2.55, 0.52, -0.9],
      [2.55, 0.52, 1.25],
      [nTerm[0], 0.52, 1.25],
      nTerm,
    ];
    const parWireGroup = new THREE.Group();
    parWireGroup.add(
      createWire(parRedMainPts, 0xef4444, 0.036),
      createWire(parRedBranch2Pts, 0xef4444, 0.036),
      createWire(parBlackBranch2Pts, 0x1e293b, 0.036),
      createWire(parBlackMainPts, 0x1e293b, 0.036)
    );
    scene.add(parWireGroup);

    // Current arrow curves (+ -> -)
    const seriesCurve = new THREE.CatmullRomCurve3(
      [...seriesRedPts, [2.55, 0.52, 1.25], [nTerm[0], 0.52, 1.25], nTerm].map(
        ([x, y, z]) => new THREE.Vector3(x, y + 0.04, z)
      ),
      false
    );
    const parCurve1 = new THREE.CatmullRomCurve3(
      [...parRedMainPts, [2.55, 0.52, -0.9], [2.55, 0.52, 1.25], [nTerm[0], 0.52, 1.25], nTerm].map(
        ([x, y, z]) => new THREE.Vector3(x, y + 0.04, z)
      ),
      false
    );
    const parCurve2 = new THREE.CatmullRomCurve3(
      [
        [-1.1, 0.56, -0.9],
        [-1.1, 0.56, 0.45],
        [0.45, 0.59, 0.45],
        [2.0, 0.56, 0.45],
        [2.0, 0.56, -0.9],
      ].map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      false
    );

    const seriesArrows = createCurrentArrows(seriesCurve, 12, 0xfacc15);
    const parArrows1 = createCurrentArrows(parCurve1, 12, 0xfacc15);
    const parArrows2 = createCurrentArrows(parCurve2, 6, 0x34d399);
    scene.add(seriesArrows.group, parArrows1.group, parArrows2.group);

    let phase1 = 0;
    let phase2 = 0;
    return {
      scene,
      cameraPos: [-0.15, 4.7, 7.8] as [number, number, number],
      targetPos: [-0.15, 0.68, 0] as [number, number, number],
      update: (dt: number, _e: number, params: Record<string, number>, playing: boolean) => {
        gen.setVoltage(params.U, 'V');
        l1.setText(`R₁ = ${params.R1} Ω`, '#fbbf24');
        l2.setText(`R₂ = ${params.R2} Ω`, '#38bdf8');

        const isSeries = params.config === 0;
        seriesWireGroup.visible = isSeries;
        parWireGroup.visible = !isSeries;

        const hasCurrent = params.U > 0.05;

        if (isSeries) {
          const Req = params.R1 + params.R2;
          reqLabel.setText(`Req = ${Req.toFixed(1)} Ω`, '#34d399');
          r1.position.set(-0.4, 0.55, -1.05);
          r2.position.set(1.3, 0.55, -1.05);
          l1.sprite.position.set(-0.4, 1.15, -1.05);
          l2.sprite.position.set(1.3, 1.15, -1.05);

          const I = params.U / Math.max(Req, 1);
          const speed = Math.min(1.8, I * 5.0);
          if (playing && hasCurrent) phase1 = (phase1 + dt * speed * 0.35) % 1;
          seriesArrows.update(phase1, hasCurrent, false);
          parArrows1.update(0, false, false);
          parArrows2.update(0, false, false);
        } else {
          const Req = (params.R1 * params.R2) / Math.max(params.R1 + params.R2, 1);
          reqLabel.setText(`Req = ${Req.toFixed(1)} Ω`, '#34d399');
          r1.position.set(0.45, 0.55, -0.9);
          r2.position.set(0.45, 0.55, 0.45);
          l1.sprite.position.set(0.45, 1.18, -1.45);
          l2.sprite.position.set(0.45, 0.65, 1.25);

          const I1 = params.U / Math.max(params.R1, 1);
          const I2 = params.U / Math.max(params.R2, 1);
          const speed1 = Math.min(2.0, I1 * 4.5);
          const speed2 = Math.min(2.0, I2 * 4.5);
          if (playing && hasCurrent) {
            phase1 = (phase1 + dt * speed1 * 0.35) % 1;
            phase2 = (phase2 + dt * speed2 * 0.35) % 1;
          }
          seriesArrows.update(0, false, false);
          parArrows1.update(phase1, hasCurrent, false);
          parArrows2.update(phase2, hasCurrent, false);
        }
      },
      dispose: () => disposeScene(scene),
    };
  }

  // 3. PRISM DISPERSION — Dynamic Incidence i, Dynamic Apex Angle A, Real Snell-Descartes Angles
  if (labId === 'prism-dispersion') {
    scene.add(createLabTable(9.6, 4.4));

    const yCenter = 1.15;
    let currentA = 60;
    const prismMat = createGlassMaterial(1.62, 0xe8f6ff, 0.34);
    const prismMesh = new THREE.Mesh(createPrismGeometry(currentA), prismMat);
    prismMesh.position.set(0, yCenter, 0);
    scene.add(prismMesh);

    // White light collimator source (moves & aims dynamically with angle i)
    const sourceBox = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.18, 0.9, 16),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.25 })
    );
    scene.add(sourceBox);

    const incidentLine = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineBasicMaterial({ color: 0xffffff })
    );
    scene.add(incidentLine);

    // 6 Spectral rays with realistic flint glass indices n(λ)
    const spectrum = [
      { color: 0xef4444, n: 1.51 }, // Red 700nm
      { color: 0xf97316, n: 1.515 }, // Orange
      { color: 0xeab308, n: 1.52 }, // Yellow
      { color: 0x22c55e, n: 1.526 }, // Green
      { color: 0x3b82f6, n: 1.533 }, // Blue
      { color: 0x8b5cf6, n: 1.542 }, // Violet 400nm
    ];
    const rayLines = spectrum.map((sp) => {
      const l = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: sp.color }));
      scene.add(l);
      return l;
    });

    // Vertical observation screen on the right capturing the dispersed spectrum (both lab & real modes)
    const scrCanvas = document.createElement('canvas');
    scrCanvas.width = 64;
    scrCanvas.height = 256;
    const sctx = scrCanvas.getContext('2d')!;
    sctx.fillStyle = isReal ? '#0f172a' : '#f8fafc';
    sctx.fillRect(0, 0, 64, 256);
    const grad = sctx.createLinearGradient(0, 60, 0, 210);
    grad.addColorStop(0, '#ef4444');
    grad.addColorStop(0.2, '#f97316');
    grad.addColorStop(0.4, '#eab308');
    grad.addColorStop(0.6, '#22c55e');
    grad.addColorStop(0.8, '#3b82f6');
    grad.addColorStop(1, '#8b5cf6');
    sctx.fillStyle = grad;
    sctx.fillRect(10, 60, 44, 150);
    const scrTex = new THREE.CanvasTexture(scrCanvas);

    const screenSideMat = new THREE.MeshStandardMaterial({
      color: isReal ? 0x1e293b : 0xf8fafc,
      roughness: 0.78,
    });
    const screenFaceMat = new THREE.MeshStandardMaterial({ map: scrTex, roughness: 0.7 });
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 2.5, 1.9),
      [screenSideMat, screenFaceMat, screenSideMat, screenSideMat, screenSideMat, screenSideMat]
    );
    screen.position.set(4.1, 1.41, 0);
    screen.rotation.y = -0.18;
    screen.castShadow = true;
    screen.receiveShadow = true;
    scene.add(screen);

    const screenFoot = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.12, 1.96),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.35 })
    );
    screenFoot.position.set(4.1, 0.22, 0);
    screenFoot.rotation.y = -0.18;
    scene.add(screenFoot);

    const sLabel = createTextSprite(isReal ? 'Spectroscope / Écran' : 'Écran (Spectre)', '#fde68a');
    sLabel.position.set(4.1, 2.95, 0);
    scene.add(sLabel);

    const lbl = createTextSprite('Prisme (Snell-Descartes)', '#7dd3fc');
    lbl.position.set(0, 2.95, 0);
    scene.add(lbl);

    const aLabel = createDynamicLabel('A = 60°', '#38bdf8');
    aLabel.sprite.scale.set(1.25, 0.34, 1);
    aLabel.sprite.position.set(0, 2.48, 0);
    scene.add(aLabel.sprite);

    const iLabel = createDynamicLabel('i = 45°', '#fbbf24');
    iLabel.sprite.scale.set(1.25, 0.34, 1);
    iLabel.sprite.position.set(-2.35, 2.15, 0);
    scene.add(iLabel.sprite);

    return {
      scene,
      cameraPos: [0.35, 3.1, 9.4] as [number, number, number],
      targetPos: [0.35, 1.25, 0] as [number, number, number],
      update: (_dt: number, _e: number, params: Record<string, number>) => {
        aLabel.setText(`A = ${params.A}°`, '#38bdf8');
        iLabel.setText(`i = ${params.i}°`, '#fbbf24');
        if (params.A !== currentA) {
          currentA = params.A;
          prismMesh.geometry.dispose();
          prismMesh.geometry = createPrismGeometry(currentA);
        }

        const ARad = (params.A * Math.PI) / 180;
        const halfA = ARad / 2;
        const iRad = (params.i * Math.PI) / 180;

        // Prism geometry dimensions
        const height = 1.75;
        const yTop = yCenter + height * 0.58;
        const yBot = yTop - height;
        const halfBase = Math.tan(halfA) * height;

        // Entry point on left face (midway up the left face)
        const entryFrac = 0.52;
        const pEntry = new THREE.Vector3(-halfBase * entryFrac, yTop - height * entryFrac, 0);

        // Left face outward normal angle: left face goes from (-halfBase, yBot) to (0, yTop),
        // slope = height / halfBase = cot(halfA), so outward normal points at angle (PI - halfA)
        const nLeftAngle = Math.PI - halfA;
        // Incoming ray travels towards pEntry at angle (nLeftAngle + PI) + iRad? Let's be exact:
        // Inward normal of left face is at angle -halfA (pointing right-down).
        // Incidence angle i is measured from the outward normal (below the normal, coming from lower-left).
        const incDir = new THREE.Vector3(Math.cos(-halfA + iRad), Math.sin(-halfA + iRad), 0);
        // Wait: if i = 0, ray travels along inward normal (-halfA), so source is at pEntry - incDir * dist
        // With positive i coming from below the normal: incoming vector points UP-RIGHT -> angle = -halfA + iRad
        const pSource = pEntry.clone().addScaledVector(incDir, -3.2);

        incidentLine.geometry.setFromPoints([pSource, pEntry]);
        sourceBox.position.copy(pEntry).addScaledVector(incDir, -3.45);
        sourceBox.rotation.z = Math.atan2(incDir.y, incDir.x) - Math.PI / 2;

        // Right face line passes through (0, yTop) and (halfBase, yBot)
        // Right face inward normal points at angle (PI + halfA), outward normal points at angle (+halfA)
        const rTop = new THREE.Vector3(0, yTop, 0);
        const rBot = new THREE.Vector3(halfBase, yBot, 0);
        const rEdge = rBot.clone().sub(rTop);

        spectrum.forEach((sp, idx) => {
          const r = Math.asin(Math.sin(iRad) / sp.n);
          // Internal ray direction inside prism: rotated by r above the inward normal (-halfA)
          const intAngle = -halfA + r;
          const intDir = new THREE.Vector3(Math.cos(intAngle), Math.sin(intAngle), 0);

          // Intersect pEntry + t * intDir with right face rTop + u * rEdge
          const denom = intDir.x * rEdge.y - intDir.y * rEdge.x;
          const diff = rTop.clone().sub(pEntry);
          const tHit = Math.abs(denom) > 1e-5 ? (diff.x * rEdge.y - diff.y * rEdge.x) / denom : 0.6;
          const pExit = pEntry.clone().addScaledVector(intDir, Math.max(0.1, tHit));

          const rp = ARad - r;
          const sinIp = sp.n * Math.sin(rp);
          if (Math.abs(sinIp) <= 1) {
            const ip = Math.asin(sinIp);
            // Outward normal of right face is at angle +halfA; exiting ray bends downward by ip from outward normal -> angle = halfA - ip
            const outAngle = halfA - ip;
            const outDir = new THREE.Vector3(Math.cos(outAngle), Math.sin(outAngle), 0);
            const distOut = Math.max(0.5, (4.03 - pExit.x) / Math.max(0.15, outDir.x));
            const pEnd = pExit.clone().addScaledVector(outDir, distOut);
            rayLines[idx].visible = true;
            rayLines[idx].geometry.setFromPoints([pEntry, pExit, pEnd]);
          } else {
            // Total internal reflection on exit face
            rayLines[idx].visible = false;
          }
        });
        void nLeftAngle;
      },
      dispose: () => {
        scrTex.dispose();
        disposeScene(scene);
      },
    };
  }

  // 4. VERTICAL FALL — Translucent Colored Liquid (viscosity k), Velocity Vector v, Level Marks
  if (labId === 'vertical-fall') {
    const baseStand = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.25, 0.22, 24),
      new THREE.MeshStandardMaterial({ color: isReal ? 0x78350f : 0x334155, roughness: 0.5, metalness: isReal ? 0.2 : 0.6 })
    );
    baseStand.position.set(0, 0.11, 0);
    scene.add(baseStand);

    const tube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.78, 0.78, 4.6, 28, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.24)
    );
    tube.position.set(0, 2.52, 0);
    scene.add(tube);

    // Translucent liquid column inside the tube (color & opacity change with viscosity k)
    const liquidMat = createLiquidMaterial(isReal ? 0x84cc16 : 0x38bdf8, 0.34, 0.08);
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.74, 4.2, 24), liquidMat);
    liquid.position.set(0, 2.34, 0);
    scene.add(liquid);

    // Graduated level markers along the cylinder
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8 });
    for (let lvl = 1; lvl <= 4; lvl++) {
      const yLvl = 0.4 + lvl * 1.0;
      const tickRing = new THREE.Mesh(new THREE.TorusGeometry(0.79, 0.012, 8, 32), ringMat);
      tickRing.rotation.x = Math.PI / 2;
      tickRing.position.set(0, yLvl, 0);
      scene.add(tickRing);
    }

    const levelLabel = createTextSprite(isReal ? "Huile d'olive / Viscosimètre" : 'Éprouvette graduée', isReal ? '#fde047' : '#7dd3fc');
    levelLabel.position.set(0, 5.1, 0);
    scene.add(levelLabel);

    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 20, 20),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0x94a3b8 : 0x34d399,
        emissive: isReal ? 0x475569 : 0x059669,
        emissiveIntensity: 0.35,
        metalness: isReal ? 0.85 : 0.5,
      })
    );
    ball.position.set(0, 4.4, 0);
    scene.add(ball);

    // Velocity vector arrow attached to the ball
    const velArrow = createVerticalArrow(0x38bdf8, true);
    velArrow.position.set(0, 4.4, 0.35);
    scene.add(velArrow);

    const vLabel = createTextSprite('v(t)', '#38bdf8');
    vLabel.scale.set(1.2, 0.28, 1);
    scene.add(vLabel);

    const fallParamsLabel = createDynamicLabel('m = 0.5 kg, k = 0.2', '#fbbf24');
    fallParamsLabel.sprite.scale.set(1.95, 0.36, 1);
    fallParamsLabel.sprite.position.set(2.15, 3.6, 0);
    scene.add(fallParamsLabel.sprite);

    const vLimLabel = createDynamicLabel('vlim = 4.30 m/s', '#34d399');
    vLimLabel.sprite.scale.set(1.75, 0.36, 1);
    vLimLabel.sprite.position.set(2.15, 3.1, 0);
    scene.add(vLimLabel.sprite);

    let fallY = 0;
    let fallV = 0;
    let bottomPause = 0;
    let lastFallKey = '';
    let lastFallElapsed = -1;
    const maxPhysY = (4.4 - 0.45) / 0.72;

    return {
      scene,
      cameraPos: [0.4, 2.7, 7.6] as [number, number, number],
      targetPos: [0.3, 2.4, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const tau = params.m / Math.max(params.k, 1e-4);
        const gEff = 9.81 * 0.88;
        const vLim = gEff * tau;
        fallParamsLabel.setText(`m = ${params.m} kg, k = ${params.k}`, '#fbbf24');
        vLimLabel.setText(`vlim = ${vLim.toFixed(2)} m/s`, '#34d399');

        const fallKey = `${params.m}|${params.k}`;
        if (fallKey !== lastFallKey || elapsed < lastFallElapsed - 0.01) {
          lastFallKey = fallKey;
          fallY = 0;
          fallV = 0;
          bottomPause = 0;
        }
        lastFallElapsed = elapsed;

        if (playing && dt > 0) {
          if (bottomPause > 0) {
            bottomPause -= dt;
            if (bottomPause <= 0) {
              fallY = 0;
              fallV = 0;
            }
          } else {
            const res = stepVerticalFall(fallY, fallV, params.m, params.k, gEff, Math.min(dt, 0.05));
            fallY = res.y;
            fallV = res.v;
            if (fallY >= maxPhysY) {
              fallY = maxPhysY;
              fallV = 0;
              bottomPause = 0.7;
            }
          }
        }

        const vNow = fallV;
        const ballY = Math.max(0.45, 4.4 - fallY * 0.72);
        ball.position.y = ballY;

        // Update liquid tint & opacity with viscosity k (0.05 water -> 0.6 viscous oil)
        const viscNorm = Math.max(0, Math.min(1, (params.k - 0.05) / 0.55));
        const colWater = new THREE.Color(isReal ? 0x84cc16 : 0x38bdf8);
        const colOil = new THREE.Color(isReal ? 0xca8a04 : 0xd97706);
        liquidMat.color.copy(colWater).lerp(colOil, viscNorm);
        liquidMat.opacity = 0.24 + viscNorm * 0.36;

        // Update velocity vector arrow length
        const arrowLen = Math.min(1.6, Math.max(0.12, vNow * 0.18));
        velArrow.position.set(0.32, ballY, 0.25);
        velArrow.scale.set(1, arrowLen, 1);
        velArrow.visible = ballY > 0.5 && vNow > 0.05;
        vLabel.visible = velArrow.visible;
        vLabel.position.set(0.78, ballY - arrowLen * 0.6, 0.25);
      },
      dispose: () => disposeScene(scene),
    };
  }

  // 5. WEIGHT & MASS — Graduated Dynamometer, Weight Vector P, Planet-Tinted Ground
  if (labId === 'weight-mass') {
    // Planet ground disc under the apparatus (changes color with g!)
    const planetGroundMat = new THREE.MeshStandardMaterial({
      color: 0x1e4d3b,
      roughness: 0.85,
      metalness: 0.05,
    });
    const planetDisc = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.4, 0.14, 36), planetGroundMat);
    planetDisc.position.set(0, 0.06, 0);
    planetDisc.receiveShadow = true;
    scene.add(planetDisc);

    const standMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.35 });
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.45, roughness: 0.5 });

    // Heavy rectangular gantry base resting on the planet ground
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.18, 1.35), baseMat);
    standBase.position.set(-1.55, 0.22, 0);
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    scene.add(standBase);

    // Vertical support post connecting the base up to the top crossbar
    const standPost = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 4.02, 16), standMat);
    standPost.position.set(-1.55, 2.22, 0);
    standPost.castShadow = true;
    scene.add(standPost);

    // Boss clamp joining vertical post and horizontal arm + diagonal stiffening brace
    const standClamp = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.36), baseMat);
    standClamp.position.set(-1.55, 4.15, 0);
    scene.add(standClamp);

    const standBrace = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.09, 0.14), standMat);
    standBrace.position.set(-1.28, 3.88, 0);
    standBrace.rotation.z = Math.PI / 4;
    scene.add(standBrace);

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.16, 0.3), standMat);
    topBar.position.set(-0.55, 4.15, 0);
    topBar.castShadow = true;
    scene.add(topBar);

    // Dynamometer body with CanvasTexture graduations
    const scaleCanvas = document.createElement('canvas');
    scaleCanvas.width = 128;
    scaleCanvas.height = 256;
    const scCtx = scaleCanvas.getContext('2d')!;
    scCtx.fillStyle = '#e2e8f0';
    scCtx.fillRect(0, 0, 128, 256);
    scCtx.fillStyle = '#0f172a';
    scCtx.font = 'bold 16px sans-serif';
    scCtx.fillText('N', 58, 20);
    for (let i = 0; i <= 10; i++) {
      const y = 32 + i * 21;
      scCtx.fillStyle = '#1e293b';
      scCtx.fillRect(18, y, i % 2 === 0 ? 34 : 20, 3);
      if (i % 2 === 0) {
        scCtx.fillText(`${i * 10}`, 62, y + 6);
      }
    }
    const scaleTex = new THREE.CanvasTexture(scaleCanvas);

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 1.6, 0.38),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5 })
    );
    body.position.set(0, 3.25, 0);
    scene.add(body);

    const scaleFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.54, 1.48),
      new THREE.MeshBasicMaterial({ map: scaleTex })
    );
    scaleFace.position.set(0, 3.25, 0.2);
    scene.add(scaleFace);

    // Moving red pointer on the dynamometer scale
    const pointer = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.05, 0.04),
      new THREE.MeshBasicMaterial({ color: 0xef4444 })
    );
    pointer.position.set(0, 3.8, 0.22);
    scene.add(pointer);

    const hook = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8 })
    );
    hook.position.set(0, 2.0, 0);
    scene.add(hook);

    const weight = new THREE.Mesh(
      isReal ? new THREE.BoxGeometry(0.82, 0.65, 0.82) : new THREE.CylinderGeometry(0.42, 0.48, 0.65, 20),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0xd97706 : 0xfbbf24,
        metalness: isReal ? 0.25 : 0.7,
        roughness: isReal ? 0.6 : 0.25,
      })
    );
    weight.position.set(0, 1.4, 0);
    scene.add(weight);

    // Weight vector P (red arrow pointing downward)
    const weightArrow = createVerticalArrow(0xef4444, true);
    scene.add(weightArrow);

    const pLabel = createDynamicLabel('P = 9.8 N', '#fca5a5');
    pLabel.sprite.scale.set(1.4, 0.34, 1);
    scene.add(pLabel.sprite);

    const mLabel = createDynamicLabel('m = 1 kg', '#fde68a');
    mLabel.sprite.scale.set(1.3, 0.34, 1);
    scene.add(mLabel.sprite);

    const astroLabel = createTextSprite(isReal ? 'Peson / Balance' : 'Dynamomètre (N)', '#fde68a');
    astroLabel.position.set(0, 4.65, 0);
    scene.add(astroLabel);

    return {
      scene,
      cameraPos: [0, 2.7, 6.8] as [number, number, number],
      targetPos: [0, 2.15, 0] as [number, number, number],
      update: (_dt: number, _e: number, params: Record<string, number>) => {
        const P = params.m * params.g;
        mLabel.setText(`m = ${params.m} kg`, '#fde68a');
        pLabel.setText(`P = ${P.toFixed(1)} N`, '#fca5a5');
        const stretch = Math.min(1.45, P / 65);
        hook.scale.y = 0.55 + stretch;
        hook.position.y = 2.45 - 0.5 * hook.scale.y;
        const weightY = 2.45 - hook.scale.y - 0.34;
        weight.position.y = weightY;

        const ws = 0.72 + params.m * 0.065;
        weight.scale.set(ws, ws, ws);

        // Move red pointer on dynamometer face
        const pNorm = Math.min(1, P / 100);
        pointer.position.y = 3.86 - pNorm * 1.24;

        // Update red weight vector P arrow
        const arrowLen = Math.min(1.55, Math.max(0.22, P / 40));
        weightArrow.position.set(0, weightY - 0.25, 0.42);
        weightArrow.scale.set(1, arrowLen, 1);
        pLabel.sprite.position.set(1.05, weightY - 0.25 - arrowLen * 0.6, 0.42);
        mLabel.sprite.position.set(-0.92, weightY, 0.42);

        // Change planet ground tint according to g
        if (params.g < 2.2) {
          planetGroundMat.color.setHex(0x64748b); // Lune (gris)
        } else if (params.g < 5.5) {
          planetGroundMat.color.setHex(0x9a3412); // Mars (ocre)
        } else if (params.g < 15) {
          planetGroundMat.color.setHex(0x1e4d3b); // Terre (bleu/vert)
        } else {
          planetGroundMat.color.setHex(0xb45309); // Jupiter (ambre)
        }
      },
      dispose: () => {
        scaleTex.dispose();
        disposeScene(scene);
      },
    };
  }

  // 6. CHEMICAL KINETICS — Spinning Stir Bar, Rising Bubbles ~ v(t), Glowing Hotplate ~ temp
  if (labId === 'chemical-kinetics') {
    scene.add(createLabTable(6.6, 4.0));

    // Hotplate / magnetic stirrer housing
    const hotplateBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.32, 2.3),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 })
    );
    hotplateBody.position.set(0, 0.32, 0);
    scene.add(hotplateBody);

    const hotplateTopMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      emissive: 0xef4444,
      emissiveIntensity: 0.05,
      roughness: 0.4,
    });
    const hotplateTop = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.12, 0.08, 28), hotplateTopMat);
    hotplateTop.position.set(0, 0.52, 0);
    scene.add(hotplateTop);

    const heatLight = new THREE.PointLight(0xf97316, 0, 4.5);
    heatLight.position.set(0, 0.72, 0);
    scene.add(heatLight);

    const beaker = new THREE.Mesh(
      new THREE.CylinderGeometry(1.0, 0.95, 1.95, 28, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.26)
    );
    beaker.position.set(0, 1.54, 0);
    scene.add(beaker);

    const liqMat = createLiquidMaterial(0x38bdf8, 0.74, 0.08);
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.94, 0.9, 1.25, 24), liqMat);
    liq.position.set(0, 1.2, 0);
    scene.add(liq);

    // Spinning PTFE magnetic stir bar
    const stirBar = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.06, 0.44, 8, 12),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 })
    );
    stirBar.rotation.z = Math.PI / 2;
    stirBar.position.set(0, 0.66, 0);
    scene.add(stirBar);

    // Pool of rising bubbles proportional to reaction rate v(t)
    const bubbleCount = 26;
    const bubbleGeo = new THREE.SphereGeometry(0.05, 8, 8);
    const bubbleMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0xbae6fd,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.8,
    });
    const bubbles: { mesh: THREE.Mesh; r: number; ang: number; y: number; speedOffset: number }[] = [];
    for (let i = 0; i < bubbleCount; i++) {
      const m = new THREE.Mesh(bubbleGeo, bubbleMat);
      const r = 0.15 + Math.random() * 0.65;
      const ang = Math.random() * Math.PI * 2;
      const y = 0.65 + Math.random() * 1.15;
      m.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
      scene.add(m);
      bubbles.push({ mesh: m, r, ang, y, speedOffset: 0.7 + Math.random() * 0.6 });
    }

    const kLabel = createTextSprite(isReal ? 'Catalyse H₂O₂ / Chrono' : 'Cinétique chimique', '#fde68a');
    kLabel.position.set(0, 3.05, 0);
    scene.add(kLabel);

    const kinTempLabel = createDynamicLabel('T = 25 °C', '#fb923c');
    kinTempLabel.sprite.scale.set(1.4, 0.34, 1);
    kinTempLabel.sprite.position.set(-1.95, 1.55, 0);
    scene.add(kinTempLabel.sprite);

    const tHalfLabel = createDynamicLabel('t₁/₂ = 23.1 s', '#38bdf8');
    tHalfLabel.sprite.scale.set(1.55, 0.34, 1);
    tHalfLabel.sprite.position.set(1.95, 1.55, 0);
    scene.add(tHalfLabel.sprite);

    return {
      scene,
      cameraPos: [0, 3.0, 6.5] as [number, number, number],
      targetPos: [0, 1.35, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const k = 0.03 * params.conc * Math.pow(2, (params.temp - 25) / 18);
        const tHalf = Math.LN2 / Math.max(k, 1e-6);
        kinTempLabel.setText(`T = ${params.temp} °C`, params.temp >= 45 ? '#ef4444' : '#fb923c');
        tHalfLabel.setText(`t₁/₂ = ${tHalf.toFixed(1)} s`, '#38bdf8');
        const t = (elapsed * 4) % 45;
        const progress = 1 - Math.exp(-k * t);
        const rate = k * Math.exp(-k * t); // Instantaneous reaction velocity v(t)

        const c = new THREE.Color(0x0ea5e9).lerp(new THREE.Color(0xfbbf24), progress);
        liqMat.color.copy(c);

        // Hotplate red glow proportional to temp (15°C -> 65°C)
        const tempNorm = Math.max(0, Math.min(1, (params.temp - 15) / 50));
        hotplateTopMat.color.copy(new THREE.Color(0x475569).lerp(new THREE.Color(0xef4444), tempNorm));
        hotplateTopMat.emissiveIntensity = tempNorm * 1.8;
        heatLight.intensity = tempNorm * 2.8;

        // Spin stir bar
        if (playing) {
          stirBar.rotation.y += dt * (8 + tempNorm * 6);
        }

        // Rise bubbles proportional to instantaneous reaction velocity v(t)
        const activeBubbles = Math.min(bubbleCount, Math.max(2, Math.round(rate * 160)));
        const riseSpeed = 0.35 + rate * 14.0;
        bubbles.forEach((b, idx) => {
          b.mesh.visible = idx < activeBubbles;
          if (!b.mesh.visible) return;
          if (playing) {
            b.y += dt * riseSpeed * b.speedOffset;
            if (b.y > 1.82) b.y = 0.65;
          }
          b.mesh.position.set(Math.cos(b.ang + elapsed) * b.r, b.y, Math.sin(b.ang + elapsed) * b.r);
        });
      },
      dispose: () => disposeScene(scene),
    };
  }

  // 7. LAPLACE FORCE — Realistic Generator, Red/Black Wires, Current Arrows, U-Magnet, Live Labels
  scene.add(createLabTable(10.4, 4.6));

  const gen = createRealisticGenerator([-3.75, 0.16, 0]);
  scene.add(gen.group);

  const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.2 });
  const rLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.2, 14), railMat);
  rLeft.rotation.z = Math.PI / 2;
  rLeft.position.set(0.45, 0.55, -0.78);
  const rRight = rLeft.clone();
  rRight.position.set(0.45, 0.55, 0.78);
  scene.add(rLeft, rRight);

  // Red (+) cable to back rail (z = -0.78) and Black (-) cable to front rail (z = +0.78)
  const redRailPts: [number, number, number][] = [
    gen.posTerminal,
    [gen.posTerminal[0] - 0.2, 0.48, gen.posTerminal[2] + 0.15],
    [-4.3, 0.55, -0.78],
    [-2.15, 0.55, -0.78],
  ];
  const blackRailPts: [number, number, number][] = [
    [-2.15, 0.55, 0.78],
    [-2.8, 0.55, 1.15],
    [gen.negTerminal[0], 0.48, 1.15],
    gen.negTerminal,
  ];
  scene.add(createWire(redRailPts, 0xef4444, 0.036), createWire(blackRailPts, 0x1e293b, 0.036));

  if (isReal) {
    // Stylized linear motor / electromagnetic rail housing
    const casing = new THREE.Mesh(
      new THREE.BoxGeometry(5.4, 0.16, 2.2),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.5 })
    );
    casing.position.set(0.45, 0.24, 0);
    scene.add(casing);
  }

  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 2.0, 16),
    new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.25 })
  );
  rod.rotation.x = Math.PI / 2;
  rod.position.set(0.45, 0.68, 0);
  scene.add(rod);

  // Realistic U-Magnet straddling the rails (Red North pole on top, Blue South pole below, back yoke)
  const magnetGroup = new THREE.Group();
  const northPole = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.28, 1.45),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.3 })
  );
  northPole.position.set(0.45, 1.48, -0.15);
  const southPole = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.28, 1.45),
    new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.35, metalness: 0.3 })
  );
  southPole.position.set(0.45, 0.26, -0.15);
  const yoke = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1.5, 0.32),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.4, metalness: 0.6 })
  );
  yoke.position.set(0.45, 0.87, -1.02);
  magnetGroup.add(northPole, southPole, yoke);
  scene.add(magnetGroup);

  const nLabel = createTextSprite('N', '#fca5a5', 'rgba(185,28,28,0.88)');
  nLabel.scale.set(1.25, 0.28, 1);
  nLabel.position.set(0.45, 1.85, -0.15);
  const sLabel = createTextSprite('S', '#93c5fd', 'rgba(29,78,216,0.88)');
  sLabel.scale.set(1.25, 0.28, 1);
  sLabel.position.set(0.45, 0.26, 0.85);
  scene.add(nLabel, sLabel);

  // Vertical magnetic field arrows B (from N down to S)
  const bArrows: THREE.Group[] = [];
  [0.0, 0.45, 0.9].forEach((bx) => {
    const ba = createVerticalArrow(0x38bdf8, true);
    ba.position.set(bx, 1.32, -0.1);
    ba.scale.set(0.65, 0.72, 0.65);
    scene.add(ba);
    bArrows.push(ba);
  });

  // Current arrows along the red cable -> back rail -> copper rod -> front rail -> black cable
  const laplaceCurrCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-2.15, 0.62, -0.78),
      new THREE.Vector3(0.45, 0.62, -0.78),
      new THREE.Vector3(0.45, 0.78, 0),
      new THREE.Vector3(0.45, 0.62, 0.78),
      new THREE.Vector3(-2.15, 0.62, 0.78),
    ],
    false
  );
  const laplaceCurrentArrows = createCurrentArrows(laplaceCurrCurve, 8, 0xfacc15);
  scene.add(laplaceCurrentArrows.group);

  // Horizontal Laplace force arrow F attached to the rod (reverses with sign of I)
  const fArrow = createHorizontalArrow(0x10b981);
  fArrow.position.set(0.45, 0.82, 0.35);
  scene.add(fArrow);

  const fLabel = createDynamicLabel('F = 0.0 mN', '#34d399');
  fLabel.sprite.scale.set(1.5, 0.34, 1);
  scene.add(fLabel.sprite);

  const iLabel = createDynamicLabel('I = 2.0 A', '#facc15');
  iLabel.sprite.scale.set(1.35, 0.34, 1);
  iLabel.sprite.position.set(-3.75, 1.58, 0);
  scene.add(iLabel.sprite);

  const bLabel = createDynamicLabel('B = 100 mT', '#7dd3fc');
  bLabel.sprite.scale.set(1.5, 0.36, 1);
  bLabel.sprite.position.set(0.45, 2.35, -0.15);
  scene.add(bLabel.sprite);

  // Visible rubber/metal rail end-stoppers so the rod never teleports abruptly
  const stopperMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.6, metalness: 0.4 });
  [-1.95, 2.85].forEach((sx) => {
    const stop = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 1.85), stopperMat);
    stop.position.set(sx, 0.65, 0);
    scene.add(stop);
  });

  let rodX = 0.45;
  let rodV = 0;
  let stopPause = 0;
  let currPhase = 0;
  return {
    scene,
    cameraPos: [-0.35, 4.6, 9.4] as [number, number, number],
    targetPos: [-0.35, 0.88, 0] as [number, number, number],
    update: (dt: number, _e: number, params: Record<string, number>, playing: boolean) => {
      gen.setVoltage(Math.abs(params.I), 'A');
      iLabel.setText(`I = ${params.I} A`, '#facc15');
      bLabel.setText(`B = ${params.B} mT`, '#7dd3fc');

      const dir = Math.sign(params.I);
      let inField = Math.abs(rodX - 0.45) <= 0.92;
      let forceN = inField ? params.I * (params.L / 100) * (params.B / 1000) : 0;

      if (playing && dt > 0) {
        if (stopPause > 0) {
          stopPause -= dt;
          if (stopPause <= 0) {
            rodX = 0.45;
            rodV = 0;
          }
        } else {
          // True RK4 integration of Newton's 2nd Law: m * dv/dt = I * L * B(x) - f * v
          const res = stepLaplaceRail(
            rodX,
            rodV,
            {
              I: params.I,
              L_m: params.L / 100,
              B_T: params.B / 1000,
              mass_kg: 0.045,
              friction: 0.03,
              gapCenter: 0.45,
              gapHalfWidth: 0.88,
            },
            Math.min(dt, 0.05)
          );
          rodX = res.x;
          rodV = res.v;
          inField = res.inField;
          forceN = res.forceN;

          if (rodX >= 2.65) {
            rodX = 2.65;
            rodV = 0;
            stopPause = 0.9;
          } else if (rodX <= -1.75) {
            rodX = -1.75;
            rodV = 0;
            stopPause = 0.9;
          }
        }
        if (Math.abs(params.I) > 0.05) {
          currPhase = (currPhase + dt * dir * (0.25 + Math.abs(params.I) * 0.08) + 1) % 1;
        }
      }
      rod.position.x = rodX;
      rod.scale.y = 0.75 + (params.L / 25) * 0.45;

      laplaceCurrCurve.points[1].set(rodX, 0.62, -0.78);
      laplaceCurrCurve.points[2].set(rodX, 0.78, 0);
      laplaceCurrCurve.points[3].set(rodX, 0.62, 0.78);
      laplaceCurrentArrows.update(currPhase, Math.abs(params.I) > 0.05, params.I < 0);

      const bScale = 0.55 + (params.B / 200) * 0.35;
      bArrows.forEach((ba) => ba.scale.set(0.65, bScale, 0.65));

      const FmN = Math.abs(forceN) * 1000;
      fLabel.setText(inField ? `F = ${FmN.toFixed(1)} mN` : 'Hors champ B (F = 0)', inField ? '#34d399' : '#94a3b8');

      const Fmag = inField ? Math.abs(params.I) * (params.B / 100) * (params.L / 15) : 0;
      if (Fmag > 0.05) {
        const arrowLen = Math.min(1.85, Math.max(0.3, Fmag * 0.22));
        fArrow.visible = true;
        fLabel.sprite.visible = true;
        fArrow.position.set(rodX, 0.82, 0.42);
        fArrow.rotation.y = dir >= 0 ? 0 : Math.PI;
        fArrow.scale.set(arrowLen, 1, 1);
        fLabel.sprite.position.set(rodX + dir * (arrowLen * 0.55 + 0.35), 1.12, 1.18);
      } else {
        fArrow.visible = false;
        fLabel.sprite.visible = Math.abs(params.I) > 0.05;
        fLabel.sprite.position.set(rodX, 1.12, 1.18);
      }
    },
    dispose: () => disposeScene(scene),
  };
}
