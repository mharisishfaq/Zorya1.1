import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ArtOfCut() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const footerTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Heading fade up trigger
    gsap.fromTo(
      headingRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // 2. Staggered cards reveal
    const cards = [card1Ref.current, card2Ref.current];
    gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.4,
        stagger: 0.3,
        scrollTrigger: {
          trigger: cards[0],
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // 3. Footer text reveal
    gsap.fromTo(
      footerTextRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 0.6,
        duration: 1.0,
        scrollTrigger: {
          trigger: footerTextRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="heritage"
      className="relative w-full py-40 px-12 bg-[#0A0A0A] border-t border-[#ffffff05] overflow-hidden flex flex-col items-center"
    >
      <div className="w-full max-w-7xl">
        {/* Header Block */}
        <div className="max-w-3xl mb-24 select-none">
          <span className="text-[10px] uppercase tracking-[6px] text-[#D4AF37] font-medium block mb-4">
            The Craftsmanship
          </span>
          <h2 
            ref={headingRef}
            className="font-serif text-4xl md:text-5xl font-light leading-tight text-[#FAFAFA] tracking-[1px] opacity-0"
          >
            The Art of <span className="italic font-normal">the Cut</span>
          </h2>
        </div>

        {/* Dual-Column Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 mb-32">
          {/* Card 1: Double Crown */}
          <div ref={card1Ref} className="flex flex-col items-start opacity-0 select-none">
            <span className="font-serif text-5xl font-light text-[#D4AF37] mb-6">01</span>
            <h3 className="text-lg font-normal uppercase tracking-[3px] text-[#FAFAFA] mb-4">
              Double Crown Geometry
            </h3>
            <div className="w-10 h-[1px] bg-[#FAFAFA40] mb-6" />
            <p className="text-xs font-light text-[#FAFAFA80] tracking-[2px] leading-relaxed">
              Faceted gemstones—including Sapphire, Ruby, Emerald, Garnet, Aquamarine, Peridot, and Topaz—are cut using our signature mirrored crown symmetry. By removing the traditional bottom pavilion and adding a second crown and table, light is double-reflected, resulting in an exceptionally balanced, windowless color core.
            </p>
          </div>

          {/* Card 2: Smooth Cabochon */}
          <div ref={card2Ref} className="flex flex-col items-start opacity-0 select-none">
            <span className="font-serif text-5xl font-light text-[#D4AF37] mb-6">02</span>
            <h3 className="text-lg font-normal uppercase tracking-[3px] text-[#FAFAFA] mb-4">
              Domed Cabochon Polish
            </h3>
            <div className="w-10 h-[1px] bg-[#FAFAFA40] mb-6" />
            <p className="text-xs font-light text-[#FAFAFA80] tracking-[2px] leading-relaxed">
              For opaque and phenomenal minerals like Lapis Lazuli, Opal, Moonstone, and Turquoise, we apply a high-dome cabochon cut. This smooth dome displays natural patterns, white calcite veins, golden pyrite flecks, and maximizes floating play-of-color or adularescence sheens without the scattering interference of facet cuts.
            </p>
          </div>
        </div>

        {/* Footer/Exception Text */}
        <div 
          ref={footerTextRef}
          className="w-full text-center border-t border-[#ffffff0a] pt-16 opacity-0 select-none"
        >
          <p className="text-[10px] font-light uppercase tracking-[4px] text-[#FAFAFA] max-w-2xl mx-auto leading-relaxed">
            * Diamond remains faceted in our Round Brilliant configuration, preserving its high isotropic dispersion and pointed pavilion to maximize pure white-blue rainbow fire.
          </p>
        </div>
      </div>

      {/* Decorative Ambient Grid Lines */}
      <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-gradient-to-b from-transparent via-[#ffffff03] to-transparent z-0 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-1/4 w-[1px] bg-gradient-to-b from-transparent via-[#ffffff03] to-transparent z-0 pointer-events-none" />
    </section>
  );
}
