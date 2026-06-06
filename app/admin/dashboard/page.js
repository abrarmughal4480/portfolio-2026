"use client"
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase'; // '@' sign direct root se pick karega

export default function AdminDashboard() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const fetchMessages = async () => {
      let allMessages = [];

      // 1. Try fetching from Supabase
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (!error && data) {
        allMessages = [...data];
      }

      // 2. Fetch from LocalStorage (Fallback)
      if (typeof window !== 'undefined') {
        const localMessages = JSON.parse(localStorage.getItem('mock_messages') || '[]');
        allMessages = [...localMessages, ...allMessages];
      }

      // Sort combined messages by date
      allMessages.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

      setMessages(allMessages);
    };

    fetchMessages();

    // Real-time update: Naya message aate hi dashboard update hoga
    const channel = supabase
      .channel('realtime_messages')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
        setMessages((prev) => [payload.new, ...prev]);
      })
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  return (
    <div className="min-h-screen bg-white p-10 text-black">
      <h1 className="text-4xl font-black mb-10 border-b-8 border-black pb-4">ADMIN INBOX</h1>
      
      <div className="grid gap-6">
        {messages.length === 0 ? <p>No messages yet.</p> : messages.map((msg) => (
          <div key={msg.id} className="border-4 border-black p-6 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-xl uppercase tracking-tighter">{msg.name}</h2>
              <span className="text-xs font-mono bg-black text-white px-2 py-1">
                {new Date(msg.created_at).toLocaleString()}
              </span>
            </div>
            <p className="text-lg border-l-4 border-black pl-4 mb-4">{msg.message}</p>
            <a href={`mailto:${msg.email}`} className="font-black underline hover:bg-black hover:text-white transition-all">
              REPLY TO: {msg.email}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
