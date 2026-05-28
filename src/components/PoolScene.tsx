import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import * as THREE from "three";

function roundedRectShape(width: number, depth: number, radius: number) {
  const w = width / 2;
  const d = depth / 2;
  const r = Math.min(radius, w, d);
  const shape = new THREE.Shape();

  shape.moveTo(-w + r, -d);
  shape.lineTo(w - r, -d);
  shape.quadraticCurveTo(w, -d, w, -d + r);
  shape.lineTo(w, d - r);
  shape.quadraticCurveTo(w, d, w - r, d);
  shape.lineTo(-w + r, d);
  shape.quadraticCurveTo(-w, d, -w, d - r);
  shape.lineTo(-w, -d + r);
  shape.quadraticCurveTo(-w, -d, -w + r, -d);

  return shape;
}

function RoundedSurface({
  width,
  depth,
  radius,
  y,
  color,
  roughness = 0.75,
}: {
  width: number;
  depth: number;
  radius: number;
  y: number;
  color: string;
  roughness?: number;
}) {
  const geometry = useMemo(
    () => new THREE.ShapeGeometry(roundedRectShape(width, depth, radius), 72),
    [width, depth, radius],
  );

  return (
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow>
      <meshStandardMaterial color={color} roughness={roughness} metalness={0.04} />
    </mesh>
  );
}

function CopingRing() {
  const geometry = useMemo(() => {
    const outer = roundedRectShape(6.5, 3.65, 0.55);
    outer.holes.push(roundedRectShape(5.45, 2.62, 0.38));
    return new THREE.ShapeGeometry(outer, 96);
  }, []);

  return (
    <mesh geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.13, 0]} receiveShadow castShadow>
      <meshStandardMaterial color="#eef4f6" roughness={0.38} metalness={0.03} />
    </mesh>
  );
}

function WaterSurface({ isMobile }: { isMobile: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const frameRef = useRef(0);
  const geom = useMemo(
    () => new THREE.PlaneGeometry(5.18, 2.36, isMobile ? 52 : 120, isMobile ? 22 : 54),
    [isMobile],
  );
  const basePositions = useMemo(() => {
    const arr = geom.attributes.position.array as Float32Array;
    return new Float32Array(arr);
  }, [geom]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    frameRef.current += 1;
    if (isMobile && frameRef.current % 2 !== 0) return;

    const t = clock.getElapsedTime();
    const pos = geom.attributes.position.array as Float32Array;
    for (let i = 0; i < pos.length; i += 3) {
      const x = basePositions[i];
      const y = basePositions[i + 1];
      pos[i + 2] =
        Math.sin(x * 3.2 + t * 1.25) * 0.026 +
        Math.cos(y * 5.1 + t * 0.92) * 0.018 +
        Math.sin((x - y) * 6.0 + t * 1.6) * 0.01;
    }
    geom.attributes.position.needsUpdate = true;
    if (!isMobile) geom.computeVertexNormals();
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geom}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0.075, 0]}
      receiveShadow
    >
      <meshPhysicalMaterial
        color="#56dfff"
        roughness={0.025}
        metalness={0.02}
        transmission={0.62}
        thickness={1.15}
        transparent
        opacity={0.78}
        envMapIntensity={1.85}
        clearcoat={1}
        clearcoatRoughness={0.03}
        ior={1.33}
      />
    </mesh>
  );
}

function TileFloor({ isMobile }: { isMobile: boolean }) {
  const matRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    if (!matRef.current) return;
    matRef.current.emissiveIntensity = 0.22 + Math.sin(clock.getElapsedTime() * 1.1) * 0.04;
  });

  return (
    <group position={[0, -0.76, 0]}>
      <RoundedSurface width={5.15} depth={2.32} radius={0.26} y={0} color="#0b7fa0" roughness={0.5} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, 0]} receiveShadow>
        <planeGeometry args={[5.02, 2.18]} />
        <meshStandardMaterial
          ref={matRef}
          color="#0f8fb2"
          emissive="#6be7ff"
          emissiveIntensity={0.22}
          roughness={0.42}
          transparent
          opacity={0.36}
        />
      </mesh>
      {Array.from({ length: isMobile ? 6 : 10 }).map((_, i) => (
        <mesh key={`x-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[-2.25 + i * 0.5, 0.012, 0]}>
          <planeGeometry args={[0.012, 2.08]} />
          <meshBasicMaterial color="#dffbff" transparent opacity={0.22} />
        </mesh>
      ))}
      {Array.from({ length: isMobile ? 3 : 5 }).map((_, i) => (
        <mesh key={`z-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, -0.86 + i * 0.43]}>
          <planeGeometry args={[4.8, 0.012]} />
          <meshBasicMaterial color="#dffbff" transparent opacity={0.18} />
        </mesh>
      ))}
    </group>
  );
}

function PoolWalls() {
  return (
    <group>
      <mesh position={[0, -0.36, 1.29]} receiveShadow>
        <boxGeometry args={[5.22, 0.86, 0.08]} />
        <meshStandardMaterial color="#168ab0" roughness={0.28} metalness={0.08} />
      </mesh>
      <mesh position={[0, -0.36, -1.29]} receiveShadow>
        <boxGeometry args={[5.22, 0.86, 0.08]} />
        <meshStandardMaterial color="#168ab0" roughness={0.28} metalness={0.08} />
      </mesh>
      <mesh position={[-2.61, -0.36, 0]} receiveShadow>
        <boxGeometry args={[0.08, 0.86, 2.45]} />
        <meshStandardMaterial color="#168ab0" roughness={0.28} metalness={0.08} />
      </mesh>
      <mesh position={[2.61, -0.36, 0]} receiveShadow>
        <boxGeometry args={[0.08, 0.86, 2.45]} />
        <meshStandardMaterial color="#168ab0" roughness={0.28} metalness={0.08} />
      </mesh>
      {[-1, 1].map((x) =>
        [-1, 1].map((z) => (
          <mesh key={`${x}-${z}`} position={[x * 2.43, -0.36, z * 1.12]} receiveShadow>
            <cylinderGeometry args={[0.23, 0.23, 0.86, 32, 1, true]} />
            <meshStandardMaterial color="#1894b8" roughness={0.28} metalness={0.08} side={THREE.DoubleSide} />
          </mesh>
        )),
      )}
    </group>
  );
}

