import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Song, PlayerState } from '../types';
import { translations } from '../data/translations';
import {
  ChevronDown,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Heart,
  Share2,
  Volume2,
  VolumeX,
  ExternalLink,
  Sparkles,
  RefreshCw,
  WifiOff,
} from 'lucide-react';
import { AudioVisualizer } from './AudioVisualizer';
import { triggerRomanticFireworks } from '../utils/romanticCelebration';

interface FullPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  playerState: PlayerState;
  setPlayerState: React.Dispatch<React.SetStateAction<PlayerState>>;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (seconds: number) => void;
  onToggleFavorite: (songId: string) => void;
  isFavorite: boolean;
  language: 'ar' | 'en';
  reduceMotion?: boolean;
}

export const FullPlayerModal: React.FC<FullPlayerModalProps> = ({
  isOpen,
  onClose,
  playerState,
  setPlayerState,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onToggleFavorite,
  isFavorite,
  language,
  reduceMotion = false,
}) => {
  const t = translations[language];
  const [showToast, setShowToast] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'disc' | 'video'>('disc');

  if (!isOpen || !playerState.currentSong) return null;

  const currentSong = playerState.currentSong;
  const songTitle = language === 'ar' ? currentSong.titleAr : currentSong.titleEn;
  const artistName = language === 'ar' ? currentSong.artistAr : currentSong.artistEn;
  const dedication = language === 'ar' ? currentSong.dedicationAr : currentSong.dedicationEn;

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleShare = () => {
    const targetUrl = currentSong.facebookUrl || currentSong.youtubeUrl || window.location.href;
    if (navigator.share) {
      navigator
        .share({
          title: `شمس النهار ❤️ - ${songTitle}`,
          text: `${t.shareText} | ${targetUrl}`,
          url: targetUrl,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(`${t.shareText}\n${targetUrl}`);
      setShowToast(t.sharedSuccess);
      setTimeout(() => setShowToast(null), 2500);
    }
  };

  const fbEmbedUrl = currentSong.facebookUrl
    ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
        currentSong.facebookUrl
      )}&show_text=0&autoplay=1`
    : null;

  return (
    <AnimatePresence>
      <motion.div
        id="full-screen-music-player"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 220 }}
        className="fixed inset-0 z-50 bg-gradient-to-b from-[#173578] via-[#0c1c42] to-[#030716] text-white flex flex-col justify-between overflow-y-auto"
      >
        {/* Background Ambient Lighting */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-br from-[#1e40af]/30 via-[#F5B72C]/15 to-transparent blur-3xl" />
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[500px] h-64 rounded-full bg-[#12285e]/40 blur-2xl" />
        </div>

        {/* Top Header Bar */}
        <div className="relative z-10 flex items-center justify-between p-4 sm:p-6">
          <button
            id="full-player-close-btn"
            onClick={onClose}
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-amber-100/80 transition-colors"
            aria-label="Minimize Player"
          >
            <ChevronDown className="w-6 h-6" />
          </button>

          <div className="flex flex-col items-center">
            <span className="text-[11px] uppercase tracking-widest text-amber-200/60 font-semibold">
              {t.nowPlaying}
            </span>
            <span className="text-sm font-bold gold-gradient-text">
              {language === 'ar' ? 'شمس النهار ❤️' : 'Shams Al Nahar ❤️'}
            </span>
          </div>

          <button
            id="full-player-share-btn"
            onClick={handleShare}
            className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-amber-100/80 transition-colors"
            aria-label="Share Song"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        {/* Media Mode Selector (Disc / Video) */}
        {currentSong.facebookUrl && (
          <div className="relative z-10 flex items-center justify-center gap-2 px-6 pt-1">
            <div className="p-1 rounded-full bg-[#0A1735]/80 border border-[#F5B72C]/30 flex items-center gap-1 shadow-md">
              <button
                onClick={() => setViewMode('disc')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'disc'
                    ? 'bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] text-[#050914]'
                    : 'text-amber-200/70 hover:text-white'
                }`}
              >
                {language === 'ar' ? '🎵 أسطوانة 3D' : '🎵 3D Vinyl'}
              </button>
              <button
                onClick={() => setViewMode('video')}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'video'
                    ? 'bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] text-[#050914]'
                    : 'text-amber-200/70 hover:text-white'
                }`}
              >
                {language === 'ar' ? '🎬 فيديو فيسبوك' : '🎬 Facebook Video'}
              </button>
            </div>
          </div>
        )}

        {/* Center Section: 3D Rotating Vinyl Album Artwork OR Facebook Video Embed */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-2 min-h-[280px]">
          {viewMode === 'video' && fbEmbedUrl ? (
            <div className="relative w-full max-w-xs sm:max-w-sm aspect-[9/14] rounded-2xl overflow-hidden border-2 border-[#F5B72C]/50 shadow-2xl bg-black flex items-center justify-center my-2">
              <iframe
                src={fbEmbedUrl}
                title={songTitle}
                className="w-full h-full border-0"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
              {/* Visualizer Pulsing Glow Behind Disc */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <AudioVisualizer isPlaying={playerState.isPlaying} reduceMotion={reduceMotion} variant="circular" />
              </div>

              {/* 3D Vinyl Record Outer Disc */}
              <motion.div
                className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-full p-2 gold-disc-reflection shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(245,183,44,0.3)] border-2 border-[#F5B72C]/50 flex items-center justify-center"
                animate={{
                  rotate: playerState.isPlaying && !reduceMotion ? 360 : 0,
                }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                {/* Concentric Vinyl Grooves */}
                <div className="absolute inset-4 rounded-full border border-white/5 pointer-events-none" />
                <div className="absolute inset-8 rounded-full border border-white/5 pointer-events-none" />
                <div className="absolute inset-12 rounded-full border border-white/10 pointer-events-none" />

                {/* Center Album Artwork */}
                <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-[#FFD85A] shadow-inner bg-black">
                  <img
                    src={currentSong.coverUrl}
                    alt={songTitle}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Center Spindle Hole */}
                  <div className="absolute inset-0 m-auto w-5 h-5 rounded-full bg-[#050914] border-2 border-[#FFD85A] shadow-md" />
                </div>
              </motion.div>
            </div>
          )}

          {/* Equalizer Wave Bars */}
          <div className="mt-4">
            <AudioVisualizer isPlaying={playerState.isPlaying} reduceMotion={reduceMotion} variant="bars" barsCount={28} />
          </div>
        </div>

        {/* Bottom Section: Song Meta, Dedication, Scrubber, Controls */}
        <div className="relative z-10 px-6 pb-8 max-w-lg mx-auto w-full space-y-4">
          {/* Song Information, Source Badge & Favorite */}
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h2 className="text-xl sm:text-2xl font-black text-white truncate">
                {songTitle}
              </h2>
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-sm text-amber-200/80 font-medium truncate">
                  {artistName}
                </p>
                {currentSong.facebookUrl && (
                  <a
                    href={currentSong.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-900/60 border border-blue-400/40 text-blue-300 hover:bg-blue-800/80 transition-colors"
                  >
                    <span>Facebook</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
                {currentSong.youtubeUrl && (
                  <a
                    href={currentSong.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-900/60 border border-red-400/40 text-red-300 hover:bg-red-800/80 transition-colors"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
              </div>
            </div>

            <button
              id="full-player-toggle-favorite-btn"
              onClick={() => onToggleFavorite(currentSong.id)}
              className="p-3 rounded-full bg-white/5 hover:bg-rose-500/20 active:scale-90 transition-all text-rose-500"
              aria-label="Add to Favorites"
            >
              <Heart
                className={`w-6 h-6 ${
                  isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-400 hover:text-rose-400'
                }`}
              />
            </button>
          </div>

          {/* Romantic Dedication Quote Banner */}
          <div className="p-3 rounded-xl bg-gradient-to-r from-[#0A1735]/80 via-[#0F1E46]/80 to-[#0A1735]/80 border border-[#F5B72C]/25 flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#FFD85A] flex-shrink-0" />
            <p className="text-xs sm:text-sm text-amber-100/90 italic truncate">
              {dedication}
            </p>
          </div>

          {/* Offline or Error Banner if applicable */}
          {playerState.isOffline && (
            <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/40 flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-200 text-xs">
                <WifiOff className="w-4 h-4" />
                <span>{t.errors.offline}</span>
              </div>
              <button
                onClick={onTogglePlay}
                className="text-xs px-3 py-1 bg-rose-500 text-white rounded-lg flex items-center gap-1 font-semibold"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{t.errors.retry}</span>
              </button>
            </div>
          )}

          {/* Scrubber & Time */}
          <div className="space-y-1">
            <div className="relative group cursor-pointer py-2">
              <input
                id="full-player-seek-slider"
                type="range"
                min={0}
                max={playerState.duration || 100}
                value={playerState.currentTime}
                onChange={(e) => onSeek(Number(e.target.value))}
                className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#FFD85A]"
              />
            </div>
            <div className="flex justify-between text-xs text-amber-200/60 font-mono">
              <span>{formatTime(playerState.currentTime)}</span>
              <span>{formatTime(playerState.duration)}</span>
            </div>
          </div>

          {/* Main Playback Controls */}
          <div className="flex items-center justify-between pt-1">
            {/* Shuffle */}
            <button
              onClick={() =>
                setPlayerState((p) => ({ ...p, isShuffle: !p.isShuffle }))
              }
              className={`p-2.5 rounded-full transition-colors ${
                playerState.isShuffle ? 'text-[#FFD85A] bg-[#F5B72C]/20' : 'text-slate-400 hover:text-white'
              }`}
              aria-label="Shuffle"
            >
              <Shuffle className="w-5 h-5" />
            </button>

            {/* Previous */}
            <button
              id="full-player-prev-btn"
              onClick={onPrev}
              className="p-3 rounded-full text-slate-200 hover:text-[#FFD85A] active:scale-90 transition-transform"
              aria-label="Previous Track"
            >
              <SkipBack className="w-7 h-7" />
            </button>

            {/* Play/Pause Main Button */}
            <button
              id="full-player-play-pause-btn"
              onClick={onTogglePlay}
              className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-[#FFF6D5] via-[#FFD85A] to-[#F5B72C] text-[#050914] flex items-center justify-center shadow-[0_0_30px_rgba(245,183,44,0.6)] active:scale-95 transition-transform"
              aria-label={playerState.isPlaying ? 'Pause' : 'Play'}
            >
              {playerState.isPlaying ? (
                <Pause className="w-8 h-8 fill-[#050914]" />
              ) : (
                <Play className="w-8 h-8 fill-[#050914] translate-x-0.5" />
              )}
            </button>

            {/* Next */}
            <button
              id="full-player-next-btn"
              onClick={onNext}
              className="p-3 rounded-full text-slate-200 hover:text-[#FFD85A] active:scale-90 transition-transform"
              aria-label="Next Track"
            >
              <SkipForward className="w-7 h-7" />
            </button>

            {/* Repeat */}
            <button
              onClick={() =>
                setPlayerState((p) => ({ ...p, isRepeat: !p.isRepeat }))
              }
              className={`p-2.5 rounded-full transition-colors ${
                playerState.isRepeat ? 'text-[#FFD85A] bg-[#F5B72C]/20' : 'text-slate-400 hover:text-white'
              }`}
              aria-label="Repeat"
            >
              <Repeat className="w-5 h-5" />
            </button>
          </div>

          {/* Volume Control & Official YouTube Link */}
          <div className="flex items-center justify-between pt-2 border-t border-white/10">
            <div className="flex items-center gap-2 flex-1 max-w-[180px]">
              <button
                onClick={() =>
                  setPlayerState((p) => ({ ...p, isMuted: !p.isMuted }))
                }
                className="text-slate-400 hover:text-white"
                aria-label="Mute"
              >
                {playerState.isMuted ? (
                  <VolumeX className="w-4 h-4 text-rose-400" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                id="full-player-volume-slider"
                type="range"
                min={0}
                max={100}
                value={playerState.isMuted ? 0 : playerState.volume}
                onChange={(e) =>
                  setPlayerState((p) => ({
                    ...p,
                    volume: Number(e.target.value),
                    isMuted: false,
                  }))
                }
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#FFD85A]"
              />
            </div>

            {/* Romantic Spark / Fireworks On-Demand Button */}
            <button
              id="full-player-celebrate-btn"
              onClick={() => {
                triggerRomanticFireworks();
                setShowToast(language === 'ar' ? 'ألعاب نارية وقلوب حب لعيونكِ ✨💖' : 'Romantic Fireworks & Love for you ✨💖');
                setTimeout(() => setShowToast(null), 2500);
              }}
              className="inline-flex items-center gap-1 text-xs text-rose-300 hover:text-white transition-all py-1 px-2.5 rounded-full bg-rose-500/20 hover:bg-rose-500/40 border border-rose-500/40 active:scale-95 cursor-pointer"
              title="Romantic Fireworks & Hearts"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FFD85A]" />
              <span>{language === 'ar' ? 'ألعاب نارية 💖' : 'Fireworks 💖'}</span>
            </button>

            <a
              id="full-player-youtube-direct-link"
              href={currentSong.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-amber-200/80 hover:text-[#FFD85A] transition-colors py-1 px-2.5 rounded-lg bg-white/5 hover:bg-white/10"
            >
              <span>{t.errors.openOnYoutube}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Toast */}
        {showToast && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#0A1735] border border-[#F5B72C] text-[#FFD85A] text-xs font-bold shadow-lg">
            {showToast}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
};
