import React from "react";

export default function Hero({ onNavigateDetect, onNavigateChat }) {
  return (
    <section
      id="home"
      className="relative pt-36 pb-24 px-6 overflow-hidden bg-white"
    >
      {/* Decorative Background Mesh/Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-sea-blue-light/20 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      <div className="container mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 bg-sea-blue-light/10 border border-sea-blue-light/20 text-sea-blue-dark px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sea-blue opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sea-blue"></span>
          </span>
          AI-Powered Eye Health
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
          Lindungi Penglihatan <br className="hidden md:block" />
          dengan{" "}
          <span className="text-transparent bg-clip-text bg-blue-800 from-sea-blue to-sea-blue-light">
            Kecerdasan Buatan.
          </span>
        </h1>
        <div className="flex justify-center">
        <p className=" items-center mt-6 text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Akses deteksi kesehatan mata yang cepat, akurat, dan aman. Tanpa
          ribet, langsung dianalisis oleh teknologi AI.
        </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <button onClick={onNavigateDetect} className="bg-sea-blue text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-sea-blue-dark hover:shadow-xl hover:shadow-sea-blue/30 transition-all transform hover:-translate-y-1">
            Mulai Pindai Mata
          </button>
          <button onClick={onNavigateChat} className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:border-sea-blue hover:text-sea-blue hover:bg-slate-50 transition-all">
            Tanya AI Asisten
          </button>
        </div>
      </div>
    </section>
  );
}
