import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import { EffectComposer, Bloom, Noise, Vignette, SMAA } from "@react-three/postprocessing";
import { PerspectiveCamera } from "@react-three/drei";
import { useStore } from "@/store/useStore";
import { gsap } from "gsap";

// ─────────────────────────────────────────────────────────────────────────────
//  Nebula — pure Three.js PointsMaterial, 150k particles
//  Shape: dense torus ring + scattered outer cloud
// ─────────────────────────────────────────────────────────────────────────────
const Nebula = () => {
  const meshRef  = useRef<THREE.Points>(null);
  const matRef   = useRef<THREE.PointsMaterial>(null);
  const { viewMode, isWarping, pointer } = useStore();

  const COUNT   = 150000;
  const MAJOR_R = 32;
  const MINOR_R = 14;

  // Build geometry + color buffer once
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);

    // Color palette matching BlueYard exactly
    const palette = [
      new THREE.Color("#00bbff"), // electric blue
      new THREE.Color("#00eeff"), // cyan
      new THREE.Color("#0066ff"), // deep blue
      new THREE.Color("#cc00ff"), // magenta
      new THREE.Color("#ff22cc"), // hot pink
      new THREE.Color("#8800ff"), // purple
    ];

    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.random() * Math.PI * 2;
      const rr    = Math.pow(Math.random(), 0.45) * MINOR_R;

      const isScatter = Math.random() < 0.2;
      if (isScatter) {
        // The outer sparkle cloud you see in the reference
        const sR = MAJOR_R * (0.15 + Math.random() * 1.8);
        const sA = Math.random() * Math.PI * 2;
        const sE = Math.random() * Math.PI * 2;
        pos[i * 3]     = sR * Math.cos(sA) * (0.7 + Math.random() * 0.6);
        pos[i * 3 + 1] = (Math.random() - 0.5) * 35;
        pos[i * 3 + 2] = sR * Math.sin(sE) * (0.7 + Math.random() * 0.6);
      } else {
        // Dense torus core
        pos[i * 3]     = (MAJOR_R + rr * Math.cos(phi)) * Math.cos(theta);
        pos[i * 3 + 1] = rr * Math.sin(phi) * 0.5; // slightly flattened
        pos[i * 3 + 2] = (MAJOR_R + rr * Math.cos(phi)) * Math.sin(theta);
      }

      // 65% blue/cyan, 35% magenta/pink
      const c = palette[Math.random() < 0.65
        ? Math.floor(Math.random() * 3)        // blues
        : 3 + Math.floor(Math.random() * 3)];  // magentas
      col[i * 3]     = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, []);

  // Animate opacity in on orbit/detail
  useEffect(() => {
    if (!matRef.current) return;
    if (viewMode === "orbit" || viewMode === "detail") {
      gsap.to(matRef.current, { opacity: 0.65, duration: 3, ease: "power2.out" });
    } else {
      if (matRef.current) matRef.current.opacity = 0;
    }
  }, [viewMode]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();

    // Continuous Y rotation — the primary "swirl"
    meshRef.current.rotation.y = t * 0.045;

    // Base tilt so ring perspective is always visible + mouse interactivity
    const targetX = 0.28 + pointer.y * 0.18;
    const targetZ = -pointer.x * 0.1;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetX, 0.03);
    meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, targetZ, 0.03);

    // Slight camera drift during warp
    if (isWarping && matRef.current) {
      matRef.current.size = THREE.MathUtils.lerp(matRef.current.size, 1.2, 0.08);
    } else if (matRef.current) {
      matRef.current.size = THREE.MathUtils.lerp(matRef.current.size, 0.45, 0.04);
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color"    count={COUNT} array={colors}    itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        vertexColors
        size={0.35}
        sizeAttenuation
        transparent
        opacity={0}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  Camera rig
// ─────────────────────────────────────────────────────────────────────────────
const CameraRig = () => {
  const { viewMode, isWarping, scrollProgress } = useStore();
  const { camera } = useThree();
  const lookAt = useRef(new THREE.Vector3(0, 0, 0));

  // Bio view: camera offset so nebula sits in right 60% of screen
  const BIO_POS  = useMemo(() => new THREE.Vector3(20, 6, 105), []);
  const ORB_POS  = useMemo(() => new THREE.Vector3(4, 38, 100), []);
  const BIO_LOOK = useMemo(() => new THREE.Vector3(8, -2, 0), []);
  const ORB_LOOK = useMemo(() => new THREE.Vector3(0, -4, 0), []);

  useEffect(() => {
    if (viewMode === "intro") {
      gsap.to(camera.position, { x: 0, y: 0, z: 140, duration: 1.2, ease: "power2.out" });
      gsap.to(lookAt.current,  { x: 0, y: 0, z: 0,   duration: 1.2 });
    } else if (viewMode === "detail") {
      const dur = isWarping ? 1.5 : 2.5;
      gsap.to(camera.position, { x: 4, y: 10, z: 65, duration: dur, ease: "power3.inOut" });
      gsap.to(lookAt.current,  { x: 0, y: 0,  z: 0,  duration: dur });
    }
  }, [viewMode, isWarping, camera]);

  useFrame(() => {
    if (viewMode === "orbit") {
      const tp = new THREE.Vector3().lerpVectors(BIO_POS, ORB_POS, scrollProgress);
      const tl = new THREE.Vector3().lerpVectors(BIO_LOOK, ORB_LOOK, scrollProgress);
      camera.position.lerp(tp, 0.05);
      lookAt.current.lerp(tl, 0.05);
    }
    camera.lookAt(lookAt.current);
    const cam = camera as THREE.PerspectiveCamera;
    const fov = isWarping ? 100 : viewMode === "orbit" ? 65 - scrollProgress * 10 : 55;
    cam.fov = THREE.MathUtils.lerp(cam.fov, fov, 0.05);
    cam.updateProjectionMatrix();
  });

  return null;
};

// ─────────────────────────────────────────────────────────────────────────────
//  Scene root
// ─────────────────────────────────────────────────────────────────────────────
export const Scene = () => (
  <div className="fixed inset-0 z-0 bg-black">
    <Canvas dpr={[1, 2]} gl={{ antialias: true }}>
      <PerspectiveCamera makeDefault position={[0, 0, 140]} fov={65} />
      <CameraRig />
      <Suspense fallback={null}>
        <Nebula />
        <EffectComposer>
          {/* Subtle bloom — individual particles should glow, NOT blow out */}
          <Bloom luminanceThreshold={0.25} mipmapBlur intensity={1.2} radius={0.7} />
          <Noise opacity={0.03} />
          <Vignette darkness={0.8} offset={0.2} />
          <SMAA />
        </EffectComposer>
      </Suspense>
    </Canvas>
  </div>
);
