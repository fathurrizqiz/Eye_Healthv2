import React from 'react';

export default function Articles() {
  const newsItems = [
    { title: 'Pentingnya Check-up Mata Tahunan', desc: 'Mencegah lebih baik daripada mengobati, ketahui jadwal rutinnya.' },
    { title: 'Mengenal Efek Blue Light pada Layar', desc: 'Bagaimana radiasi layar gawai mempengaruhi retina mata Anda.' },
    { title: 'Katarak di Usia Muda, Mungkinkah?', desc: 'Mitos dan fakta seputar katarak yang sering disepelekan.' }
  ];

  return (
    <section id="articles" className="py-24 bg-white border-t border-slate-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* About / Purpose */}
          <div className="lg:w-1/2">
            <div className="inline-block bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-semibold mb-4">Misi Kami</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 leading-tight">Membawa dokter mata <br/> ke genggaman Anda.</h2>
            <p className="text-slate-500 leading-relaxed text-lg mb-6">
              EyeHealth V2 diciptakan untuk mempermudah skrining awal kesehatan mata secara mandiri. aplikasi ini 100% berfokus pada kecepatan akses, privasi, dan kecerdasan teknologi.
            </p>
            <div className="flex gap-4">
              {/* <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-xl"></div> */}
              <div>
                <p className="font-bold text-slate-800">Dikembangkan oleh</p>
                <p className="text-slate-500">Tim AI Engineer & Fathur Rizqi</p>
              </div>
            </div>
          </div>

          {/* Latest News */}
          <div className="lg:w-1/2">
            <h2 className="text-2xl font-bold mb-6 text-slate-900 flex items-center gap-2">
              Berita & Edukasi 
            </h2>
            <div className="space-y-4">
              {newsItems.map((item, i) => (
                <div key={i} className="group p-5 rounded-2xl border border-slate-100 hover:border-sea-blue-light/50 hover:bg-slate-50 transition-all cursor-pointer flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-slate-800 group-hover:text-sea-blue transition-colors text-lg mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                  <div className="text-slate-300 group-hover:text-sea-blue transition-colors group-hover:translate-x-1 transform">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}