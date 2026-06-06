"use client"
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { allProjects } from "../app/data";

// --- 1. Project Specific UI Previews ---

const KeyLockerPreview = () => (
  <div className="w-36 h-36 bg-zinc-900 border border-white/20 rounded-xl p-4 text-white flex flex-col items-center justify-center shadow-2xl">
    <div className="w-10 h-7 rounded-t-full border-2 border-white/40"></div>
    <div className="w-14 h-10 bg-white/10 border border-white/20 rounded-b-md flex items-center justify-center mt-1">
      <div className="w-2 h-2 bg-yellow-500 rounded-full" />
    </div>
    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5 }} className="text-[9px] mt-2 font-mono tracking-widest">
      LOCKED
    </motion.div>
  </div>
);

const BlogPreview = () => (
  <div className="w-40 h-40 bg-white rounded-xl shadow-2xl overflow-hidden text-black">
    <div className="h-8 bg-black/80 text-white flex items-center px-3 text-[10px] font-bold">BLOG</div>
    <div className="p-3 space-y-2">
      <div className="h-3 w-3/4 bg-gray-200 rounded" />
      <div className="h-2 w-full bg-gray-200 rounded" />
      <div className="h-2 w-5/6 bg-gray-200 rounded" />
      <motion.div animate={{ width: ['0%', '100%', '30%'] }} transition={{ repeat: Infinity, duration: 3 }} className="h-1 bg-black/20 rounded" />
    </div>
  </div>
);

const GamePreview = () => (
  <div className="w-40 h-40 bg-[#0A0A0A] border border-white/10 rounded-xl p-4 text-white flex flex-col items-center justify-between shadow-2xl">
    <div className="w-full h-16 bg-black rounded flex items-center justify-center">
      <motion.div whileTap={{ scale: 0.9 }} className="w-8 h-8 bg-green-500 rounded-full" />
    </div>
    <div className="flex gap-2">
      <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 1 }} className="w-3 h-3 bg-red-500 rounded" />
      <motion.div animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-3 h-3 bg-blue-500 rounded" />
      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 1.1 }} className="w-3 h-3 bg-yellow-500 rounded" />
    </div>
    <div className="text-[9px] font-mono tracking-widest">ARCADE</div>
  </div>
);
const MusicPlayerPreview = () => (
  <div className="w-40 h-40 bg-zinc-900 border border-green-500/20 rounded-lg p-3 flex flex-col justify-between">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-green-700 rounded shadow-lg" />
      <div>
        <div className="h-2 w-20 bg-green-500 rounded" />
        <div className="h-1.5 w-16 bg-gray-500 rounded mt-1" />
      </div>
    </div>
    <div className="space-y-1">
      <motion.div animate={{ width: ['0%', '70%', '0%'] }} transition={{ repeat: Infinity, duration: 4 }} className="h-0.5 bg-green-500 shadow-md" />
      <div className="h-0.5 w-full bg-white/20" />
    </div>
    <div className="flex justify-center gap-4 text-white">
      <span className="text-xs">⏮</span>
      <motion.span whileTap={{ scale: 0.8 }} className="text-sm">▶</motion.span>
      <span className="text-xs">⏭</span>
    </div>
  </div>
);

const JobPortalPreview = () => (
  <div className="w-40 h-40 bg-white shadow-2xl rounded-lg p-3 space-y-2 overflow-hidden text-black">
    <div className="flex justify-between items-center">
      <div className="w-6 h-6 bg-blue-700 rounded flex items-center justify-center text-white font-bold text-xs">in</div>
      <div className="h-2 w-1/4 bg-gray-300 rounded" />
    </div>
    <div className="h-2 w-3/4 bg-gray-300 rounded" />
    <div className="space-y-1 mt-3">
      <div className="h-2 w-full bg-gray-200 rounded" />
      <div className="h-2 w-5/6 bg-gray-200 rounded" />
    </div>
    <div className="mt-4 flex items-center gap-2">
      <div className="h-6 w-6 bg-green-500 rounded-full" />
      <div className="h-2 w-1/2 bg-gray-400 rounded" />
    </div>
  </div>
);

