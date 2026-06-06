"use client"
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter, ExternalLink, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-50px" }
  };

  return (
    <footer className="py-12 md:py-20 px-6 md:px-8 bg-white text-black border-t border-black/5">
      <div className="max-w-6xl mx-auto">
        {/* Main Grid: Mobile par 1 column, Desktop par 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12 mb-16">
          
          {/* Column 1: Brand & CTA */}
          <motion.div {...fadeInUp} className="md:col-span-2 text-left">
            <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tighter uppercase leading-tight md:leading-none">
              Let's build the <br /> 
              <span className="text-gray-400 italic">future together.</span>
            </h2>
            <a 
              href="mailto:abrarmughal4480@gmail.com" 
              className="group text-lg md:text-2xl font-bold flex items-center gap-2 hover:gap-4 transition-all break-words"
            >
              abrarmughal4480@gmail.com <ExternalLink size={20} className="md:opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </motion.div>

          {/* Column 2: Navigation Links */}
          <motion.div {...fadeInUp} transition={{ delay: 0.1 }}>
            <h4 className="font-mono text-[10px] md:text-xs font-bold uppercase mb-4 md:mb-6 text-gray-400 tracking-[0.2em]">Navigation</h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 md:space-y-3 font-medium">
              <li>
                <Link href="/" className="inline-block py-1 text-black hover:underline uppercase text-[11px] tracking-widest">Home</Link>
              </li>
              <li>
                <Link href="/#about" className="inline-block py-1 text-black hover:underline uppercase text-[11px] tracking-widest">About</Link>
              </li>
              <li>
                <Link href="/projects" className="inline-block py-1 text-black hover:underline uppercase text-[11px] tracking-widest">Projects</Link>
              </li>
              <li>
                <a href="#" className="inline-block py-1 text-black hover:underline uppercase text-[11px] tracking-widest">Privacy</a>
              </li>
            </ul>
          </motion.div>

          {/* Column 3: Trust/Certificates */}
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
            <h4 className="font-mono text-[10px] md:text-xs font-bold uppercase mb-4 md:mb-6 text-gray-400 tracking-[0.2em]">Verification</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[13px] font-bold">
                <ShieldCheck size={18} className="text-blue-600 flex-shrink-0" />
                <span>AWS Certified</span>
              </div>
              <div className="flex items-center gap-3 text-[13px] font-bold">
                <ShieldCheck size={18} className="text-blue-600 flex-shrink-0" />
                <span>Meta Full-Stack</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar: Mobile par stacked aur center aligned */}
        <div className="border-t border-black/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Social Icons */}
          <div className="flex gap-4 md:gap-6">
            <a href="#" className="p-3 bg-gray-50 hover:bg-black hover:text-white rounded-full transition-all border border-black/5"><Github size={20}/></a>
            <a href="#" className="p-3 bg-gray-50 hover:bg-black hover:text-white rounded-full transition-all border border-black/5"><Linkedin size={20}/></a>
            <a href="#" className="p-3 bg-gray-50 hover:bg-black hover:text-white rounded-full transition-all border border-black/5"><Twitter size={20}/></a>
            <a href="mailto:abrarmughal4480@gmail.com" className="p-3 bg-gray-50 hover:bg-black hover:text-white rounded-full transition-all border border-black/5"><Mail size={20}/></a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-gray-400 mb-1">
              Update: January 2026
            </p>
            <p className="text-xs md:text-sm font-bold">
              © 2026 ABRAR — ALL RIGHTS RESERVED
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
