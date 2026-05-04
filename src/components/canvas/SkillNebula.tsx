import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useStore } from "@/store/useStore";

/**
 * GPU-instanced skill nebula — many glowing nodes with synaptic links.
 * Single draw call via InstancedMesh for performance.
 */
const NODE_COUNT = 220;
const LINK_COUNT = 90;

export const SkillNebula = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const { matrices, basePositions } = useMemo(() => {
    const matrices: THREE.Matrix4[] = [];
    const basePositions: THREE.Vector3[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      // Distribute in a flattened ellipsoidal cloud
      const r = 2.4 + Math.random() * 3.6;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 4;
      const p = new THREE.Vector3(
        Math.cos(theta) * r,
        y,
        Math.sin(theta) * r * 0.55,
      );
      basePositions.push(p);
      const m = new THREE.Matrix4().setPosition(p);
      matrices.push(m);
    }
    return { matrices, basePositions };
  }, []);

  // Pre-compute random link pairs
  const linkPairs = useMemo(() => {
    const pairs: Array<[number, number]> = [];
    for (let i = 0; i < LINK_COUNT; i++) {
      const a = Math.floor(Math.random() * NODE_COUNT);
      let b = Math.floor(Math.random() * NODE_COUNT);
      if (a === b) b = (b + 1) % NODE_COUNT;
      pairs.push([a, b]);
    }
    return pairs;
  }, []);

  const lineGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(LINK_COUNT * 6);
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  // Apply initial matrices
  useMemo(() => {
    if (!meshRef.current) return;
    matrices.forEach((m, i) => meshRef.current!.setMatrixAt(i, m));
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [matrices]);

  const tmpMat = useMemo(() => new THREE.Matrix4(), []);
  const tmpPos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const { pointer, scrollProgress } = useStore.getState();

    // Drift each node + parallax with pointer/scroll
    for (let i = 0; i < NODE_COUNT; i++) {
      const base = basePositions[i];
      const wob = Math.sin(t * 0.4 + i * 0.7) * 0.12;
      tmpPos.set(
        base.x + Math.cos(t * 0.2 + i) * 0.15,
        base.y + wob,
        base.z + Math.sin(t * 0.25 + i) * 0.15,
      );
      const s = 0.06 + (Math.sin(t * 1.4 + i) * 0.5 + 0.5) * 0.06;
      tmpMat.makeScale(s, s, s);
      tmpMat.setPosition(tmpPos);
      meshRef.current.setMatrixAt(i, tmpMat);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    meshRef.current.rotation.y = pointer.x * 0.25 + scrollProgress * 0.6;
    meshRef.current.rotation.x = pointer.y * 0.15;

    // Update link line positions
    if (linesRef.current) {
      const arr = (linesRef.current.geometry.attributes.position as THREE.BufferAttribute)
        .array as Float32Array;
      for (let i = 0; i < LINK_COUNT; i++) {
        const [a, b] = linkPairs[i];
        const pa = basePositions[a];
        const pb = basePositions[b];
        arr[i * 6] = pa.x;
        arr[i * 6 + 1] = pa.y;
        arr[i * 6 + 2] = pa.z;
        arr[i * 6 + 3] = pb.x;
        arr[i * 6 + 4] = pb.y;
        arr[i * 6 + 5] = pb.z;
      }
      (linesRef.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      linesRef.current.rotation.copy(meshRef.current.rotation);
    }
  });

  return (
    <group position={[0, 0, -1]}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, NODE_COUNT]}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color="#5b7ab8"
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>

      <lineSegments ref={linesRef} geometry={lineGeo}>
        <lineBasicMaterial
          color="#3a6a88"
          transparent
          opacity={0.08}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
};
