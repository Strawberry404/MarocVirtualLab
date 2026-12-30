import * as THREE from 'three';
import { LabMode } from '../../types/lab';
import {
  createBrushedMetalTexture,
  createGlowingBeamMaterial,
  createSoftContactShadow,
} from '../realisticShaders';
import {
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createTextSprite,
  disposeScene,
  wavelengthToHex,
} from '../sceneHelpers';

const UP_VEC = new THREE.Vector3(0, 1, 0);
const TMP_DIR = new THREE.Vector3();
const TMP_MID = new THREE.Vector3();

function createVolumetricRayMesh(
  colorHex: number,
  radius = 0.028,
  opacity = 0.94
): { mesh: THREE.Mesh; mat: THREE.ShaderMaterial } {
  const mat = createGlowingBeamMaterial(colorHex, opacity);
  const geo = new THREE.CylinderGeometry(radius, radius, 1, 14, 1, true);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 4;
  return { mesh, mat };
}

function positionBeamBetween(mesh: THREE.Mesh, start: THREE.Vector3, end: THREE.Vector3) {
  TMP_DIR.subVectors(end, start);
  const len = TMP_DIR.length();
  if (len < 1e-4) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;
  TMP_MID.addVectors(start, end).multiplyScalar(0.5);
  mesh.position.copy(TMP_MID);
  mesh.scale.set(1, len, 1);
  TMP_DIR.divideScalar(len);
  mesh.quaternion.setFromUnitVectors(UP_VEC, TMP_DIR);
}

/**
 * Custom additive GLSL shader for the glowing diffraction fan between slit and screen.
 * Displays a bright central maximum with subtle sinc² side-lobe rays.
 */
