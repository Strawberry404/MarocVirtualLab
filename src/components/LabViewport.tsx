import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { Lang } from '../types/lab';

export interface SceneController {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => void;
  dispose?: () => void;
}

export interface CreatedScene {
  scene: THREE.Scene;
  cameraPos: [number, number, number];
  targetPos?: [number, number, number];
  update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => void;
  dispose?: () => void;
}

export interface LabViewportProps {
  labId: string;
  lang?: Lang;
  params: Record<string, number>;
  playing: boolean;
  hideLabels?: boolean;
  resetSignal: number;
  cameraResetSignal: number;
  createScene: () => CreatedScene | Promise<CreatedScene>;
  onSimTime?: (t: number) => void;
  onScreenshotReady?: (captureFn: (() => string | null) | null) => void;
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
  lang = 'fr',
  params,
  playing,
  hideLabels = false,
  resetSignal,
  cameraResetSignal,
  createScene,
  onSimTime,
  onScreenshotReady,
}: LabViewportProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const paramsRef = useRef(params);
  const playingRef = useRef(playing);
  const hideLabelsRef = useRef(hideLabels);
  const onScreenshotReadyRef = useRef(onScreenshotReady);
  const elapsedRef = useRef(0);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const initCamRef = useRef<{ pos: [number, number, number]; target: [number, number, number] }>({
    pos: [0, 4, 9],
    target: [0, 0.8, 0],
  });
  const [loading, setLoading] = useState(true);

  paramsRef.current = params;
  playingRef.current = playing;
  hideLabelsRef.current = hideLabels;
  onScreenshotReadyRef.current = onScreenshotReady;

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

    let cancelled = false;
    let rafId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let controls: OrbitControls | null = null;
    let envRT: THREE.WebGLRenderTarget | null = null;
    let renderer: THREE.WebGLRenderer | null = null;
    let sceneRef: THREE.Scene | null = null;
    let disposeFn: (() => void) | undefined;
    let lastTime = performance.now();

    const handleVisibility = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    setLoading(true);
    onScreenshotReadyRef.current?.(null);
    container.innerHTML = '';

    (async () => {
      const created = await Promise.resolve(createScene());
      if (cancelled) {
        created.dispose?.();
        return;
      }

      const { scene, cameraPos, targetPos = [0, 0.8, 0], update, dispose } = created;
      sceneRef = scene;
      disposeFn = dispose;
      initCamRef.current = { pos: cameraPos, target: targetPos };

      const width = container.clientWidth || 800;
      const height = container.clientHeight || 500;
      const aspect = width / Math.max(height, 1);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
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

      // Studio IBL Environment Map for realistic PBR reflections on glass, brass, copper & steel
      const pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.72;
      roomEnv.dispose();
      pmrem.dispose();

      const framedPos = computeFramedCameraPos(cameraPos, targetPos, aspect);
      const camera = new THREE.PerspectiveCamera(44, aspect, 0.1, 140);
      camera.position.set(...framedPos);
      cameraRef.current = camera;

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.minDistance = 2.5;
      controls.maxDistance = 36;
      controls.maxPolarAngle = Math.PI * 0.495;
      controls.target.set(...targetPos);
      controls.update();
      controlsRef.current = controls;

      elapsedRef.current = 0;
      lastTime = performance.now();
      let lastReported = 0;
      let lastAppliedHide: boolean | null = null;

      // Collect 3D lab label sprites once after scene creation (zero per-frame scene.traverse)
      const labelSprites: THREE.Sprite[] = [];
      scene.traverse((obj) => {
        if (obj instanceof THREE.Sprite && obj.userData.isLabLabel) {
          labelSprites.push(obj);
        }
      });

      const activeRenderer = renderer;
      const activeControls = controls;

      const animate = (now: number) => {
        if (cancelled) return;
        rafId = requestAnimationFrame(animate);
        if (document.hidden) return;
        const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
        lastTime = now;

        if (playingRef.current) {
          elapsedRef.current += dt;
        }

        try {
          update(dt, elapsedRef.current, paramsRef.current, playingRef.current);
        } catch {
          // Resilient against transient parameter switches
        }

        // Teacher Mode "Masquer résultats": enforce hiding on cached label sprites (zero per-frame traverse)
        const wantHide = hideLabelsRef.current;
        if (wantHide) {
          for (let i = 0; i < labelSprites.length; i++) {
            const spr = labelSprites[i];
            if (lastAppliedHide !== true) {
              spr.userData.prevVis = spr.visible;
            } else if (spr.visible) {
              spr.userData.prevVis = true;
            }
            spr.visible = false;
          }
          lastAppliedHide = true;
        } else if (lastAppliedHide === true) {
          for (let i = 0; i < labelSprites.length; i++) {
            const spr = labelSprites[i];
            if (spr.userData.prevVis !== undefined) {
              spr.visible = Boolean(spr.userData.prevVis);
              delete spr.userData.prevVis;
            }
          }
          lastAppliedHide = false;
        }

        activeControls.update();
        activeRenderer.render(scene, camera);

        if (onSimTime && playingRef.current && now - lastReported > 150) {
          lastReported = now;
          onSimTime(elapsedRef.current);
        }
      };

      setLoading(false);
      onScreenshotReadyRef.current?.(() => {
        if (cancelled) return null;
        try {
          activeControls.update();
          activeRenderer.render(scene, camera);
          return activeRenderer.domElement.toDataURL('image/png');
        } catch {
          return null;
        }
      });
      rafId = requestAnimationFrame(animate);

      const handleResize = () => {
        if (!container || cancelled) return;
        const w = container.clientWidth || 1;
        const h = container.clientHeight || 1;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        activeRenderer.setSize(w, h);
      };
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);
    })();

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', handleVisibility);
      onScreenshotReadyRef.current?.(null);
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      if (sceneRef) sceneRef.environment = null;
      envRT?.dispose();
      controls?.dispose();
      disposeFn?.();
      renderer?.renderLists?.dispose();
      renderer?.dispose();
      container.innerHTML = '';
      cameraRef.current = null;
      controlsRef.current = null;
    };
  }, [labId]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0a0f1f]">
      <div
        ref={containerRef}
        className="relative h-full w-full touch-none cursor-grab active:cursor-grabbing"
      />
      {loading && (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0a0f1f]/90 text-slate-200 backdrop-blur-sm">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-400/30 border-t-sky-400" />
          <div className="text-xs font-medium tracking-wide text-sky-200">
            {lang === 'ar' ? 'جاري تحميل المختبر 3D...' : 'Chargement de la scène 3D...'}
          </div>
        </div>
      )}
    </div>
  );
}
