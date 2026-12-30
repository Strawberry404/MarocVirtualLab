import * as THREE from 'three';

/**
 * Photorealistic GLSL Shaders & Procedural PBR Textures for Maroc VirtualLab 3D.
 * Provides real animated water surfaces (ripples, Fresnel reflection, specular glints),
 * underwater light caustics, volumetric laser/plasma beams, billowing steam, and
 * realistic laboratory bench textures (wood grain, brushed metal, slate).
 */

export interface WaterWaveUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uTime: THREE.IUniform<number>;
  uAmplitude: THREE.IUniform<number>;
  uWavelength: THREE.IUniform<number>;
  uFrequency: THREE.IUniform<number>;
  uMode: THREE.IUniform<number>; // 0 = circular ripple from uSource, 1 = plane wave along +X, 2 = gentle liquid slosh
  uSource: THREE.IUniform<THREE.Vector2>;
  uDeepColor: THREE.IUniform<THREE.Color>;
  uShallowColor: THREE.IUniform<THREE.Color>;
  uOpacity: THREE.IUniform<number>;
}

/**
 * Creates a custom GLSL water surface material with animated 3D waves,
 * analytically perturbed normals, Fresnel sky/studio reflections, specular highlights,
 * and subtle foam crests.
 */
export function createWaterWaveShaderMaterial(options?: {
  deepColor?: number;
  shallowColor?: number;
  opacity?: number;
  mode?: number;
  source?: [number, number];
}): THREE.ShaderMaterial {
  const uniforms: WaterWaveUniforms = {
    uTime: { value: 0 },
    uAmplitude: { value: 0.06 },
    uWavelength: { value: 1.4 },
    uFrequency: { value: 2.0 },
    uMode: { value: options?.mode ?? 0 },
    uSource: { value: new THREE.Vector2(options?.source?.[0] ?? 0, options?.source?.[1] ?? 0) },
    uDeepColor: { value: new THREE.Color(options?.deepColor ?? 0x0369a1) },
    uShallowColor: { value: new THREE.Color(options?.shallowColor ?? 0x38bdf8) },
    uOpacity: { value: options?.opacity ?? 0.72 },
  };

  return new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: true,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uAmplitude;
      uniform float uWavelength;
      uniform float uFrequency;
      uniform float uMode;
      uniform vec2 uSource;

      varying vec3 vWorldPos;
      varying vec3 vNormalDir;
      varying float vElevation;
      varying vec2 vUv;

      float waveHeight(vec2 p) {
        float k = 6.2831853 / max(0.25, uWavelength);
        float w = 6.2831853 * uFrequency;
        if (uMode < 0.5) {
          // Circular ripple from source with smooth radial attenuation + gentle capillary harmonic
          float r = length(p - uSource);
          float atten = 1.0 / (1.0 + 0.28 * r + 0.025 * r * r);
          float primary = sin(k * r - w * uTime) * uAmplitude * atten;
          float capillary = sin(k * 1.85 * r - w * 1.3 * uTime + 0.8) * (uAmplitude * 0.09) * atten;
          return primary + capillary;
        } else if (uMode < 1.5) {
          // Plane wave propagating along +X with soft cross-tank harmonic
          float primary = sin(k * p.x - w * uTime) * uAmplitude;
          float secondary = sin(k * 1.55 * p.x + 1.15 * p.y - w * 1.15 * uTime) * (uAmplitude * 0.08);
          return primary + secondary;
        } else {
          // Gentle sloshing / simmering beaker liquid surface
          float h1 = sin(p.x * 3.4 + uTime * 2.1) * cos(p.y * 3.1 - uTime * 1.7);
          float h2 = sin((p.x - p.y) * 5.2 - uTime * 3.0) * 0.28;
          return (h1 + h2) * uAmplitude;
        }
      }

      void main() {
        vUv = uv;
        vec3 pos = position;
        // PlaneGeometry / CircleGeometry lies in XY before rotation; sample local XY
        float h = waveHeight(pos.xy);
        pos.z += h;
        vElevation = h;

        // Finite-difference analytical normal for smooth Fresnel & studio specular glints
        float eps = 0.04;
        float hx = waveHeight(pos.xy + vec2(eps, 0.0));
        float hy = waveHeight(pos.xy + vec2(0.0, eps));
        vec3 localNormal = normalize(vec3(-(hx - h) / eps, -(hy - h) / eps, 1.0));

        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPos.xyz;
        vNormalDir = normalize(mat3(modelMatrix) * localNormal);

        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform float uOpacity;
      uniform float uAmplitude;

      varying vec3 vWorldPos;
      varying vec3 vNormalDir;
      varying float vElevation;
      varying vec2 vUv;

      void main() {
        vec3 N = normalize(vNormalDir);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L1 = normalize(vec3(5.0, 9.0, 6.0));
        vec3 L2 = normalize(vec3(-6.0, 6.0, -4.0));

        // Smooth Fresnel sky/studio reflection: grazing angles reflect bright studio light,
        // steep angles remain crystal-clear so underwater caustics shine through
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);

        // Subtle translucent aqua-blue depth tint from troughs to crests
        float crest = smoothstep(-1.0, 1.0, vElevation / max(0.025, uAmplitude));
        vec3 waterCol = mix(uDeepColor, uShallowColor, 0.28 + 0.58 * crest);

        // Crisp twin studio specular highlights
        vec3 H1 = normalize(L1 + V);
        vec3 H2 = normalize(L2 + V);
        float spec1 = pow(max(dot(N, H1), 0.0), 128.0) * 1.15;
        float spec2 = pow(max(dot(N, H2), 0.0), 56.0) * 0.42;

        // Sky/studio reflection tint + soft sunlit crest luminance
        vec3 skyReflect = vec3(0.84, 0.95, 1.0);
        vec3 finalCol = mix(waterCol, skyReflect, fresnel * 0.58);
        finalCol += vec3(1.0, 0.99, 0.97) * (spec1 + spec2);
        float crestGlint = smoothstep(0.65, 1.0, crest) * clamp(uAmplitude * 1.8, 0.0, 0.16);
        finalCol = mix(finalCol, vec3(0.92, 0.98, 1.0), crestGlint);

        // Realistic gentle opacity (0.58-0.84) preserving underwater caustics in troughs
        // while allowing smooth fade-out when uOpacity approaches 0
        float targetAlpha = clamp(uOpacity * (0.82 + 0.18 * crest) + fresnel * 0.16 + spec1 * 0.12, 0.58, 0.84);
        float alpha = min(targetAlpha, uOpacity * 1.45);
        gl_FragColor = vec4(finalCol, alpha);
      }
    `,
  });
}

/**
 * Animated underwater light caustics projected onto the bottom of a water tank or aquarium.
 */
export function createCausticFloorShaderMaterial(baseHex = 0x0c2438): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uBaseColor: { value: new THREE.Color(baseHex) },
      uCausticColor: { value: new THREE.Color(0x7dd3fc) },
      uIntensity: { value: 0.48 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uBaseColor;
      uniform vec3 uCausticColor;
      uniform float uIntensity;
      varying vec2 vUv;

      float causticPattern(vec2 uv, float t) {
        vec2 p = uv * 7.5;
        float c1 = sin(p.x * 1.4 + t * 1.6 + sin(p.y * 1.7 - t * 1.1));
        float c2 = cos(p.y * 1.6 - t * 1.3 + cos(p.x * 1.5 + t * 1.4));
        float ridge = 1.0 - abs(c1 + c2) * 0.5;
        return pow(clamp(ridge, 0.0, 1.0), 4.0);
      }

      void main() {
        float cA = causticPattern(vUv, uTime);
        float cB = causticPattern(vUv * 1.35 + vec2(0.27, 0.61), -uTime * 0.85);
        float caustics = clamp((cA + cB * 0.7) * uIntensity, 0.0, 1.0);
        vec3 col = mix(uBaseColor, uCausticColor, caustics);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/**
 * Volumetric glowing laser / electron / plasma beam shader with bright white core and soft outer halo.
 */
export function createGlowingBeamMaterial(colorHex = 0xef4444, opacity = 0.92): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uTime: { value: 0 },
      uOpacity: { value: opacity },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uOpacity;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec2 vUv;
      void main() {
        float core = pow(max(0.0001, abs(dot(normalize(vNormal), normalize(vViewDir)))), 1.6);
        float shimmer = 0.92 + 0.08 * sin(vUv.y * 28.0 - uTime * 9.0);
        vec3 col = mix(uColor, vec3(1.0, 0.98, 0.96), pow(core, 2.4) * 0.85) * shimmer;
        float alpha = clamp(core * uOpacity, 0.0, 1.0);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * Realistic PBR liquid material with high clearcoat, water IOR (1.333), and subtle translucency.
 */
export function createRealisticWaterMaterial(
  colorHex = 0x38bdf8,
  opacity = 0.78
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: colorHex,
    transparent: true,
    opacity,
    roughness: 0.04,
    metalness: 0.02,
    ior: 1.333,
    transmission: 0.42,
    thickness: 0.6,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 0.9,
    attenuationColor: new THREE.Color(colorHex),
    attenuationDistance: 1.4,
  });
}

/**
 * Procedural warm laboratory wood-bench texture (CanvasTexture).
 * Caller should dispose via disposeScene() or texture.dispose().
 */
export function createLabWoodTexture(baseColor = '#3b2c20', grainColor = '#281d14'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 95; i++) {
    const y = (i / 95) * 512;
    ctx.strokeStyle = grainColor;
    ctx.globalAlpha = 0.14 + (i % 5) * 0.035;
    ctx.lineWidth = 1.2 + (i % 3) * 0.9;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      const wave = Math.sin(x * 0.015 + i * 0.7) * 4.5 + Math.cos(x * 0.04 - i) * 1.8;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Procedural brushed-aluminum / steel metallic texture for rails, stands, and instruments.
 */
export function createBrushedMetalTexture(base = '#94a3b8'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 2) {
    const shade = 200 + Math.floor(Math.sin(y * 1.9) * 28 + Math.cos(y * 5.3) * 15);
    ctx.fillStyle = `rgba(${shade}, ${shade + 5}, ${shade + 12}, 0.16)`;
    ctx.fillRect(0, y, 256, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Soft radial ambient-occlusion contact shadow disc to ground apparatus cleanly on lab benches.
 */
export function createSoftContactShadow(radius = 0.85, opacity = 0.42): THREE.Mesh {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  grad.addColorStop(0, `rgba(2, 6, 23, ${opacity})`);
  grad.addColorStop(0.55, `rgba(2, 6, 23, ${opacity * 0.42})`);
  grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 2, radius * 2),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })
  );
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}