const RealEstatePreview = () => (
  <div className="relative w-40 h-40 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-4 flex items-center justify-center text-black">
    <div className="grid grid-cols-2 gap-1 w-full h-full">
      <div className="bg-white/70 border border-gray-400 p-1 flex items-center justify-center text-[8px]">Kitchin</div>
      <div className="bg-white/70 border border-gray-400 p-1 flex items-center justify-center text-[8px]">Lounge</div>
      <div className="bg-white/70 border border-gray-400 col-span-2 p-1 flex items-center justify-center text-[8px]">Bedroom</div>
    </div>
    <motion.div animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-1 right-1 text-xs text-blue-600">📍 Map</motion.div>
  </div>
);

const MapPreview = () => (
  <div className="relative w-40 h-40 rounded-lg overflow-hidden border border-white/10 bg-[#0B0B0B]">
    <div className="absolute top-2 left-2 right-2 h-5 bg-white/10 rounded px-2 text-[8px] flex items-center text-white">Search location</div>
    <div className="absolute inset-0 mt-7">
      <div className="absolute inset-0 bg-[linear-gradient(#1e293b33_1px,transparent_1px),linear-gradient(90deg,#1e293b33_1px,transparent_1px)] bg-[size:20px_20px] opacity-40" />
      <motion.div animate={{ y: [0, -2, 0] }} transition={{ repeat: Infinity, duration: 1.2 }} className="absolute inset-0 flex items-center justify-center text-xl">📍</motion.div>
      <motion.div animate={{ width: ['10%', '70%', '10%'] }} transition={{ repeat: Infinity, duration: 3 }} className="absolute left-6 right-6 top-16 h-0.5 bg-blue-500/70 rounded" />
    </div>
    <div className="absolute bottom-1 right-1 text-[9px] text-white/60">Map</div>
  </div>
);

const RideSharePreview = () => (
  <div className="w-40 h-40 bg-white rounded-lg p-3 border border-gray-200 text-black">
    <div className="space-y-1">
      <div className="h-4 bg-gray-200 rounded px-1 text-[8px] flex items-center">Pickup</div>
      <div className="h-4 bg-gray-200 rounded px-1 text-[8px] flex items-center">Dropoff</div>
    </div>
    <div className="relative mt-2 h-14 bg-gray-50 border border-gray-300 rounded">
      <div className="absolute left-3 top-3 w-2 h-2 bg-green-500 rounded-full" />
      <div className="absolute right-3 bottom-3 w-2 h-2 bg-red-500 rounded-full" />
      <motion.div animate={{ width: ['10%', '80%', '10%'] }} transition={{ repeat: Infinity, duration: 3 }} className="absolute left-5 top-7 h-0.5 bg-blue-600 rounded" />
    </div>
    <div className="mt-2 grid grid-cols-3 gap-1 text-[8px]">
      <div className="border border-gray-300 rounded p-1"><div>Go</div><div className="font-bold">Rs 250</div></div>
      <div className="border border-gray-300 rounded p-1"><div>Mini</div><div className="font-bold">Rs 320</div></div>
      <div className="border border-gray-300 rounded p-1"><div>Bike</div><div className="font-bold">Rs 120</div></div>
    </div>
    <div className="mt-2 flex justify-between items-center text-[9px]">
      <div className="font-bold">Total: Rs 320</div>
      <div className="bg-black text-white px-2 py-1 rounded">Book</div>
    </div>
  </div>
);

