// src/components/Navbar.jsx
import React from 'react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/85 backdrop-blur-lg border-b border-slate-200/50 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-black text-sea-blue-dark tracking-tighter flex items-center gap-2">
          
          eyeHealth<span className="text-sea-blue-light font-medium">V2</span>
        </div>
        <div className="hidden md:flex gap-8 font-medium text-slate-600">
          <a href="#home" className="hover:text-sea-blue transition-colors">Beranda</a>
          <a href="#detect" className="hover:text-sea-blue transition-colors">Deteksi</a>
          <a href="#chat" className="hover:text-sea-blue transition-colors">Chatbot</a>
          <a href="#articles" className="hover:text-sea-blue transition-colors">Artikel</a>
        </div>
        {/* <button className="bg-sea-blue text-white px-6 py-2.5 rounded-full font-semibold hover:bg-sea-blue-dark hover:shadow-lg hover:shadow-sea-blue/30 transition-all active:scale-95">
          Coba Sekarang
        </button> */}
      </div>
    </nav>
  );
}