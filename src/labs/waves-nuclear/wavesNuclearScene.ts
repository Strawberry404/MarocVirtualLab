import * as THREE from 'three';
import { LabMode } from '../../types/lab';
import { MolecularDynamicsSystem } from '../../physics/molecularDynamics';
import {
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createLabTable,
  createTextSprite,
  createWire,
  disposeScene,
} from '../sceneHelpers';

export function createWavesNuclearScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';

  if (labId === 'mechanical-wave') {
    if (isReal) {
      // Stylized guitar / oud body behind the vibrating string
      const oudGroup = new THREE.Group();
      oudGroup.position.set(0, 1.5, -0.68);

      const woodMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.55, metalness: 0.08 });
      const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.65 });
      const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.7, roughness: 0.3 });

      // Acoustic soundboard (sculpted guitar/oud silhouette via overlapping rounded body + neck)
      const lowerBout = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.32, 32), woodMat);
      lowerBout.rotation.x = Math.PI / 2;
      lowerBout.scale.set(1.35, 1, 1.0);
      lowerBout.position.set(1.55, 0, 0);

      const upperBout = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, 0.32, 32), woodMat);
      upperBout.rotation.x = Math.PI / 2;
      upperBout.scale.set(1.15, 1, 0.96);
      upperBout.position.set(-0.25, 0, 0);

      const neck = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.42, 0.22), darkWoodMat);
      neck.position.set(-2.95, 0, 0.06);

      const headstock = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.58, 0.2), darkWoodMat);
      headstock.position.set(-4.95, 0, 0.06);

      // Soundhole + golden oud rosette
      const hole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.56, 0.56, 0.35, 28),
        new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.92 })
      );
      hole.rotation.x = Math.PI / 2;
      hole.position.set(0.75, 0, 0.02);

      const rosette = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.045, 10, 32), goldTrimMat);
      rosette.position.set(0.75, 0, 0.18);

      // Bridge & nut
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.85, 0.16), darkWoodMat);
      bridge.position.set(2.55, 0, 0.2);

      oudGroup.add(lowerBout, upperBout, neck, headstock, hole, rosette, bridge);
      scene.add(oudGroup);
    }

    // Left & right lab supports only in Mode Labo (in Real mode the string mounts on the oud nut & bridge)
    let vibHead: THREE.Mesh | null = null;
    let vibArm: THREE.Mesh | null = null;
    if (!isReal) {
      const vibStand = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 1.48, 0.62),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.4 })
      );
      vibStand.position.set(-4.85, 0.74, 0);
      vibHead = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.24, 0.38, 18),
        new THREE.MeshStandardMaterial({ color: 0xd97706, emissive: 0x92400e, emissiveIntensity: 0.35, roughness: 0.35 })
      );
      vibHead.position.set(-4.85, 1.5, 0);
      vibArm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 0.32, 12),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
      );
      vibArm.rotation.z = Math.PI / 2;
      vibArm.position.set(-4.72, 1.5, 0);
      scene.add(vibStand, vibHead, vibArm);

      const dampStand = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 1.56, 0.56),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.4 })
      );
      dampStand.position.set(4.88, 0.78, 0);
      const dampFoam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.28, 0.42, 18),
        new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.75, metalness: 0.1 })
      );
      dampFoam.rotation.z = Math.PI / 2;
      dampFoam.position.set(4.72, 1.5, 0);
      scene.add(dampStand, dampFoam);

      const dampLabel = createTextSprite('Amortisseur', '#5eead4');
      dampLabel.scale.set(1.3, 0.3, 1);
      dampLabel.position.set(4.35, 2.45, 0);
      scene.add(dampLabel);
    }

    const xStart = isReal ? -4.35 : -4.6;
    const xEnd = isReal ? 2.55 : 4.6;
    const zString = isReal ? -0.44 : 0;

    const count = 64;
    const spheres: THREE.Mesh[] = [];
    const geo = new THREE.SphereGeometry(isReal ? 0.045 : 0.1, 10, 10);
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          color: i === 0 && !isReal ? 0xfbbf24 : isReal ? 0xfde68a : 0x38bdf8,
          emissive: i === 0 && !isReal ? 0xd97706 : isReal ? 0xb45309 : 0x0284c7,
          emissiveIntensity: 0.45,
        })
      );
      m.position.set(xStart + (i / (count - 1)) * (xEnd - xStart), 1.5, zString);
      scene.add(m);
      spheres.push(m);
    }

    const line = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineBasicMaterial({ color: isReal ? 0xfef3c7 : 0x7dd3fc })
    );
    scene.add(line);

    const sLabel = createTextSprite(isReal ? 'Corde vibrante (Oud / Guitare)' : 'Source S', '#fbbf24');
    sLabel.position.set(isReal ? -1.0 : -4.0, 2.8, 0);
    scene.add(sLabel);

    const lambdaLabel = createDynamicLabel('λ = 1.00 m', '#38bdf8');
    lambdaLabel.sprite.scale.set(1.55, 0.36, 1);
    lambdaLabel.sprite.position.set(isReal ? 2.2 : 0.4, 3.05, 0);
    scene.add(lambdaLabel.sprite);

    return {
      scene,
      cameraPos: [0, 3.0, 8.6] as [number, number, number],
      targetPos: [0, 1.5, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const T = 1 / params.N;
        const lambda = params.v / params.N;
        lambdaLabel.setText(`λ = ${lambda.toFixed(2)} m`, '#38bdf8');
        const amp = (params.A / 100) * (isReal ? 1.5 : 2.6);
        const xMax = Math.max(lambda * 3, 6);
        const pts: THREE.Vector3[] = [];
        spheres.forEach((s, i) => {
          const u = i / (count - 1);
          const xPhys = u * xMax;
          let y: number;
          if (isReal) {
            // Pinned at nut (u=0) and bridge (u=1) like a real plucked oud/guitar string
            const env = Math.sin(Math.PI * u);
            y = 1.5 + amp * env * Math.sin(2 * Math.PI * (elapsed / T - xPhys / lambda));
          } else {
            // Smooth spatial damping into the right damper over the last 12 beads
            const damp = i >= count - 12 ? Math.max(0, (count - 1 - i) / 11) : 1;
            y = 1.5 + amp * damp * Math.sin(2 * Math.PI * (elapsed / T - xPhys / lambda));
          }
          s.position.y = y;
          pts.push(s.position.clone());
        });
        // Drive the vibrator piston physically with the first bead
        if (vibHead && vibArm) {
          const y0 = spheres[0].position.y;
          vibHead.position.y = y0;
          vibArm.position.y = y0;
        }
        line.geometry.setFromPoints(pts);
      },
      dispose: () => disposeScene(scene),
    };
  }

  if (labId === 'radioactive-decay') {
    const xShift = isReal ? -0.85 : 0;
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 3.4, 2.2),
      new THREE.MeshPhysicalMaterial({ color: 0x334155, transparent: true, opacity: 0.16, wireframe: true })
    );
    box.position.set(xShift, 1.9, 0);
    scene.add(box);

    // Stylized Geiger counter in real mode (positioned close to sample box)
    let geigerLedMat: THREE.MeshStandardMaterial | null = null;
    let geigerLight: THREE.PointLight | null = null;
    if (isReal) {
      const geigerX = 2.85;
      const geigerBody = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 1.85, 0.72),
        new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.45, metalness: 0.2 })
      );
      geigerBody.position.set(geigerX, 1.45, 0);
      scene.add(geigerBody);

      const geigerScreen = new THREE.Mesh(
        new THREE.BoxGeometry(0.86, 0.52, 0.06),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
      );
      geigerScreen.position.set(geigerX, 1.85, 0.37);
      scene.add(geigerScreen);

      geigerLedMat = new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xef4444,
        emissiveIntensity: 0.15,
      });
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), geigerLedMat);
      led.position.set(geigerX, 1.28, 0.38);
      scene.add(led);

      geigerLight = new THREE.PointLight(0xef4444, 0, 4);
      geigerLight.position.set(geigerX, 1.28, 0.65);
      scene.add(geigerLight);

      // Geiger wand pointed at radioactive sample
      const wand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.9, 14),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
      );
      wand.rotation.z = Math.PI / 2;
      wand.position.set(2.02, 1.95, 0);
      scene.add(wand);

      const gLabel = createTextSprite('Compteur Geiger', '#fde047');
      gLabel.position.set(geigerX, 2.72, 0);
      scene.add(gLabel);
    }

    const maxNuclei = 120;
    const nuclei: {
      mesh: THREE.Mesh;
      flash: THREE.Mesh;
      decayAt: number;
      wasDecayed: boolean;
      flashTimer: number;
    }[] = [];
    const geo = new THREE.SphereGeometry(0.14, 12, 12);
    const flashGeo = new THREE.SphereGeometry(0.24, 12, 12);

    for (let i = 0; i < maxNuclei; i++) {
      const m = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.5 })
      );
      const pos = new THREE.Vector3(
        xShift + (Math.random() - 0.5) * 4.8,
        1.9 + (Math.random() - 0.5) * 2.8,
        (Math.random() - 0.5) * 1.6
      );
      m.position.copy(pos);
      scene.add(m);

      // Brief emission flash sphere around each nucleus
      const fMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0,
      });
      const flash = new THREE.Mesh(flashGeo, fMat);
      flash.position.copy(pos);
      flash.visible = false;
      scene.add(flash);

      const u = Math.max(0.01, (i + 0.5) / maxNuclei);
      nuclei.push({ mesh: m, flash, decayAt: -Math.log(u), wasDecayed: false, flashTimer: 0 });
    }

    const decayLabel = createDynamicLabel('t₁/₂ = 5 s, N₀ = 100', '#fbbf24');
    decayLabel.sprite.scale.set(1.95, 0.38, 1);
    decayLabel.sprite.position.set(xShift, 3.95, 0);
    scene.add(decayLabel.sprite);

    let geigerPulse = 0;
    return {
      scene,
      cameraPos: (isReal ? [0.05, 2.8, 9.6] : [0.2, 2.8, 8.6]) as [number, number, number],
      targetPos: (isReal ? [-0.15, 1.9, 0] : [0.2, 1.9, 0]) as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>) => {
        decayLabel.setText(`t₁/₂ = ${params.tHalf} s, N₀ = ${params.N0}`, '#fbbf24');
        const lam = Math.LN2 / params.tHalf;
        const tNow = elapsed % (params.tHalf * 4.5);
        let newDecayThisFrame = false;

        nuclei.forEach((n, idx) => {
          n.mesh.visible = idx < params.N0;
          if (!n.mesh.visible) {
            n.flash.visible = false;
            return;
          }
          const decayed = tNow >= n.decayAt / lam;
          if (decayed && !n.wasDecayed) {
            // Trigger brief emission flash!
            n.flashTimer = 0.35;
            newDecayThisFrame = true;
          }
          n.wasDecayed = decayed;

          const mat = n.mesh.material as THREE.MeshStandardMaterial;
          if (decayed) {
            mat.color.setHex(0x475569);
            mat.emissive.setHex(0x0f172a);
            mat.emissiveIntensity = 0.05;
          } else {
            mat.color.setHex(0xfbbf24);
            mat.emissive.setHex(0xd97706);
            mat.emissiveIntensity = 0.55;
          }

          if (n.flashTimer > 0) {
            n.flashTimer = Math.max(0, n.flashTimer - Math.min(dt, 0.05));
            const frac = n.flashTimer / 0.35;
            n.flash.visible = true;
            const s = 1 + (1 - frac) * 2.2;
            n.flash.scale.set(s, s, s);
            (n.flash.material as THREE.MeshBasicMaterial).opacity = frac * 0.9;
          } else {
            n.flash.visible = false;
          }
        });

        if (newDecayThisFrame) geigerPulse = 0.25;
        if (geigerLedMat && geigerLight) {
          geigerPulse = Math.max(0, geigerPulse - Math.min(dt, 0.05));
          const intensity = geigerPulse / 0.25;
          geigerLedMat.emissiveIntensity = 0.15 + intensity * 2.5;
          geigerLight.intensity = intensity * 4.0;
        }
      },
      dispose: () => disposeScene(scene),
    };
  }

  if (labId === 'primary-circuit') {
    scene.add(createLabTable(8.2, 4.4));
    // Battery with visible red (+) and black (-) terminals
    const battery = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 1.3, 0.7),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.4 })
    );
    battery.position.set(-2.3, 0.8, 0);
    scene.add(battery);

    // Front battery faceplate showing + (red) and - (black)
    const batCanvas = document.createElement('canvas');
    batCanvas.width = 256;
    batCanvas.height = 256;
    const batCtx = batCanvas.getContext('2d')!;
    batCtx.fillStyle = '#0284c7';
    batCtx.fillRect(0, 0, 256, 256);
    batCtx.fillStyle = '#ef4444';
    batCtx.fillRect(18, 22, 92, 68);
    batCtx.fillStyle = '#ffffff';
    batCtx.font = 'bold 54px Inter, sans-serif';
    batCtx.textAlign = 'center';
    batCtx.textBaseline = 'middle';
    batCtx.fillText('+', 64, 58);
    batCtx.fillStyle = '#0f172a';
    batCtx.fillRect(146, 22, 92, 68);
    batCtx.fillStyle = '#f8fafc';
    batCtx.fillText('−', 192, 58);
    batCtx.fillStyle = '#e0f2fe';
    batCtx.font = 'bold 46px JetBrains Mono, monospace';
    batCtx.fillText('4.5 V', 128, 178);
    const batFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.96, 1.12),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(batCanvas) })
    );
    batFace.position.set(-2.3, 0.8, 0.358);
    scene.add(batFace);

    // 3D red (+) and black (-) binding posts on top of battery
    const posTerminal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.24, 16),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.3, metalness: 0.35 })
    );
    posTerminal.position.set(-2.58, 1.56, -0.14);
    const negTerminal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.24, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.4 })
    );
    negTerminal.position.set(-2.02, 1.56, 0.14);
    scene.add(posTerminal, negTerminal);

    const bLabel = createTextSprite('Pile 4.5 V (+ / −)', '#38bdf8');
    bLabel.position.set(-2.3, 2.02, 0);
    scene.add(bLabel);

    // Lamp
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xfff7ed, emissive: 0xfbbf24, emissiveIntensity: 0 });
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.42, 22, 22), lampMat);
    lamp.position.set(2.3, 0.85, 0);
    scene.add(lamp);
    const lLight = new THREE.PointLight(0xfbbf24, 0, 6);
    lLight.position.set(2.3, 1.1, 0);
    scene.add(lLight);

    if (isReal) {
      // Flashlight bezel around the lamp
      const cone = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58, 0.34, 0.55, 20, 1, true),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide })
      );
      cone.position.set(2.3, 0.58, 0);
      scene.add(cone);
      const tLabel = createTextSprite('Testeur / Lampe de poche', '#fde68a');
      tLabel.position.set(1.92, 1.62, 0);
      scene.add(tLabel);
    } else {
      const lampLabel = createTextSprite('Lampe', '#fde68a');
      lampLabel.scale.set(1.15, 0.3, 1);
      lampLabel.position.set(2.3, 1.62, 0);
      scene.add(lampLabel);
    }

    // Articulated visible switch K on the back wire
    const swBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.14, 0.45),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
    );
    swBase.position.set(0, 0.23, -1.1);
    scene.add(swBase);

    const postGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.22, 12);
    const postMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.8 });
    const postL = new THREE.Mesh(postGeo, postMat);
    postL.position.set(-0.4, 0.38, -1.1);
    const postR = new THREE.Mesh(postGeo, postMat);
    postR.position.set(0.4, 0.38, -1.1);
    scene.add(postL, postR);

    const swPivot = new THREE.Group();
    swPivot.position.set(-0.4, 0.46, -1.1);
    scene.add(swPivot);

    const swBlade = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.06, 0.09),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 })
    );
    swBlade.position.set(0.42, 0, 0);
    swPivot.add(swBlade);

    const swKnob = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.4 })
    );
    swKnob.position.set(0.84, 0.05, 0);
    swPivot.add(swKnob);

    const swLabel = createTextSprite('Interrupteur K', '#f8fafc');
    swLabel.position.set(0, 1.15, -1.1);
    scene.add(swLabel);

    // Material sample bar in the front
    const sampleMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.8, roughness: 0.25 });
    const sample = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.28, 0.45), sampleMat);
    sample.position.set(0, 0.4, 1.15);
    scene.add(sample);

    scene.add(
      createWire(
        [
          [-2.3, 0.4, -0.35],
          [-2.3, 0.4, -1.1],
          [-0.4, 0.4, -1.1],
        ],
        0x38bdf8,
        0.04
      )
    );
    scene.add(
      createWire(
        [
          [0.4, 0.4, -1.1],
          [2.3, 0.4, -1.1],
          [2.3, 0.4, 1.15],
          [0.8, 0.4, 1.15],
        ],
        0x38bdf8,
        0.04
      )
    );
    scene.add(createWire([[-0.8, 0.4, 1.15], [-2.3, 0.4, 1.15], [-2.3, 0.4, 0.35]], 0x38bdf8, 0.04));

    const matColors = [0xd97706, 0x94a3b8, 0xec4899, 0x92400e, 0xbae6fd];
    const matNames = ['Cuivre', 'Fer', 'Plastique', 'Bois', 'Verre'];

    const matLabel = createDynamicLabel('Cuivre (Conducteur)', '#34d399');
    matLabel.sprite.scale.set(1.75, 0.36, 1);
    matLabel.sprite.position.set(0, 1.05, 1.15);
    scene.add(matLabel.sprite);

    // Split current arrows onto the wire segments only so they never pass through the sample bar
    const mainWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.3, 0.48, -0.45),
      new THREE.Vector3(-2.3, 0.48, -1.1),
      new THREE.Vector3(0, 0.48, -1.1),
      new THREE.Vector3(2.3, 0.48, -1.1),
      new THREE.Vector3(2.3, 0.48, 1.15),
      new THREE.Vector3(0.92, 0.48, 1.15),
    ]);
    const returnWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.92, 0.48, 1.15),
      new THREE.Vector3(-2.3, 0.48, 1.15),
      new THREE.Vector3(-2.3, 0.48, 0.45),
    ]);
    const mainCurrentArrows = createCurrentArrows(mainWireCurve, 7, 0xfacc15);
    const returnCurrentArrows = createCurrentArrows(returnWireCurve, 3, 0xfacc15);
    scene.add(mainCurrentArrows.group, returnCurrentArrows.group);

    let currPhase = 0;
    return {
      scene,
      cameraPos: [0, 4.5, 6.9] as [number, number, number],
      targetPos: [0, 0.65, 0] as [number, number, number],
      update: (dt: number, _e: number, params: Record<string, number>, playing: boolean) => {
        const idx = Math.max(0, Math.min(matNames.length - 1, Math.round(params.material)));
        const isCond = idx === 0 || idx === 1;
        sampleMat.color.setHex(matColors[idx] ?? 0xd97706);
        sampleMat.metalness = isCond ? 0.85 : 0.05;
        matLabel.setText(
          `${matNames[idx]} (${isCond ? 'Conducteur' : 'Isolant'})`,
          isCond ? '#34d399' : '#f87171'
        );

        const targetAngle = params.closed === 1 ? 0 : 0.72;
        swPivot.rotation.z += (targetAngle - swPivot.rotation.z) * 0.25;

        const lit = params.closed === 1 && isCond;
        lampMat.emissiveIntensity = lit ? 1.8 : 0.02;
        lLight.intensity = lit ? 4.2 : 0;

        if (lit && playing) {
          currPhase = (currPhase + dt * 0.35) % 1;
        }
        mainCurrentArrows.update(currPhase, lit, false);
        returnCurrentArrows.update(currPhase, lit, false);
      },
      dispose: () => disposeScene(scene),
    };
  }

  // States of matter (with thermal hot/cold plate + 3D thermometer with rising red column)
  scene.add(createLabTable(6.6, 4.2));

  // Heating / Cooling thermal plate beneath the beaker
  const plateHousing = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.26, 2.8),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 })
  );
  plateHousing.position.set(0, 0.29, 0);
  scene.add(plateHousing);

  const thermalPlateMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    emissive: 0x0f172a,
    emissiveIntensity: 0.3,
    roughness: 0.35,
    metalness: 0.5,
  });
  const thermalPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.52, 0.08, 28), thermalPlateMat);
  thermalPlate.position.set(0, 0.46, 0);
  scene.add(thermalPlate);

  const plateLight = new THREE.PointLight(0x38bdf8, 0.5, 4.5);
  plateLight.position.set(0, 0.7, 0);
  scene.add(plateLight);

  const beaker = new THREE.Mesh(
    new THREE.CylinderGeometry(1.4, 1.35, 2.4, 28, 1, true),
    new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
  );
  beaker.position.set(0, 1.68, 0);
  scene.add(beaker);

  // 3D Thermometer standing beside the beaker
  const thermX = 2.05;
  const thermGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 2.55, 16),
    new THREE.MeshPhysicalMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.35, roughness: 0.1 })
  );
  thermGlass.position.set(thermX, 1.85, 0);
  scene.add(thermGlass);

  const thermBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 18, 18),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.45 })
  );
  thermBulb.position.set(thermX, 0.55, 0);
  scene.add(thermBulb);

  const mercuryMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xdc2626,
    emissiveIntensity: 0.55,
  });
  const mercuryCol = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.0, 12), mercuryMat);
  mercuryCol.position.set(thermX, 1.1, 0);
  scene.add(mercuryCol);

  // Scale tick marks on thermometer + 0 °C / 100 °C reference markers
  const tickMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0 });
  for (let t = 0; t <= 6; t++) {
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.03), tickMat);
    tick.position.set(thermX + 0.14, 0.8 + t * 0.34, 0.05);
    scene.add(tick);
  }

  // Exact y positions matching thermometer mapping: y(T) = 0.62 + 0.2 + ((T + 30) / 170) * 2.05
  const y0C = 0.62 + 0.2 + (30 / 170) * 2.05;
  const y100C = 0.62 + 0.2 + (130 / 170) * 2.05;
  const tick0 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.04), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  tick0.position.set(thermX + 0.18, y0C, 0.06);
  const tick100 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.04), new THREE.MeshBasicMaterial({ color: 0xfb7185 }));
  tick100.position.set(thermX + 0.18, y100C, 0.06);
  scene.add(tick0, tick100);

  const label0C = createTextSprite('0 °C', '#7dd3fc');
  label0C.scale.set(1.05, 0.26, 1);
  label0C.position.set(thermX + 0.78, y0C, 0);
  const label100C = createTextSprite('100 °C', '#fda4af');
  label100C.scale.set(1.12, 0.26, 1);
  label100C.position.set(thermX + 0.82, y100C, 0);
  scene.add(label0C, label100C);

  const thermLabel = createTextSprite(isReal ? "Cycle de l'eau (T°C)" : 'Thermomètre (°C)', '#fca5a5');
  thermLabel.position.set(thermX, 3.35, 0);
  scene.add(thermLabel);

  const tempLiveLabel = createDynamicLabel('T = 25 °C', '#38bdf8');
  tempLiveLabel.sprite.scale.set(1.45, 0.36, 1);
  tempLiveLabel.sprite.position.set(0, 3.32, 0);
  scene.add(tempLiveLabel.sprite);

  const count = 48;
  const particles: {
    mesh: THREE.Mesh;
    base: THREE.Vector3;
    liquidPos: THREE.Vector3;
    gasPos: THREE.Vector3;
    vel: THREE.Vector3;
  }[] = [];
  const pGeo = new THREE.SphereGeometry(0.14, 12, 12);
  for (let i = 0; i < count; i++) {
    const ix = i % 4;
    const iy = Math.floor(i / 4) % 3;
    const iz = Math.floor(i / 12);
    const base = new THREE.Vector3(-0.6 + ix * 0.4, 0.78 + iy * 0.36, -0.6 + iz * 0.4);

    // Pre-computed disordered liquid & gas positions inside the cylindrical beaker
    const liqR = Math.sqrt(Math.random()) * 0.96;
    const liqAng = Math.random() * Math.PI * 2;
    const liquidPos = new THREE.Vector3(
      Math.cos(liqAng) * liqR,
      0.7 + Math.random() * 1.02,
      Math.sin(liqAng) * liqR
    );

    const gasR = Math.sqrt(Math.random()) * 1.08;
    const gasAng = Math.random() * Math.PI * 2;
    const gasPos = new THREE.Vector3(
      Math.cos(gasAng) * gasR,
      0.72 + Math.random() * 1.92,
      Math.sin(gasAng) * gasR
    );

    const m = new THREE.Mesh(pGeo, new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 }));
    // Initialize dispersed in liquid state (default T = 24 °C >= 0, never a cubic grid)
    m.position.copy(liquidPos);
    scene.add(m);
    particles.push({
      mesh: m,
      base,
      liquidPos,
      gasPos,
      vel: new THREE.Vector3((Math.random() - 0.5) * 2.2, (Math.random() - 0.5) * 2.2, (Math.random() - 0.5) * 2.2),
    });
  }

  // Real-time 3D Lennard-Jones Molecular Dynamics engine (Velocity-Verlet + Berendsen thermostat)
  const mdSystem = new MolecularDynamicsSystem(count, {
    radius: 1.08,
    yMin: 0.66,
    yMax: 2.66,
    sigma: 0.32,
    epsilon: 0.65,
  });
  for (let w = 0; w < 20; w++) mdSystem.step(0.016, 24);
  particles.forEach((p, idx) => {
    const mp = mdSystem.particles[idx];
    p.mesh.position.set(mp.x, mp.y, mp.z);
  });

  return {
    scene,
    cameraPos: [0.45, 2.95, 7.2] as [number, number, number],
    targetPos: [0.35, 1.6, 0] as [number, number, number],
    update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
      const T = Number.isFinite(params.temp) ? params.temp : 24;
      const color = T < 0 ? 0xbae6fd : T < 100 ? 0x0ea5e9 : 0xfb7185;
      const tempTextColor = T < 0 ? '#bae6fd' : T < 100 ? '#38bdf8' : '#fb7185';
      tempLiveLabel.setText(`T = ${T} °C`, tempTextColor);

      if (T < 0) {
        const coldFrac = Math.min(1, Math.abs(T) / 25);
        thermalPlateMat.color.setHex(0x38bdf8);
        thermalPlateMat.emissive.setHex(0x0284c7);
        thermalPlateMat.emissiveIntensity = 0.4 + coldFrac * 0.9;
        plateLight.color.setHex(0x38bdf8);
        plateLight.intensity = 1.2 + coldFrac;
      } else if (T < 60) {
        thermalPlateMat.color.setHex(0x475569);
        thermalPlateMat.emissive.setHex(0x1e293b);
        thermalPlateMat.emissiveIntensity = 0.15;
        plateLight.intensity = 0.1;
      } else {
        const hotFrac = Math.min(1, (T - 60) / 80);
        thermalPlateMat.color.setHex(0xef4444);
        thermalPlateMat.emissive.setHex(0xf97316);
        thermalPlateMat.emissiveIntensity = 0.4 + hotFrac * 1.6;
        plateLight.color.setHex(0xf97316);
        plateLight.intensity = 1.0 + hotFrac * 2.5;
      }

      const tNorm = Math.max(0.05, Math.min(1, (T + 30) / 170));
      const colH = 0.2 + tNorm * 2.05;
      mercuryCol.scale.y = colH;
      mercuryCol.position.y = 0.62 + colH / 2;

      if (playing && dt > 0) {
        const subDt = Math.min(dt, 0.032) / 2;
        mdSystem.step(subDt, T);
        mdSystem.step(subDt, T);
      }

      particles.forEach((p, idx) => {
        (p.mesh.material as THREE.MeshStandardMaterial).color.setHex(color);
        const mp = mdSystem.particles[idx];
        p.mesh.position.set(mp.x, mp.y, mp.z);
      });
    },
    dispose: () => disposeScene(scene),
  };
}
