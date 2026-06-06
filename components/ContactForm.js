"use client"
import { useState } from 'react';
import { supabase } from '@/lib/supabase';

const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.target);
    const { name, email, message } = Object.fromEntries(formData);

    const { error } = await supabase
      .from('messages') 
      .insert([{ name, email, message, status: 'unread', created_at: new Date() }]);

    if (error) {
      console.error("Supabase Error:", error);
      try {
        const existingMessages = JSON.parse(localStorage.getItem('mock_messages') || '[]');
        const newMessage = { 
          id: Date.now(), 
          name, 
          email, 
          message, 
          status: 'unread', 
          created_at: new Date().toISOString() 
        };
        localStorage.setItem('mock_messages', JSON.stringify([newMessage, ...existingMessages]));
        setStatus("Success! (Saved locally)");
        e.target.reset();
      } catch (localError) {
        setStatus("Error: Message nahi bheja ja saka.");
      }
    } else {
      setStatus("Success! Main jald hi raabta karunga.");
      e.target.reset();
    }
    setLoading(false);
  };

  return (
    <section className="py-16 md:py-24 px-6 md:px-8 bg-black">
      <div className="max-w-2xl mx-auto">
        {/* Title: Adjusted for mobile */}
        <h2 className="text-3xl md:text-5xl font-black text-white mb-8 md:mb-12 text-center tracking-tighter uppercase">
          Direct Message
        </h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 md:gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              name="name" 
              required 
              className="bg-black border border-white/20 text-white p-4 rounded-xl focus:border-white focus:ring-1 focus:ring-white outline-none transition-all text-sm md:text-base" 
              placeholder="Your Name" 
            />
            <input 
              name="email" 
              type="email" 
              required 
              className="bg-black border border-white/20 text-white p-4 rounded-xl focus:border-white focus:ring-1 focus:ring-white outline-none transition-all text-sm md:text-base" 
              placeholder="Email Address" 
            />
          </div>
          
          <textarea 
            name="message" 
            required 
            rows={5} 
            className="bg-black border border-white/20 text-white p-4 rounded-xl focus:border-white focus:ring-1 focus:ring-white outline-none transition-all text-sm md:text-base resize-none" 
            placeholder="How can I help you?"
          ></textarea>
          
          <button 
            disabled={loading} 
            className="bg-white text-black py-4 rounded-xl font-black uppercase tracking-widest hover:bg-gray-200 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <motion.p 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-center text-xs md:text-sm font-mono text-gray-400 mt-2"
            >
              {status}
            </motion.p>
          )}
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
