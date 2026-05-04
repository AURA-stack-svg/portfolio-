import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

interface Props {
  morph: string; // "garment" | "face" | "terrain" | "lattice"
}

const COUNT = 1800;

/**
 * Particle cloud that morphs between target shapes when the `morph` key changes.
 * No actual GPU readback — pure CPU lerp for clarity & robustness.
 */
function targetForMorph(morph: string, i: number, total: number): THREE.Vector3 {
  const t = i / total;
  switch (morph) {
    case "garment": {
      // Draped cloth-ish surface: parametric grid with sine drape
      const cols = Math.ceil(Math.sqrt(total));
      const rows = Math.ceil(total / cols);
      const cx = i % cols;
      const cy = Math.floor(i / cols);
      const u = (cx / (cols - 1)) - 0.5;
      const v = (cy / (rows - 1)) - 0.5;
      const drape = Math.cos(u * Math.PI) * 0.4 + Math.sin(v * Math.PI * 1.5) * 0.15;
      return new THREE.Vector3(u * 2.6, -v * 2.6 + 0.2, drape);
    }
    case "face": {
      // Spherical headlike + clustered points for "features"
      const phi = Math.acos(2 * t - 1);
      const theta = i * 2.39996; // golden angle
      const r = 1.4;
      const p = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 1.1,
        r * Math.sin(phi) * Math.sin(theta) * 0.85,
      );
      // Eye sockets / mouth: indent some points
      const dEye = Math.min(
        new THREE.Vector3(-0.45, 0.25, 1).distanceTo(p),
        new THREE.Vector3(0.45, 0.25, 1).distanceTo(p),
      );
      if (dEye < 0.25) p.z -= 0.18;
      const dMouth = new THREE.Vector3(0, -0.55, 1).distanceTo(p);
      if (dMouth < 0.35 && p.z > 0.5) p.z -= 0.12;
      return p;
    }
    case "terrain": {
      // Procedural valley with a winding river
      const cols = Math.ceil(Math.sqrt(total));
      const rows = Math.ceil(total / cols);
      const cx = i % cols;
      const cy = Math.floor(i / cols);
      const u = (cx / (cols - 1)) - 0.5;
      const v = (cy / (rows - 1)) - 0.5;
      const x = u * 3.4;
      const z = v * 3.4;
      // Two-layer noise-ish height
      let y =
        Math.sin(x * 1.2) * 0.3 +
        Math.cos(z * 1.4) * 0.25 +
        Math.sin((x + z) * 2.2) * 0.1;
      // River along z-axis
      const riverDist = Math.abs(x - Math.sin(z * 0.9) * 0.6);
      if (riverDist < 0.25) y = -0.45 + riverDist * 0.4;
      return new THREE.Vector3(x, y, z * 0.55);
    }
    case "lattice":
    default: {
      // Cubic lattice
      const n = Math.ceil(Math.cbrt(total));
      const ix = i % n;
      const iy = Math.floor((i / n) % n);
      const iz = Math.floor(i / (n * n));
      const s = 2.4 / (n - 1);
      return new THREE.Vector3(
        (ix - n / 2) * s,
        (iy - n / 2) * s + 0.2,
        (iz - n / 2) * s * 0.6,
      );
    }
  }
}

const MorphCloud = ({ morph }: { morph: string }) => {
  const pointsRef = useRef<THREE.Points>(null);

  // Two buffers: current + target. Lerp current toward target each frame.
  const { positionsAttr, currentRef, targetRef } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const target = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      const v = targetForMorph("lattice", i, COUNT);
      positions[i * 3] = v.x;
      positions[i * 3 + 1] = v.y;
      positions[i * 3 + 2] = v.z;
      target[i * 3] = v.x;
      target[i * 3 + 1] = v.y;
      target[i * 3 + 2] = v.z;
    }
    const positionsAttr = new THREE.BufferAttribute(positions, 3);
    return {
      positionsAttr,
      currentRef: { current: positions },
      targetRef: { current: target },
    };
  }, []);

  // When morph changes, recompute target buffer
  useMemo(() => {
    const t = targetRef.current;
    for (let i = 0; i < COUNT; i++) {
      const v = targetForMorph(morph, i, COUNT);
      t[i * 3] = v.x;
      t[i * 3 + 1] = v.y;
      t[i * 3 + 2] = v.z;
    }
  }, [morph, targetRef]);

  useFrame((state) => {
    const cur = currentRef.current;
    const tgt = targetRef.current;
    const k = 0.08;
    for (let i = 0; i < cur.length; i++) {
      cur[i] += (tgt[i] - cur[i]) * k;
    }
    positionsAttr.needsUpdate = true;

    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <primitive attach="attributes-position" object={positionsAttr} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        sizeAttenuation
        color="#9ee6ff"
        transparent
        opacity={0.95}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export const ProjectMorph = ({ morph }: Props) => {
  return (
    <div className="w-full h-full min-h-[320px] rounded-xl overflow-hidden">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.4, 4.2], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#070713"]} />
        <ambientLight intensity={0.6} />
        <pointLight position={[3, 3, 3]} intensity={1.2} color="#635BFF" />
        <pointLight position={[-3, -2, 2]} intensity={0.8} color="#00E5E5" />
        <MorphCloud morph={morph} />
      </Canvas>
    </div>
  );
};
