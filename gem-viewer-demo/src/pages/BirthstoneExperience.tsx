import { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { GEMS } from '../data/gems';
import GemViewer from '../GemViewer';
import { ArrowLeft, Sparkles } from 'lucide-react';

interface ZodiacResult {
  sign: string;
  stone: string;
  traits: string[];
  planet: string;
  element: string;
}

interface ConstellationData {
  points: [number, number][];
  lines: [number, number][];
}

const CONSTELLATIONS: Record<string, ConstellationData> = {
  Aries: { points: [[40,80],[100,70],[150,100],[165,130]], lines: [[0,1],[1,2],[2,3]] },
  Taurus: { points: [[30,40],[70,70],[100,85],[140,100],[170,120],[100,120],[110,150]], lines: [[0,1],[1,2],[2,3],[3,4],[2,5],[5,6]] },
  Gemini: { points: [[50,50],[90,50],[130,60],[150,70],[50,120],[90,125],[130,130],[150,140]], lines: [[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[0,4],[2,6]] },
  Cancer: { points: [[100,40],[100,90],[70,130],[130,130]], lines: [[0,1],[1,2],[1,3]] },
  Leo: { points: [[150,150],[100,140],[60,110],[50,70],[80,50],[110,60],[110,90],[150,100]], lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0]] },
  Virgo: { points: [[60,40],[80,70],[100,90],[120,110],[150,100],[160,130],[110,140],[80,120],[60,100]], lines: [[0,1],[1,2],[2,3],[3,4],[3,5],[5,6],[6,7],[7,8],[8,2]] },
  Libra: { points: [[100,40],[60,100],[140,100],[100,150]], lines: [[0,1],[0,2],[1,2],[1,3],[2,3]] },
  Scorpio: { points: [[80,50],[100,60],[120,75],[115,100],[90,110],[70,130],[80,155],[105,160],[125,145]], lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8]] },
  Sagittarius: { points: [[50,80],[80,60],[110,55],[140,70],[130,100],[95,110],[70,105],[95,140],[120,130]], lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[5,7],[7,8]] },
  Capricorn: { points: [[40,60],[80,55],[140,70],[160,110],[130,140],[80,130],[50,100]], lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[1,5]] },
  Aquarius: { points: [[40,60],[70,55],[100,70],[130,65],[60,100],[90,95],[120,110],[150,105]], lines: [[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[1,4],[2,5]] },
  Pisces: { points: [[30,40],[60,50],[90,70],[120,100],[150,130],[160,160],[130,165],[110,150],[60,110],[40,125]], lines: [[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[7,3],[2,8],[8,9]] },
};

const STONE_HEX: Record<string, string> = {
  diamond: '#B9F2FF', ruby: '#E0115F', emerald: '#50C878', amethyst: '#9966CC',
  lapis: '#26619C', opal: '#A8C3BC', garnet: '#9B111E', aquamarine: '#7FFFD4',
  moonstone: '#F0EAD6', peridot: '#9DC183', sapphire: '#0F52BA', topaz: '#FFC87C',
  turquoise: '#40E0D0',
};

const MONTHS = [
  { name: 'January', short: 'JAN', days: 31, stone: 'garnet' },
  { name: 'February', short: 'FEB', days: 29, stone: 'amethyst' },
  { name: 'March', short: 'MAR', days: 31, stone: 'aquamarine' },
  { name: 'April', short: 'APR', days: 30, stone: 'diamond' },
  { name: 'May', short: 'MAY', days: 31, stone: 'emerald' },
  { name: 'June', short: 'JUN', days: 30, stone: 'moonstone' },
  { name: 'July', short: 'JUL', days: 31, stone: 'ruby' },
  { name: 'August', short: 'AUG', days: 31, stone: 'peridot' },
  { name: 'September', short: 'SEP', days: 30, stone: 'sapphire' },
  { name: 'October', short: 'OCT', days: 31, stone: 'opal' },
  { name: 'November', short: 'NOV', days: 30, stone: 'topaz' },
  { name: 'December', short: 'DEC', days: 31, stone: 'lapis' },
];

const ZODIACS = [
  { sign: 'Aries', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19, planet: 'Mars', element: 'Fire', traits: ['Courageous', 'Pioneering', 'Passionate', 'Luminous'] },
  { sign: 'Taurus', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20, planet: 'Venus', element: 'Earth', traits: ['Grounded', 'Patient', 'Resilient', 'Majestic'] },
  { sign: 'Gemini', startMonth: 5, startDay: 21, endMonth: 6, endDay: 20, planet: 'Mercury', element: 'Air', traits: ['Curious', 'Adaptable', 'Dynamic', 'Expressive'] },
  { sign: 'Cancer', startMonth: 6, startDay: 21, endMonth: 7, endDay: 22, planet: 'Moon', element: 'Water', traits: ['Intuitive', 'Nurturing', 'Compassionate', 'Radiant'] },
  { sign: 'Leo', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22, planet: 'Sun', element: 'Fire', traits: ['Magnanimous', 'Creative', 'Regal', 'Luminous'] },
  { sign: 'Virgo', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22, planet: 'Mercury', element: 'Earth', traits: ['Analytical', 'Elegant', 'Meticulous', 'Pure'] },
  { sign: 'Libra', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22, planet: 'Venus', element: 'Air', traits: ['Harmonious', 'Refined', 'Diplomatic', 'Balanced'] },
  { sign: 'Scorpio', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21, planet: 'Pluto', element: 'Water', traits: ['Intense', 'Mystical', 'Passionate', 'Resilient'] },
  { sign: 'Sagittarius', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21, planet: 'Jupiter', element: 'Fire', traits: ['Philosophical', 'Bold', 'Generous', 'Luminous'] },
  { sign: 'Capricorn', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19, planet: 'Saturn', element: 'Earth', traits: ['Disciplined', 'Ambitious', 'Patient', 'Timeless'] },
  { sign: 'Aquarius', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18, planet: 'Uranus', element: 'Air', traits: ['Visionary', 'Original', 'Philanthropic', 'Independent'] },
  { sign: 'Pisces', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20, planet: 'Neptune', element: 'Water', traits: ['Dreamy', 'Empathic', 'Artistic', 'Ethereal'] },
];

function getZodiacData(month: number, day: number): ZodiacResult {
  const zodiac = ZODIACS.find((z) => {
    if (month === z.startMonth && day >= z.startDay) return true;
    if (month === z.endMonth && day <= z.endDay) return true;
    return false;
  }) || ZODIACS[9];

  return {
    sign: zodiac.sign,
    stone: MONTHS[month - 1].stone,
    traits: zodiac.traits,
    planet: zodiac.planet,
    element: zodiac.element,
  };
}

const ZODIAC_ICONS: Record<string, React.ReactNode> = {
  Aries: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <path d="M50,90 L50,45 C50,30 30,20 20,40 C12,55 25,65 35,55 M50,45 C50,30 70,20 80,40 C88,55 75,65 65,55" />
      <circle cx="50" cy="90" r="3" className="fill-[#D4AF37]" />
      <circle cx="20" cy="40" r="3" className="fill-[#D4AF37]" />
      <circle cx="80" cy="40" r="3" className="fill-[#D4AF37]" />
    </svg>
  ),
  Taurus: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <circle cx="50" cy="60" r="22" />
      <path d="M22,35 C30,22 42,28 50,38 C58,28 70,22 78,35" />
      <circle cx="50" cy="38" r="3" className="fill-[#D4AF37]" />
    </svg>
  ),
  Gemini: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <path d="M30,20 L70,20 M30,80 L70,80 M42,20 L42,80 M58,20 L58,80 M35,28 L65,28 M35,72 L65,72" />
    </svg>
  ),
  Cancer: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <circle cx="35" cy="40" r="12" />
      <circle cx="65" cy="60" r="12" />
      <path d="M35,28 C55,28 75,45 75,55 M65,72 C45,72 25,55 25,45" />
    </svg>
  ),
  Leo: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <circle cx="28" cy="65" r="10" />
      <path d="M36,58 C42,40 60,35 68,48 C75,58 64,80 82,75" />
    </svg>
  ),
  Virgo: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <path d="M25,30 L25,75 M25,40 C30,28 42,28 42,45 L42,75 M42,40 C47,28 58,28 58,45 L58,75 C58,75 66,78 72,60 C78,42 66,42 66,55 L66,85" />
    </svg>
  ),
  Libra: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <path d="M20,80 L80,80 M20,68 L38,68 C42,50 58,50 62,68 L80,68" />
    </svg>
  ),
  Scorpio: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <path d="M25,30 L25,70 M25,40 C30,28 40,28 40,45 L40,70 M40,40 C45,28 55,28 55,45 L55,70 C55,70 65,55 70,68 L76,62 M70,68 L78,76" />
    </svg>
  ),
  Sagittarius: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <path d="M25,75 L75,25 M75,25 L50,25 M75,25 L75,50 M35,45 L55,65" />
      <circle cx="75" cy="25" r="3.5" className="fill-[#D4AF37]" />
    </svg>
  ),
  Capricorn: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <path d="M25,35 L40,75 L55,45 C65,30 78,40 70,58 C64,72 55,65 52,58" />
    </svg>
  ),
  Aquarius: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <path d="M20,38 L32,26 L44,38 L56,26 L68,38 L80,26 M20,58 L32,46 L44,58 L56,46 L68,58 L80,46" />
    </svg>
  ),
  Pisces: (
    <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-[#D4AF37] fill-none stroke-[3]">
      <path d="M30,20 C42,40 42,60 30,80 M70,20 C58,40 58,60 70,80 M20,50 L80,50" />
      <circle cx="30" cy="20" r="3" className="fill-[#D4AF37]" />
      <circle cx="70" cy="20" r="3" className="fill-[#D4AF37]" />
    </svg>
  ),
};