function createDiffractionFanMaterial(colorHex = 0xef4444): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uTime: { value: 0 },
      uSpread: { value: 1.0 },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uSpread;
      varying vec2 vUv;

      void main() {
        // vUv.x goes 0 (slit) -> 1 (screen); vUv.y goes 0..1 across lateral fan width
        float x = clamp(vUv.x, 0.0, 1.0);
        float y = (vUv.y - 0.5) * 2.0; // -1..1

        // Fan widens linearly from slit to screen
        float coneHalf = mix(0.035, 0.96, x);
        float lat = y / max(0.03, coneHalf);
        if (abs(lat) > 1.0) discard;

        // sinc² angular intensity across the fan
        float u = lat * 3.14159265 * 2.6;
        float sinc = abs(u) < 0.001 ? 1.0 : sin(u) / u;
        float lobes = pow(sinc * sinc, 0.65);

        float edgeFade = smoothstep(1.0, 0.55, abs(lat));
        float distFade = mix(0.75, 0.28, x);
        float shimmer = 0.94 + 0.06 * sin(x * 24.0 - uTime * 6.0);

        vec3 col = mix(uColor, vec3(1.0, 0.98, 0.96), pow(lobes, 2.5) * 0.65) * shimmer;
        float alpha = lobes * edgeFade * distFade * 0.58;
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

export function createOpticsScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';

  // Procedural brushed metal textures for the precision optical bench & anodized hardware
  const brushedRailTex = createBrushedMetalTexture('#3b4a5e');
  brushedRailTex.repeat.set(6, 1);
  const brushedTrimTex = createBrushedMetalTexture('#cbd5e1');
  brushedTrimTex.repeat.set(8, 1);
  const brushedAluminumTex = createBrushedMetalTexture('#d8e2ee');
  brushedAluminumTex.repeat.set(2, 2);

  // Graduated precision optical bench rail with brushed metal finish, aluminum side trims & pedestal feet
  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(11.0, 0.22, 0.72),
    new THREE.MeshStandardMaterial({
      map: brushedRailTex,
      color: 0x64748b,
      metalness: 0.78,
      roughness: 0.28,
    })
  );
  rail.position.set(0, 0.14, 0);
  rail.castShadow = true;
  rail.receiveShadow = true;
  scene.add(rail);

  // Top millimeter scale inlay along the optical rail
  const scaleCanvas = document.createElement('canvas');
  scaleCanvas.width = 1024;
  scaleCanvas.height = 64;
  const sCtx = scaleCanvas.getContext('2d')!;
  sCtx.fillStyle = '#1e293b';
  sCtx.fillRect(0, 0, 1024, 64);
  sCtx.strokeStyle = 'rgba(226,232,240,0.55)';
  for (let i = 0; i <= 100; i++) {
    const x = (i / 100) * 1024;
    const h = i % 10 === 0 ? 28 : i % 5 === 0 ? 18 : 10;
    sCtx.lineWidth = i % 10 === 0 ? 2 : 1;
    sCtx.beginPath();
    sCtx.moveTo(x, 64);
    sCtx.lineTo(x, 64 - h);
    sCtx.stroke();
  }
  const railScaleTex = new THREE.CanvasTexture(scaleCanvas);
  railScaleTex.anisotropy = 4;
  const scaleStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(10.8, 0.12),
    new THREE.MeshStandardMaterial({ map: railScaleTex, roughness: 0.4, metalness: 0.3 })
  );
  scaleStrip.rotation.x = -Math.PI / 2;
  scaleStrip.position.set(0, 0.252, 0.26);
  scaleStrip.receiveShadow = true;
  scene.add(scaleStrip);

  const railTrimMat = new THREE.MeshStandardMaterial({
    map: brushedTrimTex,
    color: 0xe2e8f0,
    metalness: 0.88,
    roughness: 0.18,
  });
  [-0.36, 0.36].forEach((zOff) => {
    const trimRail = new THREE.Mesh(new THREE.BoxGeometry(11.04, 0.055, 0.045), railTrimMat);
    trimRail.position.set(0, 0.23, zOff);
    trimRail.castShadow = true;
    trimRail.receiveShadow = true;
    scene.add(trimRail);
  });

  // 3 heavy cast-metal pedestal feet grounding the optical bench with soft contact shadows
  const footMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.28 });
  [-4.8, 0, 4.8].forEach((fx) => {
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 1.32), footMat);
    foot.position.set(fx, 0.02, 0);
    foot.castShadow = true;
    foot.receiveShadow = true;
    scene.add(foot);

    const footShadow = createSoftContactShadow(0.78, 0.42);
    footShadow.position.set(fx, 0.002, 0);
    scene.add(footShadow);
  });

  const riderMat = new THREE.MeshStandardMaterial({
    map: brushedRailTex,
    color: 0x64748b,
    metalness: 0.8,
    roughness: 0.24,
  });
  const createBenchRider = (x: number, postHeight: number) => {
    const g = new THREE.Group();
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.16, 0.86), riderMat);
    saddle.position.y = 0.28;
    saddle.castShadow = true;
    saddle.receiveShadow = true;
    g.add(saddle);

    // Soft contact shadow directly beneath the bench rider on the rail & floor
    const railShadow = createSoftContactShadow(0.38, 0.34);
    railShadow.position.set(0, 0.254, 0);
    g.add(railShadow);

    const floorShadow = createSoftContactShadow(0.52, 0.24);
    floorShadow.position.set(0, 0.003, 0);
    g.add(floorShadow);

    if (postHeight > 0.05) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, postHeight, 14), railTrimMat);
      post.position.y = 0.36 + postHeight / 2;
      post.castShadow = true;
      post.receiveShadow = true;
      g.add(post);
    }
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.1, 12), railTrimMat);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(0, 0.28, 0.47);
    knob.castShadow = true;
    g.add(knob);
    g.position.x = x;
    return g;
  };

  if (labId === 'thin-lens') {
    const y0 = 1.55;

    // Lens holder carriage + circular machined anodized bezel ring + biconvex optical glass lens
    const holder = createBenchRider(0, 0.26);
    scene.add(holder);

    const lensBezel = new THREE.Mesh(
      new THREE.TorusGeometry(0.96, 0.055, 16, 42),
      new THREE.MeshStandardMaterial({
        map: brushedAluminumTex,
        color: 0x94a3b8,
        metalness: 0.86,
        roughness: 0.2,
      })
    );
    lensBezel.rotation.y = Math.PI / 2;
    lensBezel.position.set(0, y0, 0);
    lensBezel.castShadow = true;
    lensBezel.receiveShadow = true;
    scene.add(lensBezel);

    const lensMat = createGlassMaterial(1.52, 0xdcf4ff, 0.35);
    lensMat.transmission = 0.92;
    lensMat.thickness = 0.28;
    lensMat.ior = 1.52;
    lensMat.clearcoat = 1.0;
    lensMat.clearcoatRoughness = 0.02;
    lensMat.roughness = 0.02;

    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.95, 36, 36), lensMat);
    lens.scale.set(0.16, 1.0, 1.0);
    lens.position.set(0, y0, 0);
    lens.castShadow = true;
    lens.receiveShadow = true;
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
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.35,
          metalness: 0.55,
          transparent: true,
          opacity: 0.55,
        })
      );
      chassis.position.set(-1.1, y0 - 0.15, 0);
      chassis.castShadow = true;
      chassis.receiveShadow = true;
      projectorBody.add(chassis);

      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.52, 0.5, 24),
        new THREE.MeshStandardMaterial({
          map: brushedAluminumTex,
          color: 0x334155,
          metalness: 0.85,
          roughness: 0.2,
        })
      );
      barrel.rotation.z = Math.PI / 2;
      barrel.position.set(-0.22, y0, 0);
      barrel.castShadow = true;
      barrel.receiveShadow = true;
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

    // Focal markers F and F' with glowing amber spheres & clear labels
    const fMarkerGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const fMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });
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

    // Grounded bench rider supporting object arrow AB
    const objRider = createBenchRider(-3, y0 - 0.36);
    scene.add(objRider);

    // Object arrow AB
    const objGroup = new THREE.Group();
    const objShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 1, 12),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 0.55,
        roughness: 0.25,
      })
    );
    objShaft.castShadow = true;
    objShaft.receiveShadow = true;
    const objTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.25, 14),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 0.65,
        roughness: 0.22,
      })
    );
    objTip.castShadow = true;
    objTip.receiveShadow = true;
    objShaft.position.y = 0.5;
    objTip.position.y = 1;
    objGroup.add(objShaft, objTip);
    objGroup.position.set(-3, y0, 0);
    scene.add(objGroup);

    // Image arrow A'B' (material switches between solid real vs translucent virtual)
    const imgShaftMat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 1,
    });
    const imgTipMat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 1,
    });
    const imgGroup = new THREE.Group();
    const imgShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 12), imgShaftMat);
    const imgTip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.25, 14), imgTipMat);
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
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 })
    );
    screenBoard.castShadow = true;
    screenBoard.receiveShadow = true;
    screenGroup.add(screenBoard);

    // Grounded rail rider beneath screen so it sits solidly on the optical bench
    const screenRider = createBenchRider(0, 0.16);
    screenRider.position.y = -y0;
    screenGroup.add(screenRider);

    if (isReal) {
      const frameMat = new THREE.MeshStandardMaterial({
        map: brushedRailTex,
        color: 0x475569,
        metalness: 0.78,
        roughness: 0.25,
      });
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 2.75), frameMat);
      topBar.position.y = 1.42;
      topBar.castShadow = true;
      topBar.receiveShadow = true;
      const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 2.75), frameMat);
      botBar.position.y = -1.42;
      botBar.castShadow = true;
      botBar.receiveShadow = true;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.5, 12), frameMat);
      leg.position.y = -0.8;
      leg.castShadow = true;
      leg.receiveShadow = true;
      screenGroup.add(topBar, botBar, leg);
      const scrLabel = createTextSprite('Écran de classe', '#e2e8f0');
      scrLabel.position.set(0, 1.85, 0);
      screenGroup.add(scrLabel);
    }
    screenGroup.position.set(2.2, y0, 0);
    scene.add(screenGroup);

    // 3 principal real rays upgraded to volumetric glowing laser beams (2 segments each: incident + refracted)
    const rayColors = [0xfde047, 0x38bdf8, 0xfb923c];
    const beamPairs = rayColors.map((col) => {
      const segIn = createVolumetricRayMesh(col, 0.03, 0.96);
      const segOut = createVolumetricRayMesh(col, 0.03, 0.96);
      const haloIn = createVolumetricRayMesh(col, 0.062, 0.26);
      const haloOut = createVolumetricRayMesh(col, 0.062, 0.26);
      scene.add(segIn.mesh, segOut.mesh, haloIn.mesh, haloOut.mesh);
      return { segIn, segOut, haloIn, haloOut };
    });

    // Glowing convergence focus node where real rays meet at B'
    const focusNodeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const focusNode = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), focusNodeMat);
    scene.add(focusNode);

    // 3 dashed virtual backward extension rays (for loupe mode OA' < 0)
    const vRay1 = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineDashedMaterial({ color: 0xfde047, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0.78 })
    );
    const vRay2 = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineDashedMaterial({ color: 0x38bdf8, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0.78 })
    );
    const vRay3 = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineDashedMaterial({ color: 0xfb923c, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0.78 })
    );
    scene.add(vRay1, vRay2, vRay3);

    const scale = 0.05; // 1 cm -> 0.05 scene units
    return {
      scene,
      cameraPos: [0, 3.3, 9.2] as [number, number, number],
      targetPos: [0, 1.48, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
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
        objRider.position.x = OA;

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

        // Animate shader shimmer time
        beamPairs.forEach((bp) => {
          bp.segIn.mat.uniforms.uTime.value = elapsed;
          bp.segOut.mat.uniforms.uTime.value = elapsed;
          bp.haloIn.mat.uniforms.uTime.value = elapsed;
          bp.haloOut.mat.uniforms.uTime.value = elapsed;
        });

        const objTop = new THREE.Vector3(OA, y0 + h, 0);

        if (isVirtual || isAtInfinity) {
          focusNode.visible = false;
          const xEnd = 4.6;
          // Ray 1: horizontal to lens (0, y0 + h), then through F' (f, y0)
          const slope1 = -h / f;
          const p1Lens = new THREE.Vector3(0, y0 + h, 0);
          const p1End = new THREE.Vector3(xEnd, y0 + h + slope1 * xEnd, 0);
          positionBeamBetween(beamPairs[0].segIn.mesh, objTop, p1Lens);
          positionBeamBetween(beamPairs[0].segOut.mesh, p1Lens, p1End);
          positionBeamBetween(beamPairs[0].haloIn.mesh, objTop, p1Lens);
          positionBeamBetween(beamPairs[0].haloOut.mesh, p1Lens, p1End);

          // Ray 2: straight through optical center O (0, y0)
          const slope2 = h / OA;
          const p2Lens = new THREE.Vector3(0, y0, 0);
          const p2End = new THREE.Vector3(xEnd, y0 + slope2 * xEnd, 0);
          positionBeamBetween(beamPairs[1].segIn.mesh, objTop, p2Lens);
          positionBeamBetween(beamPairs[1].segOut.mesh, p2Lens, p2End);
          positionBeamBetween(beamPairs[1].haloIn.mesh, objTop, p2Lens);
          positionBeamBetween(beamPairs[1].haloOut.mesh, p2Lens, p2End);

          // Ray 3: from F (-f, y0) through B (OA, y0+h) to lens, then parallel to axis
          const y3Lens = y0 + (h * f) / (f + OA);
          const p3Lens = new THREE.Vector3(0, Math.max(y0 - 2.2, Math.min(y0 + 2.2, y3Lens)), 0);
          const p3End = new THREE.Vector3(xEnd, p3Lens.y, 0);
          positionBeamBetween(beamPairs[2].segIn.mesh, objTop, p3Lens);
          positionBeamBetween(beamPairs[2].segOut.mesh, p3Lens, p3End);
          positionBeamBetween(beamPairs[2].haloIn.mesh, objTop, p3Lens);
          positionBeamBetween(beamPairs[2].haloOut.mesh, p3Lens, p3End);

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
          // Real image: volumetric beams converge cleanly to imgTop
          const imgTop = new THREE.Vector3(clampedOAp, y0 + clampedHImg, 0);
          const p1Lens = new THREE.Vector3(0, y0 + h, 0);
          const p2Lens = new THREE.Vector3(0, y0, 0);
          const p3Lens = new THREE.Vector3(0, y0 + clampedHImg, 0);

          positionBeamBetween(beamPairs[0].segIn.mesh, objTop, p1Lens);
          positionBeamBetween(beamPairs[0].segOut.mesh, p1Lens, imgTop);
          positionBeamBetween(beamPairs[0].haloIn.mesh, objTop, p1Lens);
          positionBeamBetween(beamPairs[0].haloOut.mesh, p1Lens, imgTop);

          positionBeamBetween(beamPairs[1].segIn.mesh, objTop, p2Lens);
          positionBeamBetween(beamPairs[1].segOut.mesh, p2Lens, imgTop);
          positionBeamBetween(beamPairs[1].haloIn.mesh, objTop, p2Lens);
          positionBeamBetween(beamPairs[1].haloOut.mesh, p2Lens, imgTop);

          positionBeamBetween(beamPairs[2].segIn.mesh, objTop, p3Lens);
          positionBeamBetween(beamPairs[2].segOut.mesh, p3Lens, imgTop);
          positionBeamBetween(beamPairs[2].haloIn.mesh, objTop, p3Lens);
          positionBeamBetween(beamPairs[2].haloOut.mesh, p3Lens, imgTop);

          focusNode.visible = true;
          focusNode.position.copy(imgTop);

          vRay1.visible = false;
          vRay2.visible = false;
          vRay3.visible = false;
        }
      },
      dispose: () => {
        brushedRailTex.dispose();
        brushedTrimTex.dispose();
        brushedAluminumTex.dispose();
        railScaleTex.dispose();
        disposeScene(scene);
      },
    };
  }

  // Diffraction scene — Machined-Aluminum He-Ne Laser, Volumetric Beam & Glowing Airy/sinc² Screen
  scene.add(createBenchRider(-4.2, 0.92));

  // Gleaming machined-aluminum He-Ne laser tube assembly
  const laserGroup = new THREE.Group();
  laserGroup.position.set(-4.2, 1.4, 0);

  const heneAluminumMat = new THREE.MeshStandardMaterial({
    map: brushedAluminumTex,
    color: 0xe2e8f0,
    metalness: 0.9,
    roughness: 0.16,
  });
  const darkAnodizedMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.72,
    roughness: 0.3,
  });

  const laserBody = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 1.38, 28), heneAluminumMat);
  laserBody.rotation.z = Math.PI / 2;
  laserBody.castShadow = true;
  laserBody.receiveShadow = true;
  laserGroup.add(laserBody);

  // Dark anodized rear cap + machined cooling rings + safety accent band
  const rearCap = new THREE.Mesh(new THREE.CylinderGeometry(0.182, 0.17, 0.16, 24), darkAnodizedMat);
  rearCap.rotation.z = Math.PI / 2;
  rearCap.position.x = -0.68;
  rearCap.castShadow = true;
  laserGroup.add(rearCap);

  [-0.42, -0.3, -0.18].forEach((cx) => {
    const fin = new THREE.Mesh(new THREE.TorusGeometry(0.178, 0.016, 10, 28), darkAnodizedMat);
    fin.rotation.y = Math.PI / 2;
    fin.position.x = cx;
    laserGroup.add(fin);
  });

  // Laser warning band (amber metallic ring)
  const warnBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.179, 0.179, 0.07, 24),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32, metalness: 0.35 })
  );
  warnBand.rotation.z = Math.PI / 2;
  warnBand.position.x = 0.25;
  laserGroup.add(warnBand);

  // Dual mounting collars securing the He-Ne tube to the bench rider post
  [-0.36, 0.36].forEach((mx) => {
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.024, 12, 24), darkAnodizedMat);
    collar.rotation.y = Math.PI / 2;
    collar.position.x = mx;
    collar.castShadow = true;
    laserGroup.add(collar);
  });

  // Tapered machined front bezel
  const laserAperture = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.17, 0.18, 24), darkAnodizedMat);
  laserAperture.rotation.z = Math.PI / 2;
  laserAperture.position.x = 0.74;
  laserAperture.castShadow = true;
  laserGroup.add(laserAperture);

  // Glowing aperture ring & emissive emitter core (updates color with λ)
  const apertureRingMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xef4444,
    emissiveIntensity: 2.2,
    roughness: 0.15,
  });
  const apertureRing = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.018, 12, 28), apertureRingMat);
  apertureRing.rotation.y = Math.PI / 2;
  apertureRing.position.x = 0.835;
  laserGroup.add(apertureRing);

  const apertureCoreMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const apertureCore = new THREE.Mesh(new THREE.CircleGeometry(0.068, 20), apertureCoreMat);
  apertureCore.rotation.y = Math.PI / 2;
  apertureCore.position.x = 0.84;
  laserGroup.add(apertureCore);

  // Status indicator LED on top of He-Ne housing
  const ledMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.025, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0x22c55e })
  );
  ledMesh.position.set(-0.1, 0.185, 0);
  laserGroup.add(ledMesh);

  scene.add(laserGroup);

  const laserDynLabel = createDynamicLabel('λ = 632 nm', '#fb7185');
  laserDynLabel.sprite.position.set(-4.2, 2.12, 0);
  scene.add(laserDynLabel.sprite);

  // Two movable slit jaws (or hair holder frame in real mode)
  const jawMat = new THREE.MeshStandardMaterial({
    map: brushedRailTex,
    color: 0x334155,
    roughness: 0.28,
    metalness: 0.78,
  });
  let jawFront: THREE.Mesh | null = null;
  let jawBack: THREE.Mesh | null = null;
  let hairStrand: THREE.Mesh | null = null;

  const slitDynLabel = createDynamicLabel('a = 80 µm', isReal ? '#fbbf24' : '#38bdf8');
  slitDynLabel.sprite.position.set(-1.6, 2.75, 0);
  scene.add(slitDynLabel.sprite);

  scene.add(createBenchRider(-1.6, 0.04));

  if (isReal) {
    // Support porte-cheveu (U-frame holding a vertical hair strand)
    const frameMat = new THREE.MeshStandardMaterial({
      map: brushedAluminumTex,
      color: 0x64748b,
      metalness: 0.84,
      roughness: 0.22,
    });
    const baseBar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 1.6), frameMat);
    baseBar.position.set(-1.6, 0.38, 0);
    baseBar.castShadow = true;
    baseBar.receiveShadow = true;
    const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.1, 14), frameMat);
    postL.position.set(-1.6, 1.4, -0.72);
    postL.castShadow = true;
    postL.receiveShadow = true;
    const postR = postL.clone();
    postR.position.set(-1.6, 1.4, 0.72);
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 1.6), frameMat);
    topBar.position.set(-1.6, 2.45, 0);
    topBar.castShadow = true;
    topBar.receiveShadow = true;
    scene.add(baseBar, postL, postR, topBar);

    hairStrand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 2.0, 10),
      new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.5 })
    );
    hairStrand.position.set(-1.6, 1.4, 0);
    hairStrand.castShadow = true;
    scene.add(hairStrand);

    const hLabel = createTextSprite('Porte-cheveu', '#fbbf24');
    hLabel.position.set(-1.6, 3.15, 0);
    scene.add(hLabel);
  } else {
    jawFront = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.2, 1.05), jawMat);
    jawFront.position.set(-1.6, 1.32, 0.58);
    jawFront.castShadow = true;
    jawFront.receiveShadow = true;
    jawBack = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.2, 1.05), jawMat);
    jawBack.position.set(-1.6, 1.32, -0.58);
    jawBack.castShadow = true;
    jawBack.receiveShadow = true;
    scene.add(jawFront, jawBack);
  }

  // Glowing slit aperture illumination
  const slitGlowMat = createGlowingBeamMaterial(0xef4444, 0.95);
  const slitGap = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.85, 14, 1, true), slitGlowMat);
  slitGap.position.set(-1.6, 1.4, 0);
  scene.add(slitGap);

  // Volumetric glowing incident laser beam (core + soft outer halo)
  const beamCoreMat = createGlowingBeamMaterial(0xef4444, 0.98);
  const beamIn = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.78, 16, 1, true), beamCoreMat);
  beamIn.rotation.z = Math.PI / 2;
  beamIn.position.set(-2.48, 1.4, 0);
  beamIn.renderOrder = 4;
  scene.add(beamIn);

  const beamHaloMat = createGlowingBeamMaterial(0xef4444, 0.3);
  const beamInHalo = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 1.78, 16, 1, true), beamHaloMat);
  beamInHalo.rotation.z = Math.PI / 2;
  beamInHalo.position.set(-2.48, 1.4, 0);
  beamInHalo.renderOrder = 3;
  scene.add(beamInHalo);

  // Volumetric glowing diffraction fan with sinc² lobes
  const fanMat = createDiffractionFanMaterial(0xef4444);
  const diffFan = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.6), fanMat);
  diffFan.rotation.x = Math.PI / 2;
  diffFan.position.set(1.0, 1.4, 0);
  diffFan.renderOrder = 3;
  scene.add(diffFan);

  // High-contrast glowing optical diffraction projection screen (512x256 with emissiveMap)
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const screenFrameMat = new THREE.MeshStandardMaterial({
    map: brushedRailTex,
    color: 0x334155,
    metalness: 0.78,
    roughness: 0.28,
  });
  const screenFaceMat = new THREE.MeshStandardMaterial({
    map: tex,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: tex,
    emissiveIntensity: 1.45,
    roughness: 0.65,
    metalness: 0.05,
  });

  // BoxGeometry face order: +x, -x (facing laser), +y, -y, +z, -z
  const screenMesh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.4, 3.3), [
    screenFrameMat,
    screenFaceMat,
    screenFrameMat,
    screenFrameMat,
    screenFrameMat,
    screenFrameMat,
  ]);
  screenMesh.position.set(3.6, 1.4, 0);
  screenMesh.castShadow = true;
  screenMesh.receiveShadow = true;
  scene.add(screenMesh);

  const diffScreenRider = createBenchRider(3.6, 0.04);
  scene.add(diffScreenRider);

  const screenDynLabel = createDynamicLabel('D = 1.5 m', '#e2e8f0');
  screenDynLabel.sprite.position.set(3.6, 2.9, 0);
  scene.add(screenDynLabel.sprite);

  return {
    scene,
    cameraPos: [0.2, 3.2, 10.2] as [number, number, number],
    targetPos: [0.2, 1.35, 0] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>) => {
      const hex = wavelengthToHex(params.lambda);
      beamCoreMat.uniforms.uColor.value.setHex(hex);
      beamCoreMat.uniforms.uTime.value = elapsed;
      beamHaloMat.uniforms.uColor.value.setHex(hex);
      beamHaloMat.uniforms.uTime.value = elapsed;
      slitGlowMat.uniforms.uColor.value.setHex(hex);
      slitGlowMat.uniforms.uTime.value = elapsed;
      fanMat.uniforms.uColor.value.setHex(hex);
      fanMat.uniforms.uTime.value = elapsed;

      apertureRingMat.color.setHex(hex);
      apertureRingMat.emissive.setHex(hex);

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
      diffScreenRider.position.x = screenMesh.position.x;
      screenDynLabel.sprite.position.x = screenMesh.position.x;
      laserDynLabel.setText(`λ = ${params.lambda} nm`, '#fb7185');
      slitDynLabel.setText(`a = ${params.a} µm`, isReal ? '#fbbf24' : '#38bdf8');
      screenDynLabel.setText(`D = ${params.D.toFixed(1)} m`, '#e2e8f0');

      const fanLen = D * 3.0;
      diffFan.position.x = -1.6 + fanLen / 2;
      diffFan.scale.set(fanLen / 5.2, Math.max(0.42, Math.min(2.4, L * 36)), 1);

      // Render high-contrast glowing Airy / sinc² diffraction fringe pattern
      const r = (hex >> 16) & 255;
      const g = (hex >> 8) & 255;
      const b = hex & 255;

      ctx.fillStyle = '#04070f';
      ctx.fillRect(0, 0, 512, 256);

      // Subtle dark optical millimeter grid / ruler along bottom edge
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 224);
      ctx.lineTo(512, 224);
      ctx.stroke();
      for (let i = 0; i <= 32; i++) {
        const gx = (i / 32) * 512;
        const gh = i % 4 === 0 ? 14 : 7;
        ctx.beginPath();
        ctx.moveTo(gx, 224);
        ctx.lineTo(gx, 224 + gh);
        ctx.stroke();
      }

      // Draw each vertical column with crisp Gaussian vertical falloff & white-hot core
      for (let px = 0; px < 512; px++) {
        const x = ((px - 256) / 256) * 0.08;
        const u = (Math.PI * a * x) / (lam * D);
        const inten = Math.abs(u) < 1e-5 ? 1 : Math.pow(Math.sin(u) / u, 2);
        if (inten < 0.002) continue;

        const br = Math.pow(inten, 0.48);
        const coreWhite = Math.pow(inten, 1.8) * 0.88;
        const cr = Math.min(255, Math.round(r * br + (255 - r) * coreWhite));
        const cg = Math.min(255, Math.round(g * br + (255 - g) * coreWhite));
        const cb = Math.min(255, Math.round(b * br + (255 - b) * coreWhite));

        // Soft optical bloom vertical gradient
        const grad = ctx.createLinearGradient(px, 48, px, 198);
        grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
        grad.addColorStop(0.24, `rgba(${r},${g},${b},${(br * 0.45).toFixed(3)})`);
        grad.addColorStop(0.44, `rgba(${cr},${cg},${cb},${Math.min(1, br * 0.98).toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(${cr},${cg},${cb},${Math.min(1, br * 1.05).toFixed(3)})`);
        grad.addColorStop(0.56, `rgba(${cr},${cg},${cb},${Math.min(1, br * 0.98).toFixed(3)})`);
        grad.addColorStop(0.76, `rgba(${r},${g},${b},${(br * 0.45).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(px, 48, 1.5, 150);
      }

      tex.needsUpdate = true;
    },
    dispose: () => {
      tex.dispose();
      brushedRailTex.dispose();
      brushedTrimTex.dispose();
      brushedAluminumTex.dispose();
      railScaleTex.dispose();
      disposeScene(scene);
    },
  };
}
