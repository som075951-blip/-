import React from 'react';
import { motion } from 'motion/react';
import { Song } from '../types';
import { APP_ASSETS } from '../data/songs';
import { translations } from '../data/translations';
import { ThreeDLogo } from './ThreeDLogo';
import { ThreeDCard } from './ThreeDCard';
import { Play, Heart, Sparkles, Music, Cake, Gift, ArrowLeft, ArrowRight, Smartphone, Download } from 'lucide-react';

interface HomeScreenProps {
  songs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
  onNavigateTab: (tab: any) => void;
  favorites: string[];
  onToggleFavorite: (songId: string) => void;
  language: 'ar' | 'en';
  onToggleLanguage: () => void;
  onOpenInstallModal?: () => void;
  reduceMotion?: boolean;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  songs,
  currentSong,
  isPlaying,
  onPlaySong,
  onNavigateTab,
  favorites,
  onToggleFavorite,
  language,
  onToggleLanguage,
  onOpenInstallModal,
  reduceMotion = false,
}) => {
  const t = translations[language];
  const featuredSong = songs[0];

  return (
    <div className="min-h-screen pb-36 pt-4 px-4 sm:px-6 max-w-5xl mx-auto space-y-8">
      {/* Top Header */}
      <header className="flex items-center justify-between gap-4">
        <ThreeDLogo size="md" showText={true} language={language} reduceMotion={reduceMotion} />

        <div className="flex items-center gap-2">
          {/* Direct Install APK Button */}
          {onOpenInstallModal && (
            <button
              id="top-install-apk-btn"
              onClick={onOpenInstallModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] text-[#050914] hover:scale-105 active:scale-95 transition-all shadow-md cursor-pointer"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'تطبيق APK 📱' : 'Get APK 📱'}</span>
            </button>
          )}

          <button
            id="quick-language-switch-btn"
            onClick={onToggleLanguage}
            className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#0A1735] border border-[#F5B72C]/40 text-[#FFD85A] hover:bg-[#F5B72C]/20 transition-colors shadow-sm"
          >
            {language === 'ar' ? 'English 🇬🇧' : 'العربية 🇪🇬'}
          </button>
        </div>
      </header>

      {/* Hero Section: 3D Cinematic Panoramic Banner */}
      <section className="relative perspective-1000">
        <ThreeDCard intensity={8} reduceMotion={reduceMotion} className="overflow-hidden glass-gold border border-[#F5B72C]/40 shadow-[0_15px_35px_rgba(0,0,0,0.8)]">
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden rounded-2xl">
            {/* The Official Panoramic Cover Artwork */}
            <img
              src={APP_ASSETS.heroBanner}
              alt="شمس النهار - Shams Al Nahar Cover Artwork"
              className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />

            {/* Gradient Overlays for Cinematic Atmosphere & Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#06102b] via-[#06102b]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#06102b]/80 via-transparent to-[#06102b]/80" />

            {/* Floating Soft Golden Halo */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-32 bg-[#F5B72C]/20 rounded-full blur-3xl pointer-events-none" />

            {/* Content inside Hero Banner */}
            <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-xl space-y-3"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0c1e48]/80 border border-[#FFD85A]/40 text-[#FFD85A] text-xs font-semibold backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.heroTagline}</span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                  {t.heroQuote}
                </h1>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    id="hero-listen-now-btn"
                    onClick={() => onPlaySong(featuredSong)}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-bold text-[#050914] bg-gradient-to-r from-[#FFF6D5] via-[#FFD85A] to-[#F5B72C] shadow-[0_0_20px_rgba(245,183,44,0.6)] hover:shadow-[0_0_30px_rgba(255,216,90,0.9)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-[#050914]" />
                    <span>{t.listenNow}</span>
                  </button>

                  <button
                    id="hero-birthday-gift-btn"
                    onClick={() => onNavigateTab('birthday')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-[#FFD85A] bg-[#0A1735]/80 hover:bg-[#0A1735] border border-[#F5B72C]/40 backdrop-blur-md transition-all hover:scale-105 active:scale-95"
                  >
                    <Cake className="w-4 h-4 text-[#FFD85A]" />
                    <span>{language === 'ar' ? 'هدية عيد الميلاد 🎂' : 'Birthday Gift 🎂'}</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </ThreeDCard>
      </section>

      {/* Dedication Spotlight Card */}
      <section className="perspective-1000">
        <ThreeDCard intensity={6} reduceMotion={reduceMotion} className="glass-gold p-5 sm:p-6 border border-[#F5B72C]/30 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[#FFD85A] font-bold text-base">
                <Gift className="w-5 h-5" />
                <span>{language === 'ar' ? 'رسالة حب خاصة من القلب' : 'A Heartfelt Dedication'}</span>
              </div>
              <p className="text-sm text-amber-100/80 font-light max-w-xl">
                {language === 'ar'
                  ? 'كل ثانية تمر وأنتِ معي هي نعمة، كل نغمة في هذا التطبيق صُنعت لتخبركِ كم أحبك.'
                  : 'Every moment by your side is a blessing. Every melody here tells you how much I adore you.'}
              </p>
            </div>

            <button
              id="home-open-dedication-btn"
              onClick={() => onNavigateTab('dedication')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#FFD85A] hover:text-white px-4 py-2 rounded-xl bg-[#F5B72C]/15 hover:bg-[#F5B72C]/30 border border-[#F5B72C]/40 transition-colors flex-shrink-0"
            >
              <span>{language === 'ar' ? 'اقرئي الإهداء الكامل' : 'Read Full Dedication'}</span>
              {language === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </ThreeDCard>
      </section>

      {/* Featured Romantic Tracks Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Music className="w-5 h-5 text-[#FFD85A]" />
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              {language === 'ar' ? 'باقة الأغاني الخاصة' : 'Special Song Collection'}
            </h2>
          </div>
          <button
            onClick={() => onNavigateTab('songs')}
            className="text-xs sm:text-sm font-semibold text-[#FFD85A] hover:underline cursor-pointer"
          >
            {language === 'ar' ? `عرض الكل (${songs.length})` : `View All (${songs.length})`}
          </button>
        </div>

        {/* 3D Music Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {songs.map((song) => {
            const isThisPlaying = currentSong?.id === song.id && isPlaying;
            const isFav = favorites.includes(song.id);
            const title = language === 'ar' ? song.titleAr : song.titleEn;
            const artist = language === 'ar' ? song.artistAr : song.artistEn;
            const dedicationNote = language === 'ar' ? song.dedicationAr : song.dedicationEn;

            return (
              <ThreeDCard
                key={song.id}
                intensity={12}
                reduceMotion={reduceMotion}
                className={`glass-gold p-4 border transition-all duration-300 ${
                  currentSong?.id === song.id
                    ? 'border-[#FFD85A] shadow-[0_0_20px_rgba(245,183,44,0.3)] bg-[#0A1735]/90'
                    : 'border-[#F5B72C]/20 hover:border-[#F5B72C]/50'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  {/* Song Cover Artwork with Play Overlay */}
                  <div
                    onClick={() => onPlaySong(song)}
                    className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer group shadow-[0_4px_15px_rgba(0,0,0,0.6)] border border-[#FFD85A]/30"
                  >
                    <img
                      src={song.coverUrl}
                      alt={title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div
                      className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                        isThisPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#F5B72C] to-[#FFD85A] text-[#050914] flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-[#050914] translate-x-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Song Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F5B72C]/20 text-[#FFD85A] border border-[#F5B72C]/30">
                        {song.category === 'birthday' ? t.birthdayBadge : t.romanticBadge}
                      </span>
                      <span className="text-xs text-amber-200/50 font-mono">
                        {song.duration}
                      </span>
                    </div>

                    <h3
                      onClick={() => onPlaySong(song)}
                      className="text-base font-bold text-white truncate mt-1 cursor-pointer hover:text-[#FFD85A] transition-colors"
                    >
                      {title}
                    </h3>

                    <p className="text-xs text-amber-200/70 truncate">{artist}</p>

                    <p className="text-[11px] text-amber-100/60 italic truncate mt-1">
                      {dedicationNote}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col items-center gap-2">
                    <button
                      onClick={() => onToggleFavorite(song.id)}
                      className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                      aria-label="Toggle Favorite"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-400'
                        }`}
                      />
                    </button>

                    <button
                      onClick={() => onPlaySong(song)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isThisPlaying
                          ? 'bg-[#FFD85A] text-[#050914] shadow-[0_0_12px_#FFD85A]'
                          : 'bg-white/10 hover:bg-[#F5B72C] hover:text-[#050914] text-white'
                      }`}
                    >
                      <Play className="w-4 h-4 fill-current translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </ThreeDCard>
            );
          })}
        </div>
      </section>

      {/* Romantic Quote Footer Ribbon */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#0A1735]/90 via-[#0E1E46]/90 to-[#0A1735]/90 border border-[#F5B72C]/30 text-center space-y-2 shadow-2xl">
        <p className="font-romantic text-2xl sm:text-3xl text-[#FFD85A] drop-shadow-md">
          {language === 'ar' ? 'أنتِ أحلى ألحان في حياتي ❤️' : 'You are the sweetest melody of my life ❤️'}
        </p>
        <p className="text-xs text-amber-200/70">
          {language === 'ar'
            ? 'شمس النهار .. نور القلب وحبيبة الروح'
            : 'Shams Al Nahar .. The light of my heart and beloved of my soul'}
        </p>
      </div>
    </div>
  );
};
