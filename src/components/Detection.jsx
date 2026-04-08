import React, { useState } from 'react';

export default function Detection({ onBack }) {
  const [image, setImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
      setResult(null); // Reset hasil jika unggah foto baru
    }
  };

  const startAnalysis = () => {
    setIsAnalyzing(true);
    // Simulasi waktu tunggu API CNN (misal 2 detik)
    setTimeout(() => {
      setIsAnalyzing(false);
      setResult({
        condition: "Katarak Ringan",
        confidence: 92.5,
        recommendation: "Disarankan untuk segera berkonsultasi dengan dokter spesialis mata untuk pemeriksaan lebih lanjut. Hindari paparan sinar UV langsung."
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
      <div className="container mx-auto max-w-3xl">
        <button onClick={onBack} className="text-slate-500 hover:text-sea-blue flex items-center gap-2 mb-6 transition-colors">
          &larr; Kembali ke Beranda
        </button>

        <div className="bg-white rounded-[2rem] shadow-sm shadow-slate-200 border border-slate-100 p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Pindai Mata (CNN AI)</h2>
          <p className="text-slate-500 mb-8">Unggah foto mata Anda secara jelas untuk dianalisis oleh AI. Data Anda tidak disimpan secara permanen.</p>

          {/* Area Upload & Preview */}
          {!image ? (
            <div className="border-2 border-dashed border-slate-300 rounded-3xl p-12 hover:border-sea-blue hover:bg-sea-blue-light/5 transition-all relative">
              <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <div className="text-5xl mb-4">📸</div>
              <p className="text-slate-600 font-medium">Klik atau seret foto mata ke sini</p>
              <p className="text-sm text-slate-400 mt-2">Mendukung JPG, PNG (Max 5MB)</p>
            </div>
          ) : (
            <div className="space-y-6">
              <img src={image} alt="Preview" className="w-64 h-64 object-cover rounded-2xl mx-auto border-4 border-slate-100 shadow-md" />
              <div className="flex justify-center gap-4">
                <button onClick={() => setImage(null)} className="px-6 py-2 rounded-full border border-slate-300 text-slate-600 hover:bg-slate-100 transition-colors">
                  Ganti Foto
                </button>
                <button 
                  onClick={startAnalysis} 
                  disabled={isAnalyzing}
                  className="px-8 py-2 rounded-full bg-sea-blue text-white font-bold hover:bg-sea-blue-dark transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isAnalyzing ? (
                    <><span className="animate-spin text-xl">⏳</span> Menganalisis...</>
                  ) : "Analisis Sekarang"}
                </button>
              </div>
            </div>
          )}

          {/* Hasil Analisis */}
          {result && (
            <div className="mt-10 p-6 bg-sea-blue-light/10 border border-sea-blue-light/30 rounded-2xl text-left animate-fade-in-up">
              <h3 className="text-xl font-bold text-sea-blue-dark mb-4 border-b border-sea-blue-light/20 pb-2">Hasil Deteksi</h3>
              <div className="flex justify-between items-center mb-4">
                <span className="text-slate-600 font-medium">Indikasi:</span>
                <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full font-bold text-sm">{result.condition}</span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-slate-600 font-medium">Akurasi AI:</span>
                <span className="text-sea-blue font-bold">{result.confidence}%</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed"><span className="font-bold">Saran AI:</span> {result.recommendation}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}