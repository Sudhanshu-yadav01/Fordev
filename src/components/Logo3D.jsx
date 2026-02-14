import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

function FLogo() {
  const meshRef = useRef();

  const geometry = useMemo(() => {
    const shape = new THREE.Shape();

    // Rounded F
    shape.moveTo(0, 0);
    shape.lineTo(0, 4);
    shape.quadraticCurveTo(0, 4.8, 0.8, 4.8);
    shape.lineTo(3.5, 4.8);
    shape.quadraticCurveTo(4.3, 4.8, 4.3, 4);
    shape.quadraticCurveTo(4.3, 3.2, 3.5, 3.2);
    shape.lineTo(1.3, 3.2);
    shape.lineTo(1.3, 2.4);
    shape.lineTo(2.7, 2.4);
    shape.quadraticCurveTo(3.5, 2.4, 3.5, 1.8);
    shape.quadraticCurveTo(3.5, 1.2, 2.7, 1.2);
    shape.lineTo(1.3, 1.2);
    shape.lineTo(1.3, 0);
    shape.quadraticCurveTo(1.3, -0.8, 0.8, -0.8);
    shape.quadraticCurveTo(0, -0.8, 0, 0);

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.6,
      bevelEnabled: true,
      bevelThickness: 0.2,
      bevelSize: 0.2,
      bevelSegments: 6,
    });
  }, []);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      // Smooth left-right circular rotation
      meshRef.current.rotation.y = Math.sin(clock.getElapsedTime()) * 0.4;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} scale={0.5 } position={[0, -1, 0]}>
      <meshPhysicalMaterial
  color="#5b21b6"
  metalness={1}
  roughness={0.05}
  clearcoat={1}
  clearcoatRoughness={0}
  envMapIntensity={4}
  emissive="#a855f7"
  emissiveIntensity={0.35}
/>
    </mesh>
  );
}

export default function Logo3D() {
  return (
    <div className="h-12 w-12">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: "transparent" }}
      >
        {/* Strong even lighting */}
        <ambientLight intensity={2} />
        <directionalLight position={[5, 5, 5]} intensity={3} />
        <directionalLight position={[-5, 5, 5]} intensity={2} />
        <directionalLight position={[0, -5, 5]} intensity={2} />

        <Environment preset="city" />

        <FLogo />
      </Canvas>
    </div>
  );
}