import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Song, PlayerState, NavigationTab, UserSettings, Language } from './types';
import { SONGS } from './data/songs';
import { ParticleCanvas } from './components/ParticleCanvas';
import { SplashScreen } from './components/SplashScreen';
import { Navigation } from './components/Navigation';
import { MiniPlayer } from './components/MiniPlayer';
import { FullPlayerModal } from './components/FullPlayerModal';
import { YouTubeEngine } from './components/YouTubeEngine';

// Screens
import { HomeScreen } from './components/HomeScreen';
import { SongsScreen } from './components/SongsScreen';
import { FavoritesScreen } from './components/FavoritesScreen';
import { DedicationScreen } from './components/DedicationScreen';
import { BirthdayScreen } from './components/BirthdayScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { InstallModal } from './components/InstallModal';
import { usePWAInstall } from './hooks/usePWAInstall';

export default function App() {
  const { isInstallable, isInstalled, triggerInstall } = usePWAInstall();
  const [showGlobalInstallModal, setShowGlobalInstallModal] = useState(false);

  // Load initial settings
  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem('shams_settings');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Error loading settings:', e);
    }
    return {
      language: 'ar', // Arabic default
      reduceMotion: false,
      soundEffects: true,
      firstLaunchCompleted: false,
    };
  });

  const [showSplash, setShowSplash] = useState<boolean>(() => !settings.firstLaunchCompleted);
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [isFullPlayerOpen, setIsFullPlayerOpen] = useState(false);

  // Favorites state
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('shams_favorites');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Error loading favorites:', e);
    }
    return ['song-01', 'song-03'];
  });

  // Player state
  const [playerState, setPlayerState] = useState<PlayerState>({
    currentSong: SONGS[0],
    isPlaying: false,
    currentTime: 0,
    duration: SONGS[0].durationSeconds,
    volume: 90,
    isMuted: false,
    isRepeat: false,
    isShuffle: false,
    isBuffering: false,
    isOffline: !navigator.onLine,
    error: null,
  });

  // Sync RTL/LTR with document element
  useEffect(() => {
    document.documentElement.dir = settings.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = settings.language;
  }, [settings.language]);

  // Persist settings
  useEffect(() => {
    try {
      localStorage.setItem('shams_settings', JSON.stringify(settings));
    } catch (e) {
      console.warn('Failed to persist settings:', e);
    }
  }, [settings]);

  // Persist favorites
  useEffect(() => {
    try {
      localStorage.setItem('shams_favorites', JSON.stringify(favorites));
    } catch (e) {
      console.warn('Failed to persist favorites:', e);
    }
  }, [favorites]);

  const handleToggleFavorite = (songId: string) => {
    setFavorites((prev) =>
      prev.includes(songId) ? prev.filter((id) => id !== songId) : [...prev, songId]
    );
  };

  const handlePlaySong = (song: Song) => {
    if (playerState.currentSong?.id === song.id) {
      setPlayerState((prev) => ({ ...prev, isPlaying: !prev.isPlaying }));
    } else {
      setPlayerState((prev) => ({
        ...prev,
        currentSong: song,
        isPlaying: true,
        currentTime: 0,
        duration: song.durationSeconds,
        error: null,
      }));
    }
  };

  const handleTogglePlay = () => {
    setPlayerState((prev) => ({ ...prev, isPlaying: !prev.isPlaying }));
  };

  const handleNext = useCallback(() => {
    if (!playerState.currentSong) return;
    const currentIndex = SONGS.findIndex((s) => s.id === playerState.currentSong?.id);
    let nextIndex = (currentIndex + 1) % SONGS.length;

    if (playerState.isShuffle) {
      nextIndex = Math.floor(Math.random() * SONGS.length);
    }

    setPlayerState((prev) => ({
      ...prev,
      currentSong: SONGS[nextIndex],
      isPlaying: true,
      currentTime: 0,
      duration: SONGS[nextIndex].durationSeconds,
      error: null,
    }));
  }, [playerState.currentSong, playerState.isShuffle]);

  const handlePrev = useCallback(() => {
    if (!playerState.currentSong) return;
    const currentIndex = SONGS.findIndex((s) => s.id === playerState.currentSong?.id);
    const prevIndex = (currentIndex - 1 + SONGS.length) % SONGS.length;

    setPlayerState((prev) => ({
      ...prev,
      currentSong: SONGS[prevIndex],
      isPlaying: true,
      currentTime: 0,
      duration: SONGS[prevIndex].durationSeconds,
      error: null,
    }));
  }, [playerState.currentSong]);

  const handleSongEnd = useCallback(() => {
    if (playerState.isRepeat && playerState.currentSong) {
      setPlayerState((prev) => ({ ...prev, currentTime: 0, isPlaying: true }));
    } else {
      handleNext();
    }
  }, [handleNext, playerState.currentSong, playerState.isRepeat]);

  const handleSeek = (seconds: number) => {
    setPlayerState((prev) => ({ ...prev, currentTime: seconds }));
  };

  const handleToggleLanguage = () => {
    setSettings((prev) => ({
      ...prev,
      language: prev.language === 'ar' ? 'en' : 'ar',
    }));
  };

  const handleSplashComplete = () => {
    setShowSplash(false);
    setSettings((prev) => ({ ...prev, firstLaunchCompleted: true }));
  };

  return (
    <div className="relative min-h-screen bg-[#050914] text-white selection:bg-[#F5B72C]/30 overflow-x-hidden font-sans">
      {/* 3D Dynamic Parallax Particles Background */}
      <ParticleCanvas reduceMotion={settings.reduceMotion} />

      {/* Embedded YouTube Playback Engine */}
      <YouTubeEngine
        playerState={playerState}
        setPlayerState={setPlayerState}
        onSongEnd={handleSongEnd}
        onTrackChange={(dir) => (dir === 'next' ? handleNext() : handlePrev())}
      />

      {/* Cinematic Splash Screen */}
      <AnimatePresence>
        {showSplash && (
          <SplashScreen
            language={settings.language}
            onComplete={handleSplashComplete}
            reduceMotion={settings.reduceMotion}
          />
        )}
      </AnimatePresence>

      {/* Main Content View with Smooth Page Transition */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="tab-home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <HomeScreen
                songs={SONGS}
                currentSong={playerState.currentSong}
                isPlaying={playerState.isPlaying}
                onPlaySong={handlePlaySong}
                onNavigateTab={setActiveTab}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                language={settings.language}
                onToggleLanguage={handleToggleLanguage}
                onOpenInstallModal={() => setShowGlobalInstallModal(true)}
                reduceMotion={settings.reduceMotion}
              />
            </motion.div>
          )}

          {activeTab === 'songs' && (
            <motion.div
              key="tab-songs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <SongsScreen
                songs={SONGS}
                currentSong={playerState.currentSong}
                isPlaying={playerState.isPlaying}
                onPlaySong={handlePlaySong}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                language={settings.language}
                reduceMotion={settings.reduceMotion}
              />
            </motion.div>
          )}

          {activeTab === 'favorites' && (
            <motion.div
              key="tab-favorites"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <FavoritesScreen
                songs={SONGS}
                favorites={favorites}
                currentSong={playerState.currentSong}
                isPlaying={playerState.isPlaying}
                onPlaySong={handlePlaySong}
                onToggleFavorite={handleToggleFavorite}
                onNavigateTab={setActiveTab}
                language={settings.language}
                reduceMotion={settings.reduceMotion}
              />
            </motion.div>
          )}

          {activeTab === 'dedication' && (
            <motion.div
              key="tab-dedication"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <DedicationScreen
                songs={SONGS}
                onPlaySong={handlePlaySong}
                language={settings.language}
                reduceMotion={settings.reduceMotion}
              />
            </motion.div>
          )}

          {activeTab === 'birthday' && (
            <motion.div
              key="tab-birthday"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <BirthdayScreen
                songs={SONGS}
                onPlaySong={handlePlaySong}
                language={settings.language}
                reduceMotion={settings.reduceMotion}
              />
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="tab-settings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <SettingsScreen
                settings={settings}
                onUpdateSettings={setSettings}
                language={settings.language}
                onToggleLanguage={handleToggleLanguage}
                onTriggerPWAInstall={triggerInstall}
                isPWAInstallable={isInstallable}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Install App / APK Modal */}
      <InstallModal
        isOpen={showGlobalInstallModal}
        onClose={() => setShowGlobalInstallModal(false)}
        language={settings.language}
        onTriggerPWAInstall={triggerInstall}
        isPWAInstallable={isInstallable}
      />

      {/* Floating Mini Player */}
      <AnimatePresence>
        {playerState.currentSong && !isFullPlayerOpen && (
          <MiniPlayer
            playerState={playerState}
            onTogglePlay={handleTogglePlay}
            onNext={handleNext}
            onOpenFullPlayer={() => setIsFullPlayerOpen(true)}
            onToggleFavorite={handleToggleFavorite}
            isFavorite={
              playerState.currentSong
                ? favorites.includes(playerState.currentSong.id)
                : false
            }
            language={settings.language}
            reduceMotion={settings.reduceMotion}
          />
        )}
      </AnimatePresence>

      {/* Full Screen Luxury Music Player Modal */}
      <FullPlayerModal
        isOpen={isFullPlayerOpen}
        onClose={() => setIsFullPlayerOpen(false)}
        playerState={playerState}
        setPlayerState={setPlayerState}
        onTogglePlay={handleTogglePlay}
        onNext={handleNext}
        onPrev={handlePrev}
        onSeek={handleSeek}
        onToggleFavorite={handleToggleFavorite}
        isFavorite={
          playerState.currentSong
            ? favorites.includes(playerState.currentSong.id)
            : false
        }
        language={settings.language}
        reduceMotion={settings.reduceMotion}
      />

      {/* Bottom Navigation Bar */}
      <Navigation
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        language={settings.language}
        favoritesCount={favorites.length}
      />
    </div>
  );
}
