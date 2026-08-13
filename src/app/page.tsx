"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const timelineData = [
  {
    id: 1,
    title: "Gracie Jiu-Jitsu",
    text: "Today BJJ is the planet's fastest growing martial art, with about 3 million practitioners, training for fitness, sport competition, personal growth, serious self-defence or MMA fighting.",
    logoShape: "circle",
    logoText: "GRACIE",
    logoTheme: "bg-amber-500 text-black border-amber-400",
    date: "TODAY",
  },
  {
    id: 2,
    title: "UFC",
    text: 'Starting in 1993 BJJ fighters shocked the world by defeating all comers in revolutionary new "style VS style", "no rules" and "no-holds-barred" reality fighting events — soon rebranded as MMA.',
    logoShape: "circle",
    logoText: "UFC",
    logoTheme: "bg-red-600 text-white border-red-500",
    date: "1993",
  },
  {
    id: 3,
    title: "U.S. Army",
    text: "In 1995 a single Army Ranger battalion began testing BJJ — by 2002 the entire US Army, the world's most powerful military, had officially adopted a BJJ based close combat program designated — MACP.",
    logoShape: "square",
    logoText: "U.S. ARMY",
    logoTheme: "bg-zinc-900 text-amber-500 border-amber-500",
    date: "1995 - 2002",
  },
  {
    id: 4,
    title: "IBJJF",
    text: "In 2002 sport BJJ exploded globally when the IBJJF formed and was soon organizing highly professional local, European, Asian and world championships — for recreational to pro-athletes.",
    logoShape: "square",
    logoText: "IBJJF",
    logoTheme: "bg-blue-700 text-white border-yellow-400",
    date: "2002",
  },
  {
    id: 5,
    title: "Tapout",
    text: 'By 2007 BJJ and MMA had transformed popular culture — iconic "fightwear" brands like TAPOUT achieved record sales while influencing how millions of people lived and dressed.',
    logoShape: "square",
    logoText: "TAPOUT",
    logoTheme: "bg-zinc-900 text-green-500 border-green-500",
    date: "2007",
  },
  {
    id: 6,
    title: "U.S. Air Force",
    text: "In 2008, due to the tremendous success of the Army's combatives system, during the Middle East wars, the US Air Force also officially adopted a BJJ-based close combat program — AFCP",
    logoShape: "square",
    logoText: "AIR FORCE",
    logoTheme: "bg-zinc-800 text-blue-400 border-blue-500",
    date: "2008",
  },
  {
    id: 7,
    title: "Special Operations",
    text: 'By 2010 BJJ was cleared for elite covert "black-ops" missions — the BJJ based SOCP (Special Operations Combatives Program) had become the first official combatives system for all US Special Forces.',
    logoShape: "circle",
    logoText: "US SOCOM",
    logoTheme: "bg-black text-amber-400 border-amber-400",
    date: "2010",
  },
  {
    id: 8,
    title: "John Wick",
    text: "2014 saw BJJ thrill massive theatrical audiences, when the movie JOHN WICK choreographed BJJ into spectacular action sequences — widely considered the best fight scenes ever filmed.",
    logoShape: "circle",
    logoText: "JOHN WICK",
    logoTheme: "bg-zinc-900 text-red-500 border-red-600",
    date: "2014",
  },
  {
    id: 9,
    title: "Pride FC",
    text: "BJJ fighters became international sports-stars as MMA spread exponentially — in 2016 MMA broke billion-dollar industry records while growing into the world's most popular professional combat sport.",
    logoShape: "square",
    logoText: "PRIDE FC",
    logoTheme: "bg-white text-black border-red-600",
    date: "2016",
  },
  {
    id: 10,
    title: "Olympic Games",
    text: "In 2018 sport BJJ debuted at the prestigious XVII Asian Games, this inclusion and recognition is considered one of the last steps before achieving the honour of full OLYMPIC GAMES event status.",
    logoShape: "circle",
    logoText: "OLYMPIC",
    logoTheme: "bg-white text-black border-yellow-500",
    date: "2018",
  },
  {
    id: 11,
    title: "FBI",
    text: "By 2021 BJJ had reinvented police defensive tactics — hundreds of departments, entire states like New Jersey and Federal agencies like the FBI had implemented BJJ training.",
    logoShape: "circle",
    logoText: "FBI",
    logoTheme: "bg-blue-900 text-yellow-400 border-yellow-400",
    date: "2021",
  },
  {
    id: 12,
    title: "Acai",
    text: "Even the world of diet and nutrition felt the influence of BJJ, after BJJ patriarch and dietician Carlos Gracie first popularized the famed Acai super berry.",
    logoShape: "circle",
    logoText: "ACAI",
    logoTheme: "bg-purple-900 text-white border-purple-500",
    date: "LIFESTYLE",
  },
];

const LogoPlaceholder = ({ shape, text, theme }: { shape: string; text: string; theme: string }) => {
  const isCircle = shape === "circle";
  return (
    <div
      className={cn(
        "flex items-center justify-center font-black text-center p-2 shadow-2xl transition-transform hover:scale-110 duration-300",
        isCircle ? "rounded-full w-32 h-32 md:w-40 md:h-40" : "rounded-xl w-32 h-32 md:w-40 md:h-40",
        "border-4",
        theme
      )}
    >
      <span className="text-sm md:text-base leading-tight tracking-tighter drop-shadow-md">
        {text}
      </span>
    </div>
  );
};

