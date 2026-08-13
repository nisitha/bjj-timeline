"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// --- Custom SVGs converted to React Components --- //

const SvgGracie = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#fbbf24', color: '#000000' }}>
    <path d="M50 10 L90 80 L10 80 Z" fill="none" stroke="currentColor" strokeWidth="6" />
    <text x="50" y="65" fontSize="34" fontFamily="'Teko', sans-serif" fontWeight="bold" textAnchor="middle" fill="currentColor">G</text>
  </svg>
);

const SvgUFC = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#dc2626', color: '#ffffff' }}>
    <text x="50" y="62" fontSize="44" fontFamily="'Teko', sans-serif" fontWeight="bold" textAnchor="middle" fill="currentColor">UFC</text>
  </svg>
);

const SvgArmy = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#111827', color: '#fbbf24' }}>
    <polygon points="50,15 61,39 92,39 67,58 76,89 50,71 24,89 33,58 8,39 39,39" fill="currentColor" />
  </svg>
);

const SvgIBJJF = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#1d4ed8', color: '#ffffff' }}>
    <circle cx="50" cy="50" r="35" fill="none" stroke="#fbbf24" strokeWidth="4" />
    <path d="M50 25 L75 65 L25 65 Z" fill="none" stroke="#fbbf24" strokeWidth="4" />
    <text x="50" y="60" fontSize="22" fontFamily="'Teko', sans-serif" fontWeight="bold" textAnchor="middle" fill="currentColor">IBJJF</text>
  </svg>
);

const SvgTapout = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#18181b', color: '#22c55e' }}>
    <path d="M20 30 L80 30 M50 30 L50 80" fill="none" stroke="currentColor" strokeWidth="12" />
    <text x="50" y="55" fontSize="22" fontFamily="'Teko', sans-serif" fontWeight="bold" textAnchor="middle" fill="currentColor">TAPOUT</text>
  </svg>
);

const SvgAirForce = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#1e3a8a', color: '#ffffff' }}>
    <path d="M50 20 L90 40 L50 80 L10 40 Z" fill="currentColor" />
    <path d="M20 40 L50 15 L80 40" fill="none" stroke="#fbbf24" strokeWidth="6" />
  </svg>
);

const SvgSOCOM = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#000000', color: '#fbbf24' }}>
    <path d="M50 15 L70 45 L60 45 L60 85 L40 85 L40 45 L30 45 Z" fill="currentColor" />
  </svg>
);

const SvgJohnWick = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#18181b', color: '#dc2626' }}>
    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="4" />
    <text x="50" y="62" fontSize="44" fontFamily="'Teko', sans-serif" fontWeight="bold" textAnchor="middle" fill="currentColor">JW</text>
  </svg>
);

const SvgPride = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#ffffff', color: '#000000' }}>
    <path d="M15 45 L40 20 L50 35 L85 10 L60 70 L45 55 L15 80 Z" fill="#dc2626" />
    <text x="50" y="58" fontSize="34" fontFamily="'Teko', sans-serif" fontWeight="bold" textAnchor="middle" fill="currentColor">PRIDE</text>
  </svg>
);

const SvgOlympic = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#ffffff' }}>
    <circle cx="30" cy="40" r="14" fill="none" stroke="#2563eb" strokeWidth="4" />
    <circle cx="50" cy="40" r="14" fill="none" stroke="#000000" strokeWidth="4" />
    <circle cx="70" cy="40" r="14" fill="none" stroke="#dc2626" strokeWidth="4" />
    <circle cx="40" cy="55" r="14" fill="none" stroke="#eab308" strokeWidth="4" />
    <circle cx="60" cy="55" r="14" fill="none" stroke="#16a34a" strokeWidth="4" />
  </svg>
);

const SvgFBI = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#0f172a', color: '#fbbf24' }}>
    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="6 6" />
    <rect x="47" y="20" width="6" height="50" fill="currentColor" />
    <path d="M25 40 L47 40 M53 40 L75 40 M25 40 L35 60 L15 60 Z M75 40 L85 60 L65 60 Z" fill="currentColor" stroke="currentColor" strokeWidth="2" />
    <text x="50" y="85" fontSize="20" fontFamily="'Teko', sans-serif" fontWeight="bold" textAnchor="middle" fill="#ffffff">FBI</text>
  </svg>
);

const SvgAcai = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full block" style={{ backgroundColor: '#4c1d95', color: '#ffffff' }}>
    <circle cx="40" cy="55" r="16" fill="currentColor" />
    <circle cx="65" cy="45" r="14" fill="currentColor" />
    <circle cx="55" cy="70" r="18" fill="currentColor" />
    <path d="M50 45 Q30 15 50 10 Q70 15 50 45" fill="#4ade80" />
  </svg>
);

