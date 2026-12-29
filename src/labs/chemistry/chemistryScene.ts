import * as THREE from 'three';
import { LabMode } from '../../types/lab';
import {
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createTextSprite,
  createWire,
  disposeScene,
} from '../sceneHelpers';

export function createChemistryScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  scene.add(createLabTable(7.8, 4.4));

  // Subtle bench grounding: chemical-resistant slate mat + brushed aluminum side rail trims
  const matTrimMetal = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.24 });
  const benchMat = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 0.02, 3.4),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.82, metalness: 0.12 })
  );
  benchMat.position.set(0, 0.17, 0);
  benchMat.receiveShadow = true;
  scene.add(benchMat);

  [-3.88, 3.88].forEach((xEdge) => {
    const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 4.42), matTrimMetal);
    sideRail.position.set(xEdge, 0.17, 0);
    sideRail.castShadow = true;
    sideRail.receiveShadow = true;
    scene.add(sideRail);
  });

  const makeBorosilicateGlass = (tint = 0xeef8ff, opacity = 0.36, transmission = 0.82) => {
    const mat = createGlassMaterial(1.52, tint, opacity);
    mat.transmission = transmission;
    mat.thickness = 0.14;
    mat.ior = 1.52;
    mat.clearcoat = 1.0;
    mat.clearcoatRoughness = 0.03;
    mat.roughness = 0.04;
    return mat;
  };

  const makePbrLiquid = (color: number, opacity = 0.78, roughness = 0.06) => {
    const mat = createLiquidMaterial(color, opacity, roughness);
    mat.transmission = 0.22;
    mat.thickness = 0.35;
    mat.clearcoat = 1.0;
    mat.clearcoatRoughness = 0.05;
    return mat;
  };

  if (labId === 'acid-base-titration') {
    // Support stand + magnetic stirrer plate
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.16, 1.55),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.74, roughness: 0.28 })
    );
    base.position.set(0, 0.25, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    scene.add(base);

    // Rubber grounding feet under stirrer base
    const footMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85, metalness: 0.08 });
    [
      [-0.92, -0.64],
      [0.92, -0.64],
      [-0.92, 0.64],
      [0.92, 0.64],
    ].forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.04, 12), footMat);
      foot.position.set(fx, 0.18, fz);
      foot.castShadow = true;
      foot.receiveShadow = true;
      scene.add(foot);
    });

    const stirrerPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.8, 0.1, 28),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.35, roughness: 0.26 })
    );
    stirrerPlate.position.set(0.25, 0.38, 0);
    stirrerPlate.castShadow = true;
    stirrerPlate.receiveShadow = true;
    scene.add(stirrerPlate);

    const rod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 4.3, 16),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
    );
    rod.position.set(-0.75, 2.4, 0);
    rod.castShadow = true;
    rod.receiveShadow = true;
    scene.add(rod);

    // Machined rod flange collar + burette clamp bosshead
    const rodCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.1, 16), matTrimMetal);
    rodCollar.position.set(-0.75, 0.38, 0);
    rodCollar.castShadow = true;
    rodCollar.receiveShadow = true;
    scene.add(rodCollar);

    const bosshead = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.2, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.78, roughness: 0.24 })
    );
    bosshead.position.set(-0.75, 3.15, 0);
    bosshead.castShadow = true;
    bosshead.receiveShadow = true;
    scene.add(bosshead);

    // Burette clamp arm + ring jaws
    const clampArm = new THREE.Mesh(
      new THREE.BoxGeometry(1.05, 0.08, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.22 })
    );
    clampArm.position.set(-0.25, 3.15, 0);
    clampArm.castShadow = true;
    clampArm.receiveShadow = true;
    scene.add(clampArm);

    const buretteRing = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.024, 10, 24), matTrimMetal);
    buretteRing.rotation.x = Math.PI / 2;
    buretteRing.position.set(0.25, 3.15, 0);
    buretteRing.castShadow = true;
    buretteRing.receiveShadow = true;
    scene.add(buretteRing);

    // Beaker (borosilicate glass PBR IOR 1.52, transmission + clearcoat)
    const beakerMat = makeBorosilicateGlass(0xeef8ff, 0.32, 0.84);
    const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.62, 1.32, 28, 1, true), beakerMat);
    beaker.position.set(0.25, 1.09, 0);
    beaker.castShadow = true;
    beaker.receiveShadow = true;
    scene.add(beaker);

    const beakerRim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.022, 10, 32), beakerMat);
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(0.25, 1.75, 0);
    beakerRim.castShadow = true;
    const beakerBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.03, 28), beakerMat);
    beakerBottom.position.set(0.25, 0.44, 0);
    beakerBottom.receiveShadow = true;
    scene.add(beakerRim, beakerBottom);

    // Liquid inside beaker (changes color with pH, PBR IOR 1.333)
    const liquidMat = makePbrLiquid(0xfbbf24, 0.8);
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.59, 0.7, 28), liquidMat);
    liquid.position.set(0.25, 0.78, 0);
    liquid.castShadow = true;
    liquid.receiveShadow = true;
    scene.add(liquid);

    // Spinning magnetic stir bar (barreau aimanté) at bottom of beaker
    const stirBar = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.055, 0.34, 8, 12),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2, metalness: 0.1 })
    );
    stirBar.rotation.z = Math.PI / 2;
    stirBar.position.set(0.25, 0.49, 0);
    stirBar.castShadow = true;
    stirBar.receiveShadow = true;
    scene.add(stirBar);

    // pH-meter probe dipped into beaker + digital pH-meter box
    const probeBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 1.25, 14),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.28, metalness: 0.7 })
    );
    probeBody.position.set(0.62, 1.25, 0.18);
    probeBody.rotation.z = -0.14;
    probeBody.castShadow = true;
    probeBody.receiveShadow = true;
    scene.add(probeBody);

    const probeTip = new THREE.Mesh(
      new THREE.SphereGeometry(0.052, 14, 14),
      makeBorosilicateGlass(0x38bdf8, 0.72, 0.6)
    );
    probeTip.position.set(0.54, 0.64, 0.18);
    probeTip.castShadow = true;
    scene.add(probeTip);

    const phMeterBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.65, 0.65),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38, metalness: 0.42 })
    );
    phMeterBox.position.set(2.05, 0.505, 0.25);
    phMeterBox.castShadow = true;
    phMeterBox.receiveShadow = true;
    scene.add(phMeterBox);

    const phScreenCanvas = document.createElement('canvas');
    phScreenCanvas.width = 256;
    phScreenCanvas.height = 112;
    const phScreenCtx = phScreenCanvas.getContext('2d')!;
    const phScreenTex = new THREE.CanvasTexture(phScreenCanvas);
    let lastPhScreenKey = '';
    const updatePhScreen = (phVal: number, accentHex: string) => {
      const key = `${phVal.toFixed(2)}-${accentHex}`;
      if (key === lastPhScreenKey) return;
      lastPhScreenKey = key;
      phScreenCtx.fillStyle = '#041a14';
      phScreenCtx.fillRect(0, 0, 256, 112);
      phScreenCtx.strokeStyle = accentHex;
      phScreenCtx.lineWidth = 5;
      phScreenCtx.strokeRect(4, 4, 248, 104);
      phScreenCtx.fillStyle = '#94a3b8';
      phScreenCtx.font = 'bold 18px Inter, sans-serif';
      phScreenCtx.textAlign = 'left';
      phScreenCtx.textBaseline = 'top';
      phScreenCtx.fillText('pH-MÈTRE', 14, 12);
      phScreenCtx.fillStyle = accentHex;
      phScreenCtx.font = 'bold 44px JetBrains Mono, monospace';
      phScreenCtx.textAlign = 'center';
      phScreenCtx.textBaseline = 'middle';
      phScreenCtx.fillText(`pH ${phVal.toFixed(2)}`, 128, 70);
      phScreenTex.needsUpdate = true;
    };
    updatePhScreen(1.0, '#34d399');

    const phScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.72, 0.32),
      new THREE.MeshBasicMaterial({ map: phScreenTex })
    );
    phScreen.position.set(2.05, 0.54, 0.585);
    scene.add(phScreen);

    scene.add(
      createWire(
        [
          [0.72, 1.85, 0.18],
          [1.35, 1.95, 0.22],
          [1.85, 0.8, 0.25],
        ],
        0x475569,
        0.025
      )
    );

    const phLabel = createDynamicLabel('pH = 1.00', '#34d399');
    phLabel.sprite.scale.set(1.3, 0.34, 1);
    phLabel.sprite.position.set(2.05, 1.12, 0.25);
    scene.add(phLabel.sprite);

    const vbLabel = createDynamicLabel('Vb = 0.0 mL', '#7dd3fc');
    vbLabel.sprite.scale.set(1.35, 0.34, 1);
    vbLabel.sprite.position.set(1.25, 3.2, 0);
    scene.add(vbLabel.sprite);

    // Burette above beaker
    const burette = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 2.35, 20, 1, true), beakerMat);
    burette.position.set(0.25, 3.18, 0);
    burette.castShadow = true;
    burette.receiveShadow = true;
    scene.add(burette);

    // Burette stopcock (robinet)
    const stopcockBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 0.26, 14),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.26, metalness: 0.25 })
    );
    stopcockBody.rotation.z = Math.PI / 2;
    stopcockBody.position.set(0.25, 2.08, 0);
    stopcockBody.castShadow = true;
    stopcockBody.receiveShadow = true;
    scene.add(stopcockBody);

    const stopcockHandle = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.32, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.3, metalness: 0.15 })
    );
    stopcockHandle.position.set(0.42, 2.08, 0);
    stopcockHandle.castShadow = true;
    stopcockHandle.receiveShadow = true;
    scene.add(stopcockHandle);

    const titrant = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.075, 1.75, 18),
      makePbrLiquid(0xbae6fd, 0.74, 0.05)
    );
    titrant.position.set(0.25, 3.05, 0);
    titrant.castShadow = true;
    titrant.receiveShadow = true;
    scene.add(titrant);

    const drop = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 0.45 })
    );
    drop.position.set(0.25, 1.7, 0);
    scene.add(drop);

    const label = createTextSprite(isReal ? 'Vinaigre (CH₃COOH)' : 'BBT / pH', isReal ? '#fde68a' : '#38bdf8');
    label.position.set(1.95, 1.65, 0);
    scene.add(label);

    // Real mode: Vinegar bottle prop + label on the side
    if (isReal) {
      const bottleGlassMat = makeBorosilicateGlass(0xd97706, 0.56, 0.7);
      const bottleBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.35, 1.05, 22),
        bottleGlassMat
      );
      bottleBody.position.set(-2.2, 0.7, 0.4);
      bottleBody.castShadow = true;
      bottleBody.receiveShadow = true;
      const bottleNeck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.16, 0.45, 16),
        bottleGlassMat
      );
      bottleNeck.position.set(-2.2, 1.42, 0.4);
      bottleNeck.castShadow = true;
      bottleNeck.receiveShadow = true;
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, 0.14, 16),
        new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.12 })
      );
      cap.position.set(-2.2, 1.68, 0.4);
      cap.castShadow = true;
      cap.receiveShadow = true;
      const vinBadge = createTextSprite('Vinaigre', '#fef3c7', 'rgba(146,64,14,0.9)');
      vinBadge.scale.set(1.25, 0.3, 1);
      vinBadge.position.set(-2.2, 2.08, 0.4);
      scene.add(bottleBody, bottleNeck, cap, vinBadge);
    }

    return {
      scene,
      cameraPos: [0.5, 3.25, 7.0] as [number, number, number],
      targetPos: [0.15, 1.85, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const VbE = (params.Ca * params.Va) / Math.max(params.Cb, 1e-6);
        const frac = params.Vb / Math.max(VbE, 1);
        const Vtot = Math.max(params.Va + params.Vb, 1e-6);
        let pH = 7.0;
        if (params.Vb < VbE - 0.05) {
          const h3o = (params.Ca * params.Va - params.Cb * params.Vb) / Vtot;
          pH = -Math.log10(Math.max(1e-7, h3o));
        } else if (params.Vb > VbE + 0.05) {
          const oh = (params.Cb * params.Vb - params.Ca * params.Va) / Vtot;
          pH = 14 + Math.log10(Math.max(1e-7, oh));
        }
        pH = Math.max(0.5, Math.min(13.5, pH));

        const c = new THREE.Color();
        let phColor = '#facc15';
        if (frac < 0.92) {
          c.setHex(0xfacc15); // yellow
          phColor = '#facc15';
        } else if (frac <= 1.08) {
          c.setHex(0x10b981); // emerald/green at equivalence
          phColor = '#34d399';
        } else {
          c.setHex(0x2563eb); // royal blue
          phColor = '#60a5fa';
        }
        liquidMat.color.lerp(c, 0.12);
        phLabel.setText(`pH = ${pH.toFixed(2)}`, phColor);
        updatePhScreen(pH, phColor);
        vbLabel.setText(`Vb = ${params.Vb.toFixed(1)} mL`, '#7dd3fc');

        const volScale = 0.45 + (params.Vb / 40) * 0.65;
        liquid.scale.y = volScale;
        liquid.position.y = 0.43 + 0.35 * volScale;

        titrant.scale.y = Math.max(0.15, 1 - params.Vb / 45);
        titrant.position.y = 2.18 + 0.87 * titrant.scale.y;

        // Spin magnetic stir bar
        if (playing) {
          stirBar.rotation.y += dt * 11.0;
        }

        // Stopcock vertical = open, horizontal = closed
        stopcockHandle.rotation.x = params.Vb > 0 ? 0 : Math.PI / 2;

        // Animated falling drop
        const dCycle = (elapsed * 1.6) % 1;
        drop.position.y = 1.95 - dCycle * 0.95;
        drop.visible = params.Vb > 0;
      },
      dispose: () => disposeScene(scene),
    };
  }

  // Daniell Cell (Zn | Zn2+ || Cu2+ | Cu)
  // Grounded circular lab coasters with brushed steel trim rings beneath both beakers
  const padMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72, metalness: 0.25 });
  [-1.7, 1.7].forEach((bx) => {
    const coaster = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.02, 0.04, 28), padMat);
    coaster.position.set(bx, 0.19, 0);
    coaster.castShadow = true;
    coaster.receiveShadow = true;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.98, 0.018, 10, 32), matTrimMetal);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(bx, 0.21, 0);
    ring.castShadow = true;
    scene.add(coaster, ring);
  });

  const beakerMat = makeBorosilicateGlass(0xeef8ff, 0.3, 0.84);
  const leftBeaker = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.85, 1.5, 28, 1, true), beakerMat);
  leftBeaker.position.set(-1.7, 0.96, 0);
  leftBeaker.castShadow = true;
  leftBeaker.receiveShadow = true;
  const rightBeaker = leftBeaker.clone();
  rightBeaker.position.set(1.7, 0.96, 0);
  scene.add(leftBeaker, rightBeaker);

  [-1.7, 1.7].forEach((bx) => {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.022, 10, 32), beakerMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(bx, 1.71, 0);
    rim.castShadow = true;
    const bottom = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.03, 28), beakerMat);
    bottom.position.set(bx, 0.225, 0);
    bottom.receiveShadow = true;
    scene.add(rim, bottom);
  });

  const znSol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.84, 0.81, 0.95, 28),
    makePbrLiquid(0xe0f2fe, 0.42, 0.06)
  );
  znSol.position.set(-1.7, 0.72, 0);
  znSol.castShadow = true;
  znSol.receiveShadow = true;
  const cuSol = new THREE.Mesh(
    new THREE.CylinderGeometry(0.84, 0.81, 0.95, 28),
    makePbrLiquid(0x0284c7, 0.78, 0.06)
  );
  cuSol.position.set(1.7, 0.72, 0);
  cuSol.castShadow = true;
  cuSol.receiveShadow = true;
  scene.add(znSol, cuSol);

  const znPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 1.8, 0.55),
    new THREE.MeshStandardMaterial({ color: 0xb4c0cf, metalness: 0.84, roughness: 0.24 })
  );
  znPlate.position.set(-2.05, 1.25, 0);
  znPlate.castShadow = true;
  znPlate.receiveShadow = true;
  const cuPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 1.8, 0.55),
    new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 })
  );
  cuPlate.position.set(2.05, 1.25, 0);
  cuPlate.castShadow = true;
  cuPlate.receiveShadow = true;
  scene.add(znPlate, cuPlate);

  // Metallic crocodile clip terminals atop Zn & Cu electrodes
  const clipMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });
  [-2.05, 2.05].forEach((ex) => {
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.18), clipMat);
    clip.position.set(ex, 2.16, 0);
    clip.castShadow = true;
    clip.receiveShadow = true;
    scene.add(clip);
  });

  // Translucent salt bridge tube + animated migrating ions (K+ -> right, NO3- -> left)
  const bridgePts: [number, number, number][] = [
    [-1.25, 0.85, 0],
    [-1.25, 2.05, 0],
    [0, 2.1, 0],
    [1.25, 2.05, 0],
    [1.25, 0.85, 0],
  ];
  const bridgeCurve = new THREE.CatmullRomCurve3(bridgePts.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const bridgeTube = new THREE.Mesh(
    new THREE.TubeGeometry(bridgeCurve, 40, 0.14, 14, false),
    makeBorosilicateGlass(0xfef3c7, 0.42, 0.78)
  );
  bridgeTube.castShadow = true;
  bridgeTube.receiveShadow = true;
  scene.add(bridgeTube);

  // Rear vertical instrument stand supporting the voltmeter box so it never floats in void
  const standBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.08, 0.72),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.74, roughness: 0.28 })
  );
  standBase.position.set(0, 0.22, -0.58);
  standBase.castShadow = true;
  standBase.receiveShadow = true;
  const standPost = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 2.86, 14), matTrimMetal);
  standPost.position.set(0, 1.65, -0.58);
  standPost.castShadow = true;
  standPost.receiveShadow = true;
  const standArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.42), matTrimMetal);
  standArm.position.set(0, 3.05, -0.38);
  standArm.castShadow = true;
  standArm.receiveShadow = true;
  scene.add(standBase, standPost, standArm);

  const ionGeo = new THREE.SphereGeometry(0.055, 10, 10);
  const posIonMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 0.7 });
  const negIonMat = new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.7 });
  const posIons: THREE.Mesh[] = [];
  const negIons: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const kp = new THREE.Mesh(ionGeo, posIonMat);
    const kn = new THREE.Mesh(ionGeo, negIonMat);
    scene.add(kp, kn);
    posIons.push(kp);
    negIons.push(kn);
  }

  // External wire Zn -> Cu
  const wirePts: [number, number, number][] = [
    [-2.05, 2.15, 0],
    [-2.05, 3.05, 0],
    [0, 3.05, 0],
    [2.05, 3.05, 0],
    [2.05, 2.15, 0],
  ];
  scene.add(createWire(wirePts, 0x38bdf8, 0.04));

  // Voltmeter / Bulb mounted at top center of wire
  const meterBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 0.62, 0.46),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      emissive: 0x1e293b,
      emissiveIntensity: 0.35,
      roughness: 0.28,
      metalness: 0.72,
    })
  );
  meterBox.position.set(0, 3.05, 0);
  meterBox.castShadow = true;
  meterBox.receiveShadow = true;
  scene.add(meterBox);

  const vmCanvas = document.createElement('canvas');
  vmCanvas.width = 256;
  vmCanvas.height = 128;
  const vmCtx = vmCanvas.getContext('2d')!;
  vmCtx.fillStyle = '#061a14';
  vmCtx.fillRect(0, 0, 256, 128);
  vmCtx.strokeStyle = '#38bdf8';
  vmCtx.lineWidth = 6;
  vmCtx.strokeRect(4, 4, 248, 120);
  vmCtx.fillStyle = '#94a3b8';
  vmCtx.font = 'bold 20px Inter, sans-serif';
  vmCtx.textAlign = 'left';
  vmCtx.fillText('VOLTMÈTRE DC', 16, 28);
  vmCtx.fillStyle = '#34d399';
  vmCtx.font = 'bold 54px JetBrains Mono, monospace';
  vmCtx.textAlign = 'center';
  vmCtx.fillText('1.10 V', 128, 92);
  const vmTex = new THREE.CanvasTexture(vmCanvas);
  const vmLcd = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.42), new THREE.MeshBasicMaterial({ map: vmTex }));
  vmLcd.position.set(0, 3.05, 0.24);
  scene.add(vmLcd);

  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff7ed,
    emissive: 0xfbbf24,
    emissiveIntensity: 0.6,
    roughness: 0.2,
  });
  const topBulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 18), bulbMat);
  topBulb.position.set(0, 3.55, 0);
  scene.add(topBulb);

  const bulbLight = new THREE.PointLight(0xfbbf24, 1.5, 4.5);
  bulbLight.position.set(0, 3.65, 0.25);
  scene.add(bulbLight);

  const vLabel = createTextSprite(isReal ? 'Pile 1.10 V (Lampe)' : 'V = 1.10 V', '#fde68a');
  vLabel.position.set(0, 4.08, 0);
  scene.add(vLabel);

  const l1 = createTextSprite('Anode (-) Zn', '#94a3b8');
  l1.position.set(-2.05, 3.45, 0);
  const l2 = createTextSprite('Cathode (+) Cu', '#f59e0b');
  l2.position.set(2.05, 3.45, 0);
  const l3 = createTextSprite('Pont salin (K⁺ / NO₃⁻)', '#fde68a');
  l3.position.set(0, 2.42, 0);
  scene.add(l1, l2, l3);

  const currentLabel = createDynamicLabel('I = 100 mA (Cu → Zn)', '#facc15');
  currentLabel.sprite.scale.set(1.85, 0.36, 1);
  currentLabel.sprite.position.set(0, 4.52, 0);
  scene.add(currentLabel.sprite);

  const curve = new THREE.CatmullRomCurve3(wirePts.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  // Conventional current I flows from Cu (+) -> Zn (-) along external wire
  const currentPts: [number, number, number][] = [
    [2.05, 2.15, 0.08],
    [2.05, 3.12, 0.08],
    [0, 3.12, 0.08],
    [-2.05, 3.12, 0.08],
    [-2.05, 2.15, 0.08],
  ];
  const currentCurve = new THREE.CatmullRomCurve3(currentPts.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const currentArrows = createCurrentArrows(currentCurve, 8, 0xfacc15);
  scene.add(currentArrows.group);

  const electrons: THREE.Mesh[] = [];
  const eGeo = new THREE.SphereGeometry(0.07, 10, 10);
  const eMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1 });
  for (let i = 0; i < 10; i++) {
    const m = new THREE.Mesh(eGeo, eMat);
    scene.add(m);
    electrons.push(m);
  }

  let phase = 0;
  let ionPhase = 0;
  return {
    scene,
    cameraPos: [0, 3.5, 7.8] as [number, number, number],
    targetPos: [0, 1.65, 0] as [number, number, number],
    update: (dt: number, _e: number, params: Record<string, number>, playing: boolean) => {
      const I = Number.isFinite(params.I) ? params.I : 100;
      const minutes = Number.isFinite(params.minutes) ? params.minutes : 10;
      const wear = Math.min(0.45, (I * minutes) / 100000);
      znPlate.scale.x = 1 - wear;
      cuPlate.scale.x = 1 + wear * 1.1;

      const glow = Math.min(2.2, (I / 300) * 1.4);
      bulbMat.emissiveIntensity = 0.15 + glow;
      bulbLight.intensity = glow * 2.2;

      currentLabel.setText(`I = ${I} mA (Cu → Zn)`, '#facc15');

      if (playing) {
        phase = (phase + dt * (I / 550)) % 1;
        ionPhase = (ionPhase + dt * (I / 900)) % 1;
      }
      electrons.forEach((m, i) => m.position.copy(curve.getPointAt((phase + i / 10) % 1)));
      currentArrows.update(phase, I > 0, false);

      // Positive cations K+ migrate left -> right (toward Cu cathode)
      posIons.forEach((m, i) => {
        const u = (ionPhase + i / posIons.length) % 1;
        const p = bridgeCurve.getPointAt(u);
        m.position.set(p.x, p.y + 0.04, p.z + 0.04);
      });
      // Negative anions NO3- migrate right -> left (toward Zn anode)
      negIons.forEach((m, i) => {
        const u = (1 - ((ionPhase + i / negIons.length) % 1)) % 1;
        const p = bridgeCurve.getPointAt(u);
        m.position.set(p.x, p.y - 0.04, p.z - 0.04);
      });
    },
    dispose: () => disposeScene(scene),
  };
}
