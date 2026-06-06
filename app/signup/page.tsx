"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Save, X, Fingerprint } from "lucide-react";

export default function SignupPage() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSlip, setShowSlip] = useState(false);

  // FIXED: Barcode pattern array added correctly
  const barcodePattern = [2, 1, 4, 1, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 4, 1];

  const executeSignup = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setIsSuccess(true);
        setShowSlip(false);
      } else {
        alert("Signup failed. Please try again.");
      }
    } catch (error) {
      console.error("Signup error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const triggerReview = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSlip(true);
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col items-center justify-center p-6 font-sans selection:bg-black selection:text-white relative overflow-hidden">
      
      {/* Dynamic Background Element */}
      <div className="absolute top-0 right-0 p-10 font-mono text-[10px] text-zinc-200 uppercase tracking-[1em] pointer-events-none rotate-90 origin-top-right">
        Faisalabad_Node_2026
      </div>

      <AnimatePresence mode="wait">
        {!showSlip && !isSuccess && (
          <motion.div 
            key="signup-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md space-y-10 z-10"
          >
            <div className="space-y-2">
              <h1 className="text-8xl font-black tracking-tighter uppercase leading-[0.75] text-black">
                JOIN <br /> <span className="text-transparent" style={{ WebkitTextStroke: "1px black" }}>2026.</span>
              </h1>
              <p className="text-[10px] font-mono tracking-[0.4em] text-zinc-400 font-bold uppercase">
                // System_Access_Protocol
              </p>
            </div>

            <form onSubmit={triggerReview} className="space-y-8">
              <div className="group relative">
                <input required placeholder="IDENTITY_NAME" className="w-full border-b-2 border-black py-4 outline-none font-black text-2xl placeholder:text-zinc-200 transition-all uppercase bg-transparent" onChange={(e) => setFormData({ ...formData, name: e.target.value })} value={formData.name} />
              </div>
              <div className="group relative">
                <input required type="email" placeholder="MAIL_GATE" className="w-full border-b-2 border-black py-4 outline-none font-black text-2xl placeholder:text-zinc-200 transition-all uppercase bg-transparent" onChange={(e) => setFormData({ ...formData, email: e.target.value })} value={formData.email} />
              </div>
              <div className="group relative">
                <input required type="password" placeholder="SECURE_KEY" className="w-full border-b-2 border-black py-4 outline-none font-black text-2xl placeholder:text-zinc-200 transition-all uppercase bg-transparent" onChange={(e) => setFormData({ ...formData, password: e.target.value })} value={formData.password} />
              </div>
              
              <button 
                type="submit"
                className="w-full bg-black text-white py-7 mt-4 font-black uppercase tracking-[0.3em] text-[10px] flex items-center justify-center gap-4 hover:invert transition-all active:scale-95 shadow-[10px_10px_0px_rgba(0,0,0,0.1)]"
              >
                <FileText size={14} /> REVIEW_&_INITIALIZE
              </button>
              <Link href="/login" className="block w-full border border-black py-4 font-bold uppercase text-[10px] tracking-widest hover:bg-black hover:text-white transition-all text-center">
                Go to Login
              </Link>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSlip && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-900/40 backdrop-blur-xl p-4">
            <motion.div 
              initial={{ y: "100%", rotate: 5 }} 
              animate={{ y: 0, rotate: 0 }} 
              exit={{ y: "100%", opacity: 0 }} 
              className="bg-white text-black p-8 w-full max-w-[340px] font-mono shadow-[30px_30px_0px_rgba(0,0,0,1)] border-2 border-black relative"
            >
              <div className="flex justify-between items-center mb-8 border-b-2 border-black pb-4">
                <Fingerprint size={28} />
                <div className="flex gap-4">
                  <Save size={18} className="cursor-pointer hover:text-zinc-400" onClick={() => alert("Metadata Cached.")}/>
                  <X size={18} className="cursor-pointer hover:rotate-90 transition-transform" onClick={() => setShowSlip(false)}/>
                </div>
              </div>
              <div className="space-y-6 mb-10 text-xs">
                <div><p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">// Identity</p><p className="font-bold uppercase break-all">{formData.name}</p></div>
                <div><p className="text-[9px] font-black text-zinc-400 uppercase tracking-widest">// System_ID</p><p className="font-bold break-all">{formData.email}</p></div>
              </div>
              
              {/* Barcode Display */}
              <div className="flex flex-col items-center py-5 bg-zinc-50 border border-zinc-200 mb-8">
                <div className="flex gap-[1px] h-8 items-end">
                  {barcodePattern.map((w, i) => (
                    <div key={i} style={{ width: `${w}px` }} className="bg-black h-full" />
                  ))}
                </div>
                <p className="text-[8px] mt-2 font-black tracking-[0.5em]">MUHAMMAD_ABRAR_2026</p>
              </div>

              <button 
                onClick={executeSignup} 
                disabled={isLoading}
                className="w-full bg-black text-white py-5 font-black uppercase text-[10px] tracking-[0.2em] shadow-lg active:translate-y-1 transition-all"
              >
                {isLoading ? "WRITING_TO_CORE..." : "CONFIRM & REGISTER"}
              </button>
              
              <p className="text-[7px] text-center mt-6 text-zinc-400 font-bold uppercase">
                Timestamp: 04-JAN-2026 // Faisalabad_Node
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {isSuccess && (
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }} 
          className="text-center space-y-8 z-10"
        >
           <h2 className="text-[15vw] font-black italic tracking-tighter uppercase leading-none animate-pulse">SAVED.</h2>
           <div className="flex flex-col items-center gap-2">
             <p className="font-mono text-[10px] tracking-[1.5em] uppercase font-bold text-zinc-400">Welcome_To_The_Void</p>
             <motion.div initial={{ width: 0 }} animate={{ width: "100px" }} transition={{ duration: 1 }} className="h-1 bg-black" />
           </div>
        </motion.div>
      )}
    </div>
  );
}
