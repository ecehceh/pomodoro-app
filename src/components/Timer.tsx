'use client';
import { useState, useEffect } from 'react';

const MODES = { pomodoro: 1500, short_break: 300, long_break: 900 };

export default function Timer() {
  const [mode, setMode] = useState<keyof typeof MODES>('pomodoro');
  const [timeLeft, setTimeLeft] = useState(MODES.pomodoro);
  const [isActive, setIsActive] = useState(false);

  // Fungsi untuk menyimpan data ke Database via API
  const saveSession = async () => {
    try {
      const response = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: mode,
          duration: MODES[mode], // Durasi asli dalam detik
        }),
      });

      if (response.ok) {
        console.log('✅ Sesi berhasil disimpan ke dev.db!');
      } else {
        console.error('❌ Gagal menyimpan sesi.');
      }
    } catch (error) {
      console.error('❌ Error koneksi API:', error);
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0 && isActive) {
      // JIKA WAKTU HABIS (00:00) DAN TIMER AKTIF:
      setIsActive(false); // 1. Stop timer
      saveSession();      // 2. SIMPAN KE DATABASE OTOMATIS
      
      // Opsional: Mainkan suara alarm di sini jika mau
      alert("Waktu Habis! Sesi tercatat."); 
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode]); // Dependencies updated

  const changeMode = (m: keyof typeof MODES) => {
    setMode(m);
    setTimeLeft(MODES[m]);
    setIsActive(false);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="flex flex-col items-center z-10 scale-90 sm:scale-100"> 
      {/* Tombol Mode (Pomodoro / Break) */}
      <div className="flex bg-black/20 p-3 rounded-full backdrop-blur-md mb-16">
        {Object.keys(MODES).map((m) => (
          <button
            key={m}
            onClick={() => changeMode(m as any)}
            className={`px-12 py-4 rounded-full text-3xl font-medium transition-all ${
              mode === m ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-200 hover:bg-white/10'
            }`}
          >
            {m.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Angka Timer  */}
      <div className="text-[20vw] lg:text-[320px] font-bold text-white leading-none mb-16 drop-shadow-2xl font-mono tracking-tight">
        {formatTime(timeLeft)}
      </div>

      {/* Tombol Start / Pause */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsActive(!isActive)}
          className="bg-white text-gray-800 px-32 py-10 rounded-[4rem] text-7xl font-bold uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform shadow-2xl"
        >
          {isActive ? 'PAUSE' : 'START'}
        </button>
      </div>
    </div>
  );
}