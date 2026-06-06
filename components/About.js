"use client"
import { motion } from "framer-motion";
import { MapPin, Clock, Code2, Coffee, Zap, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";

const About = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date().toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit' });
      setTime(now);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" }
  };

  return (
    <section id="about" className="py-16 md:py-24 px-6 md:px-8 bg-black text-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-5xl font-black mb-10 md:mb-16 tracking-tighter italic"
        >
          SYSTEM.INFO
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          
          {/* Main Bio Box - Focus on Experience and 100+ Projects */}
          <motion.div 
            {...fadeInUp}
            className="md:col-span-2 border-2 border-white/10 p-6 md:p-8 rounded-3xl bg-[#0a0a0a]"
          >
            <h3 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
              <Code2 className="text-gray-400" size={20} /> THE DEVELOPER ARCHIVE
            </h3>
            <p className="text-gray-400 leading-relaxed text-base md:text-lg">
              Since 2022, I have been engineering high-performance digital solutions. With over <span className="text-white font-bold underline decoration-gray-500">100+ successful projects</span> delivered, I specialize in transforming complex business requirements into seamless <span className="text-white font-semibold">Full-Stack experiences</span>. 
              <br /><br className="hidden md:block" />
              I don't just write code; I build scalable infrastructure using <span className="text-white font-semibold">Next.js 16</span> and modern Web3 protocols. My approach is simple: **Precision at Speed.**
            </p>
          </motion.div>

          {/* Location/Time Box */}
          <motion.div 
            {...fadeInUp}
            transition={{ delay: 0.1 }}
            className="border-2 border-white/10 p-6 md:p-8 rounded-3xl bg-white text-black flex flex-col justify-between min-h-[200px] md:min-h-full"
          >
            <div>
              <div className="flex justify-between items-start">
                <MapPin size={28} />
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-black text-white px-2 py-1 rounded">Open for Work</span>
              </div>
              <h4 className="text-xl md:text-2xl font-bold mt-4">Global Reach, Local Roots.</h4>
            </div>
            <div className="mt-6">
              <div className="text-3xl md:text-4xl font-black font-mono tracking-tighter flex items-center gap-2">
                <Clock size={20} /> {time}
              </div>
              <p className="text-[10px] font-bold opacity-60 uppercase">Pakistan Standard Time (2026)</p>
            </div>
          </motion.div>

          {/* Skills/Tools Box */}
          <motion.div 
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="border-2 border-white/10 p-6 md:p-8 rounded-3xl bg-[#111]"
          >
            <h4 className="font-bold text-gray-500 mb-4 uppercase text-[10px] tracking-[0.2em]">Core Stack</h4>
            <div className="flex flex-wrap gap-2">
              {["Next.js 16", "React", "TypeScript", "Node.js", "Tailwind", "PostgreSQL"].map(skill => (
                <span key={skill} className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[11px] font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Work Ethic Box - Highlighting Speed and Quality */}
          <motion.div 
            {...fadeInUp}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 border-2 border-white/10 p-6 md:p-8 rounded-3xl bg-gradient-to-br from-black to-[#0c0c0c] flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 group"
          >
            <div className="p-4 bg-white/5 rounded-2xl">
              <Zap size={32} className="text-yellow-500 animate-pulse" />
            </div>
            <div>
              <p className="text-gray-400 text-xs uppercase tracking-widest mb-1">Professional Commitment</p>
              <h4 className="text-lg md:text-xl font-bold italic text-white/90">
                Driven by dead-lines, fueled by precision. 
              </h4>
              <p className="text-sm text-gray-500 mt-1">
                I prioritize rapid deployment without sacrificing code integrity. Every project is a mission.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
