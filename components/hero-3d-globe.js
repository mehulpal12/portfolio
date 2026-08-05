"use client";

import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Ring } from "@react-three/drei";
import * as THREE from "three";

function RotatingWireframeGlobe({ mousePosition }) {
  const globeGroupRef = useRef();
  const innerMeshRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  useFrame((state, delta) => {
    if (globeGroupRef.current) {
      // Smooth subtle rotation
      globeGroupRef.current.rotation.y += delta * 0.2;
      
      // Mouse position parallax tilt
      globeGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        globeGroupRef.current.rotation.x,
        mousePosition.y * 0.4,
        0.05
      );
      globeGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        globeGroupRef.current.rotation.z,
        mousePosition.x * 0.4,
        0.05
      );
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.3;
      ring1Ref.current.rotation.y += delta * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.25;
      ring2Ref.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group ref={globeGroupRef}>
      {/* Outer Wireframe Sphere */}
      <Sphere args={[2.2, 36, 36]}>
        <meshBasicMaterial
          wireframe
          color="#FF6B6B"
          transparent
          opacity={0.35}
        />
      </Sphere>

      {/* Inner Glowing Grid Core Sphere */}
      <Sphere ref={innerMeshRef} args={[1.7, 24, 24]}>
        <meshBasicMaterial
          wireframe
          color="#8B5CF6"
          transparent
          opacity={0.25}
        />
      </Sphere>

      {/* Orbiting Orbital Ring 1 */}
      <group ref={ring1Ref}>
        <Ring args={[2.7, 2.72, 64]} rotation={[Math.PI / 3, 0, 0]}>
          <meshBasicMaterial color="#FF6B6B" side={THREE.DoubleSide} transparent opacity={0.6} />
        </Ring>
      </group>

      {/* Orbiting Orbital Ring 2 */}
      <group ref={ring2Ref}>
        <Ring args={[3.1, 3.12, 64]} rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
          <meshBasicMaterial color="#8B5CF6" side={THREE.DoubleSide} transparent opacity={0.5} />
        </Ring>
      </group>
    </group>
  );
}

export default function Hero3DGlobe() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      setMousePosition({
        x: (e.clientX / innerWidth) * 2 - 1,
        y: -(e.clientY / innerHeight) * 2 + 1,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-48 h-48 rounded-full border border-zinc-800 animate-pulse bg-zinc-900/40" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-[450px] sm:h-[550px] lg:h-[650px] flex items-center justify-center">
      {/* Glow aura background behind Three.js canvas */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 bg-[#FF6B6B]/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 bg-[#8B5CF6]/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Three.js R3F Canvas */}
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 50 }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#FF6B6B" />
        <RotatingWireframeGlobe mousePosition={mousePosition} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
}
