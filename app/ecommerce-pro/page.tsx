"use client";

import { useRef, useEffect } from 'react';
import { 
  LayoutDashboard, ShoppingBag, Users, Settings, 
  CreditCard, Package, BarChart3, ChevronRight, CheckCircle2,
  Home, Search, User, Heart, ShoppingCart, Plus, Image as ImageIcon,
  Smartphone, Globe, Database, Zap, ShieldCheck, Mail, Phone, ArrowLeft
} from 'lucide-react';

const EcommerceSolution = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // 1. DESKTOP HORIZONTAL SCROLL FIX (Mouse wheel support)
  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      const onWheel = (e: WheelEvent) => {
        if (e.deltaY === 0) return;
        e.preventDefault();
        el.scrollTo({
          left: el.scrollLeft + e.deltaY * 3,
          behavior: "smooth"
        });
      };
      el.addEventListener("wheel", onWheel, { passive: false });
      return () => el.removeEventListener("wheel", onWheel);
    }
  }, []);

  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-white selection:text-black pb-20 overflow-x-hidden">
      
      {/* 2. BACK BUTTON & TOP NAV */}
      <nav className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center sticky top-0 bg-black/80 backdrop-blur-md z-50">
        <button 
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-all group p-2"
        >
          <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-black uppercase tracking-widest">Back</span>
        </button>
        <div className="text-[10px] font-black uppercase tracking-[0.5em] opacity-20">Portfolio 2026</div>
      </nav>

      {/* 3. HERO SECTION (With full info restore) */}
      <header className="max-w-6xl mx-auto px-6 py-16 md:py-24 border-b border-white/10 flex flex-col md:flex-row items-center gap-10">
        <div className="w-32 h-32 md:w-44 md:h-44 bg-white rounded-[2.5rem] flex items-center justify-center shadow-[0_0_60px_rgba(255,255,255,0.15)] shrink-0 transition-transform hover:scale-105">
          <ShoppingBag size={70} className="text-black" />
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-4 uppercase italic leading-none">Custom E-Com Pro</h1>
          <p className="text-lg md:text-2xl text-gray-400 max-w-2xl font-light tracking-wide uppercase leading-tight">
            Next.js Web + Flutter App (Android & iOS) + Supabase
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
            <div className="bg-white text-black px-8 py-3 rounded-full font-black uppercase text-sm tracking-widest cursor-pointer hover:invert transition active:scale-95">
              Hire Muhammad Abrar for $1000
            </div>
            <div className="border border-white/20 px-8 py-3 rounded-full font-bold text-sm uppercase tracking-tighter">
              Full Ecosystem 2026
            </div>
          </div>
        </div>
      </header>

      {/* 4. INTERFACE PREVIEWS (Cards width reduced by 2%) */}
      <section className="py-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 mb-10 text-center md:text-left">
            <h2 className="text-2xl font-black uppercase tracking-[0.3em] italic border-l-8 border-white pl-4 inline-block md:block">Interface Previews</h2>
            <p className="text-gray-500 text-xs mt-3 uppercase tracking-widest italic">Use Mouse Wheel or Swipe to Explore</p>
        </div>

        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 px-6 md:px-12 pb-12 no-scrollbar scroll-smooth snap-x snap-mandatory items-stretch cursor-grab active:cursor-grabbing"
        >
          {/* CARD 1: USER STOREFRONT (83vw for -2% width) */}
          <div className="min-w-[83vw] md:min-w-[465px] h-[600px] bg-[#0a0a0a] border border-white/20 rounded-[2.5rem] overflow-hidden flex flex-col flex-shrink-0 shadow-2xl snap-center border-b-8 border-b-white/5">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black">
                <span className="font-black italic tracking-tighter text-lg uppercase">Modern_Shop</span>
                <div className="flex gap-4"><Search size={18}/><ShoppingCart size={18}/></div>
            </div>
            <div className="p-6 overflow-y-auto no-scrollbar flex-1">
                <div className="w-full h-40 bg-white/5 border-2 border-dashed border-white/20 rounded-3xl flex flex-col items-center justify-center mb-6">
                    <ImageIcon size={30} className="text-gray-600 mb-2" />
                    <p className="text-[10px] uppercase font-bold tracking-widest opacity-40 italic">Add Product Image</p>
                </div>
                <div className="grid grid-cols-2 gap-4 italic">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="space-y-2">
                            <div className="aspect-square bg-white/10 rounded-2xl flex items-center justify-center"><Plus size={14} className="text-white/20" /></div>
                            <div className="h-2 w-12 bg-white/20 rounded"></div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="mt-auto p-5 bg-white text-black font-black text-center text-[10px] tracking-[0.4em] uppercase font-mono">User Interface</div>
          </div>

          {/* CARD 2: ADMIN PANEL */}
          <div className="min-w-[83vw] md:min-w-[465px] h-[600px] bg-[#0a0a0a] border border-white/20 rounded-[2.5rem] overflow-hidden flex flex-col flex-shrink-0 shadow-2xl snap-center border-b-8 border-b-white/5">
            <div className="p-5 border-b border-white/5 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_green] animate-pulse"></div>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-bold italic">Admin Live Status</span>
            </div>
            <div className="flex flex-1">
                <nav className="w-14 border-r border-white/5 flex flex-col items-center py-10 gap-8 text-gray-700">
                    <LayoutDashboard size={20} className="text-white" />
                    <Package size={20} /> <Users size={20} /> <Settings size={20} />
                </nav>
                <div className="p-8 flex-1 italic">
                    <h4 className="text-[10px] uppercase tracking-widest text-gray-500 mb-6 font-black text-white">Revenue Flow</h4>
                    <div className="h-32 w-full bg-white/5 rounded-2xl border border-white/10 flex items-end p-4 gap-2 mb-8">
                        {[40, 70, 45, 90, 65, 80].map((h, i) => (
                            <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-white/20 rounded-t-sm"></div>
                        ))}
                    </div>
                    <div className="p-4 border border-white/10 rounded-2xl text-center text-[10px] font-black uppercase tracking-widest opacity-40">Inventory Log</div>
                </div>
            </div>
          </div>

          {/* CARD 3: USER PROFILE (Muhammad Abrar Name Restore) */}
          <div className="min-w-[83vw] md:min-w-[465px] h-[600px] bg-white text-black rounded-[2.5rem] overflow-hidden flex flex-col flex-shrink-0 shadow-2xl snap-center">
             <div className="p-10 flex flex-col items-center flex-1">
                <div className="w-20 h-20 bg-black rounded-full mb-4 flex items-center justify-center shadow-xl">
                    <User size={35} className="text-white"/>
                </div>
                <h3 className="text-2xl font-black uppercase italic tracking-tighter">Muhammad Abrar</h3>
                <p className="text-[10px] font-bold text-gray-400 mb-10 tracking-[0.5em]">PLATINUM CLIENT</p>
                <div className="w-full space-y-4 text-black">
                    {['Order History', 'Payment Settings', 'Live Support'].map((text, i) => (
                        <div key={i} className="flex justify-between items-center border-b border-black/10 pb-4 cursor-pointer hover:translate-x-2 transition-all">
                            <span className="font-black uppercase text-[12px] tracking-widest italic">{text}</span>
                            <ChevronRight size={16} />
                        </div>
                    ))}
                </div>
             </div>
             <div className="p-6 bg-gray-100 flex justify-around border-t border-black/5 mt-auto text-black">
                <Home size={22} /> <Search size={22} /> <ShoppingCart size={22} /> <User size={22} />
             </div>
          </div>

          {/* CARD 4: CHECKOUT GATEWAY */}
          <div className="min-w-[83vw] md:min-w-[465px] h-[600px] bg-[#111] border border-white/20 rounded-[2.5rem] p-10 flex flex-col flex-shrink-0 shadow-2xl snap-center border-b-8 border-b-white/5">
             <h3 className="font-black text-xl uppercase italic mb-10 border-b border-white/10 pb-4 tracking-widest text-white font-mono">Safe Pay</h3>
             <div className="p-8 bg-white text-black rounded-3xl mb-10 shadow-2xl relative overflow-hidden rotate-1">
                <div className="flex justify-between mb-8">
                    <CreditCard size={32} />
                    <span className="font-black italic text-[10px]">VISA PREMIER</span>
                </div>
                <p className="font-mono text-xl tracking-[0.25em] mb-4">4242 •••• •••• 2026</p>
                <div className="flex justify-between text-[10px] font-black uppercase"><span>Exp: 01/26</span><span className="underline italic underline-offset-2 tracking-widest">Muhammad Abrar</span></div>
             </div>
             <button className="w-full py-5 bg-white text-black font-black uppercase text-[11px] rounded-2xl hover:scale-105 transition-all tracking-[0.2em] shadow-xl mt-auto">
                Pay $1,000.00
             </button>
          </div>
        </div>
      </section>

      {/* 5. ABOUT & PROJECT DETAILS (Full Information Restore) */}
      <section className="max-w-4xl mx-auto px-6 py-20 space-y-20 border-t border-white/10">
        <div className="space-y-6">
            <h2 className="text-3xl font-black uppercase italic tracking-tighter border-b-2 border-white inline-block pb-1">About This Project</h2>
            <p className="text-gray-400 leading-relaxed text-lg font-light italic">
                Hum aapko ek mukammal E-commerce ecosystem bana kar denge. Isme **Next.js** par bani fast website aur **Flutter** par bani Android & iOS apps shamil hain. Ye sab aik hi **Supabase** backend se connect hongi.
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
            <div className="p-8 border border-white/10 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent hover:border-white/30 transition-all">
                <Globe className="mb-4 text-white" size={32} />
                <h3 className="font-black uppercase tracking-widest mb-3">Next.js Web Store</h3>
                <p className="text-gray-500 text-sm">Super fast loading, SEO friendly, aur fully responsive layouts for all browsers.</p>
            </div>
            <div className="p-8 border border-white/10 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent hover:border-white/30 transition-all">
                <Smartphone className="mb-4 text-white" size={32} />
                <h3 className="font-black uppercase tracking-widest mb-3">Flutter Apps</h3>
                <p className="text-gray-500 text-sm">Aik hi code se Android APK aur iOS IPA builds. Native performance aur smooth animations.</p>
            </div>
            <div className="p-8 border border-white/10 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent hover:border-white/30 transition-all">
                <Database className="mb-4 text-white" size={32} />
                <h3 className="font-black uppercase tracking-widest mb-3">Supabase Backend</h3>
                <p className="text-gray-500 text-sm">PostgreSQL database, real-time updates, aur secure authentication (Login/Signup).</p>
            </div>
            <div className="p-8 bg-white text-black rounded-[2.5rem] shadow-xl transform hover:scale-105 transition-all">
                <Zap className="mb-4 text-black" size={32} />
                <h3 className="font-black uppercase tracking-widest mb-3 italic">Why $1000?</h3>
                <p className="text-sm font-bold opacity-70 italic leading-snug">Full customization, Web+App, Payment integration, aur Cloud hosting setup. No hidden charges.</p>
            </div>
        </div>

        {/* Contact & Hire Section */}
        <div className="pt-20 border-t border-white/10 text-center space-y-8">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic underline decoration-white/20 underline-offset-8">Ready to Start?</h2>
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center font-mono">
                <div className="flex items-center gap-2 text-gray-400 hover:text-white transition cursor-pointer">
                    <Mail size={18}/> <a href="mailto:abrarmughal4480@gmail.com" className="underline underline-offset-2">abrarmughal4480@gmail.com</a>
                </div>
                <div className="flex items-center gap-2 text-gray-400 hover:text-white transition cursor-pointer">
                    <Phone size={18}/> <a href="tel:+923120702496" className="underline underline-offset-2">+92 312 0702496</a>
                </div>
            </div>
            <button className="bg-white text-black px-12 py-5 rounded-full font-black uppercase tracking-[0.3em] hover:invert transition-all active:scale-95 shadow-2xl">
                Book My Project Now
            </button>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="text-center py-20 opacity-20 text-[9px] tracking-[1.5em] uppercase font-bold px-4">
        Muhammad Abrar • Engineered for 2026 • Faisalabad, PK
      </footer>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default EcommerceSolution;
