import * as THREE from 'three';
import { LabMode } from '../types/lab';
import { stepLaplaceRail } from '../physics/electromagnetism';
import { stepVerticalFall } from '../physics/mechanics';
import {
  createBrushedMetalTexture,
  createGlowingBeamMaterial,
  createSoftContactShadow,
} from './realisticShaders';
import {
  addHiddenArrowGhost,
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

const BEAM_UP = new THREE.Vector3(0, 1, 0);
const BEAM_DIR = new THREE.Vector3();
const BEAM_MID = new THREE.Vector3();

function createVolumetricBeam(
  colorHex: number,
  radius = 0.032,
  opacity = 0.94
): { mesh: THREE.Mesh; mat: THREE.ShaderMaterial } {
  const mat = createGlowingBeamMaterial(colorHex, opacity);
  const geo = new THREE.CylinderGeometry(radius, radius, 1, 14, 1, true);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 4;
  return { mesh, mat };
}

function positionVolumetricBeam(mesh: THREE.Mesh, start: THREE.Vector3, end: THREE.Vector3) {
  BEAM_DIR.subVectors(end, start);
  const len = BEAM_DIR.length();
  if (len < 1e-4) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;
  BEAM_MID.addVectors(start, end).multiplyScalar(0.5);
  mesh.position.copy(BEAM_MID);
  mesh.scale.set(1, len, 1);
  BEAM_DIR.divideScalar(len);
  mesh.quaternion.setFromUnitVectors(BEAM_UP, BEAM_DIR);
}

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
  addHiddenArrowGhost(group);
  return group;
}

