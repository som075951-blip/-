import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { APP_ASSETS } from '../data/songs';
import { translations } from '../data/translations';
import { Sparkles, Heart, Gift, Music2, ArrowRight, ArrowLeft } from 'lucide-react';
import { triggerConfetti } from '../utils/romanticCelebration';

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
  const TOTAL_DURATION_SECONDS = 5;
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_DURATION_SECONDS);
  const [progressPercent, setProgressPercent] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // 5-second countdown & progress timer
  useEffect(() => {
    const startTime = Date.now();
    const durationMs = TOTAL_DURATION_SECONDS * 1000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min((elapsed / durationMs) * 100, 100);
      setProgressPercent(progress);

      const remaining = Math.max(0, Math.ceil((durationMs - elapsed) / 1000));
      setSecondsLeft(remaining);

      if (elapsed >= durationMs) {
        clearInterval(interval);
        handleEnterApp();
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !e.currentTarget || typeof e.currentTarget.getBoundingClientRect !== 'function') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 18, y: x * 18 });
  };

  const handleEnterApp = () => {
    triggerConfetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.55 },
      colors: ['#FFD85A', '#F5B72C', '#FF9D35', '#FFF6D5', '#FF4D6D'],
      shapes: ['heart', 'star', 'circle'],
    });
    setTimeout(onComplete, 350);
  };

  return (
    <motion.div
      id="shams-splash-screen"
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-shams-cosmos px-4 sm:px-6 py-6 sm:py-10 text-center overflow-hidden select-none"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      onMouseMove={handleMouseMove}
    >
      {/* 3D Celestial Background: Radiant Sunburst & Aurora matching logo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        {/* Rotating Sunbeams */}
        <div className="absolute w-[800px] h-[800px] sm:w-[1100px] sm:h-[1100px] opacity-25 animate-sunray-spin">
          <div className="w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(255,216,90,0.3)_0%,rgba(245,183,44,0.15)_35%,transparent_70%)]" />
        </div>

        {/* Ambient Golden Core Halo */}
        <motion.div
          className="absolute w-[450px] h-[450px] sm:w-[650px] sm:h-[650px] rounded-full bg-gradient-to-tr from-[#F5B72C]/25 via-[#FF9D35]/30 to-[#FFD85A]/15 blur-3xl"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.35, 0.7, 0.35],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Starry Twinkling Dust Particles */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,246,213,0.12)_0%,transparent_60%)]" />
      </div>

      {/* Floating 3D Ambient Hearts & Notes */}
      {!reduceMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 14 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-amber-300/40"
              style={{
                top: `${(i * 15 + 8) % 88}%`,
                left: `${(i * 23 + 5) % 92}%`,
              }}
              animate={{
                y: [-12, 12, -12],
                opacity: [0.2, 0.7, 0.2],
                rotate: [-20, 20, -20],
                scale: [0.85, 1.15, 0.85],
              }}
              transition={{
                duration: 3.5 + (i % 3),
                repeat: Infinity,
                delay: i * 0.25,
                ease: 'easeInOut',
              }}
            >
              {i % 2 === 0 ? (
                <Heart className="w-5 h-5 fill-amber-300/30 text-amber-300/60" />
              ) : (
                <Music2 className="w-5 h-5 text-[#FFD85A]/50" />
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Top Header Tag */}
      <motion.div
        className="relative z-10 flex items-center gap-2 px-4 py-1.5 rounded-full glass-gold border border-[#FFD85A]/40 shadow-lg"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Sparkles className="w-4 h-4 text-[#FFD85A] animate-pulse" />
        <span className="text-xs sm:text-sm font-bold text-amber-100/90 tracking-wider">
          {language === 'ar' ? 'أغاني رومانسية خاصة • إهداء لحبيبتي' : 'Special Romantic Songs • For My Beloved'}
        </span>
        <Sparkles className="w-4 h-4 text-[#FFD85A] animate-pulse" />
      </motion.div>

      {/* Center 3D Stage: 3D Medallion Logo & Illuminated 3D Title */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto space-y-6 max-w-lg w-full perspective-1000">
        {/* 3D Animated Logo Medallion */}
        <motion.div
          className="relative preserve-3d"
          style={{
            transform: reduceMotion
              ? 'none'
              : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
          initial={{ scale: 0.5, opacity: 0, rotateY: -35 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          transition={{ duration: 1, type: 'spring', stiffness: 180, damping: 15 }}
        >
          {/* Pulsating Multi-layer Golden Aura */}
          <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-r from-[#F5B72C]/40 via-[#FFD85A]/60 to-[#FF9D35]/40 rounded-full blur-xl animate-pulse pointer-events-none" />

          {/* 3D Outer Gold Ring Bevel */}
          <div className="relative w-40 h-40 sm:w-52 sm:h-52 rounded-full p-[4px] bg-gradient-to-tr from-[#FF9D35] via-[#FFF6D5] to-[#F5B72C] shadow-[0_12px_45px_rgba(0,0,0,0.8)] preserve-3d">
            {/* Inner Circular Frame */}
            <div className="w-full h-full rounded-full overflow-hidden bg-[#070D1E] relative shadow-inner">
              <img
                src={APP_ASSETS.logo}
                alt="شمس النهار - Shams Al Nahar Logo"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                loading="eager"
                referrerPolicy="no-referrer"
              />
              {/* Dynamic 3D Specular Shimmer Sweep Overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent pointer-events-none"
                style={{
                  transform: `translateX(${tilt.y * 2}%) translateY(${tilt.x * 2}%)`,
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* 3D Illuminated Name ("شمس النهار") */}
        <motion.div
          className="space-y-3"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Main 3D Title with Extrusion & Shimmer Sweep */}
          <h1
            id="splash-title-3d"
            className="text-4xl sm:text-6xl font-extrabold text-3xl font-arabic tracking-tight text-3d-gold drop-shadow-[0_8px_25px_rgba(245,183,44,0.6)] animate-shimmer-sweep"
          >
            {language === 'ar' ? 'شمس النهار' : 'Shams Al Nahar'}
          </h1>

          {/* Dedicated Romantic Tagline */}
          <p className="text-base sm:text-xl text-amber-100/90 font-light flex items-center justify-center gap-2">
            <span>❤️</span>
            <span className="font-semibold">
              {language === 'ar'
                ? 'كل لحن في هذا التطبيق ينبض بحبكِ'
                : 'Every melody in this app beats with your love'}
            </span>
            <span>❤️</span>
          </p>

          <p className="text-xs sm:text-sm text-amber-200/70 italic font-romantic text-xl sm:text-2xl">
            {t.splash.giftMessage}
          </p>
        </motion.div>
      </div>

      {/* Bottom Section: 5-Second Circular Progress & Instant Access Button */}
      <motion.div
        className="relative z-10 w-full max-w-md mx-auto space-y-4 pt-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        {/* Glowing 5-Second Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-amber-200/80 font-medium px-1">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FFD85A] animate-ping" />
              <span>
                {language === 'ar'
                  ? `جارٍ بدء التجربة (${secondsLeft} ثوانٍ)...`
                  : `Starting in ${secondsLeft}s...`}
              </span>
            </span>
            <span className="font-mono text-[#FFD85A] font-bold">
              {Math.round(progressPercent)}%
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-[#070E22] border border-[#F5B72C]/40 p-0.5 overflow-hidden shadow-inner">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#FF9D35] via-[#FFD85A] to-[#FFF6D5] shadow-[0_0_12px_rgba(255,216,90,0.8)]"
              style={{ width: `${progressPercent}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
        </div>

        {/* Enter App Now Button (Instant Click or Auto-executes at 5s) */}
        <button
          id="splash-enter-now-btn"
          onClick={handleEnterApp}
          className="w-full group relative inline-flex items-center justify-center gap-3 py-3.5 sm:py-4 px-8 rounded-2xl text-base sm:text-lg font-extrabold text-[#050914] bg-gradient-to-r from-[#FFF6D5] via-[#FFD85A] to-[#F5B72C] shadow-[0_0_25px_rgba(245,183,44,0.5)] hover:shadow-[0_0_40px_rgba(255,216,90,0.9)] hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer"
        >
          <Gift className="w-5 h-5 text-[#050914] group-hover:rotate-12 transition-transform duration-300" />
          <span>{language === 'ar' ? 'دخول التطبيق الآن 🎵' : 'Enter App Now 🎵'}</span>
          {language === 'ar' ? (
            <ArrowLeft className="w-5 h-5 text-[#050914] group-hover:-translate-x-1 transition-transform" />
          ) : (
            <ArrowRight className="w-5 h-5 text-[#050914] group-hover:translate-x-1 transition-transform" />
          )}
        </button>
      </motion.div>
    </motion.div>
  );
};
