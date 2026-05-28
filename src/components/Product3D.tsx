import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

export type ProductKind =
  | "cloro"
  | "sulfato"
  | "bicarbonato"
  | "aspirador"
  | "raquete"
  | "escova";

function Bottle({ color, label }: { color: string; label: string }) {
  return (
    <group>
      {/* Body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 1.6, 32]} />
        <meshPhysicalMaterial color={color} roughness={0.25} metalness={0.1} clearcoat={0.6} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.2, 0.3, 0.25, 24]} />
        <meshStandardMaterial color="#e6e9ee" roughness={0.5} />
      </mesh>
      {/* Cap */}
      <mesh position={[0, 1.18, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.2, 24]} />
        <meshStandardMaterial color="#1a2330" roughness={0.6} />
      </mesh>
      {/* Label */}
      <mesh position={[0, 0, 0.551]}>
        <planeGeometry args={[0.9, 0.7]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0, 0.552]}>
        <planeGeometry args={[0.78, 0.18]} />
        <meshBasicMaterial color={color} />
      </mesh>
      {/* Pseudo text marker */}
      <mesh position={[0, -0.18, 0.552]}>
        <planeGeometry args={[0.5, 0.06]} />
        <meshBasicMaterial color="#94a3b8" />
      </mesh>
      <mesh position={[0, -0.28, 0.552]}>
        <planeGeometry args={[0.4, 0.04]} />
        <meshBasicMaterial color="#cbd5e1" />
      </mesh>
      {/* hidden semantic */}
      <group visible={false} name={label} />
    </group>
  );
}

function Bag({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[1.3, 1.7, 0.5]} />
        <meshPhysicalMaterial color={color} roughness={0.7} sheen={0.4} />
      </mesh>
      <mesh position={[0, 0.86, 0]} rotation={[0, 0, 0.05]}>
        <boxGeometry args={[1.3, 0.05, 0.5]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      <mesh position={[0, 0, 0.26]}>
        <planeGeometry args={[0.95, 0.55]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0, 0.27]}>
        <planeGeometry args={[0.8, 0.15]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

function Vacuum() {
  return (
    <group>
      {/* Head */}
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[1.4, 0.25, 0.7]} />
        <meshStandardMaterial color="#0ea5e9" roughness={0.5} />
      </mesh>
      <mesh position={[0, -0.78, 0]}>
        <boxGeometry args={[1.3, 0.08, 0.6]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      {/* Connector */}
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.4, 16]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      {/* Hose (curved tube approximated by tilted cylinder) */}
      <mesh position={[0.3, 0.4, 0]} rotation={[0, 0, -0.4]}>
        <cylinderGeometry args={[0.08, 0.08, 1.6, 16]} />
        <meshStandardMaterial color="#475569" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Skimmer({ mesh }: { mesh?: boolean }) {
  return (
    <group rotation={[0, 0, 0.3]}>
      {/* Handle */}
      <mesh position={[-0.8, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, 1.8, 16]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Frame */}
      <mesh position={[0.55, 0, 0]}>
        <torusGeometry args={[0.45, 0.04, 12, 32]} />
        <meshStandardMaterial color="#0ea5e9" />
      </mesh>
      {/* Net */}
      <mesh position={[0.55, 0, 0]}>
        <circleGeometry args={[0.42, 32]} />
        <meshBasicMaterial
          color={mesh ? "#22d3ee" : "#7dd3fc"}
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
          wireframe
        />
      </mesh>
    </group>
  );
}

function Brush() {
  return (
    <group rotation={[0, 0, 0.2]}>
      <mesh position={[-0.7, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, 1.6, 16]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.5} />
      </mesh>
      <mesh position={[0.45, 0, 0]}>
        <boxGeometry args={[0.9, 0.15, 0.25]} />
        <meshStandardMaterial color="#0284c7" />
      </mesh>
      {/* Bristles */}
      {Array.from({ length: 14 }).map((_, i) => (
        <mesh key={i} position={[0.05 + i * 0.06, -0.18, 0]}>
          <boxGeometry args={[0.02, 0.18, 0.22]} />
          <meshStandardMaterial color="#f1f5f9" />
        </mesh>
      ))}
    </group>
  );
}

function Model({ kind, spin }: { kind: ProductKind; spin: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = spin + clock.getElapsedTime() * 0.4;
  });

  return (
    <group ref={ref}>
      {kind === "cloro" && <Bottle color="#0ea5e9" label="cloro" />}
      {kind === "sulfato" && <Bottle color="#64748b" label="sulfato" />}
      {kind === "bicarbonato" && <Bag color="#f1f5f9" />}
      {kind === "aspirador" && <Vacuum />}
      {kind === "raquete" && <Skimmer />}
      {kind === "escova" && <Brush />}
    </group>
  );
}

export function Product3D({ kind, spin = 0 }: { kind: ProductKind; spin?: number }) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.28, 4.75], fov: 32 }}
      gl={{ alpha: true, antialias: true, premultipliedAlpha: false }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(0x000000, 0);
        gl.domElement.style.background = "transparent";
        scene.background = null;
      }}
      style={{ background: "transparent" }}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} />
      <directionalLight position={[-3, 2, -2]} intensity={0.5} color="#22d3ee" />
      <Float speed={1.25} rotationIntensity={0.12} floatIntensity={0.22}>
        <group scale={0.62}>
          <Model kind={kind} spin={spin} />
        </group>
      </Float>
      <Environment preset="city" />
    </Canvas>
  );
}
