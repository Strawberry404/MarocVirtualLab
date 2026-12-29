import * as THREE from 'three';
import { LabMode } from '../../types/lab';
import { stepElasticPendulum, stepProjectileRK4, stepSimplePendulum } from '../../physics/mechanics';
import { createBaseLabScene, createDynamicLabel, createLabTable, createTextSprite, disposeScene } from '../sceneHelpers';

function createArrow3D(color: number): THREE.Group {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    roughness: 0.3,
  });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 12), mat);
  shaft.rotation.z = -Math.PI / 2;
  shaft.position.x = 0.5;
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 14), mat);
  tip.rotation.z = -Math.PI / 2;
  tip.position.x = 1.12;
  group.add(shaft, tip);
  return group;
}

export function createMechanicsScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';

  if (labId === 'projectile') {
    // Launcher platform with metallic trim & grounded bench range track in lab mode
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.2, 1.2),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0x7c2d12 : 0x334155,
        metalness: isReal ? 0.2 : 0.76,
        roughness: isReal ? 0.6 : 0.26,
      })
    );
    pad.position.set(-4.5, 0.1, 0);
    pad.castShadow = true;
    pad.receiveShadow = true;
    scene.add(pad);

    if (!isReal) {
      const rangeTrack = new THREE.Mesh(
        new THREE.BoxGeometry(13.2, 0.04, 2.1),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72, metalness: 0.18 })
      );
      rangeTrack.position.set(0.6, 0.01, 0);
      rangeTrack.receiveShadow = true;
      scene.add(rangeTrack);

      const trimRailMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.24 });
      [-1.04, 1.04].forEach((zOff) => {
        const edgeRail = new THREE.Mesh(new THREE.BoxGeometry(13.24, 0.05, 0.05), trimRailMat);
        edgeRail.position.set(0.6, 0.03, zOff);
        edgeRail.castShadow = true;
        edgeRail.receiveShadow = true;
        scene.add(edgeRail);
      });
    }

    const launcherLabel = createDynamicLabel('v₀ = 15 m/s, α = 45°', '#38bdf8');
    launcherLabel.sprite.scale.set(2.2, 0.44, 1);
    launcherLabel.sprite.position.set(-4.1, 1.35, 0);
    scene.add(launcherLabel.sprite);

    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(isReal ? 0.26 : 0.22, 24, 24),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0xf97316 : 0x38bdf8,
        emissive: isReal ? 0xc2410c : 0x0284c7,
        emissiveIntensity: 0.45,
        metalness: isReal ? 0.08 : 0.72,
        roughness: isReal ? 0.55 : 0.22,
      })
    );
    ball.castShadow = true;
    ball.receiveShadow = true;
    scene.add(ball);

    const trailLine = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineBasicMaterial({ color: 0xfbbf24 })
    );
    scene.add(trailLine);

    const scale = 0.34;
    let rimMat: THREE.MeshStandardMaterial | null = null;
    let rimLight: THREE.PointLight | null = null;

    // Real-world basketball hoop & backboard at x = 14 m, y = 3.05 m
    if (isReal) {
      const targetX = -4.5 + 14 * scale;
      const rimY = 0.22 + 3.05 * scale;
      const court = new THREE.Mesh(
        new THREE.BoxGeometry(14, 0.06, 4.5),
        new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.8 })
      );
      court.position.set(0.2, 0.01, 0);
      court.receiveShadow = true;
      scene.add(court);

      // White basketball court markings
      const lineMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
      const sidelineFront = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.008, 0.06), lineMat);
      sidelineFront.position.set(0.2, 0.044, 2.05);
      const sidelineBack = sidelineFront.clone();
      sidelineBack.position.z = -2.05;
      const baselineLeft = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.008, 4.16), lineMat);
      baselineLeft.position.set(-6.6, 0.044, 0);
      const baselineRight = baselineLeft.clone();
      baselineRight.position.x = 7.0;
      const centerLine = baselineLeft.clone();
      centerLine.position.x = 0.2;
      const centerCircle = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.78, 32), lineMat);
      centerCircle.rotation.x = -Math.PI / 2;
      centerCircle.position.set(0.2, 0.045, 0);
      const threePtArc = new THREE.Mesh(new THREE.RingGeometry(2.0, 2.06, 32, 1, Math.PI / 2, Math.PI), lineMat);
      threePtArc.rotation.x = -Math.PI / 2;
      threePtArc.position.set(targetX, 0.045, 0);
      const keyLineTop = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.008, 0.05), lineMat);
      keyLineTop.position.set(targetX - 0.92, 0.044, -0.78);
      const keyLineBot = keyLineTop.clone();
      keyLineBot.position.z = 0.78;
      const freeThrowLine = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.008, 1.61), lineMat);
      freeThrowLine.position.set(targetX - 1.85, 0.044, 0);
      scene.add(
        sidelineFront,
        sidelineBack,
        baselineLeft,
        baselineRight,
        centerLine,
        centerCircle,
        threePtArc,
        keyLineTop,
        keyLineBot,
        freeThrowLine
      );

      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.1, rimY + 0.8, 16),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.24 })
      );
      pole.position.set(targetX + 0.55, (rimY + 0.8) / 2, 0);
      pole.castShadow = true;
      pole.receiveShadow = true;
      scene.add(pole);

      const board = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.35, 1.8),
        new THREE.MeshPhysicalMaterial({
          color: 0xf8fafc,
          roughness: 0.12,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
          ior: 1.52,
        })
      );
      board.position.set(targetX + 0.42, rimY + 0.4, 0);
      board.castShadow = true;
      board.receiveShadow = true;
      scene.add(board);

      rimMat = new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xb91c1c,
        emissiveIntensity: 0.4,
        metalness: 0.72,
        roughness: 0.28,
      });
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 12, 24), rimMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(targetX, rimY, 0);
      rim.castShadow = true;
      rim.receiveShadow = true;
      scene.add(rim);

      // Conical white openwork basketball net under the rim
      const net = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.17, 0.5, 14, 4, true),
        new THREE.MeshBasicMaterial({
          color: 0xf8fafc,
          wireframe: true,
          transparent: true,
          opacity: 0.88,
        })
      );
      net.position.set(targetX, rimY - 0.26, 0);
      scene.add(net);

      rimLight = new THREE.PointLight(0x10b981, 0, 5);
      rimLight.position.set(targetX, rimY + 0.25, 0.4);
      scene.add(rimLight);

      const hoopLabel = createTextSprite('Panier (14m, 3.05m)', '#fb923c');
      hoopLabel.position.set(targetX, rimY + 1.45, 0);
      scene.add(hoopLabel);
    }

    // Real-time 2D RK4 Projectile State
    let px = 0;
    let py = 0;
    let pvx = 0;
    let pvy = 0;
    let bounces = 0;
    let inHoopDrop = false;
    let restTimer = 0;
    let lastV0 = -1;
    let lastAlpha = -1;
    let lastG = -1;
    let lastH0 = -1;
    let lastElapsed = -1;

    return {
      scene,
      cameraPos: [-0.5, 4.2, 13.0] as [number, number, number],
      targetPos: [-0.5, 1.5, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const a = (params.alpha * Math.PI) / 180;
        const vx0 = params.v0 * Math.cos(a);
        const vy0 = params.v0 * Math.sin(a);
        const tFlight = (vy0 + Math.sqrt(vy0 * vy0 + 2 * params.g * params.h0)) / params.g;

        const t14 = vx0 > 0.01 ? 14 / vx0 : -1;
        const y14 = t14 > 0 ? params.h0 + vy0 * t14 - 0.5 * params.g * t14 * t14 : -10;
        const scored = isReal && Math.abs(y14 - 3.05) <= 0.45 && t14 > 0 && t14 < tFlight;

        const resetBall = () => {
          px = 0;
          py = params.h0;
          pvx = vx0;
          pvy = vy0;
          bounces = 0;
          inHoopDrop = false;
          restTimer = 0;
        };

        const paramsChanged =
          params.v0 !== lastV0 ||
          params.alpha !== lastAlpha ||
          params.g !== lastG ||
          params.h0 !== lastH0 ||
          elapsed < lastElapsed;

        if (paramsChanged) {
          resetBall();
          lastV0 = params.v0;
          lastAlpha = params.alpha;
          lastG = params.g;
          lastH0 = params.h0;
        }
        lastElapsed = elapsed;

        if (playing && dt > 0) {
          const stepDt = Math.min(dt, 0.05);
          if (restTimer > 0) {
            restTimer += stepDt;
            if (restTimer >= 0.75) {
              resetBall();
            }
          } else {
            const next = stepProjectileRK4(px, py, pvx, pvy, params.g, stepDt, 0);

            // Clean vertical drop through the basketball hoop & net when shot succeeds in real mode
            if (scored && !inHoopDrop && next.x >= 14) {
              inHoopDrop = true;
              px = 14;
              py = Math.max(0, next.y);
              pvx = 0;
              pvy = Math.min(next.vy, -0.4);
            } else {
              px = next.x;
              py = next.y;
              pvx = next.vx;
              pvy = next.vy;
            }

            // Realistic damped elastic bounce on the ground (vy = -vy * 0.45)
            if (py <= 0) {
              py = 0;
              if (Math.abs(pvy) > 0.85 && bounces < 3) {
                pvy = -pvy * 0.45;
                pvx = pvx * 0.72;
                bounces += 1;
              } else {
                pvy = 0;
                pvx = 0;
                restTimer = 0.001;
              }
            }
          }
        }

        ball.position.set(-4.5 + px * scale, 0.22 + Math.max(0, py) * scale, 0);

        launcherLabel.setText(`v₀ = ${params.v0} m/s, α = ${params.alpha}°`, isReal ? '#fb923c' : '#38bdf8');
        launcherLabel.sprite.position.y = Math.max(1.25, 0.85 + params.h0 * scale);

        if (rimMat && rimLight) {
          if (scored) {
            rimMat.color.setHex(0x10b981);
            rimMat.emissive.setHex(0x10b981);
            rimMat.emissiveIntensity = 1.6;
            rimLight.intensity = 4.0;
          } else {
            rimMat.color.setHex(0xef4444);
            rimMat.emissive.setHex(0xb91c1c);
            rimMat.emissiveIntensity = 0.4;
            rimLight.intensity = 0;
          }
        }

        const tTrailEnd = scored ? t14 : tFlight;
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 50; i++) {
          const ti = (i / 50) * tTrailEnd;
          pts.push(
            new THREE.Vector3(
              -4.5 + vx0 * ti * scale,
              0.22 + Math.max(0, params.h0 + vy0 * ti - 0.5 * params.g * ti * ti) * scale,
              0
            )
          );
        }
        if (scored) {
          pts.push(new THREE.Vector3(-4.5 + 14 * scale, 0.22, 0));
        }
        trailLine.geometry.setFromPoints(pts);
      },
      dispose: () => disposeScene(scene),
    };
  }

  if (labId === 'elastic-pendulum') {
    scene.add(createLabTable(9.4, 3.4));
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 1.6, 1.5),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.76, roughness: 0.26 })
    );
    wall.position.set(-3.8, 0.96, 0);
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);

    // Grounded bench mounting flange under the anchor wall & end stop
    const bracketMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.78, roughness: 0.25 });
    const wallFlange = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 1.72), bracketMat);
    wallFlange.position.set(-3.8, 0.2, 0);
    wallFlange.castShadow = true;
    wallFlange.receiveShadow = true;
    const endFlange = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 1.24), bracketMat);
    endFlange.position.set(3.95, 0.2, 0);
    endFlange.castShadow = true;
    endFlange.receiveShadow = true;
    scene.add(wallFlange, endFlange);

    // Smooth chrome guide rails + end bracket
    const railMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 });
    const railFront = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 7.6, 14), railMat);
    railFront.rotation.z = Math.PI / 2;
    railFront.position.set(0.15, 0.34, 0.34);
    railFront.castShadow = true;
    railFront.receiveShadow = true;
    const railBack = railFront.clone();
    railBack.position.set(0.15, 0.34, -0.34);
    const endStop = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.55, 1.0),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.78, roughness: 0.24 })
    );
    endStop.position.set(3.95, 0.44, 0);
    endStop.castShadow = true;
    endStop.receiveShadow = true;
    scene.add(railFront, railBack, endStop);

    // Real-world automotive suspension chassis + wheel
    let wheelGroup: THREE.Group | null = null;
    if (isReal) {
      const chassisBar = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 1.65, 1.75),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.72, roughness: 0.28 })
      );
      chassisBar.position.set(-3.95, 0.98, 0);
      chassisBar.castShadow = true;
      chassisBar.receiveShadow = true;
      scene.add(chassisBar);

      const chassisAccent = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.45, 1.78),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.5, roughness: 0.3 })
      );
      chassisAccent.position.set(-3.66, 0.98, 0);
      chassisAccent.castShadow = true;
      chassisAccent.receiveShadow = true;
      scene.add(chassisAccent);

      wheelGroup = new THREE.Group();
      const tire = new THREE.Mesh(
        new THREE.TorusGeometry(0.58, 0.2, 16, 28),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72, metalness: 0.15 })
      );
      tire.castShadow = true;
      tire.receiveShadow = true;
      const sidewallRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.46, 0.03, 10, 28),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.7 })
      );
      sidewallRing.position.z = 0.16;
      const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, 0.28, 20),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
      );
      hub.rotation.x = Math.PI / 2;
      hub.castShadow = true;
      hub.receiveShadow = true;
      const spokeMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.74, roughness: 0.26 });
      for (let s = 0; s < 5; s++) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.56, 0.3), spokeMat);
        spoke.rotation.z = (s / 5) * Math.PI;
        spoke.castShadow = true;
        spoke.receiveShadow = true;
        wheelGroup.add(spoke);
      }
      wheelGroup.add(tire, sidewallRing, hub);
      wheelGroup.position.set(0.5, 0.8, -0.74);
      scene.add(wheelGroup);

      const suspLabel = createTextSprite('Amortisseur Auto', '#38bdf8');
      suspLabel.position.set(-1.75, 2.38, 0);
      scene.add(suspLabel);
    }

    const mass = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.8, 0.9),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0x0ea5e9 : 0x34d399,
        roughness: 0.24,
        metalness: 0.72,
      })
    );
    mass.castShadow = true;
    mass.receiveShadow = true;
    mass.position.set(0.5, 0.64, 0);
    scene.add(mass);

    const eqMarker = createTextSprite('x = 0', '#fbbf24');
    eqMarker.scale.set(1.25, 0.28, 1);
    eqMarker.position.set(0.5, 2.16, 0);
    scene.add(eqMarker);

    const massLabel = createDynamicLabel('m = 0.5 kg', isReal ? '#38bdf8' : '#34d399');
    massLabel.sprite.scale.set(1.25, 0.3, 1);
    massLabel.sprite.position.set(0.5, 0.64, 0.58);
    scene.add(massLabel.sprite);

    const springLabel = createDynamicLabel('k = 20 N/m', '#e2e8f0');
    springLabel.sprite.scale.set(1.3, 0.32, 1);
    springLabel.sprite.position.set(-1.6, 1.18, 0);
    scene.add(springLabel.sprite);

    // Restoring force arrow F = -k*x
    const forceArrow = createArrow3D(0xf43f5e);
    forceArrow.position.set(0.5, 1.2, 0);
    scene.add(forceArrow);

    const forceLabel = createTextSprite('F = -kx', '#fb7185');
    forceLabel.scale.set(1.3, 0.28, 1);
    forceLabel.position.set(0.5, 1.5, 0);
    scene.add(forceLabel);

    // Dynamic helical spring line
    const springLine = new THREE.Line(
      new THREE.BufferGeometry(),
      new THREE.LineBasicMaterial({ color: 0xe2e8f0, linewidth: 2 })
    );
    scene.add(springLine);

    // Real-time RK4 ODE state for m*x'' + b*x' + k*x = 0
    let xState = 0.4;
    let vState = 0;
    let lastX0 = -1;
    let lastM = -1;
    let lastK = -1;
    let lastB = -1;
    let lastEl = -1;

    return {
      scene,
      cameraPos: [-0.35, 3.5, 9.2] as [number, number, number],
      targetPos: [-0.35, 0.85, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        if (
          params.x0 !== lastX0 ||
          params.m !== lastM ||
          params.k !== lastK ||
          params.b !== lastB ||
          elapsed < lastEl
        ) {
          xState = params.x0;
          vState = 0;
          lastX0 = params.x0;
          lastM = params.m;
          lastK = params.k;
          lastB = params.b;
        }
        lastEl = elapsed;

        if (playing && dt > 0) {
          const next = stepElasticPendulum(xState, vState, params.m, params.k, params.b, Math.min(dt, 0.05));
          xState = next.x;
          vState = next.v;
        }

        const x = xState;
        const massX = 0.5 + x * 3.0;
        mass.position.x = massX;
        massLabel.sprite.position.x = massX;
        massLabel.setText(`m = ${params.m.toFixed(1)} kg`, isReal ? '#38bdf8' : '#34d399');
        springLabel.sprite.position.x = (-3.6 + (massX - 0.45)) / 2;
        springLabel.setText(`k = ${params.k} N/m`, '#e2e8f0');
        if (wheelGroup) {
          wheelGroup.position.x = massX;
          wheelGroup.rotation.z = -x * 4.5;
        }

        // Update restoring force arrow F = -k * x
        const F = -params.k * x;
        const absF = Math.abs(F);
        if (absF > 0.08) {
          forceArrow.visible = true;
          forceLabel.visible = true;
          const arrowLen = Math.min(1.8, Math.max(0.25, absF * 0.14));
          forceArrow.position.set(massX, 1.2, 0);
          forceArrow.rotation.y = F >= 0 ? 0 : Math.PI;
          forceArrow.scale.set(arrowLen, 1, 1);
          forceLabel.position.set(massX + (F >= 0 ? arrowLen * 0.65 : -arrowLen * 0.65), 1.5, 0);
        } else {
          forceArrow.visible = false;
          forceLabel.visible = false;
        }

        const coils = 16;
        const pts: THREE.Vector3[] = [];
        const startX = -3.6;
        const endX = massX - 0.45;
        const segs = 90;
        for (let i = 0; i <= segs; i++) {
          const u = i / segs;
          const sx = startX + u * (endX - startX);
          const ang = u * coils * Math.PI * 2;
          const r = 0.22 * (i === 0 || i === segs ? 0 : 1);
          pts.push(new THREE.Vector3(sx, 0.64 + Math.sin(ang) * r, Math.cos(ang) * r));
        }
        springLine.geometry.setFromPoints(pts);
      },
      dispose: () => disposeScene(scene),
    };
  }

  // Simple pendulum (with true RK4 integration + trajectory arc + grandfather clock in real mode)
  // Grounded laboratory plinth base with metallic trim rail & leg flange sockets
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(3.1, 0.16, 1.35),
    new THREE.MeshStandardMaterial({
      color: isReal ? 0x451a03 : 0x1e293b,
      metalness: isReal ? 0.12 : 0.45,
      roughness: isReal ? 0.65 : 0.38,
    })
  );
  plinth.position.set(0, 0.08, 0);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  scene.add(plinth);

  const plinthTrimMat = new THREE.MeshStandardMaterial({
    color: isReal ? 0xd97706 : 0x94a3b8,
    metalness: 0.82,
    roughness: 0.22,
  });
  const plinthTrim = new THREE.Mesh(new THREE.BoxGeometry(3.14, 0.05, 0.05), plinthTrimMat);
  plinthTrim.position.set(0, 0.14, 0.68);
  plinthTrim.castShadow = true;
  scene.add(plinthTrim);

  const frameBar = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.16, 0.22),
    new THREE.MeshStandardMaterial({
      color: isReal ? 0x78350f : 0x64748b,
      metalness: isReal ? 0.2 : 0.78,
      roughness: isReal ? 0.45 : 0.25,
    })
  );
  frameBar.position.set(0, 4.2, 0);
  frameBar.castShadow = true;
  frameBar.receiveShadow = true;
  scene.add(frameBar);

  const legGeo = new THREE.CylinderGeometry(0.07, 0.09, 4.12, 16);
  const legMat = new THREE.MeshStandardMaterial({
    color: isReal ? 0x78350f : 0x64748b,
    metalness: isReal ? 0.15 : 0.8,
    roughness: isReal ? 0.45 : 0.24,
  });
  const legL = new THREE.Mesh(legGeo, legMat);
  legL.position.set(-1.15, 2.14, 0);
  legL.castShadow = true;
  legL.receiveShadow = true;
  const legR = legL.clone();
  legR.position.set(1.15, 2.14, 0);
  scene.add(legL, legR);

  [-1.15, 1.15].forEach((lx) => {
    const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.08, 16), plinthTrimMat);
    socket.position.set(lx, 0.19, 0);
    socket.castShadow = true;
    socket.receiveShadow = true;
    scene.add(socket);
  });

  // Real mode: Grandfather clock dial in the background
  let minuteHand: THREE.Mesh | null = null;
  if (isReal) {
    const clockBack = new THREE.Mesh(
      new THREE.BoxGeometry(2.45, 4.4, 0.18),
      new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.75 })
    );
    clockBack.position.set(0, 2.2, -0.55);
    clockBack.castShadow = true;
    clockBack.receiveShadow = true;
    scene.add(clockBack);

    const dial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.88, 0.88, 0.08, 32),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.35 })
    );
    dial.rotation.x = Math.PI / 2;
    dial.position.set(0, 3.65, -0.42);
    dial.castShadow = true;
    dial.receiveShadow = true;
    scene.add(dial);

    const bezel = new THREE.Mesh(
      new THREE.TorusGeometry(0.9, 0.06, 12, 32),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 })
    );
    bezel.position.set(0, 3.65, -0.38);
    bezel.castShadow = true;
    bezel.receiveShadow = true;
    scene.add(bezel);

    // 12 hour tick marks
    const tickMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
    for (let h = 0; h < 12; h++) {
      const ang = (h / 12) * Math.PI * 2;
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.03), tickMat);
      tick.position.set(Math.sin(ang) * 0.72, 3.65 + Math.cos(ang) * 0.72, -0.37);
      tick.rotation.z = -ang;
      scene.add(tick);
    }

    const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.03), tickMat);
    hourHand.position.set(0.14, 3.74, -0.35);
    hourHand.rotation.z = -0.6;
    scene.add(hourHand);

    minuteHand = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.62, 0.03), tickMat);
    minuteHand.position.set(0, 3.65, -0.34);
    scene.add(minuteHand);

    const clockLabel = createTextSprite('Horloge à balancier', '#fde68a');
    clockLabel.position.set(0, 4.92, -0.25);
    scene.add(clockLabel);
  }

  const pendulumLabel = createDynamicLabel('L = 1.0 m, θ₀ = 25°', isReal ? '#fbbf24' : '#38bdf8');
  pendulumLabel.sprite.scale.set(1.95, 0.4, 1);
  pendulumLabel.sprite.position.set(0, isReal ? 5.42 : 4.68, 0);
  scene.add(pendulumLabel.sprite);

  const pivot = new THREE.Group();
  pivot.position.set(0, 4.15, 0);
  scene.add(pivot);

  const pivotClevis = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.26, 14), plinthTrimMat);
  pivotClevis.rotation.x = Math.PI / 2;
  pivotClevis.castShadow = true;
  pivot.add(pivotClevis);

  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 1, 10),
    new THREE.MeshStandardMaterial({ color: isReal ? 0xfbbf24 : 0xe2e8f0, metalness: 0.85, roughness: 0.2 })
  );
  rod.position.y = -0.5;
  rod.castShadow = true;
  rod.receiveShadow = true;
  pivot.add(rod);

  const bob = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 26, 26),
    new THREE.MeshStandardMaterial({
      color: isReal ? 0xf59e0b : 0x38bdf8,
      emissive: isReal ? 0xb45309 : 0x0284c7,
      emissiveIntensity: 0.35,
      metalness: isReal ? 0.85 : 0.78,
      roughness: 0.2,
    })
  );
  bob.castShadow = true;
  bob.receiveShadow = true;
  bob.position.y = -1;
  pivot.add(bob);

  // Trajectory arc line
  const arcLine = new THREE.Line(
    new THREE.BufferGeometry(),
    new THREE.LineDashedMaterial({ color: 0xfbbf24, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0.7 })
  );
  scene.add(arcLine);

  // RK4 integration state for nonlinear simple pendulum: d²θ/dt² = -(g/L)*sin(θ)
  let theta = 0;
  let omega = 0;
  let lastTheta0 = -1;
  let lastL = -1;
  let lastG = -1;
  let lastElapsed = -1;

  return {
    scene,
    cameraPos: [0, 3.0, 8.2] as [number, number, number],
    targetPos: [0, 2.55, 0] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const Lvis = Math.min(3.05, Math.max(1.0, params.L * 1.0));
      rod.scale.y = Lvis;
      rod.position.y = -Lvis / 2;
      bob.position.y = -Lvis;
      pendulumLabel.setText(`L = ${params.L.toFixed(1)} m, θ₀ = ${params.theta0}°`, isReal ? '#fbbf24' : '#38bdf8');

      const th0 = (params.theta0 * Math.PI) / 180;
      const paramsChanged =
        params.theta0 !== lastTheta0 || params.L !== lastL || params.g !== lastG || elapsed < lastElapsed;

      if (paramsChanged) {
        theta = th0;
        omega = 0;
        lastTheta0 = params.theta0;
        lastL = params.L;
        lastG = params.g;

        // Rebuild trajectory arc
        const arcPts: THREE.Vector3[] = [];
        const steps = 40;
        for (let i = 0; i <= steps; i++) {
          const a = -th0 + (i / steps) * (2 * th0);
          arcPts.push(new THREE.Vector3(Math.sin(a) * Lvis, 4.15 - Math.cos(a) * Lvis, 0));
        }
        arcLine.geometry.setFromPoints(arcPts);
        arcLine.computeLineDistances();
      }
      lastElapsed = elapsed;

      if (playing && dt > 0) {
        const next = stepSimplePendulum(theta, omega, params.L, params.g, Math.min(dt, 0.05));
        theta = next.theta;
        omega = next.omega;
      }

      pivot.rotation.z = theta;
      if (minuteHand) {
        minuteHand.rotation.z = -elapsed * 0.25;
      }
    },
    dispose: () => disposeScene(scene),
  };
}
