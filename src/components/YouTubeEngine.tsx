import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Song, PlayerState } from '../types';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface YouTubeEngineProps {
  playerState: PlayerState;
  setPlayerState: React.Dispatch<React.SetStateAction<PlayerState>>;
  onSongEnd: () => void;
  onTrackChange: (direction: 'next' | 'prev') => void;
}

export const YouTubeEngine: React.FC<YouTubeEngineProps> = ({
  playerState,
  setPlayerState,
  onSongEnd,
  onTrackChange: _onTrackChange,
}) => {
  const playerRef = useRef<any>(null);
  const containerId = 'youtube-hidden-player-instance';
  const intervalRef = useRef<number | null>(null);
  const [isApiReady, setIsApiReady] = useState(false);

  // Initialize YouTube API
  useEffect(() => {
    const checkYT = () => {
      if (window.YT && window.YT.Player) {
        setIsApiReady(true);
      } else {
        setTimeout(checkYT, 300);
      }
    };

    if (window.YT && window.YT.Player) {
      setIsApiReady(true);
    } else {
      window.onYouTubeIframeAPIReady = () => {
        setIsApiReady(true);
      };
      checkYT();
    }
  }, []);

  // Monitor Online/Offline Status
  useEffect(() => {
    const handleOnline = () => {
      setPlayerState((prev) => ({ ...prev, isOffline: false, error: null }));
    };
    const handleOffline = () => {
      setPlayerState((prev) => ({ ...prev, isOffline: true, isPlaying: false }));
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setPlayerState]);

  // Create or update YouTube player instance
  const initPlayer = useCallback((videoId: string) => {
    if (!window.YT || !window.YT.Player) return;

    if (playerRef.current) {
      try {
        if (playerState.isPlaying) {
          playerRef.current.loadVideoById(videoId);
        } else if (playerRef.current.cueVideoById) {
          playerRef.current.cueVideoById(videoId);
        }
        return;
      } catch (e) {
        console.warn('Error loading video by ID, recreating player:', e);
      }
    }

    try {
      playerRef.current = new window.YT.Player(containerId, {
        height: '100%',
        width: '100%',
        videoId: videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          enablejsapi: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event: any) => {
            event.target.setVolume(playerState.volume);
            if (playerState.isPlaying) {
              event.target.playVideo();
              setPlayerState((prev) => ({
                ...prev,
                isPlaying: true,
                isBuffering: false,
                error: null,
              }));
            }
          },
          onStateChange: (event: any) => {
            // YT.PlayerState: -1 (unstarted), 0 (ended), 1 (playing), 2 (paused), 3 (buffering), 5 (video cued)
            const state = event.data;
            if (state === 1) {
              // Playing
              const duration = event.target.getDuration() || playerState.currentSong?.durationSeconds || 0;
              setPlayerState((prev) => ({
                ...prev,
                isPlaying: true,
                isBuffering: false,
                duration: duration > 0 ? duration : prev.duration,
                error: null,
              }));
            } else if (state === 2) {
              // Paused
              setPlayerState((prev) => ({ ...prev, isPlaying: false, isBuffering: false }));
            } else if (state === 3) {
              // Buffering
              setPlayerState((prev) => ({ ...prev, isBuffering: true }));
            } else if (state === 0) {
              // Ended
              setPlayerState((prev) => ({ ...prev, isPlaying: false }));
              onSongEnd();
            }
          },
          onError: (errorEvent: any) => {
            console.error('YouTube Player Error:', errorEvent);
            setPlayerState((prev) => ({
              ...prev,
              isPlaying: false,
              isBuffering: false,
              error: 'playbackError',
            }));
          },
        },
      });
    } catch (err) {
      console.error('Could not initialize YT player:', err);
    }
  }, [onSongEnd, playerState.currentSong?.durationSeconds, playerState.volume, setPlayerState]);

  // Handle current song changes
  useEffect(() => {
    if (!isApiReady || !playerState.currentSong) return;
    const videoId = playerState.currentSong.youtubeId || 'Q3Ug94p5JT0';
    initPlayer(videoId);
  }, [isApiReady, playerState.currentSong?.id, playerState.currentSong?.youtubeId, initPlayer]);

  // Handle Play/Pause state sync
  useEffect(() => {
    if (!playerRef.current || !playerRef.current.getPlayerState) return;
    try {
      if (playerState.isPlaying) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    } catch (e) {
      console.warn('Play/pause error:', e);
    }
  }, [playerState.isPlaying]);

  // Handle Volume
  useEffect(() => {
    if (!playerRef.current || !playerRef.current.setVolume) return;
    try {
      if (playerState.isMuted) {
        playerRef.current.mute();
      } else {
        playerRef.current.unMute();
        playerRef.current.setVolume(playerState.volume);
      }
    } catch (e) {
      console.warn('Volume set error:', e);
    }
  }, [playerState.volume, playerState.isMuted]);

  // Accurate time progress updater
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    if (playerState.isPlaying) {
      intervalRef.current = window.setInterval(() => {
        if (playerRef.current && playerRef.current.getCurrentTime) {
          try {
            const time = playerRef.current.getCurrentTime() || 0;
            const dur = playerRef.current.getDuration() || playerState.duration || 0;
            setPlayerState((prev) => ({
              ...prev,
              currentTime: time,
              duration: dur > 0 ? dur : prev.duration,
            }));
          } catch (err) {
            console.warn('Time track error:', err);
          }
        }
      }, 500);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [playerState.isPlaying, playerState.duration, setPlayerState]);

  return (
    <div className="fixed bottom-0 right-0 w-1 h-1 opacity-0 pointer-events-none overflow-hidden z-[-10]">
      <div id={containerId} />
    </div>
  );
};
