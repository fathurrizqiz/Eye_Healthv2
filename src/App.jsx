import React, { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Features from "./components/Features.jsx";
import Articles from "./components/Articles.jsx";
import Footer from "./components/Footer.jsx";
import Detection from "./components/Detection.jsx";
import Chatbot from "./components/Chatbot.jsx";

export default function App() {
  // state untuk melacak halaman yang sedang aktif ('home', 'detect', atau 'chat')
  const [activePage, setActivePage] = useState('home');

  // Fungsi navigasi yang akan kita berikan (pass) sebagai props ke komponen
  const goToHome = () => setActivePage('home');
  const goToDetect = () => setActivePage('detect');
  const goToChat = () => setActivePage('chat');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-sea-blue-light selection:text-white">
      {/* Tampilkan Navbar jika tidak sedang di halaman chatbot khusus */}
      {activePage !== 'chat' && <Navbar onNavigateDetect={goToDetect} onNavigateChat={goToChat} />}

      {/* Logika Routing Sederhana */}
      {activePage === 'home' && (
        <>
          <Hero onNavigateDetect={goToDetect} onNavigateChat={goToChat} />
          <Features onNavigateDetect={goToDetect} onNavigateChat={goToChat} />
          <Articles />
          <Footer />
        </>
      )}

      {activePage === 'detect' && <Detection onBack={goToHome} />}
      {activePage === 'chat' && <Chatbot onBack={goToHome} />}
    </div>
  );
}