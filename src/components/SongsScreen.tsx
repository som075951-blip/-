import React, { useState } from 'react';
import { Song } from '../types';
import { translations } from '../data/translations';
import { ThreeDCard } from './ThreeDCard';
import { Search, Play, Pause, Heart, ExternalLink, Sparkles, Music } from 'lucide-react';

interface SongsScreenProps {
  songs: Song[];
  currentSong: Song | null;
  isPlaying: boolean;
  onPlaySong: (song: Song) => void;
  favorites: string[];
  onToggleFavorite: (songId: string) => void;
  language: 'ar' | 'en';
  reduceMotion?: boolean;
}

export const SongsScreen: React.FC<SongsScreenProps> = ({
  songs,
  currentSong,
  isPlaying,
  onPlaySong,
  favorites,
  onToggleFavorite,
  language,
  reduceMotion = false,
}) => {
  const t = translations[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'romantic' | 'birthday' | 'fav'>('all');

  const filteredSongs = songs.filter((song) => {
    const title = language === 'ar' ? song.titleAr : song.titleEn;
    const artist = language === 'ar' ? song.artistAr : song.artistEn;
    const dedication = language === 'ar' ? song.dedicationAr : song.dedicationEn;
    const query = searchQuery.toLowerCase();

    const matchesSearch =
      title.toLowerCase().includes(query) ||
      artist.toLowerCase().includes(query) ||
      dedication.toLowerCase().includes(query) ||
      (song.youtubeId && song.youtubeId.toLowerCase().includes(query)) ||
      (song.facebookUrl && song.facebookUrl.toLowerCase().includes(query));

    if (!matchesSearch) return false;

    if (activeCategory === 'fav') return favorites.includes(song.id);
    if (activeCategory === 'romantic') return song.category === 'romantic';
    if (activeCategory === 'birthday') return song.category === 'birthday';
    return true;
  });

  return (
    <div className="min-h-screen pb-36 pt-4 px-4 sm:px-6 max-w-4xl mx-auto space-y-6">
      {/* Title & Stats */}
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <Music className="w-6 h-6 text-[#FFD85A]" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t.tabs.songs}
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-amber-200/70">
          {language === 'ar'
            ? `مكتبة الأغاني الرومانسية المهداة لشمس النهار (${songs.length} مسارات مميزة)`
            : `Romantic music library dedicated to Shams Al Nahar (${songs.length} special tracks)`}
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-amber-300/60 ${language === 'ar' ? 'right-4' : 'left-4'}`} />
        <input
          id="songs-search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t.searchPlaceholder}
          className={`w-full py-3.5 px-4 rounded-2xl glass-gold border border-[#F5B72C]/30 text-white placeholder:text-amber-200/40 focus:outline-none focus:border-[#FFD85A] focus:ring-2 focus:ring-[#FFD85A]/30 transition-all ${
            language === 'ar' ? 'pr-12' : 'pl-12'
          }`}
        />
      </div>

      {/* Filter Categories */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'all', label: language === 'ar' ? `الكل (${songs.length})` : `All (${songs.length})` },
          { id: 'fav', label: `${t.tabs.favorites} (${favorites.length})` },
          { id: 'romantic', label: language === 'ar' ? 'رومانسية' : 'Romantic' },
          { id: 'birthday', label: language === 'ar' ? 'عيد ميلاد 🎂' : 'Birthday 🎂' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex-shrink-0 cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] text-[#050914] shadow-[0_0_15px_rgba(245,183,44,0.4)]'
                : 'bg-[#0A1735]/80 text-amber-200/70 hover:text-white border border-[#F5B72C]/20'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Songs List */}
      {filteredSongs.length === 0 ? (
        <div className="p-12 text-center glass-gold rounded-2xl space-y-3">
          <p className="text-amber-200/60 font-medium">{t.noSearchResults}</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="text-xs text-[#FFD85A] underline"
          >
            {language === 'ar' ? 'إعادة ضبط البحث' : 'Reset search filter'}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSongs.map((song, index) => {
            const isThisPlaying = currentSong?.id === song.id && isPlaying;
            const isFav = favorites.includes(song.id);
            const title = language === 'ar' ? song.titleAr : song.titleEn;
            const artist = language === 'ar' ? song.artistAr : song.artistEn;
            const dedication = language === 'ar' ? song.dedicationAr : song.dedicationEn;

            return (
              <ThreeDCard
                key={song.id}
                intensity={10}
                reduceMotion={reduceMotion}
                className={`glass-gold p-4 sm:p-5 border transition-all duration-300 ${
                  currentSong?.id === song.id
                    ? 'border-[#FFD85A] shadow-[0_0_25px_rgba(245,183,44,0.3)] bg-[#0A1735]/95'
                    : 'border-[#F5B72C]/20 hover:border-[#F5B72C]/50'
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4 w-full sm:w-auto">
                    {/* Track Number / Playing indicator */}
                    <div className="w-8 text-center text-amber-300/60 font-mono font-bold text-sm hidden sm:block">
                      {isThisPlaying ? '▶' : `#0${index + 1}`}
                    </div>

                    {/* Artwork with Quick Play */}
                    <div
                      onClick={() => onPlaySong(song)}
                      className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer group shadow-lg border border-[#FFD85A]/30"
                    >
                      <img
                        src={song.coverUrl}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                      <div
                        className={`absolute inset-0 bg-black/40 flex items-center justify-center ${
                          isThisPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        <div className="w-9 h-9 rounded-full bg-[#FFD85A] text-[#050914] flex items-center justify-center shadow-md">
                          {isThisPlaying ? (
                            <Pause className="w-4 h-4 fill-[#050914]" />
                          ) : (
                            <Play className="w-4 h-4 fill-[#050914] translate-x-0.5" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Meta Details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F5B72C]/20 text-[#FFD85A] border border-[#F5B72C]/30">
                          {song.category === 'birthday' ? t.birthdayBadge : t.romanticBadge}
                        </span>
                        <span className="text-xs text-amber-200/50 font-mono">
                          {song.duration}
                        </span>
                      </div>

                      <h3
                        onClick={() => onPlaySong(song)}
                        className="text-base sm:text-lg font-bold text-white truncate mt-1 cursor-pointer hover:text-[#FFD85A] transition-colors"
                      >
                        {title}
                      </h3>

                      <p className="text-xs text-amber-200/70 truncate">{artist}</p>

                      <p className="text-xs text-amber-100/70 italic truncate mt-1 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#FFD85A]" />
                        <span>{dedication}</span>
                      </p>
                    </div>
                  </div>

                  {/* Actions (Play, Favorite, External link) */}
                  <div className="flex items-center justify-end gap-2 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
                    {(song.facebookUrl || song.youtubeUrl) && (
                      <a
                        href={song.facebookUrl || song.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-amber-200 transition-colors flex items-center gap-1 text-[11px]"
                        title={song.facebookUrl ? 'Open on Facebook' : 'Open YouTube'}
                      >
                        <span className="hidden md:inline font-medium">
                          {song.facebookUrl ? 'Facebook' : 'YouTube'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <button
                      onClick={() => onToggleFavorite(song.id)}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-500 transition-colors"
                      aria-label="Favorite"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isFav ? 'fill-rose-500 text-rose-500' : ''
                        }`}
                      />
                    </button>

                    <button
                      onClick={() => onPlaySong(song)}
                      className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
                        isThisPlaying
                          ? 'bg-[#FFD85A] text-[#050914] shadow-[0_0_12px_#FFD85A]'
                          : 'bg-white/10 hover:bg-[#F5B72C] hover:text-[#050914] text-white'
                      }`}
                    >
                      {isThisPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5 fill-current" />
                          <span>{t.pause}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>{t.play}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </ThreeDCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
