import React, { useState, useRef } from 'react';
import { Song } from '../types';
import { translations } from '../data/translations';
import { ThreeDCard } from './ThreeDCard';
import {
  Search,
  Play,
  Pause,
  Heart,
  ExternalLink,
  Sparkles,
  Music,
  X,
  SlidersHorizontal,
  Flame,
  Cake,
  Share2,
} from 'lucide-react';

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

// Text Highlighter for Search matches
const HighlightedText: React.FC<{ text: string; query: string; className?: string }> = ({
  text,
  query,
  className = '',
}) => {
  if (!query.trim()) return <span className={className}>{text}</span>;

  try {
    const escaped = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escaped})`, 'gi');
    const parts = text.split(regex);

    return (
      <span className={className}>
        {parts.map((part, idx) =>
          part.toLowerCase() === query.trim().toLowerCase() ? (
            <mark
              key={idx}
              className="bg-[#FFD85A]/30 text-[#FFD85A] font-extrabold rounded px-1 py-0.5 shadow-sm"
            >
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </span>
    );
  } catch {
    return <span className={className}>{text}</span>;
  }
};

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
  const [activeCategory, setActiveCategory] = useState<'all' | 'romantic' | 'birthday' | 'fav' | 'featured' | 'facebook'>('all');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Quick suggestion queries
  const quickSuggestions = language === 'ar'
    ? [
        { label: '🎂 عيد ميلاد', query: 'عيد ميلاد' },
        { label: '🌹 أنتِ أحلى ألحان', query: 'أحلى ألحان' },
        { label: '📱 مقاطع فيسبوك', query: 'فيسبوك' },
        { label: '💖 حب ووفاء', query: 'حب ووفاء' },
        { label: '🌟 لحظات لا تُنسى', query: 'لحظات' },
      ]
    : [
        { label: '🎂 Birthday', query: 'Birthday' },
        { label: '🌹 Sweetest Melody', query: 'Melody' },
        { label: '📱 Facebook Clips', query: 'facebook' },
        { label: '💖 Love & Devotion', query: 'Love' },
        { label: '🌟 Moments', query: 'Moments' },
      ];

  const filteredSongs = songs.filter((song) => {
    const title = language === 'ar' ? song.titleAr : song.titleEn;
    const artist = language === 'ar' ? song.artistAr : song.artistEn;
    const dedication = language === 'ar' ? song.dedicationAr : song.dedicationEn;
    const query = searchQuery.toLowerCase().trim();

    const matchesSearch =
      !query ||
      title.toLowerCase().includes(query) ||
      artist.toLowerCase().includes(query) ||
      dedication.toLowerCase().includes(query) ||
      (song.sourceType && song.sourceType.toLowerCase().includes(query)) ||
      (song.youtubeId && song.youtubeId.toLowerCase().includes(query)) ||
      (song.facebookUrl && (query.includes('facebook') || query.includes('فيسبوك') || song.facebookUrl.toLowerCase().includes(query)));

    if (!matchesSearch) return false;

    if (activeCategory === 'fav') return favorites.includes(song.id);
    if (activeCategory === 'romantic') return song.category === 'romantic';
    if (activeCategory === 'birthday') return song.category === 'birthday';
    if (activeCategory === 'featured') return !!song.featured;
    if (activeCategory === 'facebook') return !!song.facebookUrl || song.sourceType === 'facebook';
    return true;
  });

  const handleClearSearch = () => {
    setSearchQuery('');
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  const handleApplySuggestion = (query: string) => {
    setSearchQuery(query);
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  return (
    <div className="min-h-screen pb-36 pt-4 px-4 sm:px-6 max-w-4xl mx-auto space-y-6">
      {/* Title & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#F5B72C]/15 text-[#FFD85A]">
              <Music className="w-6 h-6" />
            </div>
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

        {/* Total Badge */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1 rounded-full glass-gold text-amber-200/80 border border-[#F5B72C]/30">
            {language === 'ar'
              ? `${filteredSongs.length} من ${songs.length} أغنية`
              : `${filteredSongs.length} of ${songs.length} songs`}
          </span>
        </div>
      </div>

      {/* Enhanced Search Bar */}
      <div className="space-y-3">
        <div className="relative group">
          {/* Search Icon */}
          <div
            className={`absolute top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none transition-colors ${
              language === 'ar' ? 'right-4' : 'left-4'
            } ${searchQuery ? 'text-[#FFD85A]' : 'text-amber-300/60'}`}
          >
            <Search className="w-5 h-5" />
          </div>

          {/* Search Input Field */}
          <input
            ref={searchInputRef}
            id="songs-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                handleClearSearch();
              }
            }}
            placeholder={t.searchPlaceholder}
            className={`w-full py-3.5 sm:py-4 px-4 rounded-2xl glass-gold border border-[#F5B72C]/30 text-white placeholder:text-amber-200/40 text-sm sm:text-base focus:outline-none focus:border-[#FFD85A] focus:ring-2 focus:ring-[#FFD85A]/30 transition-all shadow-lg ${
              language === 'ar' ? 'pr-12 pl-24' : 'pl-12 pr-24'
            }`}
          />

          {/* Actions inside Search Input (Clear button & Result Counter) */}
          <div
            className={`absolute top-1/2 -translate-y-1/2 flex items-center gap-1.5 ${
              language === 'ar' ? 'left-3' : 'right-3'
            }`}
          >
            {searchQuery && (
              <button
                id="clear-search-btn"
                type="button"
                onClick={handleClearSearch}
                aria-label={t.clearSearch}
                title={t.clearSearch}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-amber-200 hover:text-white transition-all cursor-pointer active:scale-90"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {searchQuery && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#F5B72C]/20 text-[#FFD85A] border border-[#F5B72C]/30 hidden sm:inline-block">
                {filteredSongs.length}
              </span>
            )}
          </div>
        </div>

        {/* Quick Search Suggestion Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
          <span className="text-[11px] text-amber-200/60 font-semibold flex-shrink-0 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#FFD85A]" />
            <span>{t.quickSearch}:</span>
          </span>
          {quickSuggestions.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleApplySuggestion(item.query)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all flex-shrink-0 cursor-pointer border ${
                searchQuery === item.query
                  ? 'bg-[#FFD85A] text-[#050914] border-[#FFD85A] font-bold shadow-[0_0_10px_rgba(255,216,90,0.4)]'
                  : 'bg-[#081538]/80 text-amber-200/80 hover:text-white border-white/10 hover:border-[#F5B72C]/40'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Categories Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'all', label: language === 'ar' ? `الكل (${songs.length})` : `All (${songs.length})` },
          { id: 'fav', label: `${t.tabs.favorites} (${favorites.length})` },
          { id: 'romantic', label: t.filterRomantic },
          { id: 'birthday', label: t.filterBirthday },
          { id: 'featured', label: t.filterFeatured },
          { id: 'facebook', label: t.filterFacebook },
        ].map((cat) => (
          <button
            key={cat.id}
            id={`filter-tab-${cat.id}`}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex-shrink-0 cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] text-[#050914] shadow-[0_0_15px_rgba(245,183,44,0.4)] scale-105'
                : 'bg-[#081538]/90 text-amber-200/70 hover:text-white border border-[#F5B72C]/25'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Songs List or Empty State */}
      {filteredSongs.length === 0 ? (
        <div className="p-10 sm:p-14 text-center glass-gold rounded-3xl space-y-4 max-w-md mx-auto border border-[#F5B72C]/30">
          <div className="w-16 h-16 rounded-full bg-[#F5B72C]/10 border border-[#F5B72C]/30 flex items-center justify-center mx-auto text-[#FFD85A]">
            <Search className="w-8 h-8 opacity-70" />
          </div>

          <div className="space-y-1.5">
            <p className="text-base font-bold text-white">{t.noSearchResults}</p>
            <p className="text-xs text-amber-200/60 leading-relaxed">{t.noSearchHint}</p>
          </div>

          <button
            id="reset-search-btn"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#050914] bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <Music className="w-3.5 h-3.5" />
            <span>{language === 'ar' ? 'عرض كل الأغاني' : 'View All Songs'}</span>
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
                intensity={8}
                reduceMotion={reduceMotion}
                className={`glass-gold p-4 sm:p-5 border transition-all duration-300 rounded-2xl ${
                  currentSong?.id === song.id
                    ? 'border-[#FFD85A] shadow-[0_0_25px_rgba(245,183,44,0.3)] bg-[#0A1735]/95'
                    : 'border-[#F5B72C]/20 hover:border-[#F5B72C]/50'
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
                    {/* Track Number / Playing indicator */}
                    <div className="w-8 text-center text-amber-300/60 font-mono font-bold text-sm hidden sm:block">
                      {isThisPlaying ? (
                        <span className="text-[#FFD85A] animate-pulse font-extrabold">▶</span>
                      ) : (
                        `#0${index + 1}`
                      )}
                    </div>

                    {/* Artwork with Quick Play */}
                    <div
                      onClick={() => onPlaySong(song)}
                      className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden flex-shrink-0 cursor-pointer group shadow-lg border border-[#FFD85A]/30"
                    >
                      <img
                        src={song.coverUrl}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div
                        className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
                          isThisPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        <div className="w-9 h-9 rounded-full bg-[#FFD85A] text-[#050914] flex items-center justify-center shadow-md transform group-hover:scale-110 transition-transform">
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
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F5B72C]/20 text-[#FFD85A] border border-[#F5B72C]/30">
                          {song.category === 'birthday' ? t.birthdayBadge : t.romanticBadge}
                        </span>
                        {song.featured && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                            {t.featuredBadge}
                          </span>
                        )}
                        <span className="text-xs text-amber-200/50 font-mono">
                          {song.duration}
                        </span>
                      </div>

                      <h3
                        onClick={() => onPlaySong(song)}
                        className="text-base sm:text-lg font-bold text-white truncate mt-1 cursor-pointer hover:text-[#FFD85A] transition-colors"
                      >
                        <HighlightedText text={title} query={searchQuery} />
                      </h3>

                      <p className="text-xs text-amber-200/70 truncate">
                        <HighlightedText text={artist} query={searchQuery} />
                      </p>

                      <p className="text-xs text-amber-100/70 italic truncate mt-1 flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#FFD85A] flex-shrink-0" />
                        <HighlightedText text={dedication} query={searchQuery} />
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
                      id={`favorite-song-${song.id}`}
                      onClick={() => onToggleFavorite(song.id)}
                      className="p-2.5 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-300 hover:text-rose-500 transition-colors cursor-pointer active:scale-90"
                      aria-label="Favorite"
                      title={t.favorite}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isFav ? 'fill-rose-500 text-rose-500' : ''
                        }`}
                      />
                    </button>

                    <button
                      id={`play-song-btn-${song.id}`}
                      onClick={() => onPlaySong(song)}
                      className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer active:scale-95 ${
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
