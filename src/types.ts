export type Language = 'ar' | 'en';

export type NavigationTab = 'home' | 'songs' | 'favorites' | 'dedication' | 'birthday' | 'settings';

export interface Song {
  id: string;
  sourceType?: 'youtube' | 'facebook' | 'audio';
  youtubeId?: string;
  youtubeUrl?: string;
  facebookUrl?: string;
  audioUrl?: string;
  titleAr: string;
  titleEn: string;
  artistAr: string;
  artistEn: string;
  duration: string;
  durationSeconds: number;
  coverUrl: string;
  dedicationAr: string;
  dedicationEn: string;
  category: 'romantic' | 'birthday' | 'special';
  featured?: boolean;
}

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isRepeat: boolean;
  isShuffle: boolean;
  isBuffering: boolean;
  isOffline: boolean;
  error: string | null;
}

export interface UserSettings {
  language: Language;
  reduceMotion: boolean;
  soundEffects: boolean;
  firstLaunchCompleted: boolean;
}
