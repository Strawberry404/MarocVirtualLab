import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface SceneController {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => void;
  dispose?: () => void;
}

export interface LabViewportProps {
  labId: string;
  params: Record<string, number>;
  playing: boolean;
  hideLabels?: boolean;
  resetSignal: number;
  cameraResetSignal: number;
  createScene: () => {
    scene: THREE.Scene;
    cameraPos: [number, number, number];
    targetPos?: [number, number, number];
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => void;
    dispose?: () => void;
  };
  onSimTime?: (t: number) => void;
}

function computeFramedCameraPos(
  basePos: [number, number, number],
  target: [number, number, number],
  aspect: number
): [number, number, number] {
  // Automatically zoom out slightly on narrower 3-column viewports (e.g. 1280x720)
  // so left/right equipment (generators, screens, launchers) never clips at viewport edges!
  const scale = aspect < 1.48 ? Math.min(1.7, 1.48 / Math.max(aspect, 0.72)) : 1.0;
  return [
    target[0] + (basePos[0] - target[0]) * scale,
    target[1] + (basePos[1] - target[1]) * (0.85 + 0.15 * scale),
    target[2] + (basePos[2] - target[2]) * scale,
  ];
}

export function LabViewport({
  labId,
  params,
  playing,
  hideLabels = false,
  resetSignal,
  cameraResetSignal,
  createScene,
  onSimTime,
}: LabViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const paramsRef = useRef(params);
  const playingRef = useRef(playing);
  const hideLabelsRef = useRef(hideLabels);
  const elapsedRef = useRef(0);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const initCamRef = useRef<{ pos: [number, number, number]; target: [number, number, number] }>({
    pos: [0, 4, 9],
    target: [0, 0.8, 0],
  });

  paramsRef.current = params;
  playingRef.current = playing;
  hideLabelsRef.current = hideLabels;

  useEffect(() => {
    elapsedRef.current = 0;
    onSimTime?.(0);
  }, [resetSignal, labId]);

  useEffect(() => {
    const container = containerRef.current;
    if (cameraRef.current && controlsRef.current && container) {
      const aspect = (container.clientWidth || 800) / Math.max(container.clientHeight || 500, 1);
      const framed = computeFramedCameraPos(initCamRef.current.pos, initCamRef.current.target, aspect);
      const [tx, ty, tz] = initCamRef.current.target;
      cameraRef.current.position.set(...framed);
      controlsRef.current.target.set(tx, ty, tz);
      controlsRef.current.update();
    }
  }, [cameraResetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 500;
    const aspect = width / Math.max(height, 1);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const { scene, cameraPos, targetPos = [0, 0.8, 0], update, dispose } = createScene();
    initCamRef.current = { pos: cameraPos, target: targetPos };

    // Studio IBL Environment Map for realistic PBR reflections on glass, brass, copper & steel
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.72;
    roomEnv.dispose();
    pmrem.dispose();

    const framedPos = computeFramedCameraPos(cameraPos, targetPos, aspect);
    const camera = new THREE.PerspectiveCamera(44, aspect, 0.1, 140);
    camera.position.set(...framedPos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.5;
    controls.maxDistance = 36;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.target.set(...targetPos);
    controls.update();
    controlsRef.current = controls;

    elapsedRef.current = 0;
    let lastTime = performance.now();
    let lastReported = 0;
    let rafId = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (playingRef.current) {
        elapsedRef.current += dt;
      }

      try {
        update(dt, elapsedRef.current, paramsRef.current, playingRef.current);
      } catch {
        // Resilient against transient parameter switches
      }

      // Teacher Mode "Masquer résultats": hide 3D floating measurement labels cleanly
      scene.traverse((obj) => {
        if (obj instanceof THREE.Sprite && obj.userData.isLabLabel) {
          if (hideLabelsRef.current) {
            if (obj.userData.prevVis === undefined) obj.userData.prevVis = obj.visible;
            obj.visible = false;
          } else if (obj.userData.prevVis !== undefined) {
            obj.visible = Boolean(obj.userData.prevVis);
            delete obj.userData.prevVis;
          }
        }
      });

      controls.update();
      renderer.render(scene, camera);

      if (onSimTime && now - lastReported > 100) {
        lastReported = now;
        onSimTime(elapsedRef.current);
      }
    };
    rafId = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      envRT.dispose();
      dispose?.();
      renderer.dispose();
    };
  }, [labId]);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full cursor-grab overflow-hidden bg-[#0a0f1f] active:cursor-grabbing"
    />
  );
}
