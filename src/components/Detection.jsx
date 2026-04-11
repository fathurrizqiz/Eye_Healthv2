import React, { useState } from 'react';
// import { toast } from 'react-toastify';

export default function Detection({ onBack, onNavigateChat }) {
  const [image, setImage] = useState(null);       // Untuk preview gambar (URL)
  const [selectedFile, setSelectedFile] = useState(null); // <--- BARU: Untuk menyimpan file asli
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file)); // Buat preview
      setSelectedFile(file);               // Simpan file aslinya untuk dikirim ke API
      setResult(null); 
    }
  };

  // Fungsi untuk memanggil FastAPI
  const startAnalysis = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);

    // Siapkan data form yang berisi gambar
    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      // Panggil API Backend (pastikan port-nya sesuai dengan uvicorn Anda)
      const response = await fetch("https://gpl-notification-protection-offered.trycloudflare.com/api/v2/predict/", {
        method: "POST",
        body: formData,
        // CATATAN: Jangan set 'Content-Type' secara manual jika pakai FormData,
        // browser akan mengisinya otomatis beserta 'boundary'-nya.
      });

      if (!response.ok) {
        throw new Error("Gagal menganalisis gambar di server.");
      }

      const data = await response.json(); // Ambil balasan JSON dari FastAPI

      // Update state dengan hasil asli dari AI
      setResult({
        condition: data.prediction, // Dari schema FastAPI
        confidence: data.confidence, // Dari schema FastAPI
        recommendation: data.explanation // Fungsi tambahan untuk saran
      });

    } catch (error) {
      console.error("Terjadi kesalahan:", error);
      alert("Gagal menghubungi server AI.");
    } finally {
      setIsAnalyzing(false);
    }
  };



  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
      <div className="container mx-auto max-w-3xl">
        <button onClick={onBack} className="text-slate-500 hover:text-sea-blue flex items-center gap-2 mb-6 transition-colors">
          &larr; Kembali ke Beranda
        </button>

        <div className="bg-white rounded-[2rem] shadow-sm shadow-slate-200 border border-slate-100 p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Pindai Mata</h2>
          <p className="text-slate-500 mb-8">Unggah foto salah satu mata Anda secara jelas untuk dianalisis oleh AI. Data Anda tidak disimpan secara permanen.</p>

          {/* Area Upload & Preview */}
          {!image ? (
            <div className="border-2 border-dashed border-slate-300 rounded-3xl p-12 hover:border-sea-blue hover:bg-sea-blue-light/5 transition-all relative">
              <input type="file" accept="image/jpeg, image/png" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <div className='flex justify-center'>

              <div className="text-5xl mb-4"><svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-camera-icon lucide-camera"><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/></svg></div>
              </div>
              <p className="text-slate-600 font-medium">Klik atau seret foto mata ke sini</p>
              <p className="text-sm text-slate-400 mt-2">Mendukung JPG, PNG (Max 5MB)</p>
            </div>
          ) : (
            <div className="space-y-6">
              <img src={image} alt="Preview" className="w-64 h-64 object-cover rounded-2xl mx-auto border-4 border-slate-100 shadow-md" />
              <div className="flex justify-center gap-4">
                <button onClick={() => { setImage(null); setSelectedFile(null); }} className="px-6 py-2 rounded-full border border-slate-300 text-slate-600 hover:bg-slate-100 transition-colors">
                  Ganti Foto
                </button>
                <button 
                  onClick={startAnalysis} 
                  disabled={isAnalyzing}
                  className="px-8 py-2 rounded-full bg-sea-blue text-white font-bold hover:bg-sea-blue-dark transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                  style={{ backgroundColor: '#0ea5e9' }} // Fallback jika kelas 'bg-sea-blue' error di tailwind Anda
                >
                  {isAnalyzing ? (
                    <><span className="animate-ping text-xl"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-brain-icon lucide-brain"><path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"/><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.464"/><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.464"/><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"/></svg></span> Menganalisis...</>
                  ) : "Analisis Sekarang"}
                </button>
              </div>
            </div>
          )}

          {/* Hasil Analisis */}
          {result && (
            <div className="mt-10 p-6 bg-blue-50 border border-blue-200 rounded-2xl text-left animate-fade-in-up">
              <h3 className="text-xl font-bold text-slate-800 mb-4 border-b border-blue-200 pb-2">Hasil Deteksi</h3>
              <div className="flex justify-between items-center mb-4">
                <span className="text-slate-600 font-medium">Indikasi:</span>
                <span className={`px-3 py-1 rounded-full font-bold text-sm ${result.condition === 'Normal' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                  {result.condition}
                </span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-slate-600 font-medium">Akurasi AI:</span>
                <span className="text-blue-600 font-bold">{result.confidence}</span>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed"><span className="font-bold">Saran AI:</span> {result.recommendation} </p>
              <button onClick={onNavigateChat} className="mt-6 bg-sea-blue text-white px-6 py-3 rounded-full font-bold hover:bg-sea-blue-dark transition-colors flex items-center gap-2">
                Konsultasi dengan AI Asisten
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
