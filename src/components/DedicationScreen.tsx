import React from 'react';
import { motion } from 'motion/react';
import { Song } from '../types';
import { translations } from '../data/translations';
import { ThreeDCard } from './ThreeDCard';
import { ThreeDLogo } from './ThreeDLogo';
import { Heart, Sparkles, Play, Flower2, Stars } from 'lucide-react';

interface DedicationScreenProps {
  songs: Song[];
  onPlaySong: (song: Song) => void;
  language: 'ar' | 'en';
  reduceMotion?: boolean;
}

export const DedicationScreen: React.FC<DedicationScreenProps> = ({
  songs,
  onPlaySong,
  language,
  reduceMotion = false,
}) => {
  const t = translations[language];
  const dedicationSong = songs[0];

  return (
    <div className="min-h-screen pb-36 pt-4 px-4 sm:px-6 max-w-3xl mx-auto space-y-8">
      {/* Top Emblem */}
      <div className="flex flex-col items-center justify-center text-center space-y-3">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          <ThreeDLogo size="lg" showText={false} language={language} reduceMotion={reduceMotion} />
        </motion.div>

        <div className="space-y-1">
          <span className="text-xs uppercase tracking-widest text-[#FFD85A] font-bold">
            {language === 'ar' ? 'رسالة خاصة من أعماق القلب' : 'Special Letter from the Deep Heart'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold gold-gradient-text">
            {t.dedication.title}
          </h1>
        </div>
      </div>

      {/* Main 3D Luxury Glass Dedication Card */}
      <div className="perspective-1000">
        <ThreeDCard
          intensity={10}
          reduceMotion={reduceMotion}
          className="glass-gold-active p-6 sm:p-10 rounded-3xl border-2 border-[#F5B72C]/40 shadow-[0_20px_60px_rgba(0,0,0,0.9)] relative overflow-hidden"
        >
          {/* Subtle Romantic Floral Corner Accents */}
          <div className="absolute top-4 right-4 text-[#F5B72C]/20 pointer-events-none">
            <Flower2 className="w-16 h-16 rotate-12" />
          </div>
          <div className="absolute bottom-4 left-4 text-[#F5B72C]/20 pointer-events-none">
            <Stars className="w-16 h-16" />
          </div>

          <div className="relative z-10 space-y-6">
            {/* Header Stamp */}
            <div className="flex items-center justify-between border-b border-[#F5B72C]/25 pb-4">
              <div className="flex items-center gap-2 text-[#FFD85A] font-semibold text-sm">
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                <span>{t.dedication.writtenWithLove}</span>
              </div>
              <span className="text-xs font-mono text-amber-200/50">
                {language === 'ar' ? 'إهداء أبدي ❤️' : 'Forever Yours ❤️'}
              </span>
            </div>

            {/* The Heartfelt Message */}
            <div className="py-2 text-center sm:text-start">
              <p className="text-lg sm:text-2xl text-amber-50 leading-relaxed sm:leading-loose font-normal whitespace-pre-line tracking-wide drop-shadow-sm">
                {t.dedication.mainMessage}
              </p>
            </div>

            {/* Signature & Decorative Seal */}
            <div className="pt-4 border-t border-[#F5B72C]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F5B72C]/20 border border-[#FFD85A]/40 flex items-center justify-center text-xl">
                  ❤️
                </div>
                <div className="text-start">
                  <p className="text-xs text-amber-200/60 font-light">
                    {language === 'ar' ? 'المخلص لكِ دائماً' : 'Forever Dedicated'}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#FFD85A]">
                    {t.dedication.signature}
                  </p>
                </div>
              </div>

              {/* Action Button: Play Special Track */}
              <button
                id="dedication-play-song-btn"
                onClick={() => onPlaySong(dedicationSong)}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-bold text-xs sm:text-sm text-[#050914] bg-gradient-to-r from-[#FFF6D5] via-[#FFD85A] to-[#F5B72C] shadow-[0_0_20px_rgba(245,183,44,0.5)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              >
                <Play className="w-4 h-4 fill-[#050914]" />
                <span>{t.dedication.playDedicationSong}</span>
              </button>
            </div>
          </div>
        </ThreeDCard>
      </div>

      {/* Romantic Vows Pill Carousel */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            icon: '🌅',
            titleAr: 'شمس أيامي',
            titleEn: 'Sun of My Days',
            descAr: 'تشرقين في قلبي كل صباح بحب جديد',
            descEn: 'Shining in my heart with new love every dawn',
          },
          {
            icon: '💍',
            titleAr: 'عهد الوفاء',
            titleEn: 'Vow of Devotion',
            descAr: 'حب خالد لا يزيده الزمان إلا عمقاً',
            descEn: 'An everlasting bond growing deeper with time',
          },
          {
            icon: '🎵',
            titleAr: 'نغم السعادة',
            titleEn: 'Melody of Joy',
            descAr: 'صوتكِ هو أجمل لحن يهدأ به بالي',
            descEn: 'Your voice is the sweetest harmony to my soul',
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl glass-gold border border-[#F5B72C]/20 text-center space-y-1.5"
          >
            <div className="text-2xl">{item.icon}</div>
            <h4 className="text-sm font-bold text-[#FFD85A]">
              {language === 'ar' ? item.titleAr : item.titleEn}
            </h4>
            <p className="text-xs text-amber-100/70">
              {language === 'ar' ? item.descAr : item.descEn}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
