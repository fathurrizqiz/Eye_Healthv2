import React from "react";

export default function Features({ onNavigateChat, onNavigateDetect }) {
  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Fitur Unggulan V2
          </h2>
          <div className="flex justify-center">
            <p className="text-slate-500 max-w-xl mx-auto">
              Dirancang untuk memberikan hasil maksimal dengan privasi data yang
              terjamin.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Fitur Deteksi */}
          <div
            id="detect"
            className="bg-white p-8 rounded-[2rem] shadow-sm shadow-slate-200/50 border border-slate-100 hover:border-sea-blue-light/50 hover:shadow-2xl hover:shadow-sea-blue/10 transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-sea-blue-light/20 to-sea-blue/10 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-check-icon lucide-search-check"><path d="m8 11 2 2 4-4"/><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">
              Deteksi Instan
            </h3>
            <p className="text-slate-500 mb-6 leading-relaxed">
              Analisis akurat menggunakan model CNN termodifikasi untuk
              mendeteksi anomali pada mata.
            </p>
            <span onClick={onNavigateDetect} className="text-sea-blue font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
              Coba Scan Sekarang &rarr;
            </span>
          </div>

          {/* Fitur Chatbot */}
          <div
            id="chat" onClick={onNavigateChat}
            className="bg-white p-8 rounded-[2rem] shadow-sm shadow-slate-200/50 border border-slate-100 hover:border-sea-blue-light/50 hover:shadow-2xl hover:shadow-sea-blue/10 transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-sea-blue-light/20 to-sea-blue/10 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brain-circuit-icon lucide-brain-circuit"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M9 13a4.5 4.5 0 0 0 3-4"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M12 13h4"/><path d="M12 18h6a2 2 0 0 1 2 2v1"/><path d="M12 8h8"/><path d="M16 8V5a2 2 0 0 1 2-2"/><circle cx="16" cy="13" r=".5"/><circle cx="18" cy="3" r=".5"/><circle cx="20" cy="21" r=".5"/><circle cx="20" cy="8" r=".5"/></svg>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">
              AI Asisten
            </h3>
            <p className="text-slate-500 mb-6 leading-relaxed">
              Konsultasi keluhan mata dengan AI pintar.
            </p>
            <span  className="text-sea-blue font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
              Mulai Percakapan &rarr;
            </span>
          </div>

          {/* Fitur Edukasi */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm shadow-slate-200/50 border border-slate-100 hover:border-sea-blue-light/50 hover:shadow-2xl hover:shadow-sea-blue/10 transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer">
            <div className="w-14 h-14 bg-gradient-to-br from-sea-blue-light/20 to-sea-blue/10 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-book-open-check-icon lucide-book-open-check"><path d="M12 21V7"/><path d="m16 12 2 2 4-4"/><path d="M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3"/></svg>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-slate-800">
              Pustaka Medis
            </h3>
            <p className="text-slate-500 mb-6 leading-relaxed">
              Pelajari berbagai jenis gangguan mata melalui informasi
              yang komprehensif dan valid.
            </p>
            <span className="text-sea-blue font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
              Jelajahi Artikel &rarr;
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
