import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Sphere made of particles
function ParticleSphere() {
  const points = useRef();

  // Generate 3000 points on a sphere
  const spherePositions = React.useMemo(() => {
    const positions = new Float32Array(3000 * 3);
    for (let i = 0; i < 3000; i++) {
      const phi = Math.acos(-1 + (2 * i) / 3000);
      const theta = Math.sqrt(3000 * Math.PI) * phi;
      positions[i * 3] = Math.cos(theta) * Math.sin(phi) * 3;
      positions[i * 3 + 1] = Math.sin(theta) * Math.sin(phi) * 3;
      positions[i * 3 + 2] = Math.cos(phi) * 3;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (points.current) {
      // Enhanced rotation with mouse interaction
      points.current.rotation.y += 0.002;
      points.current.rotation.x = state.pointer.y * 0.3;
      points.current.rotation.z = state.pointer.x * 0.3;

      // Add subtle pulsing based on audio or mouse distance
      const mouseDistance = Math.sqrt(
        Math.pow(state.pointer.x, 2) + Math.pow(state.pointer.y, 2)
      );
      const pulseScale = 1 + Math.sin(Date.now() * 0.002) * 0.05;
      points.current.scale.set(pulseScale, pulseScale, pulseScale);
    }
  });

  return (
    <Points ref={points} positions={spherePositions} stride={3}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.02}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </Points>
  );
}

// Floor grid of dots
function DotGridFloor() {
  const points = useRef();

  const gridPositions = React.useMemo(() => {
    const size = 100;
    const spacing = 1.5;
    const offset = (size * spacing) / 2;
    const positions = new Float32Array(size * size * 3);
    let i = 0;
    for (let x = 0; x < size; x++) {
      for (let z = 0; z < size; z++) {
        positions[i * 3] = x * spacing - offset;
        positions[i * 3 + 1] = -4; // Y position
        positions[i * 3 + 2] = z * spacing - offset;
        i++;
      }
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (points.current) {
      // Subtle movement based on mouse position
      points.current.position.x = state.pointer.x * 2;
      points.current.position.y = -4 + Math.sin(state.pointer.y * 0.5) * 0.5;
      points.current.position.z = state.pointer.y * 2;
    }
  });

  return (
    <Points ref={points} positions={gridPositions} stride={3}>
      <PointMaterial transparent color="#444444" size={0.05} sizeAttenuation={true} depthWrite={false} />
    </Points>
  );
}

export default function Hero() {
  const titleRef = useRef();

  useEffect(() => {
    // GSAP scroll trigger for title words
    const words = titleRef.current.querySelectorAll('.word');
    gsap.to(words, {
      y: -100,
      opacity: 0,
      stagger: 0.1,
      ease: "power2.in",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: 1
      }
    });
  }, []);

  return (
    <section id="hero" className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
          <fog attach="fog" args={['#000000', 5, 25]} />
          
          <ParticleSphere />
          <DotGridFloor />
          
          {/* Drifting Primitives */}
          <Float speed={2} rotationIntensity={1} floatIntensity={2} position={[-4, 2, -2]}>
            <mesh>
              <icosahedronGeometry args={[1, 0]} />
              <meshBasicMaterial color="#ffffff" wireframe />
            </mesh>
          </Float>
          
          <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2} position={[5, -1, -5]}>
            <mesh>
              <torusGeometry args={[1, 0.4, 8, 16]} />
              <meshBasicMaterial color="#ffffff" wireframe />
            </mesh>
          </Float>

          <Float speed={2.5} rotationIntensity={2} floatIntensity={1} position={[3, 3, -10]}>
            <mesh>
              <octahedronGeometry args={[1.5, 0]} />
              <meshBasicMaterial color="#ffffff" wireframe />
            </mesh>
          </Float>
        </Canvas>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 text-center flex flex-col items-center" style={{ pointerEvents: 'none' }}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-4"
        >
          <span className="font-mono text-sm tracking-[0.3em] uppercase text-neutral-400">
            Developer & Security Analyst
          </span>
        </motion.div>

        <h1 ref={titleRef} className="font-bebas text-[15vw] leading-none tracking-tight text-white flex gap-[2vw]">
          <span className="word inline-block">MOHAMED</span>
          <span className="word inline-block">RAZEEN</span>
        </h1>

      </div>
    </section>
  );
}
