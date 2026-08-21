import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Song } from '../types';
import { translations } from '../data/translations';
import { ThreeDCard } from './ThreeDCard';
import { Cake, Sparkles, Play, Heart, Flame, Gift } from 'lucide-react';
import { triggerConfetti } from '../utils/romanticCelebration';

interface BirthdayScreenProps {
  songs: Song[];
  onPlaySong: (song: Song) => void;
  language: 'ar' | 'en';
  reduceMotion?: boolean;
}

export const BirthdayScreen: React.FC<BirthdayScreenProps> = ({
  songs,
  onPlaySong,
  language,
  reduceMotion = false,
}) => {
  const t = translations[language];
  const birthdaySong = songs.find((s) => s.category === 'birthday') || songs[0];
  const [candlesLit, setCandlesLit] = useState(true);
  const [wished, setWished] = useState(false);

  const handleBlowCandles = () => {
    setCandlesLit(false);
    setWished(true);

    // Golden romantic confetti explosion
    triggerConfetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#F5B72C', '#FFD85A', '#FF9D35', '#FF4D6D', '#FFFFFF'],
      shapes: ['heart', 'star', 'circle'],
    });

    setTimeout(() => {
      triggerConfetti({
        particleCount: 45,
        angle: 60,
        spread: 55,
        origin: { x: 0.05, y: 0.7 },
        colors: ['#F5B72C', '#FFD85A', '#FF9D35'],
        shapes: ['star', 'circle'],
      });
      triggerConfetti({
        particleCount: 45,
        angle: 120,
        spread: 55,
        origin: { x: 0.95, y: 0.7 },
        colors: ['#F5B72C', '#FFD85A', '#FF9D35'],
        shapes: ['star', 'circle'],
      });
    }, 280);
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setWished(false);
  };

  return (
    <div className="min-h-screen pb-36 pt-4 px-4 sm:px-6 max-w-3xl mx-auto space-y-8">
      {/* Birthday Header Banner */}
      <div className="text-center space-y-3">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="inline-flex items-center justify-center p-4 rounded-full bg-[#F5B72C]/20 border border-[#FFD85A]/40 text-[#FFD85A] shadow-[0_0_30px_rgba(245,183,44,0.4)]"
        >
          <Cake className="w-10 h-10" />
        </motion.div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold gold-gradient-text">
            {t.birthday.title}
          </h1>
          <p className="text-sm sm:text-base text-amber-100/80 max-w-lg mx-auto">
            {t.birthday.subtitle}
          </p>
        </div>
      </div>

      {/* Interactive 3D Birthday Cake & Candles Card */}
      <div className="perspective-1000">
        <ThreeDCard
          intensity={8}
          reduceMotion={reduceMotion}
          className="glass-gold-active p-8 rounded-3xl border-2 border-[#F5B72C]/40 text-center space-y-6 shadow-2xl relative overflow-hidden"
        >
          {/* Glowing Ambient Background Behind Cake */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#F5B72C]/20 rounded-full blur-3xl pointer-events-none" />

          {/* Interactive Birthday Cake Illustration */}
          <div className="relative z-10 flex flex-col items-center justify-center py-4">
            {/* 3 Candles */}
            <div className="flex items-center justify-center gap-6 mb-2">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="flex flex-col items-center">
                  {candlesLit ? (
                    <motion.div
                      animate={{
                        scale: [1, 1.25, 0.9, 1.1, 1],
                        opacity: [0.8, 1, 0.7, 1, 0.8],
                        y: [-2, 2, -1, 1, -2],
                      }}
                      transition={{
                        duration: 0.8 + idx * 0.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="text-amber-300 drop-shadow-[0_0_12px_#F5B72C]"
                    >
                      <Flame className="w-6 h-6 fill-amber-400 text-amber-200" />
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 1, y: 0 }}
                      animate={{ opacity: 0, y: -15 }}
                      className="text-slate-400 text-xs font-mono"
                    >
                      💨
                    </motion.div>
                  )}
                  <div className="w-2.5 h-10 rounded-t-sm bg-gradient-to-b from-[#FFF6D5] to-[#F5B72C] shadow-inner" />
                </div>
              ))}
            </div>

            {/* Cake Base */}
            <div className="w-48 sm:w-60 h-24 rounded-3xl bg-gradient-to-b from-[#162758] via-[#0E1E46] to-[#0A1735] border-2 border-[#FFD85A]/50 shadow-2xl flex flex-col items-center justify-center p-3 relative">
              <div className="text-xs font-bold tracking-widest uppercase text-[#FFD85A] drop-shadow-md">
                ❤️ شمس النهار ❤️
              </div>
              <div className="flex items-center gap-1 mt-1 text-amber-200/80 text-xs">
                <span>✨</span>
                <span>Happy Birthday</span>
                <span>✨</span>
              </div>
            </div>
          </div>

          {/* Action: Blow Candles or Wished Status */}
          <div className="relative z-10 space-y-4">
            {candlesLit ? (
              <button
                id="birthday-blow-candles-btn"
                onClick={handleBlowCandles}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-base text-[#050914] bg-gradient-to-r from-[#FFF6D5] via-[#FFD85A] to-[#F5B72C] shadow-[0_0_25px_rgba(245,183,44,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-[#050914]" />
                <span>{t.birthday.blowCandles}</span>
              </button>
            ) : (
              <div className="space-y-3">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-4 rounded-2xl bg-[#0A1735]/90 border border-[#FFD85A]/40 text-[#FFD85A] font-bold text-lg"
                >
                  🎉 {t.birthday.wished}
                </motion.div>
                <button
                  onClick={handleRelight}
                  className="text-xs text-amber-200/70 hover:text-white underline"
                >
                  {language === 'ar' ? 'إشعال الشموع مرة أخرى 🕯️' : 'Light Candles Again 🕯️'}
                </button>
              </div>
            )}
          </div>
        </ThreeDCard>
      </div>

      {/* Birthday Songs Spotlight */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Gift className="w-5 h-5 text-[#FFD85A]" />
          <span>{language === 'ar' ? 'أغاني عيد الميلاد المميزة' : 'Birthday Celebration Songs'}</span>
        </h3>

        <div className="space-y-3">
          {songs
            .filter((s) => s.category === 'birthday')
            .map((bSong) => (
              <div
                key={bSong.id}
                className="glass-gold p-4 sm:p-5 rounded-2xl border border-[#F5B72C]/30 flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 text-start w-full sm:w-auto">
                  <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-[#FFD85A]/40 shadow-md">
                    <img
                      src={bSong.coverUrl}
                      alt={language === 'ar' ? bSong.titleAr : bSong.titleEn}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-bold text-white truncate">
                      {language === 'ar' ? bSong.titleAr : bSong.titleEn}
                    </h4>
                    <p className="text-xs text-amber-200/70 truncate">
                      {language === 'ar' ? bSong.dedicationAr : bSong.dedicationEn}
                    </p>
                  </div>
                </div>

                <button
                  id={`birthday-play-song-${bSong.id}-btn`}
                  onClick={() => onPlaySong(bSong)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm text-[#050914] bg-[#FFD85A] hover:bg-[#F5B72C] shadow-md hover:scale-105 active:scale-95 transition-transform flex-shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-[#050914]" />
                  <span>{t.play}</span>
                </button>
              </div>
            ))}
        </div>
      </div>

      {/* Romantic Birthday Wishes Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl glass-gold border border-[#F5B72C]/25 space-y-2">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
            <Heart className="w-4 h-4 fill-rose-500" />
            <span>{language === 'ar' ? 'أمنية العمر' : 'Lifetime Wish'}</span>
          </div>
          <p className="text-xs sm:text-sm text-amber-100/80">
            {t.birthday.ageWish}
          </p>
        </div>

        <div className="p-5 rounded-2xl glass-gold border border-[#F5B72C]/25 space-y-2">
          <div className="flex items-center gap-2 text-[#FFD85A] font-bold text-sm">
            <Sparkles className="w-4 h-4" />
            <span>{language === 'ar' ? 'تهنئة من الروح' : 'Soul Greeting'}</span>
          </div>
          <p className="text-xs sm:text-sm text-amber-100/80">
            {t.birthday.congratulations}
          </p>
        </div>
      </div>
    </div>
  );
};
