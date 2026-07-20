import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';

function WireframeCube({ mousePos }) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    // Auto rotation
    meshRef.current.rotation.x += delta * 0.5;
    meshRef.current.rotation.y += delta * 0.5;

    // Mouse interaction - subtle rotation based on mouse position
    // Map from -1,1 range to more subtle rotation
    meshRef.current.rotation.x += mousePos.y * 0.01;
    meshRef.current.rotation.y += mousePos.x * 0.01;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2.5, 2.5, 2.5]} />
      <meshBasicMaterial color="#ffffff" wireframe />
    </mesh>
  );
}

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse position to -1 to 1 range
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const slideIn = {
    hidden: { x: -100, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1, 
      transition: { 
        type: "spring", 
        stiffness: 100, 
        damping: 20,
        staggerChildren: 0.15 
      }
    }
  };

  const item = {
    hidden: { x: -50, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 20 } }
  };

  return (
    <section id="about" className="py-32 px-6 bg-black relative">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Left: Text & Bio */}
        <motion.div
          ref={ref}
          variants={slideIn}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-8"
        >
          <motion.h2 variants={item} className="font-bebas text-5xl md:text-7xl text-white tracking-tight">
            ABOUT ME
          </motion.h2>
          
          <motion.p variants={item} className="font-sans text-lg md:text-xl text-neutral-400 font-light leading-relaxed">
            I am a Developer & Security Analyst based in India, currently pursuing a B.Sc. in Computer Science with Cyber Security. I bridge the gap between building robust applications and securing them against emerging threats.
          </motion.p>
          
          <motion.div variants={item} className="grid grid-cols-2 gap-8 pt-8 border-t border-neutral-800">
            <div>
              <p className="font-bebas text-5xl text-white mb-2">3+</p>
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">Years Experience</p>
            </div>
            <div>
              <p className="font-bebas text-5xl text-white mb-2">12+</p>
              <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">Projects Completed</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: 3D Cube & Portrait Placeholder */}
        <div className="relative h-[500px] w-full border border-neutral-800 bg-neutral-950 flex items-center justify-center overflow-hidden">
          {/* Scanline overlay */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_4px] z-10 opacity-30"></div>
          
          {/* 3D Canvas */}
          <div className="absolute inset-0 z-0 opacity-50">
            <Canvas camera={{ position: [0, 0, 5] }}>
              <WireframeCube mousePos={mousePos} />
            </Canvas>
          </div>

          <div className="relative z-10 text-center mix-blend-difference">
            <h3 className="font-bebas text-8xl md:text-[10rem] text-white opacity-20">MR</h3>
          </div>
        </div>

      </div>
    </section>
  );
}