const TaxiPreview = () => (
  <div className="w-40 h-40 bg-white rounded-lg p-3 border border-gray-200 text-black">
    <div className="flex items-center gap-1 text-[8px]">
      <div className="h-4 flex-1 bg-gray-200 rounded px-1 flex items-center">From</div>
      <div className="h-4 flex-1 bg-gray-200 rounded px-1 flex items-center">To</div>
    </div>
    <div className="relative mt-2 h-16 bg-gray-50 border border-gray-300 rounded">
      <div className="absolute left-3 top-3 w-2 h-2 bg-green-500 rounded-full" />
      <div className="absolute right-3 bottom-3 w-2 h-2 bg-red-500 rounded-full" />
      <motion.div animate={{ width: ['15%', '85%', '15%'] }} transition={{ repeat: Infinity, duration: 3.2 }} className="absolute left-5 top-8 h-0.5 bg-blue-600 rounded" />
    </div>
    <div className="mt-2 grid grid-cols-2 gap-1 text-[8px]">
      <div className="border border-gray-300 rounded p-1"><div>Standard</div><div className="font-bold">Rs 300</div></div>
      <div className="border border-gray-300 rounded p-1"><div>Premium</div><div className="font-bold">Rs 480</div></div>
    </div>
    <div className="mt-2 flex justify-between items-center text-[9px]">
      <div className="font-bold">Total: Rs 300</div>
      <div className="bg-black text-white px-2 py-1 rounded">Book</div>
    </div>
  </div>
);

const HealthPreview = () => (
  <div className="w-40 h-40 bg-[#111] border border-white/10 rounded-lg p-3 text-white">
    <div className="text-[9px] uppercase font-bold tracking-widest">Health</div>
    <div className="mt-1 text-2xl font-black">50 Steps</div>
    <div className="h-2 bg-white/10 rounded mt-2">
      <div style={{ width: '50%' }} className="h-2 bg-green-500 rounded" />
    </div>
    <div className="mt-2 text-[8px] text-white/70">Target today</div>
    <div className="mt-2 grid grid-cols-2 gap-2 text-[8px]">
      <div className="bg-white/5 border border-white/10 rounded p-2 text-center">Calories</div>
      <div className="bg-white/5 border border-white/10 rounded p-2 text-center">Heart</div>
    </div>
  </div>
);

const TaskManagerPreview = () => (
  <div className="w-40 h-40 bg-indigo-900/10 border border-indigo-500/20 rounded-lg p-3 flex gap-2">
    <div className="flex-1 bg-[#0A0A0A] p-1.5 rounded space-y-2 text-white">
      <div className="h-1.5 w-3/4 bg-white/20 rounded" />
      <div className="h-8 bg-indigo-600/30 border border-indigo-600 rounded shadow-md text-[9px] p-1">Task 1</div>
      <div className="h-8 bg-white/5 rounded text-[9px] p-1">Task 2</div>
    </div>
    <div className="flex-1 bg-[#0A0A0A] p-1.5 rounded space-y-2 text-white">
      <div className="h-1.5 w-3/4 bg-white/20 rounded" />
      <div className="h-8 bg-white/5 rounded text-[9px] p-1">Review</div>
    </div>
  </div>
);

const EcommercePreview = () => (
  <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }} className="w-32 h-40 bg-white rounded-lg shadow-2xl p-3 flex flex-col gap-2 relative overflow-hidden">
    <div className="absolute top-2 right-2 h-2 w-4 bg-red-500 rounded-full" />
    <div className="h-4 w-full bg-black/10 rounded" />
    <div className="flex gap-2 mt-2"><div className="h-12 w-1/2 bg-gray-200 rounded" /><div className="h-12 w-1/2 bg-gray-200 rounded" /></div>
    <div className="mt-auto h-5 w-full bg-black rounded flex items-center justify-center text-[7px] text-white font-bold">ADD TO CART</div>
  </motion.div>
);

const Web3Preview = () => (
  <div className="w-40 h-40 bg-black border border-white/20 rounded-lg p-4 font-mono text-[10px] text-green-400 shadow-xl">
    <p>status: connected</p><p>wallet: 0x...aB1f</p>
    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }} className="mt-2 text-white">_</motion.p>
    <div className="mt-4 flex justify-between"><span>ETH</span><span>2.45</span></div>
    <div className="h-12 w-full mt-4 bg-green-900/30 rounded" />
  </div>
);

