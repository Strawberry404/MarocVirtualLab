import * as THREE from 'three';
import { LabMode } from '../../types/lab';
import {
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createTextSprite,
  disposeScene,
  wavelengthToHex,
} from '../sceneHelpers';

export function createOpticsScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';

  // Graduated optical bench rail
  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(11.0, 0.22, 0.72),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.3 })
  );
  rail.position.set(0, 0.11, 0);
  rail.receiveShadow = true;
  scene.add(rail);

  if (labId === 'thin-lens') {
    const y0 = 1.55;

    // Lens holder + biconvex lens
    const holder = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.65, 0.6),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.5 })
    );
    holder.position.set(0, 0.5, 0);
    scene.add(holder);

    const lens = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 28, 28),
      createGlassMaterial(1.52, 0xd8f3ff, 0.34)
    );
    lens.scale.set(0.16, 1.0, 1.0);
    lens.position.set(0, y0, 0);
    scene.add(lens);

    const lensLabel = createTextSprite(isReal ? 'Objectif (O)' : 'Lentille (O)', '#38bdf8');
    lensLabel.position.set(0, 3.16, 0);
    scene.add(lensLabel);

    const fDynLabel = createDynamicLabel("f' = 15 cm", '#38bdf8');
    fDynLabel.sprite.scale.set(1.4, 0.34, 1);
    fDynLabel.sprite.position.set(0, 2.76, 0);
    scene.add(fDynLabel.sprite);

    const objDynLabel = createDynamicLabel('|OA| = 30 cm', '#34d399');
    objDynLabel.sprite.scale.set(1.45, 0.34, 1);
    objDynLabel.sprite.position.set(-3, y0 + 1.4, 0);
    scene.add(objDynLabel.sprite);

    const imgDynLabel = createDynamicLabel("OA' = 30.0 cm", '#fb7185');
    imgDynLabel.sprite.scale.set(1.5, 0.34, 1);
    imgDynLabel.sprite.position.set(2, y0 + 0.55, 0);
    scene.add(imgDynLabel.sprite);

    // Real mode: Video projector housing around the object/lens + Classroom screen frame
    let projectorBody: THREE.Group | null = null;
    if (isReal) {
      projectorBody = new THREE.Group();
      const chassis = new THREE.Mesh(
        new THREE.BoxGeometry(1.75, 1.15, 1.35),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.4, transparent: true, opacity: 0.55 })
      );
      chassis.position.set(-1.1, y0 - 0.15, 0);
      projectorBody.add(chassis);

      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.52, 0.5, 20),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.25 })
      );
      barrel.rotation.z = Math.PI / 2;
      barrel.position.set(-0.22, y0, 0);
      projectorBody.add(barrel);

      const projLabel = createTextSprite('Vidéoprojecteur', '#7dd3fc');
      projLabel.position.set(-1.1, y0 + 0.85, 0);
      projectorBody.add(projLabel);
      scene.add(projectorBody);
    }

    // Optical axis
    const axisGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-5.4, y0, 0),
      new THREE.Vector3(5.4, y0, 0),
    ]);
    const axis = new THREE.Line(
      axisGeo,
      new THREE.LineDashedMaterial({ color: 0x94a3b8, dashSize: 0.2, gapSize: 0.1 })
    );
    axis.computeLineDistances();
    scene.add(axis);

    // Focal markers F and F' with clear labels
    const fMarkerGeo = new THREE.SphereGeometry(0.085, 12, 12);
    const fMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    const fLeft = new THREE.Mesh(fMarkerGeo, fMat);
    const fRight = new THREE.Mesh(fMarkerGeo, fMat);
    fLeft.position.set(-1.5, y0, 0);
    fRight.position.set(1.5, y0, 0);
    scene.add(fLeft, fRight);

    const fLeftLabel = createTextSprite('F', '#fbbf24');
    fLeftLabel.scale.set(1.2, 0.28, 1);
    fLeftLabel.position.set(-1.5, y0 - 0.35, 0);
    const fRightLabel = createTextSprite("F'", '#fbbf24');
    fRightLabel.scale.set(1.2, 0.28, 1);
    fRightLabel.position.set(1.5, y0 - 0.35, 0);
    scene.add(fLeftLabel, fRightLabel);

    // Object arrow AB
    const objGroup = new THREE.Group();
    const objShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 1, 10),
      new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.45 })
    );
    const objTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.25, 12),
      new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.55 })
    );
    objShaft.position.y = 0.5;
    objTip.position.y = 1;
    objGroup.add(objShaft, objTip);
    objGroup.position.set(-3, y0, 0);
    scene.add(objGroup);

    // Image arrow A'B' (material switches between solid real vs translucent virtual)
    const imgShaftMat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 1,
    });
    const imgTipMat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 1,
    });
    const imgGroup = new THREE.Group();
    const imgShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 10), imgShaftMat);
    const imgTip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.25, 12), imgTipMat);
    imgShaft.position.y = 0.5;
    imgTip.position.y = 1;
    imgGroup.add(imgShaft, imgTip);
    imgGroup.position.set(2, y0, 0);
    scene.add(imgGroup);

    // Dashed virtual image outline (visible in loupe / virtual mode)
    const virtualOutline = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineDashedMaterial({ color: 0xc084fc, dashSize: 0.12, gapSize: 0.08 })
    );
    scene.add(virtualOutline);

    // Screen group (moves with real image; larger framed classroom screen in real mode)
    const screenGroup = new THREE.Group();
    const screenBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, isReal ? 2.75 : 2.2, isReal ? 2.6 : 1.6),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.88 })
    );
    screenGroup.add(screenBoard);

    if (isReal) {
      const frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6, roughness: 0.4 });
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 2.75), frameMat);
      topBar.position.y = 1.42;
      const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 2.75), frameMat);
      botBar.position.y = -1.42;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.5, 10), frameMat);
      leg.position.y = -0.8;
      screenGroup.add(topBar, botBar, leg);
      const scrLabel = createTextSprite('Écran de classe', '#e2e8f0');
      scrLabel.position.set(0, 1.85, 0);
      screenGroup.add(scrLabel);
    }
    screenGroup.position.set(2.2, y0, 0);
    scene.add(screenGroup);

    // 3 principal real rays
    const ray1 = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xfde047 }));
    const ray2 = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x38bdf8 }));
    const ray3 = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xfb923c }));
    scene.add(ray1, ray2, ray3);

    // 3 dashed virtual backward extension rays (for loupe mode OA' < 0)
    const vRay1 = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineDashedMaterial({ color: 0xfde047, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0.75 })
    );
    const vRay2 = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineDashedMaterial({ color: 0x38bdf8, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0.75 })
    );
    const vRay3 = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineDashedMaterial({ color: 0xfb923c, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0.75 })
    );
    scene.add(vRay1, vRay2, vRay3);

    const scale = 0.05; // 1 cm -> 0.05 scene units
    return {
      scene,
      cameraPos: [0, 3.3, 9.2] as [number, number, number],
      targetPos: [0, 1.48, 0] as [number, number, number],
      update: (_dt: number, _e: number, params: Record<string, number>) => {
        const f = params.f * scale;
        const d = params.d * scale;
        const h = params.h * scale * 1.4;
        const OA = -d;
        const denom = 1 / f + 1 / OA;
        const isAtInfinity = Math.abs(denom) < 0.02;
        const OAp = isAtInfinity ? 10 : 1 / denom;
        const isVirtual = !isAtInfinity && OAp < 0;
        const hImg = isAtInfinity ? 0 : (OAp / OA) * h;

        fLeft.position.x = -f;
        fRight.position.x = f;
        fLeftLabel.position.x = -f;
        fRightLabel.position.x = f;

        fDynLabel.setText(`f' = ${params.f} cm`, '#38bdf8');
        objDynLabel.setText(`|OA| = ${params.d} cm`, '#34d399');
        objDynLabel.sprite.position.set(OA, y0 + h + 0.42, 0);

        objGroup.position.x = OA;
        objGroup.scale.set(1, h, 1);

        const clampedOAp = Math.max(-5.0, Math.min(5.0, OAp));
        const clampedHImg = Math.max(-2.0, Math.min(2.0, hImg));

        if (isAtInfinity) {
          imgDynLabel.setText("OA' = ∞", '#fbbf24');
          imgDynLabel.sprite.position.set(2.8, y0 + 0.65, 0);
        } else if (isVirtual) {
          imgDynLabel.setText('Virtuelle', '#c084fc');
          imgDynLabel.sprite.position.set(clampedOAp, y0 + Math.max(0.5, clampedHImg) + 0.42, 0);
        } else {
          imgDynLabel.setText(`OA' = ${(OAp / scale).toFixed(1)} cm`, '#fb7185');
          imgDynLabel.sprite.position.set(clampedOAp, y0 + (clampedHImg > 0 ? clampedHImg + 0.42 : 0.48), 0);
        }

        imgGroup.visible = !isAtInfinity;
        imgGroup.position.x = clampedOAp;
        imgGroup.scale.set(1, Math.abs(clampedHImg) || 0.01, 1);
        imgGroup.rotation.z = hImg < 0 ? Math.PI : 0;

        if (isVirtual) {
          imgShaftMat.color.setHex(0xc084fc);
          imgShaftMat.emissive.setHex(0xa855f7);
          imgShaftMat.opacity = 0.42;
          imgTipMat.color.setHex(0xc084fc);
          imgTipMat.emissive.setHex(0xa855f7);
          imgTipMat.opacity = 0.48;
          virtualOutline.visible = true;
          virtualOutline.geometry.setFromPoints([
            new THREE.Vector3(clampedOAp, y0, 0.05),
            new THREE.Vector3(clampedOAp, y0 + clampedHImg, 0.05),
          ]);
          virtualOutline.computeLineDistances();
        } else {
          imgShaftMat.color.setHex(0xfb7185);
          imgShaftMat.emissive.setHex(0xf43f5e);
          imgShaftMat.opacity = 1;
          imgTipMat.color.setHex(0xfb7185);
          imgTipMat.emissive.setHex(0xf43f5e);
          imgTipMat.opacity = 1;
          virtualOutline.visible = false;
        }

        screenGroup.visible = !isVirtual && !isAtInfinity && OAp > 0 && OAp < 5.2;
        if (screenGroup.visible) screenGroup.position.x = clampedOAp + 0.06;

        const objTop = new THREE.Vector3(OA, y0 + h, 0);

        if (isVirtual || isAtInfinity) {
          // Diverging or parallel real rays continuing to the right (x = 4.6)
          const xEnd = 4.6;
          // Ray 1: horizontal to lens (0, y0 + h), then through F' (f, y0)
          const slope1 = -h / f;
          const p1Lens = new THREE.Vector3(0, y0 + h, 0);
          const p1End = new THREE.Vector3(xEnd, y0 + h + slope1 * xEnd, 0);
          ray1.geometry.setFromPoints([objTop, p1Lens, p1End]);

          // Ray 2: straight through optical center O (0, y0)
          const slope2 = h / OA;
          const p2Lens = new THREE.Vector3(0, y0, 0);
          const p2End = new THREE.Vector3(xEnd, y0 + slope2 * xEnd, 0);
          ray2.geometry.setFromPoints([objTop, p2Lens, p2End]);

          // Ray 3: from F (-f, y0) through B (OA, y0+h) to lens, then parallel to axis
          const y3Lens = y0 + (h * f) / (f + OA);
          const p3Lens = new THREE.Vector3(0, Math.max(y0 - 2.2, Math.min(y0 + 2.2, y3Lens)), 0);
          const p3End = new THREE.Vector3(xEnd, p3Lens.y, 0);
          ray3.geometry.setFromPoints([objTop, p3Lens, p3End]);

          if (isVirtual) {
            const imgTop = new THREE.Vector3(clampedOAp, y0 + clampedHImg, 0);
            vRay1.visible = true;
            vRay2.visible = true;
            vRay3.visible = true;
            vRay1.geometry.setFromPoints([p1Lens, imgTop]);
            vRay1.computeLineDistances();
            vRay2.geometry.setFromPoints([p2Lens, imgTop]);
            vRay2.computeLineDistances();
            vRay3.geometry.setFromPoints([p3Lens, imgTop]);
            vRay3.computeLineDistances();
          } else {
            vRay1.visible = false;
            vRay2.visible = false;
            vRay3.visible = false;
          }
        } else {
          // Real image: rays converge cleanly to imgTop
          const imgTop = new THREE.Vector3(clampedOAp, y0 + clampedHImg, 0);
          ray1.geometry.setFromPoints([objTop, new THREE.Vector3(0, y0 + h, 0), imgTop]);
          ray2.geometry.setFromPoints([objTop, new THREE.Vector3(0, y0, 0), imgTop]);
          ray3.geometry.setFromPoints([objTop, new THREE.Vector3(0, y0 + clampedHImg, 0), imgTop]);
          vRay1.visible = false;
          vRay2.visible = false;
          vRay3.visible = false;
        }
      },
      dispose: () => disposeScene(scene),
    };
  }

  // Diffraction scene
  const laserBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.16, 1.3, 18),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.25 })
  );
  laserBody.rotation.z = Math.PI / 2;
  laserBody.position.set(-4.2, 1.4, 0);
  scene.add(laserBody);

  const laserDynLabel = createDynamicLabel('λ = 632 nm', '#fb7185');
  laserDynLabel.sprite.position.set(-4.2, 2.08, 0);
  scene.add(laserDynLabel.sprite);

  // Two movable slit jaws (or hair holder frame in real mode)
  const jawMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.35 });
  let jawFront: THREE.Mesh | null = null;
  let jawBack: THREE.Mesh | null = null;
  let hairStrand: THREE.Mesh | null = null;

  const slitDynLabel = createDynamicLabel('a = 80 µm', isReal ? '#fbbf24' : '#38bdf8');
  slitDynLabel.sprite.position.set(-1.6, 2.75, 0);
  scene.add(slitDynLabel.sprite);

  if (isReal) {
    // Support porte-cheveu (U-frame holding a vertical hair strand)
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, roughness: 0.3 });
    const baseBar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 1.6), frameMat);
    baseBar.position.set(-1.6, 0.35, 0);
    const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.1, 12), frameMat);
    postL.position.set(-1.6, 1.4, -0.72);
    const postR = postL.clone();
    postR.position.set(-1.6, 1.4, 0.72);
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 1.6), frameMat);
    topBar.position.set(-1.6, 2.45, 0);
    scene.add(baseBar, postL, postR, topBar);

    hairStrand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 2.0, 10),
      new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.5 })
    );
    hairStrand.position.set(-1.6, 1.4, 0);
    scene.add(hairStrand);

    const hLabel = createTextSprite('Porte-cheveu', '#fbbf24');
    hLabel.position.set(-1.6, 3.15, 0);
    scene.add(hLabel);
  } else {
    jawFront = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.2, 1.05), jawMat);
    jawFront.position.set(-1.6, 1.3, 0.58);
    jawBack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.2, 1.05), jawMat);
    jawBack.position.set(-1.6, 1.3, -0.58);
    scene.add(jawFront, jawBack);
  }

  const slitGlowMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.85 });
  const slitGap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.85, 0.08), slitGlowMat);
  slitGap.position.set(-1.6, 1.4, 0);
  scene.add(slitGap);

  const beamMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.75 });
  const beamIn = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.05, 10), beamMat);
  beamIn.rotation.z = Math.PI / 2;
  beamIn.position.set(-2.6, 1.4, 0);
  scene.add(beamIn);

  const coneMat = new THREE.MeshBasicMaterial({
    color: 0xef4444,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide,
  });
  const diffFan = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.0), coneMat);
  diffFan.rotation.x = Math.PI / 2;
  diffFan.position.set(1.0, 1.4, 0);
  scene.add(diffFan);

  // Screen with dynamic diffraction texture
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  const screenMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 2.4, 3.2),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 })
  );
  screenMesh.position.set(3.6, 1.4, 0);
  scene.add(screenMesh);

  const screenDynLabel = createDynamicLabel('D = 1.5 m', '#e2e8f0');
  screenDynLabel.sprite.position.set(3.6, 2.9, 0);
  scene.add(screenDynLabel.sprite);

  return {
    scene,
    cameraPos: [0.2, 3.2, 10.2] as [number, number, number],
    targetPos: [0.2, 1.35, 0] as [number, number, number],
    update: (_dt: number, _e: number, params: Record<string, number>) => {
      const hex = wavelengthToHex(params.lambda);
      beamMat.color.setHex(hex);
      slitGlowMat.color.setHex(hex);
      coneMat.color.setHex(hex);

      const lam = params.lambda * 1e-9;
      const a = params.a * 1e-6;
      const D = params.D;
      const L = (2 * lam * D) / a;

      // Visually vary slit width / hair thickness with a (in µm, typically 20..200 µm)
      const aNorm = Math.max(0.25, Math.min(2.6, params.a / 80));
      slitGap.scale.z = aNorm;
      if (jawFront && jawBack) {
        const halfGap = 0.04 * aNorm;
        jawFront.position.z = 0.525 + halfGap;
        jawBack.position.z = -(0.525 + halfGap);
      }
      if (hairStrand) {
        hairStrand.scale.set(aNorm * 0.85, 1, aNorm * 0.85);
      }

      screenMesh.position.x = -1.6 + D * 3.0;
      screenDynLabel.sprite.position.x = screenMesh.position.x;
      laserDynLabel.setText(`λ = ${params.lambda} nm`, '#fb7185');
      slitDynLabel.setText(`a = ${params.a} µm`, isReal ? '#fbbf24' : '#38bdf8');
      screenDynLabel.setText(`D = ${params.D.toFixed(1)} m`, '#e2e8f0');
      const fanLen = D * 3.0;
      diffFan.position.x = -1.6 + fanLen / 2;
      diffFan.scale.set(fanLen / 5.2, Math.max(0.35, Math.min(2.8, L * 42)), 1);

      // Render sinc² pattern onto screen texture
      const r = (hex >> 16) & 255;
      const g = (hex >> 8) & 255;
      const b = hex & 255;
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, 256, 128);
      for (let px = 0; px < 256; px++) {
        const x = ((px - 128) / 128) * 0.08;
        const u = (Math.PI * a * x) / (lam * D);
        const inten = Math.abs(u) < 1e-5 ? 1 : Math.pow(Math.sin(u) / u, 2);
        const br = Math.pow(inten, 0.55);
        ctx.fillStyle = `rgb(${Math.round(r * br)},${Math.round(g * br)},${Math.round(b * br)})`;
        ctx.fillRect(px, 38, 1, 52);
      }
      tex.needsUpdate = true;
    },
    dispose: () => {
      tex.dispose();
      disposeScene(scene);
    },
  };
}
