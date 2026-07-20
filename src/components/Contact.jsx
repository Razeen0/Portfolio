import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion } from 'framer-motion';

function InfiniteGrid() {
  const gridRef = useRef();

  useFrame((state, delta) => {
    // Move grid towards camera to simulate forward movement
    gridRef.current.position.z += delta * 2;
    if (gridRef.current.position.z > 2) {
      gridRef.current.position.z = 0;
    }

    // Add subtle rotation based on mouse position
    // Normalize mouse position to -1 to 1 range for smoother control
    const normalizedMouseX = (mousePos.x - 0.5) * 2;
    const normalizedMouseY = (mousePos.y - 0.5) * 2;

    // Rotate grid based on mouse position for interactive feel
    gridRef.current.rotation.y = normalizedMouseX * 0.5;
    gridRef.current.rotation.x = normalizedMouseY * 0.5;
  });

  return (
    <group ref={gridRef}>
      <gridHelper args={[100, 50, '#333333', '#111111']} position={[0, -2, 0]} />
    </group>
  );
}

export default function Contact() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse position to 0-1 range
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="contact" className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col justify-center px-6 py-24">
      {/* 3D Grid Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 1, 10], fov: 75 }}>
          <fog attach="fog" args={['#000000', 5, 20]} />
          <InfiniteGrid />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-bebas text-7xl md:text-[10rem] text-white tracking-tighter leading-none mb-4">
            LET'S TALK
          </h2>
          <p className="font-mono text-sm md:text-base text-neutral-500 uppercase tracking-widest">
            Ready to secure your next project?
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          <a href="mailto:mohdrazeen885@gmail.com" className="group border border-neutral-800 bg-neutral-950 p-8 flex flex-col items-center justify-center hover:bg-white transition-colors duration-300">
            <span className="font-mono text-xs text-neutral-500 mb-2 uppercase group-hover:text-neutral-400">Email</span>
            <span className="font-sans font-medium text-white group-hover:text-black">mohdrazeen885@gmail.com</span>
            <span className="mt-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-black">
              ↗
            </span>
          </a>

          <a href="https://github.com/Razeen0" target="_blank" rel="noreferrer" className="group border border-neutral-800 bg-neutral-950 p-8 flex flex-col items-center justify-center hover:bg-white transition-colors duration-300">
            <span className="font-mono text-xs text-neutral-500 mb-2 uppercase group-hover:text-neutral-400">GitHub</span>
            <span className="font-sans font-medium text-white group-hover:text-black">@Razeen0</span>
            <span className="mt-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-black">
              ↗
            </span>
          </a>

          <a href="https://www.linkedin.com/in/mohamed-razeen-b34220318/" target="_blank" rel="noreferrer" className="group border border-neutral-800 bg-neutral-950 p-8 flex flex-col items-center justify-center hover:bg-white transition-colors duration-300">
            <span className="font-mono text-xs text-neutral-500 mb-2 uppercase group-hover:text-neutral-400">LinkedIn</span>
            <span className="font-sans font-medium text-white group-hover:text-black">Mohamed Razeen</span>
            <span className="mt-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-black">
              ↗
            </span>
          </a>
        </motion.div>

        {/* ─── Contact Form ─── */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.target);
            window.location.href =
              `mailto:mohdrazeen885@gmail.com` +
              `?subject=Message from ${encodeURIComponent(data.get('name'))}` +
              `&body=${encodeURIComponent(data.get('message'))}%0A%0AFrom: ${encodeURIComponent(data.get('email'))}`;
          }}
          className="mt-16 max-w-4xl mx-auto border border-neutral-800 bg-neutral-950/80 backdrop-blur-sm p-10 md:p-14"
        >
          <p className="font-mono text-xs text-neutral-500 uppercase tracking-widest mb-10">
            — Or send a message directly
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                placeholder="John Doe"
                className="bg-transparent border border-neutral-800 text-white font-sans px-4 py-3 focus:outline-none focus:border-white transition-colors duration-300 placeholder:text-neutral-700"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
                Your Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="john@example.com"
                className="bg-transparent border border-neutral-800 text-white font-sans px-4 py-3 focus:outline-none focus:border-white transition-colors duration-300 placeholder:text-neutral-700"
              />
            </div>
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2 mb-10">
            <label htmlFor="contact-message" className="font-mono text-xs text-neutral-500 uppercase tracking-widest">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project..."
              className="bg-transparent border border-neutral-800 text-white font-sans px-4 py-3 focus:outline-none focus:border-white transition-colors duration-300 placeholder:text-neutral-700 resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="font-bebas text-xl tracking-widest border border-white text-white px-12 py-4 hover:bg-white hover:text-black transition-colors duration-300"
          >
            SEND MESSAGE ↗
          </button>
        </motion.form>
      </div>
    </section>
  );
}
