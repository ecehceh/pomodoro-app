'use client';
import { useState, useEffect } from 'react';
import Timer from "@/components/Timer";
import BackgroundModal from "@/components/BackgroundModal";

export default function Home() {
  // State untuk menyimpan URL background.
  const [bgUrl, setBgUrl] = useState('');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // 1. CEK LOCAL STORAGE SAAT PERTAMA KALI LOAD
  useEffect(() => {
    // Cek apakah ada data 'custom-bg' di penyimpanan browser
    const savedBg = localStorage.getItem('custom-bg');
    if (savedBg) {
      setBgUrl(savedBg);
    }
  }, []);

  // 2. FUNGSI UNTUK MENYIMPAN KE STATE & LOCAL STORAGE
  const handleSaveBackground = (url: string) => {
    setBgUrl(url);
    if (url) {
      localStorage.setItem('custom-bg', url); // Simpan permanen
    } else {
      localStorage.removeItem('custom-bg'); // Hapus jika user mereset/mengosongkan
    }
  };

  return (
    <main 
      className={`min-h-screen flex flex-col items-center justify-center relative transition-all duration-500 ease-in-out bg-cover bg-center bg-no-repeat ${
        !bgUrl ? "bg-gradient-to-br from-gray-600 to-gray-900" : ""
      }`}
      style={bgUrl ? { backgroundImage: `url(${bgUrl})` } : undefined}
    >
      {/* Overlay Background */}
      <div className={`absolute inset-0 transition-all duration-500 ${bgUrl ? 'bg-black/40 backdrop-blur-[2px]' : 'bg-white/5 backdrop-blur-[2px]'}`} />
      
      {/* Tombol Settings */}
      <div className="absolute top-6 right-6 z-30">
        <button 
          onClick={() => setIsSettingsOpen(true)}
          className="bg-black/30 hover:bg-black/50 text-white/80 hover:text-white p-4 rounded-full backdrop-blur-md transition-all shadow-lg group"
          title="Change Background"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:rotate-90 transition-transform duration-500">
            <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.09a2 2 0 0 0-2 0l-.25.15a2 2 0 0 1-2 0l-.09-.15a2 2 0 0 0-2 0l-.15.25a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><path d="M12.22 22h-.44a2 2 0 0 0-2-2v-.18a2 2 0 0 1-1-1.73l-.43-.25a2 2 0 0 1-2 0l-.15.09a2 2 0 0 0-2 0l-.25-.15a2 2 0 0 1-2 0l-.09.15a2 2 0 0 0-2 0l-.15-.25a2 2 0 0 1-2 0l-.43.25a2 2 0 0 1-1 1.73V20a2 2 0 0 0-2 2z"/><path d="M2 12.22v-.44a2 2 0 0 0 2-2h.18a2 2 0 0 1 1.73-1l.25-.43a2 2 0 0 1 0-2l-.09-.15a2 2 0 0 0 0-2l.15-.25a2 2 0 0 1 0-2l.15-.09a2 2 0 0 0 0-2l.25-.15a2 2 0 0 1 0-2l.43-.25a2 2 0 0 1 1.73-1H4a2 2 0 0 0-2 2z"/><path d="M22 12.22v-.44a2 2 0 0 0-2-2h-.18a2 2 0 0 1-1.73-1l-.25-.43a2 2 0 0 1 0-2l.09-.15a2 2 0 0 0 0-2l-.15-.25a2 2 0 0 1 0-2l-.15-.09a2 2 0 0 0 0-2l-.25-.15a2 2 0 0 1 0-2l-.43-.25a2 2 0 0 1-1.73-1H20a2 2 0 0 0 2 2z"/><circle cx="12" cy="12" r="3"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M4.93 19.07l1.41-1.41"/><path d="M17.66 6.34l1.41-1.41"/>
          </svg>
        </button>
      </div>

      <div className="z-10 w-full flex justify-center items-center">
        <Timer />
      </div>

      <BackgroundModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSave={handleSaveBackground} // Menggunakan handler baru yang menyimpan ke LocalStorage
        currentUrl={bgUrl}
      />
    </main>
  );
}