import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";

function Lights() {
  const group = useRef();

  const lights = useMemo(() => {
    return Array.from({ length: 14 }, () => ({
      position: [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6,
      ],
      scale: 0.6 + Math.random() * 1.2,
      speed: 0.3 + Math.random() * 0.5,
      color: new THREE.Color(0.9, 0.2 + Math.random() * 0.2, 0.3),
    }));
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    group.current.children.forEach((mesh, i) => {
      mesh.position.x += Math.sin(t * lights[i].speed) * 0.002;
      mesh.position.y += Math.cos(t * lights[i].speed) * 0.002;
    });
  });

  return (
    <group ref={group}>
      {lights.map((l, i) => (
        <Sphere
          key={i}
          args={[1, 32, 32]}
          scale={l.scale}
          position={l.position}>
          <meshStandardMaterial
            color={l.color}
            emissive={l.color}
            emissiveIntensity={0.6}
            transparent
            opacity={0.5}
          />
        </Sphere>
      ))}
    </group>
  );
}

export default function FabricLightBackground() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.2} />
      <Lights />
    </Canvas>
  );
}