const TimelineItem = ({ item, index }: { item: typeof timelineData[0]; index: number }) => {
  const isEven = index % 2 === 0;
  
  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between w-full mb-16 md:mb-24 group">
      
      {/* Center timeline dot - hidden on mobile, visible on md+ */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-amber-500 hidden md:block border-4 border-zinc-950 z-10 shadow-[0_0_15px_rgba(245,158,11,0.7)] group-hover:scale-150 transition-transform duration-300"></div>

      {/* Mobile Layout (Column) */}
      <div className="md:hidden flex flex-col items-center w-full relative z-10 space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
        >
          <LogoPlaceholder shape={item.logoShape} text={item.logoText} theme={item.logoTheme} />
        </motion.div>
        <motion.div 
          className="bg-zinc-900/80 backdrop-blur-md p-6 rounded-2xl border border-zinc-800 shadow-xl w-full"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2, type: "spring", bounce: 0.4 }}
        >
          <span className="text-amber-500 font-bold text-sm tracking-widest uppercase mb-2 block">{item.date}</span>
          <p className="text-zinc-300 leading-relaxed text-sm">{item.text}</p>
        </motion.div>
      </div>

      {/* Desktop Layout (Alternating) */}
      <div className={cn(
        "hidden md:flex w-full items-center relative z-10",
        isEven ? "flex-row" : "flex-row-reverse"
      )}>
        
        {/* Logo Side */}
        <div className={cn("w-1/2 flex", isEven ? "justify-end pr-12 lg:pr-24" : "justify-start pl-12 lg:pl-24")}>
          <motion.div
            initial={{ opacity: 0, x: isEven ? -50 : 50, rotate: isEven ? -10 : 10 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, type: "spring", bounce: 0.5 }}
            className="relative"
          >
             <LogoPlaceholder shape={item.logoShape} text={item.logoText} theme={item.logoTheme} />
          </motion.div>
        </div>

        {/* Text Side */}
        <div className={cn("w-1/2 flex", isEven ? "justify-start pl-12 lg:pl-24" : "justify-end pr-12 lg:pr-24")}>
          <motion.div 
            className="bg-zinc-900/60 hover:bg-zinc-900/90 transition-colors backdrop-blur-xl p-8 rounded-2xl border border-zinc-800/50 shadow-2xl max-w-lg relative overflow-hidden group-hover:border-amber-500/30"
            initial={{ opacity: 0, x: isEven ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, type: "spring", bounce: 0.4, delay: 0.1 }}
          >
            {/* Subtle glow effect inside the card */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <span className="text-amber-500 font-bold text-sm tracking-widest uppercase mb-3 block">{item.date}</span>
            <p className="text-zinc-300 leading-relaxed text-base lg:text-lg">
              {item.text}
            </p>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default function BJJTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-hidden selection:bg-amber-500 selection:text-black">
      
      {/* Dynamic Background */}
      <motion.div 
        className="fixed inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at center, #3f3f46 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          y: backgroundY
        }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-zinc-950 via-zinc-950/80 to-zinc-950 pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 pt-32 pb-20 px-6 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 bg-gradient-to-br from-white via-zinc-200 to-zinc-600 bg-clip-text text-transparent">
            The Meteoric Rise of <span className="text-amber-500 bg-none drop-shadow-[0_0_20px_rgba(245,158,11,0.5)]">BJJ</span>
          </h1>
          <p className="text-lg md:text-2xl text-zinc-400 font-light max-w-2xl mx-auto">
            These are just some of the milestone events in the history of Brazilian Jiu-Jitsu.
          </p>
        </motion.div>
        
        <motion.div 
          className="mt-16 flex justify-center text-amber-500"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={40} className="opacity-50" />
        </motion.div>
      </header>

      {/* Timeline Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-20" ref={containerRef}>
        
        {/* Central Vertical Line (Desktop) */}
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-1 bg-gradient-to-b from-transparent via-zinc-800 to-transparent hidden md:block">
          <motion.div 
            className="w-full bg-amber-500 origin-top shadow-[0_0_10px_rgba(245,158,11,0.5)]"
            style={{ scaleY: scrollYProgress }}
          />
        </div>

        {/* Timeline Items */}
        <div className="relative">
          {timelineData.map((item, index) => (
            <TimelineItem key={item.id} item={item} index={index} />
          ))}
        </div>

      </main>

      {/* Footer / Call to Action */}
      <footer className="relative z-10 py-32 px-6 text-center bg-zinc-950 border-t border-zinc-900">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-8">
            Imagine what BJJ can do for <span className="text-amber-500">you</span>
          </h2>
          <p className="text-zinc-400 mb-12 text-lg leading-relaxed">
            If Brazilian Jiu-Jitsu can reinvent the world of professional sports, if it can better protect combat soldiers on the modern battlefield or inspire elite athletes to strive for Olympic glory... then imagine what it can do for you and the people you care about.
          </p>
          
          <button className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white uppercase tracking-widest bg-amber-600 rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(245,158,11,0.3)]">
            <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
            <span className="relative z-10 flex items-center gap-3">
              Join the BJJ Revolution
              <span className="bg-amber-500/20 px-2 py-1 rounded text-sm">778-552-3130</span>
            </span>
          </button>
        </motion.div>
      </footer>
    </div>
  );
}
