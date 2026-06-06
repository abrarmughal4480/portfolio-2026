"use client"
import { motion } from "framer-motion";
import { User } from 'lucide-react';
import Link from 'next/link';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex justify-between items-center px-8 py-4 border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50"
    >
      {/* Logo - Click to go top */}
      <Link 
        href="/"
        className="text-xl font-black tracking-tighter text-white cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        Muhammad Abrar
      </Link>

      {/* Nav Buttons */}
      <div className="hidden md:flex gap-2">
        <Link 
          href="/" 
          className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
        >
          Home
        </Link>
        <Link 
          href="/projects" 
          className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
        >
          Projects
        </Link>
        <Link 
          href="/#about" 
          className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-all"
        >
          About
        </Link>
      </div>

      {/* Login Button */}
      <Link 
        href="/login" 
        className="flex items-center gap-2 bg-white text-black px-5 py-2 rounded-lg text-sm font-bold hover:scale-105 transition-transform"
      >
        <User size={16} /> Login
      </Link>
    </motion.nav>
  );
};

export default Navbar;
