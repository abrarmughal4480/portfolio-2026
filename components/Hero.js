"use client"
import { motion } from "framer-motion";
import { Terminal, Cpu, ArrowUpRight } from "lucide-react";
import Script from "next/script";

const Hero = () => {
  const letterVariant = {
    initial: { y: 60, opacity: 0 },
    whileInView: { y: 0, opacity: 1, transition: { type: "spring", damping: 15, stiffness: 100 } }
  };

  const containerVariant = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.05 } }
  };

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center bg-black overflow-hidden px-6">
      
      {/* Spline Script & Viewer moved to direct child of section */}
      <Script type="module" src="https://unpkg.com/@splinetool/viewer@1.12.39/build/spline-viewer.js"></Script>
      <spline-viewer class="robot-3d" url="https://prod.spline.design/DaXNwB8KFORQZxNp/scene.splinecode"></spline-viewer>

      {/* Background Tech Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='www.w3.org fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4v-2H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />

      {/* Main Content Wrapper - No changes here */}
      <div className="flex flex-col items-center justify-center -mt-10 md:-mt-20"> 
        
        {/* Top Console Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.1 }}
          className="flex items-center gap-3 border border-white/10 bg-white/5 px-4 py-2 rounded-full mb-6 md:mb-10"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[9px] md:text-[10px] font-mono text-gray-400 tracking-widest uppercase">
            System Live: Jan_2026_Stable
          </span>
        </motion.div>
        
        {/* Main Title */}
        <motion.div 
          variants={containerVariant}
          initial="initial"
          whileInView="whileInView"
          viewport={{ amount: 0.1 }}
          className="relative z-10"
        >
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[9.5rem] font-black text-white leading-[0.85] tracking-tighter text-center">
            <motion.span variants={letterVariant} className="inline-block">CORE</motion.span> <br />
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600">
              ENGINEER
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ delay: 0.8, duration: 1 }}
                className="absolute -bottom-1 md:-bottom-2 left-0 h-[2px] md:h-1 bg-white/20"
              />
            </span>
          </h1>
        </motion.div>
        
        {/* Sub-content */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ amount: 0.1 }}
          className="mt-8 md:mt-12 flex flex-col md:flex-row items-center gap-6 md:gap-12 max-w-4xl px-4"
        >
          <div className="flex items-start gap-4 border-l-2 border-white/10 pl-6 hidden sm:flex">
            <Terminal className="text-gray-500 mt-1" size={18} />
            <p className="text-gray-400 font-mono text-xs md:text-sm text-left max-w-[280px]">
              <span className="text-white">root@abrar:~$</span> <br />
              Developing Next.js 16 systems with extreme performance.
            </p>
          </div>

          <div className="flex gap-3 md:gap-4 scale-90 md:scale-100">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group bg-white text-black px-6 md:px-8 py-3 md:py-4 rounded-sm font-black flex items-center gap-2 transition-all"
            >
              EXECUTE <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform" />
            </motion.button>
            
            <motion.button 
              whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
              className="border border-white/20 text-white px-6 md:px-8 py-3 md:py-4 rounded-sm font-black flex items-center gap-2"
            >
              <Cpu size={18} /> LOGS
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 md:bottom-10 text-gray-600 font-mono text-[9px] uppercase tracking-[0.4em]"
      >
        Scroll to initialize
      </motion.div>
    </section>
  );
};

export default Hero;
