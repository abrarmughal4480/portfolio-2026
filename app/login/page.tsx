"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FileText, Save, X, ShieldCheck } from "lucide-react";


export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSlip, setShowSlip] = useState(false);

  const barcodePattern = [2, 1, 4, 1, 2, 3, 1, 2, 1, 4, 2, 1];

  const handleFinalLogin = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        setIsSuccess(true);
        setShowSlip(false);
      }
    } catch (err) {
      console.error("Login Error");
    } finally {
      setIsLoading(false);
    }
  };

  const triggerReview = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSlip(true);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden selection:bg-white selection:text-black font-sans">
      {/* 2026 Optimized Noise Background */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='www.w3.org id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` 
        }}
      ></div>

      <AnimatePresence mode="wait">
        {!showSlip && !isSuccess && (
          <motion.div
            key="login-form"
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ x: -50, opacity: 0, filter: "blur(10px)" }}
            className="w-full max-w-md bg-white p-10 relative group border-[3px] border-black shadow-[15px_15px_0px_rgba(255,255,255,0.1)] z-10"
          >
            <div className="mb-12 text-black">
              <h1 className="text-5xl font-black uppercase tracking-tighter leading-none">
                ACCESS <br /> <span className="italic opacity-30 text-[3.5rem]">GATE_</span>
              </h1>
            </div>

            <form onSubmit={triggerReview} className="space-y-8">
              <input
                required
                type="email"
                placeholder="GATEWAY_ID (EMAIL)"
                className="w-full border-b-2 border-zinc-200 py-4 outline-none focus:border-black transition-all font-mono text-xs uppercase bg-transparent text-black"
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                required
                type="password"
                placeholder="ACCESS_KEY (PASS)"
                className="w-full border-b-2 border-zinc-200 py-4 outline-none focus:border-black transition-all font-mono text-xs uppercase bg-transparent text-black"
                onChange={(e) => setPassword(e.target.value)}
              />
              
              {/* PRIMARY LOGIN BUTTON */}
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-black text-white py-6 font-black uppercase tracking-[0.3em] text-[10px] flex items-center justify-center gap-3 border-2 border-black transition-all duration-300 shadow-[6px_6px_0px_rgba(0,0,0,0.15)] active:shadow-none"
              >
                <FileText size={14} /> 
                <span>GENERATE ACCESS SLIP</span>
              </motion.button>

              {/* SECONDARY SIGNUP BUTTON - FIXED VISIBILITY */}
              <Link href="/signup" className="group block relative overflow-hidden border-2 border-black">
                <div className="w-full bg-white py-4 font-black uppercase text-[10px] tracking-widest text-center text-black transition-all duration-500 group-hover:text-white relative z-10">
                  New Identity? Signup
                </div>
                <motion.div 
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.4, ease: "circOut" }}
                  className="absolute inset-0 bg-black z-0"
                />
              </Link>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slip and Success sections */}
      <AnimatePresence>
        {showSlip && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
            <motion.div 
              initial={{ y: 200, opacity: 0, rotate: 2 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: 200, opacity: 0 }}
              className="bg-white text-black p-8 w-full max-w-[340px] font-mono shadow-[20px_20px_0px_rgba(255,255,255,0.1)] border-4 border-double border-black relative"
            >
              <div className="flex justify-between items-center mb-8 border-b-2 border-black pb-4">
                <ShieldCheck size={24} />
                <div className="flex gap-4">
                  <Save size={18} className="cursor-pointer hover:scale-125 transition-transform" />
                  <X size={18} className="cursor-pointer hover:rotate-90 transition-transform" onClick={() => setShowSlip(false)} />
                </div>
              </div>

              <div className="space-y-6 mb-10 text-xs">
                <div>
                  <p className="text-[9px] text-gray-400 font-black tracking-widest uppercase">// Identity</p>
                  <p className="font-bold break-all uppercase border-l-4 border-black pl-2">{email}</p>
                </div>
                <div>
                  <p className="text-[9px] text-gray-400 font-black tracking-widest uppercase">// Status</p>
                  <p className="font-bold border-l-4 border-black pl-2 italic">AWAITING_VERIFICATION</p>
                </div>
              </div>

              <div className="flex flex-col items-center py-6 bg-zinc-50 border border-black mb-8 border-dashed">
                <div className="flex gap-[1.5px] h-8 items-end">
                  {barcodePattern.map((w, i) => (
                    <div key={i} style={{ width: `${w}px` }} className="bg-black h-full" />
                  ))}
                </div>
                <p className="text-[8px] mt-2 font-black tracking-[0.6em] uppercase">MUHAMMAD_ABRAR_MANIFEST_2026</p>
              </div>

              <button
                onClick={handleFinalLogin}
                className="w-full bg-black text-white py-5 font-black uppercase text-[10px] tracking-widest hover:bg-zinc-800 transition-all active:scale-95 border-2 border-black"
              >
                {isLoading ? "UPLOADING_HASH..." : "CONFIRM & ACCESS"}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {isSuccess && (
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }} 
          className="flex flex-col items-center z-10"
        >
          <h2 className="text-white text-[12vw] font-black italic tracking-tighter uppercase leading-none text-center select-none">
            GRANTED.
          </h2>
          <div className="w-full h-[3px] bg-zinc-900 mt-4 overflow-hidden max-w-[400px]">
             <motion.div initial={{ x: "-100%" }} animate={{ x: "0%" }} transition={{ duration: 2, ease: "easeInOut" }} className="w-full h-full bg-white shadow-[0_0_15px_white]" />
          </div>
          <p className="text-zinc-500 font-mono text-[10px] mt-6 uppercase tracking-[1.2em] animate-pulse font-bold text-center">
            Initializing_Session_2026
          </p>
        </motion.div>
      )}
    </div>
  );
}
