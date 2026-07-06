import { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import GemViewer from '../GemViewer';

interface HeroProps {
  onOpenLab: () => void;
}

export default function Hero({ onOpenLab }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Staggered reveal of text elements on load
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.fromTo(
      titleRef.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.6, delay: 0.3 }
    )
      .fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 0.7, duration: 1.4 },
        '-=1.2'
      )
      .fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 },
        '-=1.0'
      );
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-screen bg-gradient-to-b from-[#050505] to-[#0A0A0A] overflow-hidden flex items-center"
    >
      {/* 3D Canvas Centerpiece */}
      <div className="absolute inset-0 z-10 pointer-events-auto">
        <Canvas
          camera={{ position: [0, 0, 3], fov: 40 }}
          gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 5, 5]} intensity={2.5} />
          <directionalLight position={[-5, 5, -5]} intensity={1.5} />
          <directionalLight position={[0, -5, 5]} intensity={0.8} />
          <pointLight position={[2, 3, 2]} intensity={2.0} color="#B9F2FF" />
          
          <group scale={1.15} position={[0.4, 0, 0]}>
            <GemViewer gemType="diamond" />
          </group>

          <ContactShadows
            position={[0.4, -1.2, 0]}
            opacity={0.4}
            scale={6}
            blur={2.5}
            far={1.5}
          />
          <Environment preset="city" />
          
          <OrbitControls
            enablePan={false}
            enableZoom={false}
            minDistance={2.0}
            maxDistance={4.0}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </div>

      {/* Luxury Typography Overlay */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-12 pointer-events-none">
        <div className="max-w-2xl flex flex-col items-start select-none">
          {/* Champagne Gold Accent Bar */}
          <div className="w-12 h-[1px] bg-[#D4AF37] mb-8" />
          
          <h1 
            ref={titleRef}
            className="font-serif text-6xl md:text-7xl font-light leading-[1.1] text-[#FAFAFA] tracking-[1px] opacity-0"
          >
            Eternity,<br />
            <span className="italic font-normal text-[#D4AF37]">Mastered.</span>
          </h1>
          
          <p 
            ref={subtitleRef}
            className="mt-8 text-xs md:text-sm font-light text-[#FAFAFA] tracking-[3px] leading-relaxed max-w-lg opacity-0"
          >
            Each facet is a testimony to light. Sculpted with mathematical precision and double-sided step facets, Zorya gemstones transcend temporal boundaries.
          </p>

          <div 
            ref={ctaRef}
            className="mt-12 flex items-center gap-6 pointer-events-auto opacity-0"
          >
            <button
              onClick={onOpenLab}
              className="px-8 py-4 bg-[#D4AF37] text-black font-semibold text-[10px] uppercase tracking-[3px] hover:bg-[#c5a030] hover:scale-105 transition-all duration-300 shadow-[0_10px_30px_rgba(212,175,55,0.15)] cursor-pointer"
            >
              Explore Bespoke Lab
            </button>
            <a
              href="#heritage"
              className="text-[10px] uppercase tracking-[3px] text-[#FAFAFA] hover:text-[#D4AF37] border-b border-[#fafafa20] hover:border-[#D4AF37] pb-1 transition-all duration-300"
            >
              Discover Heritage
            </a>
          </div>
        </div>
      </div>

      {/* Elegant Ambient Background Lighting Glow */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#B9F2FF] opacity-[0.03] blur-[150px] pointer-events-none z-0" />
      
      {/* Down Arrow / Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 opacity-40 hover:opacity-100 transition-opacity duration-300">
        <span className="text-[9px] uppercase tracking-[4px] text-[#FAFAFA] font-light">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#FAFAFA] to-transparent animate-bounce" />
      </div>
    </section>
  );
}