const timelineData = [
  {
    id: 1, title: "Gracie Jiu-Jitsu", date: "TODAY",
    text: "Today BJJ is the planet's fastest growing martial art, with about 3 million practitioners, training for fitness, sport competition, personal growth, serious self-defence or MMA fighting.",
    svg: <SvgGracie />, shape: "circle"
  },
  {
    id: 2, title: "UFC", date: "1993",
    text: 'Starting in 1993 BJJ fighters shocked the world by defeating all comers in revolutionary new "style VS style", "no rules" and "no-holds-barred" reality fighting events — soon rebranded as MMA.',
    svg: <SvgUFC />, shape: "circle"
  },
  {
    id: 3, title: "U.S. Army", date: "1995 - 2002",
    text: "In 1995 a single Army Ranger battalion began testing BJJ — by 2002 the entire US Army, the world's most powerful military, had officially adopted a BJJ based close combat program designated — MACP.",
    svg: <SvgArmy />, shape: "square"
  },
  {
    id: 4, title: "IBJJF", date: "2002",
    text: "In 2002 sport BJJ exploded globally when the IBJJF formed and was soon organizing highly professional local, European, Asian and world championships — for recreational to pro-athletes.",
    svg: <SvgIBJJF />, shape: "square"
  },
  {
    id: 5, title: "Tapout", date: "2007",
    text: 'By 2007 BJJ and MMA had transformed popular culture — iconic "fightwear" brands like TAPOUT achieved record sales while influencing how millions of people lived and dressed.',
    svg: <SvgTapout />, shape: "square"
  },
  {
    id: 6, title: "U.S. Air Force", date: "2008",
    text: "In 2008, due to the tremendous success of the Army's combatives system, during the Middle East wars, the US Air Force also officially adopted a BJJ-based close combat program — AFCP.",
    svg: <SvgAirForce />, shape: "square"
  },
  {
    id: 7, title: "US SOCOM", date: "2010",
    text: 'By 2010 BJJ was cleared for elite covert "black-ops" missions — the BJJ based SOCP (Special Operations Combatives Program) had become the first official combatives system for all US Special Forces.',
    svg: <SvgSOCOM />, shape: "circle"
  },
  {
    id: 8, title: "John Wick", date: "2014",
    text: "2014 saw BJJ thrill massive theatrical audiences, when the movie JOHN WICK choreographed BJJ into spectacular action sequences — widely considered the best fight scenes ever filmed.",
    svg: <SvgJohnWick />, shape: "circle"
  },
  {
    id: 9, title: "Pride FC", date: "2016",
    text: "BJJ fighters became international sports-stars as MMA spread exponentially — in 2016 MMA broke billion-dollar industry records while growing into the world's most popular professional combat sport.",
    svg: <SvgPride />, shape: "square"
  },
  {
    id: 10, title: "Olympic Games", date: "2018",
    text: "In 2018 sport BJJ debuted at the prestigious XVII Asian Games, this inclusion and recognition is considered one of the last steps before achieving the honour of full OLYMPIC GAMES event status.",
    svg: <SvgOlympic />, shape: "circle"
  },
  {
    id: 11, title: "FBI", date: "2021",
    text: "By 2021 BJJ had reinvented police defensive tactics — hundreds of departments, entire states like New Jersey and Federal agencies like the FBI had implemented BJJ training.",
    svg: <SvgFBI />, shape: "circle"
  },
  {
    id: 12, title: "Lifestyle", date: "LIFESTYLE",
    text: "Even the world of diet and nutrition felt the influence of BJJ, after BJJ patriarch and dietician Carlos Gracie first popularized the famed Acai super berry.",
    svg: <SvgAcai />, shape: "circle"
  }
];

