import React from 'react';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Glitch from './components/Glitch';
import Experience from './components/Experience';
import Services from './components/Services';
import Contact from './components/Contact';

import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-white selection:text-black">
      <Cursor />
      <Navbar />
      
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Glitch />
        <Experience />
        <Services />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
