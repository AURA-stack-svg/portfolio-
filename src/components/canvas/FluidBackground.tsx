import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useStore } from "@/store/useStore";

/**
 * Fullscreen GLSL shader plane — animated "data fluid" mesh gradient
 * that reacts to cursor position and scroll progress.
 */
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2  uPointer;   // -1..1
  uniform float uScroll;    // 0..1
  uniform vec2  uResolution;

  // Simplex-ish noise (cheap)
  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec2 mod289(vec2 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187,0.366025403784439,
                       -0.577350269189626,0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x>x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
            + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m; m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    vec2 p  = uv * 2.0 - 1.0;
    p.x *= uResolution.x / uResolution.y;

    // Pointer-driven warp
    vec2 ptr = uPointer * 1.2;
    float dist = length(p - ptr);

    float t = uTime * 0.12;

    // Layered noise for "fluid"
    float n1 = snoise(p * 1.2 + vec2(t, -t * 0.6));
    float n2 = snoise(p * 2.4 - vec2(t * 0.8, t));
    float n3 = snoise(p * 0.6 + vec2(-t * 0.4, t * 0.3) + uPointer * 0.4);

    float field = (n1 * 0.55 + n2 * 0.30 + n3 * 0.55);
    field += smoothstep(0.9, 0.0, dist) * 0.35; // pointer halo
    field += uScroll * 0.15;

    // Palette — restrained, dark
    vec3 deepBlue   = vec3(0.020, 0.025, 0.060);
    vec3 midBlue    = vec3(0.090, 0.110, 0.220);
    vec3 accent     = vec3(0.180, 0.260, 0.420);
    vec3 cyan       = vec3(0.140, 0.300, 0.380);

    vec3 col = deepBlue;
    col = mix(col, midBlue,  smoothstep(-0.2, 0.6, field) * 0.85);
    col = mix(col, accent,   smoothstep(0.3, 0.95, field) * 0.55);
    col = mix(col, cyan,     smoothstep(-0.6, -0.1, field) * 0.30);

    // Vignette
    float vig = smoothstep(1.6, 0.2, length(p));
    col *= 0.45 + 0.55 * vig;

    // Subtle grain
    float grain = (fract(sin(dot(uv * uResolution, vec2(12.9898,78.233))) * 43758.5453) - 0.5) * 0.020;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const FluidBackground = () => {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
    }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  useFrame((state) => {
    if (!matRef.current) return;
    const { pointer, scrollProgress } = useStore.getState();
    const u = matRef.current.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    // smooth lerp pointer
    u.uPointer.value.x += (pointer.x - u.uPointer.value.x) * 0.06;
    u.uPointer.value.y += (pointer.y - u.uPointer.value.y) * 0.06;
    u.uScroll.value += (scrollProgress - u.uScroll.value) * 0.08;
    u.uResolution.value.set(state.size.width, state.size.height);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
};