export default function TimelinePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress for the center glowing line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"]
  });
  
  // Transform scroll progress from 0-1 to a percentage height
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="relative min-h-screen text-white bg-[#0b0c10] overflow-hidden font-sans selection:bg-amber-400 selection:text-black">
      
      {/* Cinematic Background Layers */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #1a1f35 0%, #0b0c10 100%)' }}
      ></div>
      <div 
        className="fixed top-[-10%] left-[-20%] w-[90vw] h-[90vw] z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(153, 27, 27, 0.5) 0%, transparent 60%)',
          filter: 'blur(120px)'
        }}
      ></div>
      <div 
        className="fixed bottom-[-10%] right-[-20%] w-[80vw] h-[80vw] z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(251, 191, 36, 0.35) 0%, transparent 60%)',
          filter: 'blur(120px)'
        }}
      ></div>
      <div 
        className="fixed inset-0 z-[2] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, transparent 20%, rgba(11, 12, 16, 0.98) 100%)'
        }}
      ></div>
      <div 
        className="fixed inset-0 z-[3] pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)"/%3E%3C/svg%3E')`
        }}
      ></div>

      {/* Header Section */}
      <header className="relative z-10 pt-32 pb-20 px-6 text-center max-w-5xl mx-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-heading text-6xl md:text-8xl uppercase tracking-wider mb-2 leading-none font-bold">
            The Meteoric Rise of <br className="md:hidden"/>
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(251,191,36,0.5)] ml-2 md:ml-0">BJJ</span>
          </h1>
          <p className="text-lg md:text-2xl text-slate-300 max-w-2xl mx-auto mt-6 font-light">
            A timeline of monumental milestones defining modern martial arts.
          </p>
        </motion.div>
      </header>

      {/* Timeline Container */}
      <main ref={containerRef} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20 pb-40">
        
        {/* Central Vertical Glow Line (Desktop Only) */}
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[3px] bg-neutral-900/50 hidden md:block rounded-full">
          <motion.div 
            className="w-full rounded-full bg-gradient-to-b from-amber-400 via-orange-500 to-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.8),0_0_40px_rgba(249,115,22,0.6)]"
            style={{ height: lineHeight }}
          />
        </div>

        {/* Timeline Items */}
        <div className="relative flex flex-col gap-16 md:gap-24">
          {timelineData.map((item, index) => {
            const isEven = index % 2 === 0;
            const flexDirDesktop = isEven ? 'md:flex-row' : 'md:flex-row-reverse';
            const alignLogo = isEven ? 'md:justify-end md:pr-12 lg:pr-24' : 'md:justify-start md:pl-12 lg:pl-24';
            const alignCard = isEven ? 'md:justify-start md:pl-12 lg:pl-24' : 'md:justify-end md:pr-12 lg:pr-24';
            
            // Strict structural dimensions for inline badges
            const logoClass = item.shape === 'circle' 
              ? 'rounded-full w-32 h-32 md:w-48 md:h-48' 
              : 'rounded-2xl w-32 h-32 md:w-48 md:h-48';

            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={`relative flex flex-col items-center w-full mb-12 md:mb-0 ${flexDirDesktop}`}
              >
                {/* Active Pulsing Indicator Dot */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-amber-400 hidden md:block border-[3px] border-[#0b0c10] z-10 shadow-[0_0_20px_rgba(251,191,36,1)] animate-[pulse_1.5s_cubic-bezier(0.4,0,0.6,1)_infinite]" />

                {/* SVG Badge Side */}
                <div className={`w-full md:w-1/2 flex justify-center ${alignLogo} mb-6 md:mb-0 z-10 group`}>
                  <div className={`relative flex items-center justify-center ${logoClass} overflow-hidden border-[3px] border-white/10 group-hover:border-amber-400 transition-all duration-500 transform group-hover:scale-[1.03] group-hover:-translate-y-2 group-hover:shadow-[0_0_35px_rgba(251,191,36,0.6)]`}>
                    {item.svg}
                    
                    {/* Dark gradient overlay so the title text pops */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10]/90 via-[#0b0c10]/20 to-transparent"></div>
                    <div className="absolute bottom-4 left-0 w-full text-center px-2">
                      <span className="font-heading text-xl md:text-2xl text-white font-bold tracking-widest drop-shadow-[0_4px_4px_rgba(0,0,0,1)] uppercase leading-tight bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent group-hover:text-white transition-colors duration-300">
                        {item.title}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Glassmorphism Card */}
                <div className={`w-full md:w-1/2 flex justify-center ${alignCard} z-10 group cursor-default`}>
                  {/* Semi-transparent dark background, backdrop blur, crisp 1px white border */}
                  <div className="bg-[#0b0c10]/50 backdrop-blur-xl p-8 md:p-10 rounded-2xl border border-white/20 shadow-2xl max-w-xl w-full relative transition-all duration-500 transform group-hover:-translate-y-2 group-hover:border-amber-400/60 group-hover:shadow-[0_0_40px_rgba(251,191,36,0.25)]">
                    
                    {/* Subtle accent glow bar on top of card */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-amber-400 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-t-2xl"></div>

                    <span className="font-heading bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent text-xl font-bold tracking-widest uppercase mb-4 block drop-shadow-[0_0_15px_rgba(251,191,36,0.3)]">
                      {item.date}
                    </span>
                    <p className="text-slate-300 font-sans font-light leading-relaxed text-base md:text-[17px]">
                      {item.text}
                    </p>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