function Caustics({ isMobile }: { isMobile: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const patches = useMemo(
    () =>
      Array.from({ length: isMobile ? 12 : 26 }, (_, i) => ({
        x: -2.2 + ((i * 37) % 44) / 10,
        z: -0.95 + ((i * 23) % 20) / 10,
        s: 0.12 + ((i * 11) % 12) / 100,
        r: (i * 0.73) % Math.PI,
      })),
    [isMobile],
  );

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = Math.sin(t * 0.22) * 0.018;
    ref.current.position.x = Math.sin(t * 0.38) * 0.045;
  });

  return (
    <group ref={ref} position={[0, -0.42, 0]}>
      {patches.map((p, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, p.r]}
          position={[p.x, 0.02 + (i % 3) * 0.002, p.z]}
          scale={[p.s * 1.9, p.s * 0.42, 1]}
        >
          <circleGeometry args={[1, isMobile ? 16 : 28]} />
          <meshBasicMaterial color="#e9feff" transparent opacity={0.12} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

function DeckDetails({ isMobile }: { isMobile: boolean }) {
  return (
    <group position={[0, -0.08, 0]}>
      {Array.from({ length: isMobile ? 7 : 12 }).map((_, i) => (
        <mesh key={`deck-x-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[-3.3 + i * 0.6, 0.002, 0]}>
          <planeGeometry args={[0.01, 4.5]} />
          <meshBasicMaterial color="#b8c1c6" transparent opacity={0.18} />
        </mesh>
      ))}
      {Array.from({ length: isMobile ? 5 : 8 }).map((_, i) => (
        <mesh key={`deck-z-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, -2.15 + i * 0.6]}>
          <planeGeometry args={[7.5, 0.01]} />
          <meshBasicMaterial color="#b8c1c6" transparent opacity={0.14} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingLeaf({ x, z, delay = 0 }: { x: number; z: number; delay?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() + delay;
    ref.current.position.y = 0.14 + Math.sin(t * 1.4) * 0.012;
    ref.current.rotation.y = Math.sin(t * 0.6) * 0.45;
    ref.current.rotation.z = Math.cos(t * 0.8) * 0.25;
  });
  return (
    <mesh ref={ref} position={[x, 0.14, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.07, 20]} />
      <meshStandardMaterial color="#4a7d3a" roughness={0.8} side={THREE.DoubleSide} />
    </mesh>
  );
}

function FloatingPoolGroup({
  children,
  isMobile,
}: {
  children: ReactNode;
  isMobile: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.y = Math.sin(t * (isMobile ? 0.34 : 0.5)) * (isMobile ? 0.014 : 0.026);
    ref.current.rotation.z = Math.sin(t * 0.28) * (isMobile ? 0.003 : 0.006);
  });

  return <group ref={ref}>{children}</group>;
}

function PoolShell({ isMobile }: { isMobile: boolean }) {
  return (
    <group>
      <RoundedSurface width={8.0} depth={4.7} radius={0.7} y={-0.9} color="#d5d9db" roughness={0.82} />
      <DeckDetails isMobile={isMobile} />
      <PoolWalls />
      <TileFloor isMobile={isMobile} />
      <CopingRing />
      <WaterSurface isMobile={isMobile} />
      <Caustics isMobile={isMobile} />
      <FloatingLeaf x={-1.55} z={0.58} />
      <FloatingLeaf x={1.35} z={-0.42} delay={1.8} />
    </group>
  );
}

function PoolModel() {
  const width = useThree((state) => state.size.width);
  const isMobile = width < 700;

  return (
    <FloatingPoolGroup isMobile={isMobile}>
      <group
        rotation={[0, -0.34, 0]}
        scale={isMobile ? 0.34 : 0.58}
        position={[0, isMobile ? 0.18 : -0.02, isMobile ? -0.02 : 0]}
      >
        <PoolShell isMobile={isMobile} />
      </group>
    </FloatingPoolGroup>
  );
}

export function PoolScene() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 700px)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(max-width: 700px)");
    const onChange = () => setIsMobile(query.matches);
    onChange();
    if (query.addEventListener) query.addEventListener("change", onChange);
    else query.addListener(onChange);
    return () => {
      if (query.removeEventListener) query.removeEventListener("change", onChange);
      else query.removeListener(onChange);
    };
  }, []);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.15] : [1, 2]}
      camera={{ position: [0.18, 2.55, 6.15], fov: 34 }}
      gl={{ alpha: true, antialias: !isMobile, powerPreference: "high-performance" }}
      shadows={!isMobile}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.42} />
      <directionalLight
        position={[5.5, 7.5, 3.5]}
        intensity={1.45}
        color="#fff5dc"
        castShadow={!isMobile}
        shadow-mapSize={isMobile ? [256, 256] : [1024, 1024]}
      />
      <directionalLight position={[-4, 3, -2]} intensity={0.52} color="#5be8ff" />
      <pointLight position={[0, 1.45, 1.8]} intensity={0.68} color="#c9f9ff" />

      <PoolModel />

    </Canvas>
  );
}
