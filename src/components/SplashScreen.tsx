import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThreeDLogo } from './ThreeDLogo';
import { translations } from '../data/translations';
import { Sparkles, Heart, Gift, Music2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SplashScreenProps {
  language: 'ar' | 'en';
  onComplete: () => void;
  reduceMotion?: boolean;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({
  language,
  onComplete,
  reduceMotion = false,
}) => {
  const t = translations[language];
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 800);
    const timer2 = setTimeout(() => setStep(2), 2000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const handleOpenGift = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#F5B72C', '#FFD85A', '#FF9D35', '#FFFFFF'],
      });
    } catch (e) {
      console.warn('Confetti trigger ignored:', e);
    }
    setTimeout(onComplete, 400);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050914] px-6 text-center overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
    >
      {/* 3D Sun Rays Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] rounded-full bg-gradient-to-tr from-[#F5B72C]/15 via-[#FF9D35]/20 to-transparent blur-3xl"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Soft Radial Sunburst Lines */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,216,90,0.12)_0%,transparent_70%)]" />
      </div>

      {/* Floating Ambient Hearts */}
      {!reduceMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-[#F5B72C]/30 text-xl"
              style={{
                top: `${(i * 18) % 90}%`,
                left: `${(i * 22) % 90}%`,
              }}
              animate={{
                y: [-10, 10, -10],
                opacity: [0.2, 0.6, 0.2],
                rotate: [-15, 15, -15],
              }}
              transition={{
                duration: 3 + (i % 3),
                repeat: Infinity,
                delay: i * 0.3,
                ease: 'easeInOut',
              }}
            >
              {i % 2 === 0 ? <Heart className="w-5 h-5 fill-[#F5B72C]/30" /> : <Music2 className="w-5 h-5" />}
            </motion.div>
          ))}
        </div>
      )}

      {/* Center 3D Logo */}
      <motion.div
        className="relative z-10 mb-8"
        initial={{ scale: 0.6, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.9, type: 'spring', stiffness: 200 }}
      >
        <ThreeDLogo size="xl" showText={false} language={language} reduceMotion={reduceMotion} />
      </motion.div>

      {/* Romantic Titles */}
      <div className="relative z-10 max-w-md mx-auto space-y-4">
        <AnimatePresence>
          {step >= 0 && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl sm:text-4xl font-extrabold gold-gradient-text drop-shadow-[0_4px_12px_rgba(245,183,44,0.3)]">
                {t.splash.to}
              </h1>
            </motion.div>
          )}

          {step >= 1 && (
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg sm:text-xl text-amber-100/90 font-light tracking-wide flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#FFD85A]" />
              <span>{t.splash.melody}</span>
              <Sparkles className="w-4 h-4 text-[#FFD85A]" />
            </motion.p>
          )}

          {step >= 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="pt-4 flex flex-col items-center gap-4"
            >
              <p className="text-sm text-amber-200/80 italic font-romantic text-2xl">
                {t.splash.giftMessage}
              </p>

              <button
                id="splash-open-gift-btn"
                onClick={handleOpenGift}
                className="group relative inline-flex items-center gap-3 px-8 py-3.5 rounded-full text-base sm:text-lg font-bold text-[#050914] bg-gradient-to-r from-[#FFF6D5] via-[#FFD85A] to-[#F5B72C] shadow-[0_0_30px_rgba(245,183,44,0.5)] hover:shadow-[0_0_40px_rgba(255,216,90,0.8)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Gift className="w-5 h-5 text-[#050914] group-hover:rotate-12 transition-transform duration-300" />
                <span>{t.splash.openGift}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Skip Button */}
      <div className="absolute bottom-6 z-10">
        <button
          onClick={onComplete}
          className="text-xs text-amber-200/50 hover:text-amber-200 transition-colors uppercase tracking-widest px-4 py-2"
        >
          {language === 'ar' ? 'تخطي' : 'Skip'}
        </button>
      </div>
    </motion.div>
  );
};
