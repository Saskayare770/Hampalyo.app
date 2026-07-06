import React, { useEffect, useState } from 'react';
import { doc, getDocFromServer } from 'firebase/firestore';
import { db } from './lib/firebase';
import MessageForm from './components/MessageForm';
import MessageWall from './components/MessageWall';
import { Heart, Sparkles, Star, Moon, Sun, Music, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [successCount, setSuccessCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Connection testing requirement from Firebase Integration guidelines
  useEffect(() => {
    async function testConnection() {
      try {
        await getDocFromServer(doc(db, 'test', 'connection'));
        console.log('Successfully validated connection to Firestore database!');
      } catch (error) {
        if (error instanceof Error && error.message.includes('the client is offline')) {
          console.error("Please check your Firebase configuration. The client appears offline.");
        } else {
          // Normal on first run if test doc doesn't exist, we can ignore
          console.log('Database connection verification ping completed.');
        }
      }
    }
    testConnection();
  }, []);

  const handlePostSuccess = () => {
    setSuccessCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] selection:bg-[#800020]/10 selection:text-[#800020] relative flex flex-col justify-between">
      {/* Decorative Golden Pattern on margins */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#800020] via-[#D4AF37] to-[#800020] z-50" />
      
      {/* Elegant Floral Background Accents (Subtle vector SVGs) */}
      <div className="absolute top-12 left-6 opacity-[0.03] text-[#800020] hidden xl:block select-none pointer-events-none">
        <Heart className="w-64 h-64 fill-[#800020]" />
      </div>
      <div className="absolute bottom-12 right-6 opacity-[0.03] text-[#800020] hidden xl:block select-none pointer-events-none">
        <Heart className="w-64 h-64 fill-[#800020]" />
      </div>

      <header className="max-w-7xl mx-auto w-full px-4 pt-10 pb-6 md:pt-16 md:pb-10 text-center space-y-4 relative">
        {/* Sparkles Micro-decoration */}
        <div className="flex justify-center items-center gap-1.5 md:gap-2">
          <span className="h-[1px] w-8 md:w-16 bg-[#D4AF37]/50" />
          <Sparkles className="w-4 h-4 text-[#D4AF37] animate-pulse" />
          <span className="font-sans text-xs font-semibold tracking-[0.25em] text-[#800020] uppercase">
            Arooska Mubarak &amp; Sumaya
          </span>
          <Sparkles className="w-4 h-4 text-[#D4AF37] animate-pulse" />
          <span className="h-[1px] w-8 md:w-16 bg-[#D4AF37]/50" />
        </div>

        {/* Title: Luxurious Whimsical Serif Font */}
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-[#800020] tracking-tight relative inline-block">
          Hambalyo
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
        </h1>

        <p className="max-w-xl mx-auto text-sm md:text-base text-slate-600 font-sans leading-relaxed pt-2">
          Ku soo dhawaada galka fariimaha iyo hambalyada lammaanaha. U reeb ducadaada qaaliga ah iyo dardaaran xusuus u noqda noloshooda cusub.
        </p>

        {/* Minimalist Wedding Date Banner */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-xs font-medium text-[#800020]">
          <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
          <span>Luulyo 6, 2026 — Muqdisho, Soomaaliya</span>
          <Star className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
        </div>
      </header>

      {/* Main Grid Content */}
      <main className="max-w-7xl mx-auto w-full px-4 flex-grow pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Section */}
          <div className="lg:col-span-5 lg:sticky lg:top-8 space-y-6">
            <MessageForm onSuccess={handlePostSuccess} />

            {/* Quote of Love (Stationery Design Card) */}
            <div className="bg-[#800020]/5 rounded-2xl p-6 border border-[#800020]/10 text-center space-y-2.5">
              <Heart className="w-5 h-5 text-[#800020] fill-[#800020]/15 mx-auto animate-float" />
              <p className="font-serif italic text-xs md:text-sm text-[#800020]/80 leading-relaxed">
                "Oo ka mid ah calaamadihiisa waxaa ka mid ah: inuu idiin abuuray naftiinna lammaane si aad ugu xasishaan, dhexdiinnana yeelay kalgacayl iyo naxariis."
              </p>
              <p className="text-[10px] text-slate-400 font-sans tracking-wide uppercase">
                Suuradda Ar-Ruum: 21
              </p>
            </div>
          </div>

          {/* Right Column: Wall Section */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
                  Darbiga Fariimaha <span className="text-[#D4AF37]">✨</span>
                </h2>
                <p className="text-xs text-slate-500 font-sans">
                  Fariimaha ay reebeen ehelka iyo asxaabta lamaanaha
                </p>
              </div>
            </div>

            {/* Messages Wall Container */}
            <MessageWall key={successCount} />
          </div>
        </div>
      </main>

      {/* Footer Design */}
      <footer className="w-full bg-[#FAF9F6] border-t border-[#D4AF37]/10 py-8 text-center mt-auto">
        <div className="max-w-7xl mx-auto px-4 space-y-3">
          <div className="flex justify-center items-center gap-1">
            <Heart className="w-4 h-4 text-[#800020] fill-[#800020]" />
            <span className="font-serif text-sm font-semibold text-[#800020]">
              Mubarak &amp; Sumaya
            </span>
          </div>
          <p className="text-[10px] text-slate-400 font-sans tracking-widest uppercase">
            Waxaa lagu dhisay Jaceyl iyo Duco © 2026. Galka Hambalyada Arooska.
          </p>
        </div>
      </footer>
    </div>
  );
}