const UIUXPreview = () => (
  <div className="relative w-44 h-36 bg-[#111] border border-white/10 rounded-xl overflow-hidden shadow-2xl flex">
    <div className="w-8 border-r border-white/5 bg-white/5 flex flex-col items-center py-2 gap-3">
      <div className="w-4 h-4 bg-blue-500 rounded-sm" />
      <div className="w-4 h-4 border border-white/20 rounded-full" />
      <div className="w-4 h-4 border border-white/20 rotate-45" />
      <div className="mt-auto w-4 h-4 bg-white/10 rounded-sm" />
    </div>
    <div className="flex-1 relative bg-[#0A0A0A] p-2">
      <motion.div drag dragConstraints={{ left: 0, right: 80, top: 0, bottom: 60 }} animate={{ x: [0, 20, 0], y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute top-4 left-4 w-16 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg cursor-grab active:cursor-grabbing shadow-lg flex items-center justify-center text-[8px] font-bold">BOX</motion.div>
      <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-6 right-4 w-12 h-12 border-2 border-dashed border-blue-500 rounded-full" />
      <motion.div animate={{ x: [0, 40, 10], y: [0, 30, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute z-20 text-white pointer-events-none"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" /></svg></motion.div>
    </div>
  </div>
);

const AIPreview = () => (
  <div className="relative w-32 h-32 flex items-center justify-center bg-blue-900/10 rounded-full">
    <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.2, 0.5, 0.2] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute w-20 h-20 bg-blue-500/30 rounded-full blur-xl" />
    <div className="text-blue-400 font-mono text-[9px] animate-pulse border border-blue-500/30 p-2 rounded">AI_PROCESSING</div>
  </div>
);

const CryptoPreview = () => (
  <div className="w-36 h-32 bg-zinc-900 border border-yellow-500/20 rounded-xl p-3 shadow-2xl text-white">
    <div className="flex justify-between items-center mb-4"><div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-black text-[10px] font-bold">₿</div><div className="text-[9px] text-green-400 font-mono">+$420.69</div></div>
    <div className="flex items-end gap-1 h-12">
      {[40, 70, 45, 90, 65].map((h, i) => (<motion.div key={i} initial={{ height: 0 }} animate={{ height: h + '%' }} transition={{ delay: i * 0.1, repeat: Infinity, duration: 2, repeatType: 'reverse' }} className="flex-1 bg-yellow-500/40 rounded-t-sm" />))}
    </div>
  </div>
);

const FitnessPreview = () => (
  <div className="w-32 h-32 flex flex-col items-center justify-center bg-red-500/5 rounded-full border border-red-500/10">
    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 0.8 }} className="text-3xl mb-1">❤️</motion.div>
    <div className="text-[10px] font-mono text-red-500">82 BPM</div>
  </div>
);

const SaasPreview = () => (
  <div className="w-40 h-32 bg-[#111] border border-white/10 rounded-lg p-2 overflow-hidden shadow-inner">
    <div className="flex gap-1 mb-2"><div className="w-1.5 h-1.5 rounded-full bg-white/20" /><div className="w-1.5 h-1.5 rounded-full bg-white/20" /></div>
    <div className="space-y-2">
      <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2, repeat: Infinity }} className="h-1.5 bg-indigo-500/40 rounded" />
      <div className="h-6 w-full bg-white/5 rounded border border-white/5" />
      <div className="grid grid-cols-2 gap-2"><div className="h-4 bg-white/5 rounded" /><div className="h-4 bg-white/5 rounded" /></div>
    </div>
  </div>
);

const SocialMediaPreview = ({ title = "Abrarbook" }) => (
  <div className="w-40 h-40 bg-white shadow-2xl rounded-lg flex flex-col overflow-hidden text-black">
    <div className="bg-blue-600 p-2 flex justify-between items-center text-white">
      <div className="w-4 h-4 bg-blue-400 rounded-full" />
      <span className="text-[10px] font-bold">{title}</span>
      <div className="w-4 h-4 bg-white/30 rounded-full" />
    </div>
    <div className="p-2 flex-1 bg-gray-100 space-y-2">
      <div className="flex items-center gap-2"><div className="w-4 h-4 bg-gray-400 rounded-full" /><div className="h-1.5 w-1/2 bg-gray-300 rounded" /></div>
      <div className="h-12 w-full bg-white border border-gray-300 rounded shadow-sm relative">
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.5 }} className="text-xs absolute bottom-1 right-1 text-red-500">❤️</motion.div>
      </div>
      <div className="h-1.5 w-1/4 bg-gray-300 rounded" />
    </div>
  </div>
);

