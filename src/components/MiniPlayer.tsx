import React from 'react';
import { motion } from 'motion/react';
import { Song, PlayerState } from '../types';
import { Play, Pause, SkipForward, Heart } from 'lucide-react';
import { AudioVisualizer } from './AudioVisualizer';

interface MiniPlayerProps {
  playerState: PlayerState;
  onTogglePlay: () => void;
  onNext: () => void;
  onOpenFullPlayer: () => void;
  onToggleFavorite: (songId: string) => void;
  isFavorite: boolean;
  language: 'ar' | 'en';
  reduceMotion?: boolean;
}

export const MiniPlayer: React.FC<MiniPlayerProps> = ({
  playerState,
  onTogglePlay,
  onNext,
  onOpenFullPlayer,
  onToggleFavorite,
  isFavorite,
  language,
  reduceMotion = false,
}) => {
  const currentSong = playerState.currentSong;
  if (!currentSong) return null;

  const progressPercent =
    playerState.duration > 0
      ? Math.min(100, (playerState.currentTime / playerState.duration) * 100)
      : 0;

  const songTitle = language === 'ar' ? currentSong.titleAr : currentSong.titleEn;
  const artistName = language === 'ar' ? currentSong.artistAr : currentSong.artistEn;

  return (
    <motion.div
      id="floating-mini-player"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 80, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className="fixed bottom-[68px] left-3 right-3 max-w-md mx-auto z-40 rounded-2xl glass-gold p-2 shadow-[0_12px_32px_rgba(0,0,0,0.8)] border border-[#F5B72C]/40 cursor-pointer overflow-hidden group"
      onClick={onOpenFullPlayer}
    >
      {/* Progress Line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-[#FF9D35] via-[#FFD85A] to-[#FFF6D5] transition-all duration-300 shadow-[0_0_8px_#FFD85A]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="flex items-center justify-between gap-3 pt-1">
        {/* Track Artwork + Rotating Disc Effect */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-[#FFD85A]/40 shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
            <img
              src={currentSong.coverUrl}
              alt={songTitle}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {playerState.isPlaying && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <AudioVisualizer isPlaying={playerState.isPlaying} reduceMotion={reduceMotion} variant="wave" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex flex-col">
            <h4 className="text-sm font-bold text-white truncate group-hover:text-[#FFD85A] transition-colors">
              {songTitle}
            </h4>
            <p className="text-xs text-amber-200/70 truncate flex items-center gap-1">
              <span>{artistName}</span>
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div
          className="flex items-center gap-1.5 flex-shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Favorite button */}
          <button
            id="mini-player-favorite-btn"
            onClick={() => onToggleFavorite(currentSong.id)}
            className="p-2 text-slate-300 hover:text-rose-400 active:scale-90 transition-transform"
            aria-label="Favorite"
          >
            <Heart
              className={`w-5 h-5 ${
                isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-400'
              }`}
            />
          </button>

          {/* Play / Pause button */}
          <button
            id="mini-player-play-btn"
            onClick={onTogglePlay}
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#F5B72C] to-[#FFD85A] text-[#050914] flex items-center justify-center shadow-[0_0_15px_rgba(245,183,44,0.5)] active:scale-95 transition-transform"
            aria-label={playerState.isPlaying ? 'Pause' : 'Play'}
          >
            {playerState.isPlaying ? (
              <Pause className="w-5 h-5 fill-[#050914]" />
            ) : (
              <Play className="w-5 h-5 fill-[#050914] translate-x-0.5" />
            )}
          </button>

          {/* Next button */}
          <button
            id="mini-player-next-btn"
            onClick={onNext}
            className="p-2 text-slate-300 hover:text-[#FFD85A] active:scale-90 transition-transform"
            aria-label="Next track"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
