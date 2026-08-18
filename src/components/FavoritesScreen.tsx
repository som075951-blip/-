import React from 'react';
import { Song } from '../types';
import { translations } from '../data/translations';
import { ThreeDCard } from './ThreeDCard';
import { Heart, Play, Pause, Sparkles, Music } from 'lucide-react';

interface FavoritesScreenProps {
  songs: Song[];
  favorites: string[];
  currentSong: Song | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
  onToggleFavorite: (songId: string) => void;
  onNavigateTab: (tab: any) => void;
  language: 'ar' | 'en';
  reduceMotion?: boolean;
}

export const FavoritesScreen: React.FC<FavoritesScreenProps> = ({
  songs,
  favorites,
  currentSong,
  isPlaying,
  onPlaySong,
  onToggleFavorite,
  onNavigateTab,
  language,
  reduceMotion = false,
}) => {
  const t = translations[language];
  const favoriteSongs = songs.filter((s) => favorites.includes(s.id));

  return (
    <div className="min-h-screen pb-36 pt-4 px-4 sm:px-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              {t.tabs.favorites}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-amber-200/70">
            {language === 'ar'
              ? `الأغاني المفضلة لقلبك (${favoriteSongs.length})`
              : `Songs closest to your heart (${favoriteSongs.length})`}
          </p>
        </div>

        {favoriteSongs.length > 0 && (
          <button
            onClick={() => onPlaySong(favoriteSongs[0])}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm text-[#050914] bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] shadow-[0_0_15px_rgba(245,183,44,0.5)] hover:scale-105 active:scale-95 transition-all"
          >
            <Play className="w-4 h-4 fill-[#050914]" />
            <span>{language === 'ar' ? 'تشغيل الكل' : 'Play All'}</span>
          </button>
        )}
      </div>

      {/* Empty State */}
      {favoriteSongs.length === 0 ? (
        <div className="p-10 sm:p-16 text-center glass-gold rounded-3xl space-y-4 max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8 text-rose-400" />
          </div>

          <div className="space-y-1.5">
            <h3 className="text-lg font-bold text-white">{t.noFavorites}</h3>
            <p className="text-xs sm:text-sm text-amber-200/60">{t.noFavoritesDesc}</p>
          </div>

          <button
            onClick={() => onNavigateTab('songs')}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#050914] bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] shadow-lg hover:scale-105 transition-transform"
          >
            <Music className="w-4 h-4" />
            <span>{language === 'ar' ? 'تصفحي الأغاني' : 'Browse Songs'}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {favoriteSongs.map((song) => {
            const isThisPlaying = currentSong?.id === song.id && isPlaying;
            const title = language === 'ar' ? song.titleAr : song.titleEn;
            const artist = language === 'ar' ? song.artistAr : song.artistEn;
            const dedication = language === 'ar' ? song.dedicationAr : song.dedicationEn;

            return (
              <ThreeDCard
                key={song.id}
                intensity={10}
                reduceMotion={reduceMotion}
                className="glass-gold p-4 border border-[#F5B72C]/30 hover:border-[#FFD85A]"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    onClick={() => onPlaySong(song)}
                    className="relative w-18 h-18 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer group shadow-lg border border-[#FFD85A]/30"
                  >
                    <img
                      src={song.coverUrl}
                      alt={title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div
                      className={`absolute inset-0 bg-black/40 flex items-center justify-center ${
                        isThisPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-full bg-[#FFD85A] text-[#050914] flex items-center justify-center shadow-md">
                        {isThisPlaying ? (
                          <Pause className="w-4 h-4 fill-[#050914]" />
                        ) : (
                          <Play className="w-4 h-4 fill-[#050914] translate-x-0.5" />
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3
                      onClick={() => onPlaySong(song)}
                      className="text-base font-bold text-white truncate cursor-pointer hover:text-[#FFD85A]"
                    >
                      {title}
                    </h3>
                    <p className="text-xs text-amber-200/70 truncate">{artist}</p>
                    <p className="text-xs text-amber-100/60 italic truncate mt-1 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#FFD85A]" />
                      <span>{dedication}</span>
                    </p>
                  </div>

                  <button
                    onClick={() => onToggleFavorite(song.id)}
                    className="p-2.5 text-rose-500 hover:scale-110 active:scale-90 transition-transform"
                    aria-label="Remove from Favorites"
                  >
                    <Heart className="w-6 h-6 fill-rose-500 text-rose-500" />
                  </button>
                </div>
              </ThreeDCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