const PortfolioPreview = () => (
  <div className="relative w-44 h-32 bg-[#050505] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
    <div className="absolute top-0 w-full p-2 flex justify-between items-center bg-white/5 backdrop-blur-md border-b border-white/5 z-10 text-white"><div className="w-2 h-2 bg-white rounded-full" /><div className="flex gap-2"><div className="w-4 h-1 bg-white/20 rounded" /><div className="w-4 h-1 bg-white/20 rounded" /></div></div>
    <div className="mt-8 p-3 space-y-2 text-white"><motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="h-3 w-2/3 bg-gradient-to-r from-white/20 to-transparent rounded" /><div className="grid grid-cols-2 gap-2 mt-4"><div className="h-10 bg-white/5 border border-white/10 rounded-lg" /><div className="h-10 bg-white/5 border border-white/10 rounded-lg" /></div></div>
    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-blue-500/20 blur-2xl rounded-full" />
  </div>
);

// --- 2. Helper to Assign Previews ---

const getPreview = (title) => {
  switch (title) {
    case "E-Commerce OS": return <EcommercePreview />;
    case "Web3 Terminal": return <Web3Preview />;
    case "AI Chatbot": return <AIPreview />;
    case "Crypto Tracker": return <CryptoPreview />;
    case "Fitness App": return <FitnessPreview />;
    case "Saas Dashboard": return <SaasPreview />;
    case "Portfolio 2026": return <PortfolioPreview />;
    case "Social Media": return <SocialMediaPreview />;
    case "Music Player": return <MusicPlayerPreview />;
    case "Job Portal": return <JobPortalPreview />;
    case "Real Estate": return <RealEstatePreview />;
    case "Task Manager": return <TaskManagerPreview />;
    case "Modern UI/UX Interface": return <UIUXPreview />;
    case "Key Locker": return <KeyLockerPreview />;
    case "Password Manager": return <KeyLockerPreview />;
    case "Blog Platform": return <BlogPreview />;
    case "Blog CMS": return <BlogPreview />;
    case "News Portal": return <BlogPreview />;
    case "Arcade Game": return <GamePreview />;
    case "Game Studio": return <GamePreview />;
    case "Marketplace": return <EcommercePreview />;
    case "Food Delivery": return <EcommercePreview />;
    case "Travel Booking": return <RealEstatePreview />;
    case "Video Streaming": return <UIUXPreview />;
    case "Learning Platform": return <PortfolioPreview />;
    case "Finance Dashboard": return <SaasPreview />;
    case "Weather App": return <UIUXPreview />;
    case "Calendar App": return <TaskManagerPreview />;
    case "Notes App": return <TaskManagerPreview />;
    case "Photo Gallery": return <PortfolioPreview />;
    case "Forum": return <SocialMediaPreview />;
    case "Helpdesk": return <SaasPreview />;
    case "CRM": return <SaasPreview />;
    case "IoT Dashboard": return <SaasPreview />;
    case "Smart Home": return <SaasPreview />;
    case "Code Editor": return <SaasPreview />;
    case "Email Client": return <SocialMediaPreview />;
    case "DevOps Monitor": return <SaasPreview />;
    case "Logistics Tracker": return <RealEstatePreview />;
    case "Inventory Manager": return <TaskManagerPreview />;
    case "Banking App": return <CryptoPreview />;
    case "Healthcare Portal": return <HealthPreview />;
    case "Music Streaming": return <MusicPlayerPreview />;
    case "Podcast App": return <MusicPlayerPreview />;
    case "Recipe App": return <SocialMediaPreview />;
    case "Portfolio Classic": return <PortfolioPreview />;
    case "File Manager": return <SaasPreview />;
    case "URL Shortener": return <SaasPreview />;
    case "QR Generator": return <SaasPreview />;
    case "ToDo App": return <TaskManagerPreview />;
    case "Kanban Board": return <TaskManagerPreview />;
    case "E-Library": return <PortfolioPreview />;
    case "Ticketing System": return <JobPortalPreview />;
    case "Event Planner": return <TaskManagerPreview />;
    case "Hotel Booking": return <RealEstatePreview />;
    case "Taxi Booking": return <TaxiPreview />;
    case "Ride Sharing": return <RideSharePreview />;
    case "Map Navigator": return <MapPreview />;
    default: return <UIUXPreview />;
  }
};