const renderTinyConstellation = (sign: string) => {
  const c = CONSTELLATIONS[sign];
  if (!c) return null;
  return (
    <svg width="40" height="40" viewBox="0 0 200 200" className="stroke-[#D4AF37] fill-none stroke-[3]">
      {c.lines.map(([i, j], idx) => (
        <line key={idx} x1={c.points[i][0]} y1={c.points[i][1]} x2={c.points[j][0]} y2={c.points[j][1]} opacity="0.55" />
      ))}
      {c.points.map(([x, y], idx) => (
        <circle key={idx} cx={x} cy={y} r="7" fill="#FAFAFA" opacity="0.95" />
      ))}
    </svg>
  );
};

export default function BirthstoneExperience() {
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(6); // Default: July
  const [selectedDay, setSelectedDay] = useState(22);
  const [viewState, setViewState] = useState<'dial' | 'results'>('dial');

  const dialContainerRef = useRef<HTMLDivElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const constellationLinesRef = useRef<(SVGLineElement | null)[]>([]);

  const selectedMonthObj = MONTHS[selectedMonthIdx];

  // Keep day bound to month limits
  useEffect(() => {
    if (selectedDay > selectedMonthObj.days) {
      setSelectedDay(selectedMonthObj.days);
    }
  }, [selectedMonthIdx, selectedMonthObj.days, selectedDay]);

  // Stage Transitions
  const handleReveal = () => {
    if (!dialContainerRef.current) return;
    gsap.to(dialContainerRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      ease: 'power2.inOut',
      onComplete: () => {
        setViewState('results');
      },
    });
  };

  const handleBackToDial = () => {
    if (!resultsContainerRef.current) return;
    gsap.to(resultsContainerRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.6,
      ease: 'power2.inOut',
      onComplete: () => {
        setViewState('dial');
      },
    });
  };

  // Entrance animations for states
  useEffect(() => {
    if (viewState === 'results' && resultsContainerRef.current) {
      gsap.fromTo(resultsContainerRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
      );

      gsap.fromTo('.results-card',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.1, delay: 0.2 }
      );

      constellationLinesRef.current.forEach((line, idx) => {
        if (!line) return;
        const length = line.getTotalLength();
        gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(line, { strokeDashoffset: 0, duration: 0.8, delay: 0.5 + idx * 0.1, ease: 'power2.inOut' });
      });
    } else if (viewState === 'dial' && dialContainerRef.current) {
      gsap.fromTo(dialContainerRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
      );
    }
  }, [viewState]);

  const dateMonthNum = selectedMonthIdx + 1;
  const result = getZodiacData(dateMonthNum, selectedDay);
  const gemKey = result.stone;
  const gem = GEMS[gemKey];
  const accentColor = STONE_HEX[gemKey] || '#D4AF37';

  const DIAL_ZODIACS = [
    'Capricorn', 'Aquarius', 'Pisces', 'Aries', 'Taurus', 'Gemini', 
    'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius'
  ];

  return (
    <div className="relative w-full min-h-screen bg-[#050505] text-[#FAFAFA] overflow-hidden font-sans flex flex-col justify-start items-center pb-32 md:pb-48">
      
      {/* Starry particle overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-40" />
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white opacity-20"
            style={{
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${4 + Math.random() * 5}s ease-in-out infinite alternate`,
              animationDelay: `${Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      <section className="w-full px-6 sm:px-8 md:px-16 lg:px-28 xl:px-36 mx-5 sm:mx-8 md:mx-auto max-w-7xl relative z-10 flex flex-col justify-start items-center pb-36 md:pb-44 flex-grow">
        {/* Hard clearance for fixed navbar and oversized logo */}
        <div className="w-full h-36 md:h-52 lg:h-64 shrink-0 pointer-events-none"></div>
      {/* ── STAGE 1: Celestial Dial ── */}
      {viewState === 'dial' && (
        <div ref={dialContainerRef} className="dial-container w-full flex flex-col items-center z-10 py-6 md:py-16 px-0 flex-grow justify-center gap-10 md:gap-18 lg:gap-24 mx-3 sm:mx-5 md:mx-0">
          
          {/* Centered Page Title Block */}
          <div className="text-center select-none relative z-50 mb-8 md:mb-16">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wide text-white leading-tight font-light uppercase mb-6 md:mb-10" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              CELESTIAL DIAL
            </h1>
            <p className="font-sans text-xs sm:text-sm md:text-base font-light text-white/50 max-w-md mx-auto leading-relaxed mt-3 md:mt-5">
              Align your date of birth to reveal your zodiac resistance and discover the custom-faceted stone that anchors your stellar energy.
            </p>
          </div>

          {/* Central Astrolabe Selector Area */}
          <div className="flex flex-col items-center justify-center my-auto relative">
            
            {/* Ambient Nebula Glow behind the dial */}
            <div className="absolute w-[240px] h-[240px] xs:w-[280px] xs:h-[280px] sm:w-[340px] sm:h-[340px] md:w-[540px] md:h-[540px] lg:w-[600px] lg:h-[600px] rounded-full bg-[#D4AF37]/5 blur-[80px] md:blur-[120px] pointer-events-none z-0 will-change-transform" />

            {/* Main Astrolabe Bezel Container */}
            <div className="relative w-[260px] h-[260px] xs:w-[300px] xs:h-[300px] sm:w-[360px] sm:h-[360px] md:w-[480px] md:h-[480px] lg:w-[520px] lg:h-[520px] rounded-full flex items-center justify-center select-none group/dial shadow-[0_30px_70px_rgba(0,0,0,0.95),inset_0_2px_4px_rgba(255,255,255,0.15)] z-10"
              style={{
                background: 'linear-gradient(135deg, #2a2b2f 0%, #111215 20%, #4a4c50 40%, #111215 55%, #888a8f 70%, #111215 85%, #2a2b2f 100%)'
              }}
            >
              {/* Outer Gold Ring */}
              <div className="absolute inset-[1.5%] rounded-full shadow-[inset_0_2px_4px_rgba(255,255,255,0.3),0_4px_12px_rgba(0,0,0,0.6)] pointer-events-none z-1"
                style={{
                  background: 'linear-gradient(135deg, #a67c1e 0%, #f1e4a3 25%, #bd983c 50%, #fdf5c4 75%, #a67c1e 100%)'
                }}
              />

              {/* 1. Zodiac Track (Layer 1 - Bottom) */}
              <div className="absolute inset-[2%] rounded-full overflow-hidden border border-[#D4AF37]/15 z-10"
                style={{
                  background: 'radial-gradient(circle at center, #16171b 0%, #07080a 100%)'
                }}
              >
                {/* Fine tick marks and dashed track */}
                <div className="absolute inset-4 rounded-full border border-dashed border-white/5 animate-[spin_180s_linear_infinite] pointer-events-none" />
                <div className="absolute inset-8 rounded-full border border-[#D4AF37]/10 flex items-center justify-center pointer-events-none">
                  <div className="absolute w-[101%] h-[101%] rounded-full border border-dashed border-[#D4AF37]/20 animate-[spin_100s_linear_infinite_reverse]" />
                </div>
                
                {/* Zodiac slices (static) */}
                {DIAL_ZODIACS.map((sign, idx) => {
                  const angle = idx * 30;
                  const isActive = selectedMonthIdx === idx;
                  return (
                    <div
                      key={sign}
                      className="absolute inset-0 pointer-events-none"
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      {/* Radial Divider Line (rotated by 15deg to sit at segment boundaries) */}
                      <div 
                        className="absolute top-0 left-1/2 w-[1px] h-1/2 bg-gradient-to-b from-[#D4AF37]/25 via-[#D4AF37]/5 to-transparent origin-bottom"
                        style={{ transform: 'rotate(15deg)' }}
                      />

                      <div 
                        className={`absolute top-[4%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 transition-all duration-[800ms] ${
                          isActive ? 'opacity-100 scale-105' : 'opacity-45'
                        }`}
                      >
                        <div className={`w-6 h-6 flex items-center justify-center transition-all duration-500 ${
                          isActive ? 'filter drop-shadow-[0_0_10px_#D4AF37]' : ''
                        }`}>
                          <div className="scale-[0.42] xs:scale-[0.52] md:scale-[0.58] lg:scale-[0.62] origin-center flex items-center justify-center">
                            {ZODIAC_ICONS[sign]}
                          </div>
                        </div>

                        {/* Tiny Constellation */}
                        <div className="w-8 h-8 flex items-center justify-center scale-[0.5] xs:scale-[0.65] md:scale-[0.72] lg:scale-[0.78] -mt-1 opacity-80">
                          {renderTinyConstellation(sign)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 2. Middle Gold Ring */}
              <div className="absolute inset-[12%] rounded-full p-[1px] z-20 pointer-events-none shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
                style={{
                  background: 'linear-gradient(135deg, #a67c1e 0%, #f1e4a3 25%, #bd983c 50%, #fdf5c4 75%, #a67c1e 100%)'
                }}
              />

              {/* 3. Month Track (Layer 2 - Concentric Overlay) */}
              <div 
                className="absolute inset-[12.5%] rounded-full overflow-hidden transition-transform duration-[1200ms] ease-out z-30 shadow-[inset_0_2px_4px_rgba(255,255,255,0.15),inset_0_-2px_4px_rgba(0,0,0,0.3)]"
                style={{ 
                  background: 'linear-gradient(135deg, #7a7b80 0%, #d1d2d6 25%, #8f9095 50%, #f0f1f5 75%, #7a7b80 100%)',
                  transform: `rotate(${-selectedMonthIdx * 30}deg)`
                }}
              >
                {/* Month Buttons arranged in 30deg slices */}
                {MONTHS.map((m, idx) => {
                  const angle = idx * 30;
                  const isActive = selectedMonthIdx === idx;
                  return (
                    <div
                      key={m.name}
                      className="absolute inset-0 pointer-events-none"
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      {/* Active Month white curved highlight pill background */}
                      {isActive && (
                        <div className="absolute top-[2%] left-1/2 -translate-x-1/2 w-[56px] xs:w-[72px] md:w-[96px] lg:w-[108px] h-[18px] xs:h-[24px] md:h-[32px] lg:h-[36px] bg-white border border-[#D4AF37]/30 rounded-sm shadow-md z-0" />
                      )}
                      
                      <button
                        onClick={() => setSelectedMonthIdx(idx)}
                        className={`absolute top-[4.5%] left-1/2 -translate-x-1/2 font-serif text-[8px] xs:text-[9px] md:text-[11px] lg:text-[12px] tracking-[1.5px] uppercase cursor-pointer transition-all duration-300 pointer-events-auto select-none whitespace-nowrap z-10 py-1 px-2.5 xs:py-1.5 xs:px-3.5 ${
                          isActive 
                            ? 'text-black font-semibold scale-105' 
                            : 'text-black/55 hover:text-black/90'
                        }`}
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {m.name}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* 4. Inner Gold Ring */}
              <div className="absolute inset-[20.5%] rounded-full p-[1px] z-40 pointer-events-none shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
                style={{
                  background: 'linear-gradient(135deg, #a67c1e 0%, #f1e4a3 25%, #bd983c 50%, #fdf5c4 75%, #a67c1e 100%)'
                }}
              />

              {/* 5. Day Track (Layer 3 - Concentric Overlay) */}
              <div 
                className="absolute inset-[21%] rounded-full overflow-hidden transition-transform duration-[1200ms] ease-out z-50 shadow-[inset_0_4px_15px_rgba(0,0,0,0.95)]"
                style={{ 
                  background: 'radial-gradient(circle at center, #1b1c20 0%, #0b0c0e 100%)',
                  transform: `rotate(${-(selectedDay - 1) * (360 / selectedMonthObj.days)}deg)`
                }}
              >
                {/* Days arranged in circular pattern */}
                {[...Array(selectedMonthObj.days)].map((_, i) => {
                  const d = i + 1;
                  const angle = (d - 1) * (360 / selectedMonthObj.days);
                  const isActive = selectedDay === d;
                  return (
                    <div
                      key={d}
                      className="absolute inset-0 pointer-events-none"
                      style={{ transform: `rotate(${angle}deg)` }}
                    >
                      {/* Tick line separating days */}
                      <div 
                        className="absolute top-0 left-1/2 w-[1px] h-[10%] bg-white/10 origin-bottom"
                        style={{ transform: `rotate(${(360 / selectedMonthObj.days) / 2}deg)` }}
                      />

                      <button
                        onClick={() => setSelectedDay(d)}
                        className={`absolute top-[4.5%] left-1/2 -translate-x-1/2 font-mono text-[7px] xs:text-[8px] md:text-[10px] lg:text-[11px] cursor-pointer transition-all duration-300 pointer-events-auto select-none z-10 py-0.5 px-1 xs:py-1 xs:px-2.5 ${
                          isActive 
                            ? 'text-white font-bold scale-110 drop-shadow-[0_0_8px_#D4AF37]' 
                            : 'text-white/40 hover:text-white/80'
                        }`}
                      >
                        {d}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* 6. Center Gold Ring */}
              <div className="absolute inset-[30.5%] rounded-full p-[2px] shadow-[0_6px_25px_rgba(0,0,0,0.85)] flex items-center justify-center z-60 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, #a67c1e 0%, #f1e4a3 25%, #bd983c 50%, #fdf5c4 75%, #a67c1e 100%)'
                }}
              />

              {/* 7. Center Glass Lens (Layer 4 - Concentric Overlay) */}
              <div className="absolute inset-[31%] rounded-full flex flex-col items-center justify-center overflow-hidden z-70 shadow-[inset_0_4px_12px_rgba(255,255,255,0.15),inset_0_-4px_12px_rgba(0,0,0,0.6),0_8px_32px_rgba(0,0,0,0.9)] select-none">
                {/* Marble/Obsidian backdrop */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_60%)] pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#1b1c22] to-[#0a0b0e] z-0 pointer-events-none" />
                
                {/* Reflection highlights */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.08] pointer-events-none z-10" />
                <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/[0.04] to-transparent rotate-45 pointer-events-none z-10" />

                {/* Readout */}
                <div className="flex flex-col items-center justify-center text-center relative z-20 pointer-events-none select-none">
                  <span className="font-serif font-light text-[#FDF4DC]/50 text-[8px] xs:text-[10px] md:text-xs tracking-[1.5px] xs:tracking-[2.5px] uppercase mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {selectedMonthObj.name}
                  </span>
                  <span className="font-serif font-light text-white text-lg xs:text-2xl md:text-4xl tracking-wide leading-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {selectedDay}
                  </span>
                </div>
              </div>

              {/* Golden Pointer Triangle pointing DOWN at 12 o'clock to Month */}
              <div className="absolute top-[12.5%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-80 pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-2.5 h-2.5 fill-[#D4AF37] rotate-180 drop-shadow-[0_0_4px_rgba(212,175,55,0.6)]">
                  <polygon points="50,20 20,80 80,80" />
                </svg>
              </div>

              {/* Golden Pointer Triangle pointing UP at 12 o'clock to Day */}
              <div className="absolute top-[21%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-80 pointer-events-none">
                <svg viewBox="0 0 100 100" className="w-2.5 h-2.5 fill-[#D4AF37] drop-shadow-[0_0_4px_rgba(212,175,55,0.6)]">
                  <polygon points="50,20 20,80 80,80" />
                </svg>
              </div>

            </div>

          </div>

          <button
            onClick={handleReveal}
            className="relative px-12 py-4 xs:px-16 xs:py-5 md:px-20 md:py-6 rounded-full border border-white/20 bg-black/60 font-serif font-medium text-xs xs:text-sm md:text-base uppercase tracking-[5px] text-white hover:text-black hover:bg-[#D4AF37] hover:border-[#D4AF37]/60 cursor-pointer transition-all duration-500 hover:shadow-[0_0_35px_rgba(212,175,55,0.25)] group overflow-hidden"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1200ms] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              Reveal My Destiny <Sparkles className="w-4 h-4" />
            </span>
          </button>

        </div>
      )}

      {/* ── STAGE 2: Birthstone Discovery Dashboard ── */}
      {viewState === 'results' && (
        <div ref={resultsContainerRef} className="results-container max-w-7xl w-full flex flex-col items-center z-10 py-6 md:py-16 px-0 flex-grow justify-center gap-10 md:gap-18 lg:gap-24 mx-3 sm:mx-5 md:mx-0">
          
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/5 pb-6 md:pb-10 mb-8 md:mb-16 px-3 sm:px-5 md:px-0">
            <button
              onClick={handleBackToDial}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:border-[#D4AF37]/30 bg-white/[0.02] text-xs font-mono text-white/60 hover:text-[#D4AF37] cursor-pointer transition-all duration-300 min-h-[44px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Change Date
            </button>
            <div className="text-center md:text-right">
              <span className="font-mono text-[9px] uppercase tracking-[3px] text-white/60 block mb-2">SELECTED CYCLE</span>
              <span className="font-serif text-lg text-[#D4AF37]/90 uppercase tracking-widest font-semibold">
                {selectedMonthObj.name} {selectedDay}, 1990
              </span>
            </div>
          </div>

          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch relative">

            {/* Left Card: Zodiac sign and explanation */}
            <div className="results-card lg:col-span-3 bg-black/40 backdrop-blur-xl border border-[#D4AF37]/20 rounded-2xl p-7 sm:p-9 md:p-12 lg:p-14 mx-3 sm:mx-5 md:mx-0 flex flex-col gap-12 shadow-[0_12px_40px_rgba(0,0,0,0.5)] min-h-[380px] justify-between relative group/card">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-10 pointer-events-none transition-opacity duration-500 group-hover/card:opacity-15 will-change-transform" style={{ background: accentColor }} />
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[3px] text-white/60 block mb-8">RESONANCE FIELD</span>
                <div className="mb-6 flex items-center justify-center bg-white/[0.02] border border-white/5 w-20 h-20 rounded-full mx-auto shadow-inner relative">
                  <div className="absolute inset-1.5 rounded-full border border-dashed border-[#D4AF37]/10" />
                  {ZODIAC_ICONS[result.sign]}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-center mb-8 tracking-wide text-white">
                  {result.sign}
                </h3>
                <p className="font-sans text-sm text-white/70 leading-relaxed font-light text-center max-w-md mx-auto mt-2">
                  As an expression of <span className="font-medium text-white/80">{result.sign}</span>, your cosmic frequency is uniquely aligned with the crystalline lattice of <span style={{ color: accentColor }} className="font-semibold">{gem.name}</span>. The gemstone acts as a grounding lens for your ruling planet, channeling the raw potential of the universe directly into your path.
                </p>
              </div>
              <div className="border-t border-white/5 pt-8 text-center">
                <span className="font-mono text-[9px] uppercase tracking-[2px] text-[#D4AF37]/50 block mb-1">RULING PLANET</span>
                <span className="font-serif text-lg text-white/80">{result.planet}</span>
              </div>
            </div>

            {/* Center Canvas container with GemViewer */}
            <div className="lg:col-span-6 flex flex-col items-center gap-12 md:gap-14 relative mx-3 sm:mx-5 md:mx-0">
              
              <div 
                className="absolute w-[240px] h-[240px] xs:w-[320px] xs:h-[320px] md:w-[480px] md:h-[480px] rounded-full blur-[80px] md:blur-[140px] opacity-25 pointer-events-none transition-all duration-[1200ms] will-change-transform"
                style={{
                  background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)`,
                }}
              />

              <div className="results-card w-[calc(100%-24px)] sm:w-[calc(100%-40px)] md:w-full h-[300px] md:h-[480px] relative z-10 pointer-events-auto rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
                <Canvas camera={{ position: [0, 0, 3], fov: 42 }} gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}>
                  <Suspense fallback={null}>
                    <group scale={1.25}>
                      <GemViewer gemType={gemKey} />
                    </group>
                    <ContactShadows position={[0, -1.25, 0]} opacity={0.65} scale={6} blur={2.4} far={1.5} />
                  </Suspense>
                  <OrbitControls enablePan={false} enableZoom={true} minDistance={1.8} maxDistance={4.0} />
                </Canvas>
                
                <div className="absolute top-5 left-6 font-mono text-[8px] uppercase tracking-[2px] text-white/20 pointer-events-none">
                  3D Viewport · Drag to rotate
                </div>
                <div className="absolute bottom-5 right-6 font-mono text-[8px] uppercase tracking-[2px] text-white/20 pointer-events-none">
                  Refractive Index: {gem.refractiveIndex}
                </div>
              </div>

              {/* Bottom Cards for Traits (positioned naturally) */}
              <div className="w-full flex flex-col sm:flex-row justify-between gap-6 md:gap-10 z-20 px-0 mx-3 sm:mx-5 md:mx-0">
                
                <div className="results-card flex-grow w-full sm:w-[48%] bg-black/50 backdrop-blur-xl border border-[#D4AF37]/15 rounded-2xl p-7 sm:p-9 md:p-10 mx-3 sm:mx-5 md:mx-0 shadow-xl hover:-translate-y-0.5 transition-transform duration-300 flex flex-col justify-center">
                  <span className="font-mono text-[10px] md:text-xs uppercase tracking-[3px] text-white/70 block mb-8">TRAITS & VIRTUES</span>
                  <ul className="flex flex-col gap-3">
                    {result.traits.slice(0, 2).map((t) => (
                      <li key={t} className="flex items-center gap-2 text-sm md:text-base font-serif italic text-white/95">
                        <span className="text-[#D4AF37] text-xs">✦</span> {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="results-card flex-grow w-full sm:w-[48%] bg-black/50 backdrop-blur-xl border border-[#D4AF37]/15 rounded-2xl p-7 sm:p-9 md:p-10 mx-3 sm:mx-5 md:mx-0 shadow-xl hover:-translate-y-0.5 transition-transform duration-300 flex flex-col justify-center">
                  <span className="font-mono text-[10px] md:text-xs uppercase tracking-[3px] text-white/70 block mb-8">TRAITS & ENERGY</span>
                  <ul className="flex flex-col gap-3">
                    {result.traits.slice(2, 4).map((t) => (
                      <li key={t} className="flex items-center gap-2 text-sm md:text-base font-serif italic text-white/95">
                        <span className="text-[#D4AF37] text-xs">✦</span> {t}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>

            {/* Right Card: Constellation map */}
            <div className="results-card lg:col-span-3 bg-black/40 backdrop-blur-xl border border-[#D4AF37]/20 rounded-2xl p-7 sm:p-9 md:p-12 lg:p-14 mx-3 sm:mx-5 md:mx-0 flex flex-col gap-12 shadow-[0_12px_40px_rgba(0,0,0,0.5)] min-h-[380px] justify-between relative group/card">
              <div className="absolute top-0 left-0 w-32 h-32 rounded-full blur-[60px] opacity-10 pointer-events-none transition-opacity duration-500 group-hover/card:opacity-15 will-change-transform" style={{ background: accentColor }} />
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[3px] text-white/60 block mb-8">STELLAR MAP</span>
                
                <div className="relative w-48 h-48 xs:w-60 xs:h-60 md:w-64 md:h-64 border border-white/5 rounded-full flex items-center justify-center mx-auto mb-6 bg-white/[0.01]">
                  <div className="absolute inset-2 rounded-full border border-dashed border-[#D4AF37]/5 animate-[spin_40s_linear_infinite]" />
                  {(() => {
                    const c = CONSTELLATIONS[result.sign];
                    if (!c) return null;
                    return (
                      <svg width="200" height="200" viewBox="0 0 200 200" className="overflow-visible relative z-10 w-[200px] h-[200px]">
                        {c.lines.map(([i, j], idx) => (
                          <line
                            key={idx}
                            ref={(el) => { constellationLinesRef.current[idx] = el; }}
                            x1={c.points[i][0]}
                            y1={c.points[i][1]}
                            x2={c.points[j][0]}
                            y2={c.points[j][1]}
                            stroke={accentColor}
                            strokeWidth="1.5"
                            strokeOpacity="0.45"
                            strokeLinecap="round"
                          />
                        ))}
                        {c.points.map(([x, y], idx) => (
                          <g key={idx}>
                            <circle cx={x} cy={y} r="2.5" fill="#FAFAFA" opacity="0.9" />
                            <circle cx={x} cy={y} r="7.5" fill={accentColor} fillOpacity="0.12" className="animate-ping" style={{ animationDuration: `${3.5 + idx * 0.5}s` }} />
                          </g>
                        ))}
                      </svg>
                    );
                  })()}
                </div>

                <h4 className="font-mono text-xs text-center uppercase tracking-[2.5px] text-white/80 mb-8">
                  CONSTELLATION MAP
                </h4>
                <p className="font-sans text-xs text-white/70 text-center leading-relaxed font-light mt-2">
                  Aligns energy wavelengths with your ruling celestial sphere.
                </p>
              </div>

              <div className="border-t border-white/5 pt-8 flex justify-between items-center px-2">
                <div className="text-center">
                  <span className="font-mono text-[9px] uppercase tracking-[1.5px] text-white/60 block mb-1">ELEMENT</span>
                  <span className="font-serif text-sm font-semibold uppercase text-gold">{result.element}</span>
                </div>
                <div className="w-[1px] h-6 bg-white/5" />
                <div className="text-center">
                  <span className="font-mono text-[9px] uppercase tracking-[1.5px] text-white/60 block mb-1">STRUCTURE</span>
                  <span className="font-serif text-sm font-semibold uppercase text-gold">Faceted</span>
                </div>
              </div>
            </div>

          </div>

          {/* Jewelry CTA block */}
          <div className="results-card w-full max-w-2xl bg-gradient-to-b from-[#0A0B10]/80 to-transparent border border-white/5 rounded-3xl p-7 sm:p-9 md:p-10 lg:p-12 text-center mt-10 md:mt-16 flex flex-col items-center gap-8 md:gap-10 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-32 bg-[#D4AF37]/5 blur-[50px] pointer-events-none will-change-transform" />
            <div className="relative z-10">
              <h3 className="font-serif text-2xl sm:text-3xl font-light text-white mb-8 uppercase tracking-wide">
                Cosmic {gem.name} Jewelry
              </h3>
              <p className="text-sm text-white/55 max-w-md mx-auto leading-relaxed mt-3">
                Discover bespoke gemstone cuts aligned to your birth chart energy fields. Handcrafted in solid gold.
              </p>
            </div>
            
            <a
              href="#inquire"
              className="relative z-10 px-8 py-4 rounded-full border border-gold/40 bg-gold text-xs font-bold uppercase tracking-[2.5px] text-black hover:bg-transparent hover:text-gold hover:shadow-[0_0_30px_rgba(212,175,55,0.25)] transition-all duration-300 min-h-[44px] flex items-center justify-center cursor-pointer"
            >
              Explore {gem.name} Jewelry
            </a>
          </div>

        </div>
      )}
    </section>
  </div>
  );
}
