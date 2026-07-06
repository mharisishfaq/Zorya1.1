import { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GemViewer from '../GemViewer';

gsap.registerPlugin(ScrollTrigger);

const ROTATING_GEMS = [
  { type: 'diamond', text: 'Precision Cut Masterpieces', desc: 'Flawlessly faceted, ethically sourced premium diamonds with extraordinary fire.' },
  { type: 'ruby', text: 'Ethically Sourced Raw Minerals', desc: 'Natural, rough ruby specimens vibrating with organic pleochroic energy.' },
  { type: 'emerald', text: 'Precision Cut Masterpieces', desc: 'Exquisite custom-faceted emeralds showcasing deep, rich chromium fire.' },
  { type: 'amethyst', text: 'Ethically Sourced Raw Minerals', desc: 'Raw, un-cut amethyst crystal clusters aligned with astronomical paths.' },
  { type: 'sapphire', text: 'Precision Cut Masterpieces', desc: 'Calibrated cornflower blue sapphire masterpieces, cut to maximize stellar refraction.' }
];

const PRODUCTS = [
  { id: 'p1', name: 'Celestial Radiant Diamond', type: 'cut', gem: 'diamond', carats: '2.4 ct', origin: 'South Africa', zodiac: 'Aries', price: '$24,000', image: '/assets/zorya gems/heart.png' },
  { id: 'p2', name: 'Raw Crimson Star Ruby', type: 'raw', gem: 'ruby', carats: '8.7 ct', origin: 'Myanmar', zodiac: 'Scorpio', price: '$18,500', image: '/assets/zorya gems/red.png' },
  { id: 'p3', name: 'Precision Octagonal Emerald', type: 'cut', gem: 'emerald', carats: '3.1 ct', origin: 'Colombia', zodiac: 'Taurus', price: '$19,200', image: '/assets/zorya gems/green-square.png' },
  { id: 'p4', name: 'Raw Astrological Amethyst', type: 'raw', gem: 'amethyst', carats: '14.5 ct', origin: 'Brazil', zodiac: 'Aquarius', price: '$4,800', image: '/assets/zorya gems/Green-tear.png' },
  { id: 'p5', name: 'Bespoke Cushion Sapphire', type: 'cut', gem: 'sapphire', carats: '4.2 ct', origin: 'Sri Lanka', zodiac: 'Virgo', price: '$22,000', image: '/assets/zorya gems/blue.png' },
  { id: 'p6', name: 'Raw Iridescent Cosmic Opal', type: 'raw', gem: 'opal', carats: '11.2 ct', origin: 'Australia', zodiac: 'Libra', price: '$8,900', image: '/assets/zorya gems/green-circle.png' }
];

interface HomeProps {
  gemFilter: 'all' | 'cut' | 'raw';
  setGemFilter: (filter: 'all' | 'cut' | 'raw') => void;
}

export default function Home({ gemFilter, setGemFilter }: HomeProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  // Hero Carousel Timeline
  useEffect(() => {
    const timer = setInterval(() => {
      const tl = gsap.timeline();
      tl.to('.hero-fade-target', {
        opacity: 0,
        y: -15,
        duration: 0.5,
        ease: 'power2.out'
      })
      .call(() => {
        setActiveIndex((prev) => (prev + 1) % ROTATING_GEMS.length);
      })
      .to('.hero-fade-target', {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.inOut'
      });
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  // Scroll to gallery when filter is changed to cut or raw from other pages
  useEffect(() => {
    if ((gemFilter === 'cut' || gemFilter === 'raw') && galleryRef.current) {
      setTimeout(() => {
        galleryRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  }, [gemFilter]);

  // Stats Counters with ScrollTrigger
  useEffect(() => {
    const ctx = gsap.context(() => {
      const stats = [
        { id: 'stat-pieces', end: 10000, suffix: '+', prefix: '' },
        { id: 'stat-satisfaction', end: 99.9, suffix: '%', prefix: '' },
        { id: 'stat-zodiacs', end: 12, suffix: '', prefix: '' }
      ];

      stats.forEach((stat) => {
        const el = document.getElementById(stat.id);
        if (!el) return;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.end,
          duration: 2.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          onUpdate: () => {
            if (stat.end % 1 === 0) {
              el.innerText = stat.prefix + Math.floor(obj.val).toLocaleString() + stat.suffix;
            } else {
              el.innerText = stat.prefix + obj.val.toFixed(1) + stat.suffix;
            }
          }
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const activeGem = ROTATING_GEMS[activeIndex];
  
  const filteredProducts = gemFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.type === gemFilter);

  return (
    <div className="relative w-full min-h-screen bg-[#050505] text-[#FAFAFA] flex flex-col items-center pb-32 md:pb-48">
      
      {/* SECTION 1: HERO SECTION */}
      <section ref={heroRef} className="w-full h-[60vh] md:h-screen min-h-[500px] md:min-h-screen relative flex items-center justify-center bg-gradient-to-b from-[#0A0B10] to-[#050505] pt-24 md:pt-40 overflow-hidden">
        {/* 3D Canvas Base */}
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <Canvas
            camera={{ position: [0, 0, 3], fov: 45 }}
            gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
          >
            <Suspense fallback={null}>
              <group scale={1.15}>
                <GemViewer gemType={activeGem.type} />
              </group>
              <ContactShadows
                position={[0, -1.3, 0]}
                opacity={0.5}
                scale={7}
                blur={2.5}
                far={1.4}
              />
            </Suspense>

            <OrbitControls
              enablePan={false}
              enableZoom={false}
              minDistance={2.0}
              maxDistance={4.0}
            />
          </Canvas>
        </div>

        {/* Ambient background glow matching active gem */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45vw] h-[45vw] rounded-full filter blur-[80px] md:blur-[150px] opacity-15 pointer-events-none transition-all duration-1000 will-change-transform"
          style={{
            background: activeIndex === 0 ? 'radial-gradient(circle, #3b82f6, #6366f1)' :
                        activeIndex === 1 ? 'radial-gradient(circle, #f43f5e, #ef4444)' :
                        activeIndex === 2 ? 'radial-gradient(circle, #50c878, #10b981)' :
                        activeIndex === 3 ? 'radial-gradient(circle, #9966cc, #8a2be2)' :
                        'radial-gradient(circle, #2563eb, #4f46e5)'
          }}
        />

        {/* Text Overlay */}
        <div className="absolute inset-0 z-10 flex flex-col justify-end pb-28 md:pb-36 items-center pointer-events-none text-center px-6 sm:px-10 md:px-20 lg:px-32 xl:px-40">
          <div className="hero-fade-target flex flex-col items-center max-w-4xl gap-5 md:gap-8 opacity-100">
            <span className="font-mono text-[10px] uppercase tracking-[4px] text-[#D4AF37] mb-3 md:mb-5">
              Zoraya Celestial Boutique
            </span>
            <h1 className="font-serif font-light text-3xl sm:text-4xl md:text-6xl lg:text-7xl tracking-wide leading-tight mb-5 md:mb-8 text-[#FAFAFA] max-w-5xl">
              {activeGem.text}
            </h1>
            <p className="font-sans text-xs sm:text-sm md:text-base font-light text-[#FAFAFA80] max-w-2xl leading-relaxed tracking-wide mt-2 md:mt-4">
              {activeGem.desc}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: MISSION STATEMENT */}
      <section className="snap-section w-full h-screen relative flex items-center justify-center bg-[#050505]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-20 items-center w-full max-w-7xl mx-5 sm:mx-8 md:mx-auto px-6 sm:px-8 md:px-16 lg:px-28 xl:px-36 py-28 md:py-36 z-10">
          
          {/* Left Column: Mission Description */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left mx-3 sm:mx-5 md:mx-0">
            <h2 className="font-serif font-light text-2xl sm:text-3xl md:text-5xl lg:text-6xl tracking-wide leading-tight mb-6 md:mb-10 text-[#FAFAFA]">
              Meaning-Driven Astrological Craft
            </h2>
            <p className="font-sans text-sm md:text-base font-light text-[#FAFAFA80] leading-relaxed mb-6 md:mb-8 tracking-wide max-w-2xl">
              At Zoraya Gems, we believe that gemstones are not merely ornaments, but physical alignments of cosmic trajectories. Each piece is ethically sourced from the deepest chambers of the earth and tailored to match your specific birth chart structure.
            </p>
            <p className="font-sans text-sm md:text-base font-light text-[#FAFAFA80] leading-relaxed tracking-wide max-w-2xl">
              Our master lapidaries study the geometric paths of stars to carve facets that maximize refraction, capturing and storing ambient stellar energy.
            </p>
          </div>

          {/* Right Column: Abstract Soft Gradients */}
          <div className="lg:col-span-6 relative h-64 md:h-[450px] w-[calc(100%-24px)] sm:w-[calc(100%-40px)] md:w-full flex items-center justify-center overflow-hidden rounded-2xl border border-white/5 bg-[#0A0B10]/30 backdrop-blur-sm mx-3 sm:mx-5 md:mx-0">
            {/* Layered Pulsing Cosmic Auras */}
            <div className="absolute top-1/4 left-1/4 w-48 h-48 rounded-full bg-[#D4AF37]/5 filter blur-[40px] md:blur-[60px] animate-[pulse_6s_infinite_alternate] will-change-[opacity]" />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-[#0F52BA]/10 filter blur-[50px] md:blur-[80px] animate-[pulse_8s_infinite_alternate_2s] will-change-[opacity]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 max-w-[90vw] h-80 rounded-full bg-[#E0115F]/5 filter blur-[60px] md:blur-[100px] animate-[pulse_10s_infinite_alternate_4s] will-change-[opacity]" />
            
            {/* Astrological compass ring */}
            <div className="w-48 h-48 md:w-72 md:h-72 rounded-full border border-[#D4AF37]/80 shadow-[0_0_20px_rgba(212,175,55,0.15)] flex items-center justify-center relative animate-[spin_60s_linear_infinite]">
              <div className="absolute inset-2 rounded-full border border-dashed border-white/40" />
              <div className="absolute w-2 h-2 rounded-full bg-[#D4AF37] top-0 shadow-[0_0_6px_#D4AF37]" />
              <div className="absolute w-1.5 h-1.5 rounded-full bg-[#D4AF37] bottom-0 shadow-[0_0_4px_#D4AF37]" />
              <div className="absolute w-1.5 h-1.5 rounded-full bg-[#D4AF37] left-0 shadow-[0_0_4px_#D4AF37]" />
              <div className="absolute w-1.5 h-1.5 rounded-full bg-[#D4AF37] right-0 shadow-[0_0_4px_#D4AF37]" />
            </div>

            <div className="absolute font-serif text-[11px] tracking-[6px] text-[#D4AF37] font-semibold drop-shadow-[0_0_8px_rgba(212,175,55,0.6)] uppercase mt-2 select-none">
              Zoraya Heritage
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SPECIMEN GALLERY (E-commerce Focus) */}
      <section ref={galleryRef} id="specimen-gallery" className="w-full min-h-screen relative flex flex-col items-center justify-start bg-[#050505] pt-32 md:pt-44 pb-28 md:pb-36">
        <div className="w-full max-w-7xl mx-5 sm:mx-8 md:mx-auto px-6 sm:px-8 md:px-16 lg:px-28 xl:px-36 z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 md:mb-36 border-b border-white/10 pb-6 md:pb-10 mx-3 sm:mx-5 md:mx-0">
            <div>
              <h2 className="font-serif font-light text-2xl sm:text-3xl md:text-5xl tracking-wide text-[#FAFAFA]">
                Shop Gemstones
              </h2>
            </div>
            
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-3 md:gap-6 justify-center md:justify-end mt-6 md:mt-0 font-mono text-xs tracking-widest uppercase w-full md:w-auto">
              <button
                onClick={() => setGemFilter('all')}
                className={`px-5 md:px-10 lg:px-12 py-3 border rounded-full transition-colors cursor-pointer min-h-[44px] flex items-center justify-center ${
                  gemFilter === 'all' ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5' : 'border-white/10 text-white/70 hover:text-white'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setGemFilter('cut')}
                className={`px-4 md:px-8 lg:px-10 py-3 border rounded-full transition-colors cursor-pointer min-h-[44px] flex items-center justify-center ${
                  gemFilter === 'cut' ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5' : 'border-white/10 text-white/70 hover:text-white'
                }`}
              >
                Cut Masterpieces
              </button>
              <button
                onClick={() => setGemFilter('raw')}
                className={`px-4 md:px-8 lg:px-10 py-3 border rounded-full transition-colors cursor-pointer min-h-[44px] flex items-center justify-center ${
                  gemFilter === 'raw' ? 'border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/5' : 'border-white/10 text-white/70 hover:text-white'
                }`}
              >
                Raw Minerals
              </button>
            </div>
          </div>

          {/* Bento grid of products */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-14 lg:gap-18 mt-12 md:mt-20">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-7 sm:p-9 md:p-12 lg:p-14 mx-3 sm:mx-5 md:mx-0 flex flex-col justify-between overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] transition-transform duration-500 hover:-translate-y-1"
              >
                {/* Photo placement with CSS filters */}
                <div className="h-56 w-full rounded-xl overflow-hidden mb-8 md:mb-12 relative bg-black/40">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-cover w-full h-full filter grayscale-0 md:grayscale md:group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <span className="absolute top-4 left-4 font-mono text-[9px] bg-black/60 border border-white/20 rounded px-3 py-1.5 uppercase tracking-widest text-[#D4AF37]">
                    {product.type}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-col text-left">
                  <h3 className="font-serif text-xl font-light text-[#FAFAFA] mb-5">
                    {product.name}
                  </h3>
                  <span className="font-mono text-[10px] text-[#FAFAFA70] uppercase tracking-[1.5px] mb-8">
                    {product.carats} · {product.origin} · Zodiac: {product.zodiac}
                  </span>
                  
                  <div className="flex justify-between items-center mt-8 border-t border-white/5 pt-8">
                    <span className="font-serif text-xl text-[#D4AF37]">
                      {product.price}
                    </span>
                    <a
                      href="#inquire"
                      className="px-10 py-3.5 rounded-full border border-[#D4AF37] bg-transparent text-xs font-bold uppercase tracking-[2px] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all duration-500 pointer-events-auto min-h-[44px] flex items-center justify-center"
                    >
                      Inquire
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: BY THE NUMBERS */}
      <section className="snap-section w-full h-screen relative flex items-center justify-center bg-[#050505]">
        <div className="w-full max-w-7xl mx-5 sm:mx-8 md:mx-auto px-6 sm:px-8 md:px-16 lg:px-28 xl:px-36 text-center z-10">
          <h2 className="font-serif font-light text-2xl sm:text-3xl md:text-5xl lg:text-6xl tracking-wide leading-tight mb-14 md:mb-24 text-[#FAFAFA] mx-3 sm:mx-5 md:mx-0">
            Celestial Alignment by the Numbers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 lg:gap-20 text-center">
            
            {/* Stat 1 */}
            <div className="flex flex-col items-center p-10 md:p-16 lg:p-20 mx-3 sm:mx-5 md:mx-0 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
              <span id="stat-pieces" className="font-serif font-light text-4xl md:text-6xl lg:text-7xl text-[#D4AF37] mb-4 md:mb-6">
                0
              </span>
              <span className="font-mono text-[10px] md:text-xs uppercase tracking-[2px] text-[#FAFAFA70]">
                Bespoke Pieces
              </span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center p-10 md:p-16 lg:p-20 mx-3 sm:mx-5 md:mx-0 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
              <span id="stat-satisfaction" className="font-serif font-light text-4xl md:text-6xl lg:text-7xl text-[#D4AF37] mb-4 md:mb-6">
                0
              </span>
              <span className="font-mono text-[10px] md:text-xs uppercase tracking-[2px] text-[#FAFAFA70]">
                Client Satisfaction
              </span>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center p-10 md:p-16 lg:p-20 mx-3 sm:mx-5 md:mx-0 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
              <span id="stat-zodiacs" className="font-serif font-light text-4xl md:text-6xl lg:text-7xl text-[#D4AF37] mb-4 md:mb-6">
                0
              </span>
              <span className="font-mono text-[10px] md:text-xs uppercase tracking-[2px] text-[#FAFAFA70]">
                Zodiacs Mastered
              </span>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