// --- 3. Main Projects Component ---

const Projects = ({ isFullPage = false }) => {
  const [active, setActive] = useState(null);
  const displayProjects = isFullPage ? allProjects : allProjects.slice(0, 3);

  return (
    <section className={`py-12 md:py-32 px-4 md:px-6 bg-black text-white font-sans ${isFullPage ? "min-h-screen" : ""}`}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 md:mb-20 space-y-4 text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">
            {isFullPage ? "Project Gallery" : "Selected Works"}
          </h2>
          <div className="h-1 w-20 bg-white mx-auto md:mx-0" />
        </div>

        {/* Grid Updated for Mobile: 2 Columns on Mobile, 3 on Desktop */}
        <div className={isFullPage ? "grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-8" : "flex flex-col gap-6"}>
          {displayProjects.map((p, i) => (
            <motion.div
              key={i}
              layout
              onClick={() => setActive(active === i ? null : i)}
              className="relative overflow-hidden border border-white/10 bg-[#0A0A0A] rounded-2xl md:rounded-3xl cursor-pointer group h-fit hover:border-white/30 transition-colors shadow-xl"
            >
              <div className={`p-4 md:p-10 flex flex-col justify-between items-center gap-4 md:gap-8 ${!isFullPage ? "md:flex-row" : ""}`}>
                <div className="z-10 w-full text-center md:text-left">
                  <p className="text-[8px] md:text-[10px] font-mono text-white/40 mb-1 md:mb-3 uppercase tracking-widest">{p.category}</p>
                  <h3 className={`${isFullPage ? "text-xs md:text-xl" : "text-2xl md:text-4xl"} font-bold mb-2 md:mb-5 tracking-tight group-hover:italic transition-all line-clamp-1`}>{p.title}</h3>
                  <div className="flex flex-wrap justify-center md:justify-start gap-1 md:gap-2">
                    {p.tech.slice(0, 2).map(t => (
                      <span key={t} className="text-[7px] md:text-[9px] border border-white/20 px-1.5 py-0.5 rounded-full uppercase font-medium">{t}</span>
                    ))}
                  </div>
                </div>

                {/* Previews scaled down on mobile to fit 2-column grid */}
                <div className="flex items-center justify-center w-full min-h-[100px] md:min-h-[160px] scale-75 md:scale-100">
                  {getPreview(p.title)}
                </div>
              </div>

              <AnimatePresence>
                {active === i && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="px-4 md:px-10 pb-6 md:pb-10">
                    <div className="pt-4 md:pt-8 border-t border-white/10 space-y-4 md:space-y-6 text-left">
                      <p className="text-white/60 text-[10px] md:text-sm leading-relaxed italic">{p.about}</p>
                      <div className="bg-black rounded-xl p-3 md:p-4 font-mono text-[8px] md:text-[10px] border border-white/5 overflow-hidden">
                        <code className="text-green-400 break-all">{p.code}</code>
                      </div>
                      {p.link && (
                        <div className="pt-2">
                          <Link
                            href={p.link}
                            className="group/btn relative inline-flex items-center gap-2 px-6 py-2.5 bg-white text-black text-[10px] md:text-xs font-black uppercase tracking-widest overflow-hidden hover:bg-zinc-200 transition-all active:scale-95 rounded-full hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] hover:scale-105"
                          >
                            <span className="relative z-10">View System</span>
                            <span className="relative z-10 group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                          </Link>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