/** Sets the length of a downward createVerticalArrow without squashing its cone head */
function setVerticalArrowLength(arrow: THREE.Group, length: number): void {
  const [shaft, tip] = arrow.children;
  const headLen = 0.28;
  const shaftLen = Math.max(0.04, length - headLen);
  shaft.scale.y = shaftLen;
  shaft.position.y = -shaftLen / 2;
  tip.position.y = -(shaftLen + headLen / 2);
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
  addHiddenArrowGhost(group);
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

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 1.36,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.022,
    bevelSegments: 3,
  });
  geo.translate(0, 0, -0.68);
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

  // 3. PRISM DISPERSION — Crystal Flint-Glass Prism on Brass Rotary Table, Volumetric White Beam & 7-Band Glowing Rainbow Fan
  if (labId === 'prism-dispersion') {
    scene.add(createLabTable(9.6, 4.4));

    const brassTex = createBrushedMetalTexture('#d4a24c');
    brassTex.repeat.set(3, 1);
    const steelTex = createBrushedMetalTexture('#94a3b8');
    steelTex.repeat.set(2, 1);

    // Prism vertical placement: yBot rests flush on the brass optical rotary table (y = 1.615)
    const yCenter = 2.35;
    let currentA = 60;

    // Precision brass optical rotary table (goniometer stage)
    const rotaryGroup = new THREE.Group();
    const darkBaseMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.72,
      roughness: 0.3,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      map: brassTex,
      color: 0xe6be68,
      metalness: 0.88,
      roughness: 0.22,
    });
    const brassDarkMat = new THREE.MeshStandardMaterial({
      map: brassTex,
      color: 0xb8862d,
      metalness: 0.85,
      roughness: 0.28,
    });

    const stageShadow = createSoftContactShadow(1.38, 0.44);
    stageShadow.position.set(0, 0.165, 0);
    rotaryGroup.add(stageShadow);

    const stageBase = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.24, 0.14, 40), darkBaseMat);
    stageBase.position.y = 0.23;
    stageBase.castShadow = true;
    stageBase.receiveShadow = true;
    rotaryGroup.add(stageBase);

    const brassPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 1.04, 1.205, 40), brassDarkMat);
    brassPedestal.position.y = 0.9025;
    brassPedestal.castShadow = true;
    brassPedestal.receiveShadow = true;
    rotaryGroup.add(brassPedestal);

    const brassPlatter = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.11, 44), brassMat);
    brassPlatter.position.y = 1.56;
    brassPlatter.castShadow = true;
    brassPlatter.receiveShadow = true;
    rotaryGroup.add(brassPlatter);

    // Beveled brass rim ring & vernier micrometer knob
    const rimRing = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.025, 12, 48), brassDarkMat);
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = 1.61;
    rotaryGroup.add(rimRing);

    const microKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.26, 16), brassMat);
    microKnob.rotation.x = Math.PI / 2;
    microKnob.position.set(0.35, 1.465, 1.08);
    microKnob.castShadow = true;
    rotaryGroup.add(microKnob);
    scene.add(rotaryGroup);

    // Crystal-clear triangular flint-glass prism (ior 1.62, high transmission, clearcoat, beveled edges)
    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4fbff,
      transmission: 0.94,
      ior: 1.62,
      thickness: 1.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      roughness: 0.02,
      metalness: 0.0,
      reflectivity: 0.96,
      transparent: true,
      opacity: 1.0,
      attenuationColor: new THREE.Color(0xdbeafe),
      attenuationDistance: 4.5,
    });
    const prismGeo = createPrismGeometry(currentA);
    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    prismMesh.position.set(0, yCenter, 0);
    prismMesh.castShadow = true;
    prismMesh.receiveShadow = true;
    scene.add(prismMesh);

    // Subtle crisp glass edge highlights so prism facets read cleanly from every angle
    const prismEdgeMat = new THREE.LineBasicMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.38,
    });
    const prismEdges = new THREE.LineSegments(new THREE.EdgesGeometry(prismGeo, 25), prismEdgeMat);
    prismEdges.position.copy(prismMesh.position);
    scene.add(prismEdges);

    // Machined white-light collimator source (moves & aims dynamically with angle i)
    const sourceGroup = new THREE.Group();
    const collimatorBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.19, 0.98, 22),
      new THREE.MeshStandardMaterial({
        map: steelTex,
        color: 0x475569,
        metalness: 0.84,
        roughness: 0.22,
      })
    );
    collimatorBody.castShadow = true;
    collimatorBody.receiveShadow = true;
    sourceGroup.add(collimatorBody);

    const collimatorBrassRing = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.022, 10, 24), brassMat);
    collimatorBrassRing.rotation.x = Math.PI / 2;
    collimatorBrassRing.position.y = 0.44;
    sourceGroup.add(collimatorBrassRing);

    const emitterGlow = new THREE.Mesh(
      new THREE.CircleGeometry(0.11, 20),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    emitterGlow.rotation.x = -Math.PI / 2;
    emitterGlow.position.y = 0.495;
    sourceGroup.add(emitterGlow);
    scene.add(sourceGroup);

    // Volumetric glowing white incident light beam (bright core + soft outer halo)
    const incidentCore = createVolumetricBeam(0xffffff, 0.04, 0.98);
    const incidentHalo = createVolumetricBeam(0xe0f2fe, 0.095, 0.34);
    scene.add(incidentCore.mesh, incidentHalo.mesh);

    // Glowing white impact spot where the beam strikes the prism entry face
    const entrySpot = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 14, 14),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(entrySpot);

    // 7-band volumetric glowing rainbow fan (red -> orange -> yellow -> green -> cyan -> blue -> violet)
    const spectrum = [
      { color: 0xef4444, hex: '#ef4444', n: 1.608 }, // Red 700 nm
      { color: 0xf97316, hex: '#f97316', n: 1.616 }, // Orange 620 nm
      { color: 0xfacc15, hex: '#facc15', n: 1.624 }, // Yellow 580 nm
      { color: 0x22c55e, hex: '#22c55e', n: 1.633 }, // Green 530 nm
      { color: 0x06b6d4, hex: '#06b6d4', n: 1.643 }, // Cyan 490 nm
      { color: 0x3b82f6, hex: '#3b82f6', n: 1.653 }, // Blue 455 nm
      { color: 0x8b5cf6, hex: '#8b5cf6', n: 1.665 }, // Violet 405 nm
    ];

    const spectrumBeams = spectrum.map((sp) => {
      const inner = createVolumetricBeam(sp.color, 0.024, 0.68);
      const outer = createVolumetricBeam(sp.color, 0.032, 0.96);
      const halo = createVolumetricBeam(sp.color, 0.072, 0.28);
      scene.add(inner.mesh, outer.mesh, halo.mesh);
      return { inner, outer, halo };
    });

    // Crisp white projection screen on the right with dynamic glowing rainbow spectrum
    const scrCanvas = document.createElement('canvas');
    scrCanvas.width = 128;
    scrCanvas.height = 512;
    const sctx = scrCanvas.getContext('2d')!;
    const scrTex = new THREE.CanvasTexture(scrCanvas);
    scrTex.colorSpace = THREE.SRGBColorSpace;

    const screenSideMat = new THREE.MeshStandardMaterial({
      map: steelTex,
      color: isReal ? 0x1e293b : 0x334155,
      metalness: 0.68,
      roughness: 0.3,
    });
    const screenFaceMat = new THREE.MeshStandardMaterial({
      map: scrTex,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: scrTex,
      emissiveIntensity: 0.55,
      roughness: 0.68,
      metalness: 0.02,
    });
    const screenHeight = 2.6;
    const screenY = 1.46;
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.14, screenHeight, 2.0), [
      screenSideMat,
      screenFaceMat,
      screenSideMat,
      screenSideMat,
      screenSideMat,
      screenSideMat,
    ]);
    screen.position.set(2.8, screenY, 0);
    screen.rotation.y = -0.18;
    screen.castShadow = true;
    screen.receiveShadow = true;
    scene.add(screen);

    const screenFoot = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.12, 2.06),
      new THREE.MeshStandardMaterial({
        map: steelTex,
        color: 0x334155,
        metalness: 0.72,
        roughness: 0.28,
      })
    );
    screenFoot.position.set(2.8, 0.22, 0);
    screenFoot.rotation.y = -0.18;
    screenFoot.castShadow = true;
    screenFoot.receiveShadow = true;
    scene.add(screenFoot);

    const screenShadow = createSoftContactShadow(1.15, 0.36);
    screenShadow.position.set(2.8, 0.165, 0);
    scene.add(screenShadow);

    const sLabel = createTextSprite(isReal ? 'Spectroscope / Écran' : 'Écran (Spectre)', '#fde68a');
    sLabel.position.set(2.8, 3.15, 0);
    scene.add(sLabel);

    const lbl = createTextSprite('Prisme Flint (n ≈ 1.62)', '#7dd3fc');
    lbl.position.set(0, 4.18, 0);
    scene.add(lbl);

    const aLabel = createDynamicLabel('A = 60°', '#38bdf8');
    aLabel.sprite.scale.set(1.25, 0.34, 1);
    aLabel.sprite.position.set(0, 3.72, 0);
    scene.add(aLabel.sprite);

    const iLabel = createDynamicLabel('i = 45°', '#fbbf24');
    iLabel.sprite.scale.set(1.25, 0.34, 1);
    iLabel.sprite.position.set(-2.35, 3.25, 0);
    scene.add(iLabel.sprite);

    let lastDrawnKey = '';

    return {
      scene,
      cameraPos: [0.2, 3.3, 9.8] as [number, number, number],
      targetPos: [0.2, 1.7, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        aLabel.setText(`A = ${params.A}°`, '#38bdf8');
        iLabel.setText(`i = ${params.i}°`, '#fbbf24');
        if (params.A !== currentA) {
          currentA = params.A;
          const nextGeo = createPrismGeometry(currentA);
          prismMesh.geometry.dispose();
          prismMesh.geometry = nextGeo;
          prismEdges.geometry.dispose();
          prismEdges.geometry = new THREE.EdgesGeometry(nextGeo, 25);
        }

        incidentCore.mat.uniforms.uTime.value = elapsed;
        incidentHalo.mat.uniforms.uTime.value = elapsed;
        spectrumBeams.forEach((sb) => {
          sb.inner.mat.uniforms.uTime.value = elapsed;
          sb.outer.mat.uniforms.uTime.value = elapsed;
          sb.halo.mat.uniforms.uTime.value = elapsed;
        });

        const ARad = (params.A * Math.PI) / 180;
        const halfA = ARad / 2;
        const iRad = (params.i * Math.PI) / 180;

        // Prism geometry dimensions
        const height = 1.75;
        const yTop = yCenter + height * 0.58;
        const yBot = yTop - height;
        const halfBase = Math.tan(halfA) * height;

        // Entry point on left face
        const entryFrac = 0.35;
        const pEntry = new THREE.Vector3(-halfBase * entryFrac, yTop - height * entryFrac, 0);
        const incDir = new THREE.Vector3(Math.cos(-halfA + iRad), Math.sin(-halfA + iRad), 0);
        const pSource = pEntry.clone().addScaledVector(incDir, -3.15);

        positionVolumetricBeam(incidentCore.mesh, pSource, pEntry);
        positionVolumetricBeam(incidentHalo.mesh, pSource, pEntry);
        entrySpot.position.copy(pEntry);

        sourceGroup.position.copy(pEntry).addScaledVector(incDir, -3.45);
        sourceGroup.rotation.z = Math.atan2(incDir.y, incDir.x) - Math.PI / 2;

        // Right face line passes through (0, yTop) and (halfBase, yBot)
        const rTop = new THREE.Vector3(0, yTop, 0);
        const rBot = new THREE.Vector3(halfBase, yBot, 0);
        const rEdge = rBot.clone().sub(rTop);

        const hitYs: (number | null)[] = [];

        spectrum.forEach((sp, idx) => {
          const r = Math.asin(Math.sin(iRad) / sp.n);
          const intAngle = -halfA + r;
          const intDir = new THREE.Vector3(Math.cos(intAngle), Math.sin(intAngle), 0);

          const denom = intDir.x * rEdge.y - intDir.y * rEdge.x;
          const diff = rTop.clone().sub(pEntry);
          const tHit = Math.abs(denom) > 1e-5 ? (diff.x * rEdge.y - diff.y * rEdge.x) / denom : 0.6;
          const pExit = pEntry.clone().addScaledVector(intDir, Math.max(0.1, tHit));

          const rp = ARad - r;
          const sinIp = sp.n * Math.sin(rp);
          const sb = spectrumBeams[idx];

          if (Math.abs(sinIp) <= 1) {
            const ip = Math.asin(sinIp);
            const outAngle = halfA - ip;
            const outDir = new THREE.Vector3(Math.cos(outAngle), Math.sin(outAngle), 0);
            const distOut = Math.max(0.5, (2.73 - pExit.x) / Math.max(0.15, outDir.x));
            const pEnd = pExit.clone().addScaledVector(outDir, distOut);

            positionVolumetricBeam(sb.inner.mesh, pEntry, pExit);
            positionVolumetricBeam(sb.outer.mesh, pExit, pEnd);
            positionVolumetricBeam(sb.halo.mesh, pExit, pEnd);
            hitYs.push(pEnd.y);
          } else {
            sb.inner.mesh.visible = false;
            sb.outer.mesh.visible = false;
            sb.halo.mesh.visible = false;
            hitYs.push(null);
          }
        });

        // Redraw crisp white projection screen with glowing 7-band rainbow when angles change
        const drawKey = `${params.A}|${params.i}`;
        if (drawKey !== lastDrawnKey) {
          lastDrawnKey = drawKey;
          sctx.fillStyle = isReal ? '#e2e8f0' : '#f8fafc';
          sctx.fillRect(0, 0, 128, 512);

          // Subtle target reticle border on the crisp white screen
          sctx.strokeStyle = 'rgba(100,116,139,0.28)';
          sctx.lineWidth = 2;
          sctx.strokeRect(8, 8, 112, 496);

          const validHits = hitYs
            .map((y, idx) => (y !== null ? { y, hex: spectrum[idx].hex } : null))
            .filter((v): v is { y: number; hex: string } => v !== null);

          if (validHits.length >= 2) {
            const toCanvasY = (wy: number) => {
              const frac = (screenY + screenHeight / 2 - wy) / screenHeight;
              return Math.max(18, Math.min(494, frac * 512));
            };
            const yMin = Math.min(...validHits.map((h) => toCanvasY(h.y))) - 18;
            const yMax = Math.max(...validHits.map((h) => toCanvasY(h.y))) + 18;

            const grad = sctx.createLinearGradient(0, yMin, 0, yMax);
            validHits.forEach((h, i) => {
              const stop = validHits.length > 1 ? i / (validHits.length - 1) : 0.5;
              grad.addColorStop(stop, h.hex);
            });
            sctx.save();
            sctx.filter = 'blur(4px)';
            sctx.fillStyle = grad;
            sctx.fillRect(16, yMin, 96, Math.max(24, yMax - yMin));
            sctx.restore();

            sctx.fillStyle = grad;
            sctx.fillRect(24, yMin + 4, 80, Math.max(18, yMax - yMin - 8));
          }
          scrTex.needsUpdate = true;
        }
      },
      dispose: () => {
        scrTex.dispose();
        brassTex.dispose();
        steelTex.dispose();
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
    levelLabel.position.set(0, 4.82, 0);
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
    // Translucent planet ground (changes color with g!) so the P vector stays visible when it goes below
    // the surface. Its top is a fine polar mesh that caves in when a heavy load presses on it.
    const groundY = 0.13;
    const planetGroundMat = new THREE.MeshStandardMaterial({
      color: 0x1e4d3b,
      roughness: 0.85,
      metalness: 0.05,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const groundGeo = new THREE.RingGeometry(0.001, 4.2, 56, 64);
    groundGeo.rotateX(-Math.PI / 2);
    const groundTop = new THREE.Mesh(groundGeo, planetGroundMat);
    groundTop.position.y = groundY;
    groundTop.receiveShadow = true;
    groundTop.renderOrder = -5;
    const groundRim = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 4.4, 0.14, 56, 1, true),
      planetGroundMat
    );
    groundRim.position.y = groundY - 0.07;
    groundRim.renderOrder = -6;
    scene.add(groundTop, groundRim);

    // Concentric relief lines: flat at rest, they follow the crater when the load presses the ground
    const reliefMat = new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.22 });
    const reliefLines = Array.from({ length: 9 }, (_, i) => {
      const r = 0.55 + i * 0.2;
      const pts = Array.from({ length: 65 }, (_, k) => {
        const a = (k / 64) * Math.PI * 2;
        return new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
      });
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), reliefMat);
      line.position.y = groundY + 0.006;
      line.userData.radius = r;
      scene.add(line);
      return line;
    });

    /** Ground height at distance r from the load axis: flat crater floor, then a raised rim of pushed-out soil */
    const craterY = (r: number, depth: number, loadR: number) => {
      const edge = loadR + 0.06;
      const bowl = r <= edge ? 1 : Math.exp(-Math.pow((r - edge) / 0.2, 2));
      const rim = Math.exp(-Math.pow((r - edge - 0.42) / 0.2, 2));
      return depth * (0.38 * rim - bowl);
    };
    let shapedDepth = 0;
    let shapedR = 0;
    const shapeGround = (depth: number, loadR: number) => {
      if (Math.abs(depth - shapedDepth) < 5e-4 && (depth < 5e-4 || Math.abs(loadR - shapedR) < 5e-4)) return;
      shapedDepth = depth;
      shapedR = loadR;
      const pos = groundGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        pos.setY(i, craterY(Math.hypot(pos.getX(i), pos.getZ(i)), depth, loadR));
      }
      pos.needsUpdate = true;
      groundGeo.computeVertexNormals();
      reliefLines.forEach((line) => {
        line.position.y = groundY + 0.006 + craterY(line.userData.radius as number, depth, loadR);
      });
    };

    // The gantry is tall enough for 10 kg on Earth (98 N) to hang with its P vector clear of the ground
    const LIFT = 1.2;
    const standMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.35 });
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.45, roughness: 0.5 });

    // Heavy rectangular gantry base resting on the planet ground
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.18, 1.35), baseMat);
    standBase.position.set(-1.55, 0.22, 0);
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    scene.add(standBase);

    // Vertical support post connecting the base up to the top crossbar
    const standPost = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 4.02 + LIFT, 16), standMat);
    standPost.position.set(-1.55, 2.22 + LIFT / 2, 0);
    standPost.castShadow = true;
    scene.add(standPost);

    // Boss clamp joining vertical post and horizontal arm + diagonal stiffening brace
    const standClamp = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.36), baseMat);
    standClamp.position.set(-1.55, 4.15 + LIFT, 0);
    scene.add(standClamp);

    const standBrace = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.09, 0.14), standMat);
    standBrace.position.set(-1.28, 3.88 + LIFT, 0);
    standBrace.rotation.z = Math.PI / 4;
    scene.add(standBrace);

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.16, 0.3), standMat);
    topBar.position.set(-0.55, 4.15 + LIFT, 0);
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
    body.position.set(0, 3.25 + LIFT, 0);
    scene.add(body);

    const scaleFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.54, 1.48),
      new THREE.MeshBasicMaterial({ map: scaleTex })
    );
    scaleFace.position.set(0, 3.25 + LIFT, 0.2);
    scene.add(scaleFace);

    // Moving red pointer on the dynamometer scale
    const pointer = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.05, 0.04),
      new THREE.MeshBasicMaterial({ color: 0xef4444 })
    );
    pointer.position.set(0, 3.8 + LIFT, 0.22);
    scene.add(pointer);

    const hook = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8 })
    );
    scene.add(hook);

    const weight = new THREE.Mesh(
      isReal ? new THREE.BoxGeometry(0.82, 0.65, 0.82) : new THREE.CylinderGeometry(0.42, 0.48, 0.65, 20),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0xd97706 : 0xfbbf24,
        metalness: isReal ? 0.25 : 0.7,
        roughness: isReal ? 0.6 : 0.25,
      })
    );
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

    const deviceName = isReal ? 'Peson / Balance' : 'Dynamomètre (N)';
    const astroLabel = createDynamicLabel(deviceName, '#fde68a');
    astroLabel.sprite.position.set(0, 4.35 + LIFT, 0);
    scene.add(astroLabel.sprite);

    const DYNAMO_BOTTOM = 2.45 + LIFT;
    const DYNAMO_MAX = 100; // N, last graduation of the scale
    let rodLen = -1;
    let press = 0;

    return {
      scene,
      cameraPos: [0, 2.9, 9.8] as [number, number, number],
      targetPos: [0, 2.0, 0] as [number, number, number],
      update: (dt: number, _e: number, params: Record<string, number>) => {
        const P = params.m * params.g;
        const overload = P > DYNAMO_MAX;
        mLabel.setText(`m = ${params.m} kg`, '#fde68a');
        pLabel.setText(`P = ${P.toFixed(1)} N`, '#fca5a5');
        astroLabel.setText(overload ? `Saturé (> ${DYNAMO_MAX} N)` : deviceName, overload ? '#fb7185' : '#fde68a');

        const ws = 0.72 + params.m * 0.065;
        const halfH = 0.325 * ws;
        const loadR = (isReal ? 0.41 : 0.48) * ws;
        weight.scale.set(ws, ws, ws);

        // Within its range the spring stretches with P. Past the last graduation it gives way: the load
        // comes down until it touches the ground, then presses into it, deeper and deeper with P.
        const groundRod = DYNAMO_BOTTOM - 2 * halfH - groundY;
        const inRange = 0.45 + 0.85 * Math.min(1, P / DYNAMO_MAX);
        const over = THREE.MathUtils.clamp((P - DYNAMO_MAX) / 40, 0, 1);
        const pressTarget = P > DYNAMO_MAX + 40 ? 0.1 + 0.24 * Math.min(1, (P - DYNAMO_MAX - 40) / 108) : 0;
        const rodTarget = THREE.MathUtils.lerp(inRange, groundRod, over) + pressTarget;
        rodLen = rodLen < 0 ? rodTarget : rodLen + (rodTarget - rodLen) * Math.min(1, dt * 7);

        // The rod always ends exactly on top of the load, so nothing ever comes detached
        hook.scale.y = rodLen;
        hook.position.y = DYNAMO_BOTTOM - rodLen / 2;
        const weightY = DYNAMO_BOTTOM - rodLen - halfH;
        weight.position.y = weightY;
        press = Math.max(0, groundY - (weightY - halfH));
        shapeGround(press, loadR);
        reliefMat.opacity = 0.22 + Math.min(0.5, press * 1.6);

        // Move red pointer on dynamometer face
        const pNorm = Math.min(1, P / DYNAMO_MAX);
        pointer.position.y = 3.86 + LIFT - pNorm * 1.24;

        // Weight vector P: starts at the centre of the load, drawn just in front of it
        const arrowLen = Math.min(1.7, 0.45 + (P / DYNAMO_MAX) * 1.15);
        const arrowZ = loadR + 0.08;
        weightArrow.position.set(0, weightY, arrowZ);
        setVerticalArrowLength(weightArrow, arrowLen);
        pLabel.sprite.position.set(1.15, weightY - arrowLen * 0.72, arrowZ);
        mLabel.sprite.position.set(-loadR - 0.7, weightY, arrowZ);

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

  // 7. LAPLACE FORCE — Upgraded U-Magnet (Painted Red/Blue + Brushed Steel Core), Copper Rails & Glowing Current Indicators
  scene.add(createLabTable(10.4, 4.6));

  const copperTex = createBrushedMetalTexture('#c26b2a');
  copperTex.repeat.set(6, 1);
  const steelCoreTex = createBrushedMetalTexture('#64748b');
  steelCoreTex.repeat.set(2, 2);

  const gen = createRealisticGenerator([-3.75, 0.16, 0]);
  gen.group.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
  scene.add(gen.group);

  const genShadow = createSoftContactShadow(1.05, 0.36);
  genShadow.position.set(-3.75, 0.165, 0);
  scene.add(genShadow);

  // Gleaming brushed copper Laplace rails mounted on insulated support blocks
  const copperRailMat = new THREE.MeshStandardMaterial({
    map: copperTex,
    color: 0xe68a3e,
    metalness: 0.9,
    roughness: 0.2,
  });
  const rLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 5.2, 18), copperRailMat);
  rLeft.rotation.z = Math.PI / 2;
  rLeft.position.set(0.45, 0.55, -0.78);
  rLeft.castShadow = true;
  rLeft.receiveShadow = true;
  const rRight = rLeft.clone();
  rRight.position.set(0.45, 0.55, 0.78);
  rRight.castShadow = true;
  rRight.receiveShadow = true;
  scene.add(rLeft, rRight);

  // Insulated phenolic rail support piers with soft shadows
  const pierMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.3 });
  [-1.95, 2.85].forEach((px) => {
    [-0.78, 0.78].forEach((pz) => {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 0.26), pierMat);
      pier.position.set(px, 0.34, pz);
      pier.castShadow = true;
      pier.receiveShadow = true;
      scene.add(pier);
    });
  });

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
  const redWire = createWire(redRailPts, 0xef4444, 0.036);
  redWire.castShadow = true;
  const blackWire = createWire(blackRailPts, 0x1e293b, 0.036);
  blackWire.castShadow = true;
  scene.add(redWire, blackWire);

  if (isReal) {
    // Stylized linear motor / electromagnetic rail housing
    const casing = new THREE.Mesh(
      new THREE.BoxGeometry(5.4, 0.16, 2.2),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.48, metalness: 0.55 })
    );
    casing.position.set(0.45, 0.24, 0);
    casing.castShadow = true;
    casing.receiveShadow = true;
    scene.add(casing);
  }

  // Polished brushed-copper sliding conductor rod
  const rodMat = new THREE.MeshStandardMaterial({
    map: copperTex,
    color: 0xf59e0b,
    metalness: 0.92,
    roughness: 0.16,
  });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 2.0, 20), rodMat);
  rod.rotation.x = Math.PI / 2;
  rod.position.set(0.45, 0.68, 0);
  rod.castShadow = true;
  rod.receiveShadow = true;
  scene.add(rod);

  // Realistic U-Magnet straddling the rails: lacquered red North pole, blue South pole, brushed steel core yoke
  const magnetGroup = new THREE.Group();
  const northPoleMat = new THREE.MeshPhysicalMaterial({
    color: 0xdc2626,
    roughness: 0.24,
    metalness: 0.25,
    clearcoat: 0.7,
    clearcoatRoughness: 0.15,
  });
  const southPoleMat = new THREE.MeshPhysicalMaterial({
    color: 0x2563eb,
    roughness: 0.24,
    metalness: 0.25,
    clearcoat: 0.7,
    clearcoatRoughness: 0.15,
  });
  const brushedSteelCoreMat = new THREE.MeshStandardMaterial({
    map: steelCoreTex,
    color: 0x94a3b8,
    roughness: 0.24,
    metalness: 0.88,
  });

  const northPole = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.3, 1.48), northPoleMat);
  northPole.position.set(0.45, 1.49, -0.15);
  northPole.castShadow = true;
  northPole.receiveShadow = true;

  const southPole = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.3, 1.48), southPoleMat);
  southPole.position.set(0.45, 0.29, -0.15);
  southPole.castShadow = true;
  southPole.receiveShadow = true;

  // Brushed steel central core yoke + machined pole transition collars
  const yoke = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 0.34), brushedSteelCoreMat);
  yoke.position.set(0.45, 0.89, -1.04);
  yoke.castShadow = true;
  yoke.receiveShadow = true;

  const coreTopCap = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.08, 0.42), brushedSteelCoreMat);
  coreTopCap.position.set(0.45, 1.49, -0.94);
  coreTopCap.castShadow = true;
  const coreBotCap = coreTopCap.clone();
  coreBotCap.position.set(0.45, 0.29, -0.94);

  magnetGroup.add(northPole, southPole, yoke, coreTopCap, coreBotCap);
  scene.add(magnetGroup);

  const magnetShadow = createSoftContactShadow(1.3, 0.4);
  magnetShadow.position.set(0.45, 0.165, -0.32);
  scene.add(magnetShadow);

  const nLabel = createTextSprite('N', '#fca5a5', 'rgba(185,28,28,0.88)');
  nLabel.scale.set(1.25, 0.28, 1);
  nLabel.position.set(0.45, 1.88, -0.15);
  const sLabel = createTextSprite('S', '#93c5fd', 'rgba(29,78,216,0.88)');
  sLabel.scale.set(1.25, 0.28, 1);
  sLabel.position.set(0.45, 0.29, 0.88);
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

  // Glowing volumetric current flow indicators along energized rails & sliding copper rod
  const currGlowBack = createVolumetricBeam(0xfacc15, 0.042, 0.75);
  const currGlowRod = createVolumetricBeam(0xfacc15, 0.052, 0.85);
  const currGlowFront = createVolumetricBeam(0xfacc15, 0.042, 0.75);
  scene.add(currGlowBack.mesh, currGlowRod.mesh, currGlowFront.mesh);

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
  const stopperMat = new THREE.MeshStandardMaterial({
    map: steelCoreTex,
    color: 0x475569,
    roughness: 0.45,
    metalness: 0.58,
  });
  [-1.95, 2.85].forEach((sx) => {
    const stop = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 1.85), stopperMat);
    stop.position.set(sx, 0.65, 0);
    stop.castShadow = true;
    stop.receiveShadow = true;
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
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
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

      const hasCurr = Math.abs(params.I) > 0.05;
      const currOpacity = hasCurr ? Math.min(0.92, 0.28 + Math.abs(params.I) * 0.14) : 0;
      currGlowBack.mat.uniforms.uTime.value = elapsed * (dir || 1);
      currGlowRod.mat.uniforms.uTime.value = elapsed * (dir || 1);
      currGlowFront.mat.uniforms.uTime.value = elapsed * (dir || 1);
      currGlowBack.mat.uniforms.uOpacity.value = currOpacity * 0.78;
      currGlowRod.mat.uniforms.uOpacity.value = currOpacity;
      currGlowFront.mat.uniforms.uOpacity.value = currOpacity * 0.78;

      if (hasCurr) {
        positionVolumetricBeam(
          currGlowBack.mesh,
          new THREE.Vector3(-2.15, 0.56, -0.78),
          new THREE.Vector3(rodX, 0.56, -0.78)
        );
        positionVolumetricBeam(
          currGlowRod.mesh,
          new THREE.Vector3(rodX, 0.68, -0.78),
          new THREE.Vector3(rodX, 0.68, 0.78)
        );
        positionVolumetricBeam(
          currGlowFront.mesh,
          new THREE.Vector3(rodX, 0.56, 0.78),
          new THREE.Vector3(-2.15, 0.56, 0.78)
        );
      } else {
        currGlowBack.mesh.visible = false;
        currGlowRod.mesh.visible = false;
        currGlowFront.mesh.visible = false;
      }

      laplaceCurrCurve.points[1].set(rodX, 0.62, -0.78);
      laplaceCurrCurve.points[2].set(rodX, 0.78, 0);
      laplaceCurrCurve.points[3].set(rodX, 0.62, 0.78);
      laplaceCurrentArrows.update(currPhase, hasCurr, params.I < 0);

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
        fLabel.sprite.visible = hasCurr;
        fLabel.sprite.position.set(rodX, 1.12, 1.18);
      }
    },
    dispose: () => {
      copperTex.dispose();
      steelCoreTex.dispose();
      disposeScene(scene);
    },
  };
}
