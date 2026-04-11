import React, { useState } from "react";

export default function Chatbot({ onBack }) {
  const [messages, setMessages] = useState([]); // WAJIB array
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userText = inputMessage;

    // langsung pakai functional update (anti bug)
    setMessages(prev => [
      ...prev,
      { text: userText, isBot: false }
    ]);

    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("https://gpl-notification-protection-offered.trycloudflare.com/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: userText })
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();

      // tambah balasan bot
      setMessages(prev => [
        ...prev,
        { text: data.reply || "Tidak ada respon 🤖", isBot: true }
      ]);

    } catch (error) {
      console.error(error);

      // fallback kalau API mati
      setMessages(prev => [
        ...prev,
        { text: "Server sedang bermasalah", isBot: true }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header Chat */}
      <div className="bg-white border-b border-slate-200 py-4 px-6 flex items-center gap-4 sticky top-0 z-40">
        <button onClick={onBack} className="text-slate-500 hover:text-sea-blue transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left-icon lucide-chevron-left"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div className="w-10 h-10 bg-sea-blue-light/20 rounded-full flex items-center justify-center text-xl">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-brain-circuit-icon lucide-brain-circuit"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M9 13a4.5 4.5 0 0 0 3-4"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M12 13h4"/><path d="M12 18h6a2 2 0 0 1 2 2v1"/><path d="M12 8h8"/><path d="M16 8V5a2 2 0 0 1 2-2"/><circle cx="16" cy="13" r=".5"/><circle cx="18" cy="3" r=".5"/><circle cx="20" cy="21" r=".5"/><circle cx="20" cy="8" r=".5"/></svg>
        </div>
        <div>
          <h2 className="font-bold text-slate-800">AI Agent Health</h2>
          <p className="text-xs text-green-500 font-medium flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span> Online
          </p>
        </div>
      </div>

      {/* Area Chat */}
      <div className="flex-1 overflow-y-auto p-6 container mx-auto max-w-3xl space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
            <div className={`max-w- p-4 rounded-2xl ${msg.isBot ? 'bg-white border border-slate-200 text-slate-700 rounded-tl-none' : 'bg-sea-blue text-white rounded-tr-none shadow-md'}`}>
              <p className="text-sm md:text-base leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}

        {/* Indikator Loading */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w- p-4 rounded-2xl bg-white border border-slate-200 text-slate-500 rounded-tl-none italic text-sm">
              AI sedang mengetik...
            </div>
          </div>
        )}
      </div>

      {/* Input Chat */}
      <div className="bg-white border-t border-slate-200 p-4 sticky bottom-0">
        <form onSubmit={handleSendMessage} className="container mx-auto max-w-3xl flex gap-2 relative">
          <input 
            type="text" 
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={isLoading}
            placeholder="Ketik gejala atau pertanyaan Anda..." 
            className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-6 py-3 focus:outline-none focus:border-sea-blue focus:ring-1 focus:ring-sea-blue transition-all disabled:opacity-50"
          />
          <button 
            type="submit" 
            disabled={isLoading}
            className="bg-sea-blue text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-sea-blue-dark transition-colors shadow-md shrink-0 disabled:opacity-50"
          >
            ➤
          </button>
        </form>
      </div>
    </div>
  );
}
