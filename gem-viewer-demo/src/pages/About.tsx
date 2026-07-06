import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── HERO HEADER ENTRANCE TIMELINE ──
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      heroTl
        .fromTo(
          '.about-subtitle',
          { opacity: 0, y: 20, letterSpacing: '2px' },
          { opacity: 1, y: 0, letterSpacing: '4px', duration: 1 }
        )
        .fromTo(
          '.about-title',
          { opacity: 0, y: 40, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 1.2 },
          '-=0.6'
        )
        .fromTo(
          '.about-header-rule',
          { scaleX: 0 },
          { scaleX: 1, duration: 1.4, ease: 'power2.inOut' },
          '-=0.8'
        );

      // ── MANIFESTO SECTIONS — SCROLL-TRIGGERED REVEALS ──
      gsap.utils.toArray<HTMLElement>('.manifesto-section').forEach((section, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            end: 'bottom 55%',
            toggleActions: 'play none none reverse',
          },
        });

        tl.fromTo(
          section,
          { opacity: 0, y: 60, filter: 'blur(4px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out' }
        );

        // Animate the gold accent bar width
        const accentBar = section.querySelector('.accent-bar');
        if (accentBar) {
          tl.fromTo(
            accentBar,
            { scaleY: 0, transformOrigin: 'top' },
            { scaleY: 1, duration: 0.8, ease: 'power2.out' },
            '-=0.8'
          );
        }

        // Stagger the heading and paragraph
        const heading = section.querySelector('h2');
        const para = section.querySelector('p');
        if (heading) {
          tl.fromTo(
            heading,
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.7, ease: 'power2.out' },
            `-=${i === 0 ? 0.6 : 0.5}`
          );
        }
        if (para) {
          tl.fromTo(
            para,
            { opacity: 0, x: -15 },
            { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out' },
            '-=0.3'
          );
        }
      });

      // ── RESPONSIVE ANIMATIONS (DESKTOP PARALLAX & LINE DRAWING) ──
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        // ── FLOATING PARTICLES PARALLAX ──
        gsap.utils.toArray<HTMLElement>('.about-particle').forEach((dot) => {
          const speed = parseFloat(dot.dataset.speed || '1');
          gsap.to(dot, {
            y: () => -120 * speed,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.5,
            },
          });
        });

        // ── DECORATIVE SVG LINE DRAW ──
        if (lineRef.current) {
          const lineLength = lineRef.current.getTotalLength();
          gsap.set(lineRef.current, {
            strokeDasharray: lineLength,
            strokeDashoffset: lineLength,
          });
          gsap.to(lineRef.current, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.manifesto-content',
              start: 'top 60%',
              end: 'bottom 40%',
              scrub: 1.5,
            },
          });
        }
      });

      // ── INFO CARDS ENTRANCE ──
      gsap.utils.toArray<HTMLElement>('.info-card-reveal').forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            delay: i * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-[#050505] text-[#FAFAFA] overflow-hidden flex flex-col justify-start items-center pb-32 md:pb-48"
    >
      {/* ── Background Celestial Grid ── */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-5">
        <div className="w-full h-full bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* ── Floating Parallax Particles ── */}
      {[
        { top: '12%', left: '8%', size: 3, speed: 0.6, delay: 0 },
        { top: '25%', left: '85%', size: 2, speed: 1.2, delay: 1.5 },
        { top: '40%', left: '15%', size: 4, speed: 0.9, delay: 0.8 },
        { top: '55%', left: '92%', size: 2.5, speed: 1.5, delay: 2 },
        { top: '70%', left: '5%', size: 3.5, speed: 0.7, delay: 0.3 },
        { top: '80%', left: '78%', size: 2, speed: 1.1, delay: 1 },
        { top: '35%', left: '50%', size: 1.5, speed: 1.3, delay: 1.8 },
        { top: '60%', left: '30%', size: 2, speed: 0.8, delay: 0.5 },
      ].map((p, i) => (
        <div
          key={i}
          data-speed={p.speed}
          className="about-particle absolute z-[1] rounded-full pointer-events-none"
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            background: 'radial-gradient(circle, #D4AF37, transparent)',
            opacity: 0.35,
            animation: `float ${3 + p.speed}s ease-in-out infinite alternate`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* ── Editorial Content Container ── */}
      <section className="w-full px-6 sm:px-8 md:px-16 lg:px-28 xl:px-36 mx-5 sm:mx-8 md:mx-auto max-w-7xl relative z-10 pb-36 md:pb-44 flex flex-col justify-start items-center">
        {/* Hard clearance for fixed navbar and oversized logo */}
        <div className="w-full h-36 md:h-52 lg:h-64 shrink-0 pointer-events-none"></div>

        {/* ── Massive Editorial Header ── */}
        <div className="pb-8 md:pb-16 mb-16 md:mb-28 text-center relative w-full">
          <h1 className="about-title font-serif font-light text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-none text-[#FAFAFA] uppercase opacity-0 mb-10 mt-8">
            About Us
          </h1>
          {/* Animated divider line */}
          <div className="about-header-rule mt-10 md:mt-20 h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent origin-center" style={{ transform: 'scaleX(0)' }} />
        </div>

        {/* ── Decorative SVG Line (draws on scroll, hidden on mobile) ── */}
        <svg
          className="hidden md:block absolute left-[3%] top-[520px] w-[2px] pointer-events-none z-[2]"
          style={{ height: 'calc(100% - 400px)' }}
          viewBox="0 0 2 1000"
          preserveAspectRatio="none"
        >
          <line
            ref={lineRef}
            x1="1"
            y1="0"
            x2="1"
            y2="1000"
            stroke="#D4AF37"
            strokeWidth="1"
            strokeOpacity="0.2"
          />
        </svg>

        {/* ── Manifesto Content ── */}
        <div className="manifesto-content flex flex-col gap-16 md:gap-28 lg:gap-36 max-w-2xl mx-auto mb-20 md:mb-36 w-full">
          {/* Section 1 */}
          <div className="manifesto-section relative pl-6 md:pl-10 py-5 md:py-8 mx-3 sm:mx-5 md:mx-0">
            <div className="accent-bar absolute left-0 top-0 w-[2px] h-full bg-gradient-to-b from-[#D4AF37] to-[#D4AF37]/20" />
            <h2 className="font-serif text-2xl md:text-4xl font-light leading-tight tracking-wide mb-8 md:mb-10 text-[#FAFAFA]">
              Earthly Minerals, Star-Bound Trajectories
            </h2>
            <p className="font-sans text-sm md:text-base font-light text-[#FAFAFA80] leading-relaxed tracking-wide">
              We reject the modern notion that jewelry is passive decoration. A gemstone is a dense grid of crystalline atoms, frozen in deep time, designed to serve as a physical anchor for celestial forces. When aligned correctly, these stones vibrate in resonance with the alignments of your birth chart.
            </p>
          </div>

          {/* Section 2 */}
          <div className="manifesto-section relative pl-6 md:pl-10 py-5 md:py-8 mx-3 sm:mx-5 md:mx-0">
            <div className="accent-bar absolute left-0 top-0 w-[2px] h-full bg-gradient-to-b from-white/20 to-transparent" />
            <h2 className="font-serif text-2xl md:text-4xl font-light leading-tight tracking-wide mb-8 md:mb-10 text-[#FAFAFA]">
              Precision Lapidary Geometry
            </h2>
            <p className="font-sans text-sm md:text-base font-light text-[#FAFAFA80] leading-relaxed tracking-wide">
              Every angle we cut is calibrated. A standard brilliant cut has 57 facets; a Zoraya cut is mathematically optimized to match the astrological vector of its birth month. We align table facets, crown angles, and pavilion depths to redirect ambient stellar light into focal vectors.
            </p>
          </div>

          {/* Section 3 */}
          <div className="manifesto-section relative pl-6 md:pl-10 py-5 md:py-8 mx-3 sm:mx-5 md:mx-0">
            <div className="accent-bar absolute left-0 top-0 w-[2px] h-full bg-gradient-to-b from-white/20 to-transparent" />
            <h2 className="font-serif text-2xl md:text-4xl font-light leading-tight tracking-wide mb-8 md:mb-10 text-[#FAFAFA]">
              Ethical Stewardship of the Crystalline Void
            </h2>
            <p className="font-sans text-sm md:text-base font-light text-[#FAFAFA80] leading-relaxed tracking-wide">
              Our stones are retrieved with respect for their telluric sleep. We source exclusively from mines that guarantee humane labor and ecological rest. To take from the Earth without cosmic balance is to render the stone blind. We do not inherit brilliance; we unlock alignment.
            </p>
          </div>
        </div>

        {/* ── Info Cards with Scroll-triggered Entrance ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 lg:gap-18 max-w-3xl mx-5 sm:mx-8 md:mx-auto w-[calc(100%-24px)] sm:w-[calc(100%-40px)] md:w-full mt-16 md:mt-28 lg:mt-36">
          <div className="info-card-reveal bg-white/[0.03] backdrop-blur-lg border border-white/10 rounded-2xl p-7 sm:p-9 md:p-12 lg:p-14 mx-3 sm:mx-5 md:mx-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] hover:border-[#D4AF37]/20 transition-all duration-500 group">
            <div className="w-8 h-8 rounded-full border border-[#D4AF37]/30 flex items-center justify-center mb-8 group-hover:bg-[#D4AF37]/10 transition-colors duration-500">
              <span className="text-[#D4AF37] text-xs">✦</span>
            </div>
            <h3 className="font-serif text-xl font-light tracking-wide mb-8 text-[#D4AF37]">
              Astral Extraction
            </h3>
            <p className="font-sans text-sm font-light text-[#FAFAFA70] leading-relaxed">
              Every specimen in our inventory is registered with its extraction latitude, longitude, and the exact lunar phase at the moment of discovery. This astrological ledger accompanies every bespoke creation.
            </p>
          </div>
          <div className="info-card-reveal bg-white/[0.03] backdrop-blur-lg border border-white/10 rounded-2xl p-7 sm:p-9 md:p-12 lg:p-14 mx-3 sm:mx-5 md:mx-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] hover:border-[#D4AF37]/20 transition-all duration-500 group">
            <div className="w-8 h-8 rounded-full border border-[#D4AF37]/30 flex items-center justify-center mb-8 group-hover:bg-[#D4AF37]/10 transition-colors duration-500">
              <span className="text-[#D4AF37] text-xs">◈</span>
            </div>
            <h3 className="font-serif text-xl font-light tracking-wide mb-8 text-[#D4AF37]">
              Cosmic Calibration
            </h3>
            <p className="font-sans text-sm font-light text-[#FAFAFA70] leading-relaxed">
              Before mounting, each stone spends 72 hours in our resonance chamber, calibrated to the celestial frequency of its zodiac association. It enters your possession fully aligned and ready to shield your auric field.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
