import { useEffect, useRef } from 'react';
import anime from 'animejs';

interface PreloaderProps {
  onComplete: () => void;
  onHandoffStart: () => void;
}

export default function Preloader({ onComplete, onHandoffStart }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const shimmerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Lock body scrolling during preloading
    document.body.style.overflow = 'hidden';

    // Create Anime.js Timeline immediately on mount
    const tl = anime.timeline({
      easing: 'easeOutExpo',
      complete: () => {
        document.body.style.overflow = '';
        onComplete();
      }
    });

    // Phase 1: Materialize (Logo fades in and enlarges to full size in the center)
    tl.add({
      targets: logoRef.current,
      opacity: [0, 1],
      filter: ['blur(20px)', 'blur(0px)'],
      scale: [0.55, 1],
      duration: 1800,
      easing: 'easeOutCubic'
    })
    // Phase 2: Shimmer (Premium shine swipe)
    .add({
      targets: shimmerRef.current,
      left: ['-150vw', '150vw'], // Changed from % to vw to cover the whole screen
      duration: 1400,
      easing: 'easeInOutSine'
    }, '-=1000') // Overlap shimmer with the fade-in
    // Phase 3: Zoom Out & Disappear at Top-Mid
    .add({
      targets: logoRef.current,
      translateY: [0, '-38vh'], // Explicitly start at 0, move to -38vh
      scale: [1, 0.15],         // Explicitly start at 1, shrink to 0.15
      opacity: [1, 0],          // Explicitly start at 1, fade to 0
      duration: 1400,
      easing: 'easeInOutCubic'
    }, '+=600') // Hold logo in center for 600ms before transition
    // Phase 4: Simultaneously fade out the preloader background to reveal the site content
    .add({
      targets: containerRef.current,
      opacity: [1, 0],
      duration: 1200,
      easing: 'easeInOutQuad',
      changeBegin: () => {
        onHandoffStart(); // Fade in the main site content concurrently
      }
    }, '-=1400'); // Note the semicolon here ending the timeline chain!

    return () => {
      document.body.style.overflow = '';
      // Safely remove/kill animations on target elements on unmount to prevent React race conditions
      if (logoRef.current) anime.remove(logoRef.current);
      if (shimmerRef.current) anime.remove(shimmerRef.current);
      if (containerRef.current) anime.remove(containerRef.current);
    };
  }, [onComplete, onHandoffStart]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full bg-radial from-[#12141f] via-[#07080d] to-[#030406] flex flex-col justify-center items-center z-[9999] pointer-events-auto overflow-hidden"
    >
      {/* Ambient luxury glow rings in the background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full bg-radial from-gold/5 via-transparent to-transparent blur-[100px] pointer-events-none"></div>

      {/* The preloader logo container (shimmer removed from inside here) */}
      <div
        ref={logoRef}
        className="relative w-[85vw] h-[85vh] max-w-[280px] max-h-[280px] sm:max-w-[420px] sm:max-h-[420px] md:max-w-[620px] md:max-h-[620px] lg:max-w-[780px] lg:max-h-[780px] flex flex-col items-center justify-center opacity-0"
        style={{ transformOrigin: 'center center' }}
      >
        <img
          src="/assets/logo/LOGO (2).png"
          alt="Zoraya Gems Logo"
          className="w-full h-full object-contain drop-shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
        />
      </div>

      {/* NEW: Full-Screen Diagonal Shimmer Overlay */}
      <div
        ref={shimmerRef}
        className="absolute top-[-10vh] left-[-150vw] w-[150vw] h-[120vh] pointer-events-none -skew-x-[25deg] z-50"
        style={{
          // I slightly lowered the opacity of the white and gold here. 
          // Since it covers the whole screen now, full brightness might wash out the dark background.
          background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.05) 30%, rgba(212,175,87,0.15) 50%, rgba(255,255,255,0.05) 70%, rgba(255,255,255,0) 100%)'
        }}
      ></div>
    </div>
  );
}