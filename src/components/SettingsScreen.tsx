import React, { useState } from 'react';
import { UserSettings } from '../types';
import { translations } from '../data/translations';
import { ANDROID_PROJECT_FILES, AndroidFile } from '../data/androidFiles';
import { downloadAndroidProjectZip } from '../utils/downloadAndroidZip';
import { InstallModal } from './InstallModal';
import {
  Globe,
  Sliders,
  Moon,
  Info,
  ShieldCheck,
  Smartphone,
  Copy,
  Check,
  FileCode,
  Download,
  Sparkles,
  Palette,
  Heart,
} from 'lucide-react';

interface SettingsScreenProps {
  settings: UserSettings;
  onUpdateSettings: (updater: (prev: UserSettings) => UserSettings) => void;
  language: 'ar' | 'en';
  onToggleLanguage: () => void;
  onTriggerPWAInstall?: () => void;
  isPWAInstallable?: boolean;
  onReplaySplash?: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  settings,
  onUpdateSettings,
  language,
  onToggleLanguage,
  onTriggerPWAInstall,
  isPWAInstallable = false,
  onReplaySplash,
}) => {
  const t = translations[language];
  const [selectedFile, setSelectedFile] = useState<AndroidFile>(ANDROID_PROJECT_FILES[0]);
  const [copied, setCopied] = useState(false);
  const [showAndroidModal, setShowAndroidModal] = useState(false);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadZip = async () => {
    setIsDownloadingZip(true);
    try {
      await downloadAndroidProjectZip();
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setIsDownloadingZip(false), 1200);
    }
  };

  return (
    <div className="min-h-screen pb-36 pt-4 px-4 sm:px-6 max-w-3xl mx-auto space-y-6">
      {/* Title */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          {t.settings.title}
        </h1>
        <p className="text-xs sm:text-sm text-amber-200/70">
          {language === 'ar'
            ? 'تخصيص اللغة، المظهر، الأداء، ومشروع أندرويد APK'
            : 'Customize language, appearance, performance, and Android APK'}
        </p>
      </div>

      {/* Language Setting */}
      <div className="glass-gold p-5 rounded-2xl border border-[#F5B72C]/30 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#F5B72C]/15 text-[#FFD85A]">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                {t.settings.language}
              </h3>
              <p className="text-xs text-amber-200/60">
                {language === 'ar' ? 'العربية (افتراضي - RTL)' : 'English (LTR)'}
              </p>
            </div>
          </div>

          <div className="flex items-center p-1 rounded-xl bg-[#050914] border border-[#F5B72C]/30">
            <button
              id="lang-switch-ar"
              onClick={() => {
                if (language !== 'ar') onToggleLanguage();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                language === 'ar'
                  ? 'bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] text-[#050914] shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              العربية 🇪🇬
            </button>
            <button
              id="lang-switch-en"
              onClick={() => {
                if (language !== 'en') onToggleLanguage();
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                language === 'en'
                  ? 'bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] text-[#050914] shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              English 🇬🇧
            </button>
          </div>
        </div>
      </div>

      {/* Color Theme Setting */}
      <div className="glass-gold p-5 rounded-2xl border border-[#F5B72C]/30 space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5B72C]/15 text-[#FFD85A]">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              {t.settings.themeTitle}
            </h3>
            <p className="text-xs text-amber-200/60">{t.settings.themeDesc}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {/* Classic Gold Theme */}
          <button
            id="theme-switch-gold"
            onClick={() =>
              onUpdateSettings((prev) => ({
                ...prev,
                colorTheme: 'gold',
              }))
            }
            className={`p-3.5 rounded-2xl text-xs sm:text-sm font-bold transition-all text-start border cursor-pointer flex items-center justify-between ${
              (settings.colorTheme || 'gold') === 'gold'
                ? 'bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] text-[#050914] border-[#FFD85A] shadow-[0_0_15px_rgba(245,183,44,0.4)] scale-[1.02]'
                : 'bg-[#050914] text-slate-300 border-white/10 hover:border-[#F5B72C]/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="w-4 h-4 rounded-full bg-[#FFD85A] border border-[#050914] shadow-sm inline-block" />
              <span>{t.settings.themeGold}</span>
            </div>
            {(settings.colorTheme || 'gold') === 'gold' && (
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#050914] text-[#FFD85A] font-bold">
                {language === 'ar' ? 'مفعّل' : 'Active'}
              </span>
            )}
          </button>

          {/* Romantic Rose Theme */}
          <button
            id="theme-switch-rose"
            onClick={() =>
              onUpdateSettings((prev) => ({
                ...prev,
                colorTheme: 'rose',
              }))
            }
            className={`p-3.5 rounded-2xl text-xs sm:text-sm font-bold transition-all text-start border cursor-pointer flex items-center justify-between ${
              settings.colorTheme === 'rose'
                ? 'bg-gradient-to-r from-[#FF758F] to-[#FF2E63] text-white border-[#FF758F] shadow-[0_0_15px_rgba(255,46,99,0.4)] scale-[1.02]'
                : 'bg-[#050914] text-slate-300 border-white/10 hover:border-[#FF4D6D]/40'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="w-4 h-4 rounded-full bg-[#FF2E63] border border-white/30 shadow-sm inline-block" />
              <span>{t.settings.themeRose}</span>
            </div>
            {settings.colorTheme === 'rose' && (
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#120614] text-[#FF758F] font-bold">
                {language === 'ar' ? 'مفعّل' : 'Active'}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Romantic Song Celebration Visual Effects */}
      <div className="glass-gold p-5 rounded-2xl border border-[#F5B72C]/30 space-y-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5B72C]/15 text-[#FFD85A]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              {t.settings.romanticEffectsTitle}
            </h3>
            <p className="text-xs text-amber-200/60">{t.settings.romanticEffectsDesc}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
          {[
            { id: 'both', label: t.settings.effectsBoth },
            { id: 'hearts', label: t.settings.effectsHearts },
            { id: 'fireworks', label: t.settings.effectsFireworks },
            { id: 'none', label: t.settings.effectsNone },
          ].map((effect) => {
            const isSelected = (settings.romanticEffect || 'both') === effect.id;
            return (
              <button
                key={effect.id}
                onClick={() =>
                  onUpdateSettings((prev) => ({
                    ...prev,
                    romanticEffect: effect.id as any,
                  }))
                }
                className={`p-2.5 rounded-xl text-xs font-bold transition-all text-center border cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] text-[#050914] border-[#FFD85A] shadow-[0_0_12px_rgba(245,183,44,0.4)]'
                    : 'bg-[#050914] text-slate-300 border-white/10 hover:border-[#F5B72C]/40'
                }`}
              >
                {effect.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Motion & Performance Setting */}
      <div className="glass-gold p-5 rounded-2xl border border-[#F5B72C]/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#F5B72C]/15 text-[#FFD85A]">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-white">
              {t.settings.reduceMotion}
            </h3>
            <p className="text-xs text-amber-200/60">{t.settings.reduceMotionDesc}</p>
          </div>
        </div>

        <button
          id="reduce-motion-toggle-btn"
          onClick={() =>
            onUpdateSettings((prev) => ({
              ...prev,
              reduceMotion: !prev.reduceMotion,
            }))
          }
          className={`relative w-12 h-6 rounded-full transition-colors ${
            settings.reduceMotion ? 'bg-[#FFD85A]' : 'bg-slate-700'
          }`}
        >
          <span
            className={`absolute top-0.5 w-5 h-5 rounded-full bg-[#050914] transition-transform ${
              settings.reduceMotion
                ? language === 'ar'
                  ? 'left-0.5'
                  : 'right-0.5'
                : language === 'ar'
                ? 'right-0.5'
                : 'left-0.5'
            }`}
          />
        </button>
      </div>

      {/* 3D Intro Replay */}
      {onReplaySplash && (
        <div className="glass-gold p-5 rounded-2xl border border-[#F5B72C]/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#F5B72C]/15 text-[#FFD85A]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">
                {language === 'ar' ? 'شاشة البداية ثلاثية الأبعاد 🎬' : '3D Cinematic Intro 🎬'}
              </h3>
              <p className="text-xs text-amber-200/60">
                {language === 'ar'
                  ? 'إعادة تشغيل مقدمة الشعار والاسم المضيء ثلاثي الأبعاد (5 ثوانٍ)'
                  : 'Replay 5-second 3D illuminated logo intro'}
              </p>
            </div>
          </div>

          <button
            id="replay-3d-intro-btn"
            onClick={onReplaySplash}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-[#FFD85A] to-[#F5B72C] text-[#050914] shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            {language === 'ar' ? 'تشغيل الآن' : 'Play Now'}
          </button>
        </div>
      )}

      {/* Android Studio & APK Center */}
      <div className="glass-gold-active p-6 rounded-3xl border-2 border-[#F5B72C]/40 space-y-4 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-[#F5B72C] to-[#FFD85A] text-[#050914] shadow-lg">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {language === 'ar' ? '📱 مركز تثبيت التطبيق و APK للموبايل' : '📱 Mobile App & APK Center'}
              </h3>
              <p className="text-xs text-amber-200/80">
                {language === 'ar'
                  ? 'خيارات التثبيت المباشر على الهاتف أو تحميل مشروع Android Studio'
                  : 'Install directly on mobile or download complete Android Studio project'}
              </p>
            </div>
          </div>
        </div>

        {/* Quick Action Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Direct Install / WebAPK Button */}
          <button
            id="open-install-modal-btn"
            onClick={() => setShowInstallModal(true)}
            className="py-3 px-4 rounded-2xl font-bold text-xs sm:text-sm text-[#050914] bg-gradient-to-r from-[#FFF6D5] via-[#FFD85A] to-[#F5B72C] shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{language === 'ar' ? '⚡ تثبيت التطبيق على الموبايل فوراً' : '⚡ Instant Mobile Install'}</span>
          </button>

          {/* Download Full Android Studio ZIP Project */}
          <button
            id="download-android-zip-main-btn"
            onClick={handleDownloadZip}
            disabled={isDownloadingZip}
            className="py-3 px-4 rounded-2xl font-bold text-xs sm:text-sm text-white bg-slate-900/90 border border-[#F5B72C]/50 hover:bg-[#F5B72C]/20 shadow-md hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4 text-[#FFD85A]" />
            <span>
              {isDownloadingZip
                ? (language === 'ar' ? 'جاري التحميل...' : 'Downloading...')
                : (language === 'ar' ? '📦 تحميل مشروع Android (ZIP)' : '📦 Download Android ZIP')}
            </span>
          </button>
        </div>

        {/* APK Build Instructions Accordion / Steps */}
        <div className="p-4 rounded-xl bg-[#050914]/80 border border-[#F5B72C]/20 text-xs sm:text-sm space-y-2 text-amber-100/90 font-mono">
          <p className="font-bold text-[#FFD85A]">
            {language === 'ar' ? '🚀 كيفية استخراج ملف الـ APK:' : '🚀 How to Build APK:'}
          </p>
          <ol className="list-decimal list-inside space-y-1 text-slate-300 text-xs">
            <li>
              {language === 'ar'
                ? 'اضغط على "تثبيت التطبيق على الموبايل فوراً" لتثبيته كـ WebAPK مستقل.'
                : 'Click "Instant Mobile Install" for direct WebAPK on your phone.'}
            </li>
            <li>
              {language === 'ar'
                ? 'أو حمّل مشروع الـ ZIP وافتحه في Android Studio واضغط Build -> Build APK.'
                : 'Or download the ZIP project and run ./gradlew assembleDebug.'}
            </li>
            <li>
              {language === 'ar'
                ? 'ستجد ملف APK الجاهز داخل: app/build/outputs/apk/debug/app-debug.apk'
                : 'Find APK in: app/build/outputs/apk/debug/app-debug.apk'}
            </li>
          </ol>
        </div>

        <button
          id="open-android-code-modal-btn"
          onClick={() => setShowAndroidModal(true)}
          className="w-full py-2.5 px-4 rounded-xl font-medium text-xs text-amber-200 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <FileCode className="w-4 h-4 text-[#FFD85A]" />
          <span>{t.settings.viewAndroidCode}</span>
        </button>
      </div>

      {/* About Section */}
      <div className="glass-gold p-5 rounded-2xl border border-[#F5B72C]/25 space-y-2">
        <div className="flex items-center gap-2 text-[#FFD85A] font-bold text-sm">
          <Info className="w-4 h-4" />
          <span>{t.settings.about}</span>
        </div>
        <p className="text-xs text-amber-100/70 leading-relaxed">
          {t.settings.aboutText}
        </p>
      </div>

      {/* Privacy Section */}
      <div className="glass-gold p-5 rounded-2xl border border-[#F5B72C]/25 space-y-2">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
          <ShieldCheck className="w-4 h-4" />
          <span>{t.settings.privacy}</span>
        </div>
        <p className="text-xs text-amber-100/70 leading-relaxed">
          {t.settings.privacyText}
        </p>
      </div>

      {/* Android Code Viewer Modal */}
      {showAndroidModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0A1735] border-2 border-[#F5B72C]/50 rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 border-b border-[#F5B72C]/20 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-[#FFD85A]" />
                <h3 className="font-bold text-white text-base">
                  {language === 'ar' ? 'ملفات مشروع أندرويد Kotlin & Compose' : 'Android Kotlin & Compose Files'}
                </h3>
              </div>
              <button
                onClick={() => setShowAndroidModal(false)}
                className="text-slate-400 hover:text-white text-lg font-bold px-2"
              >
                ✕
              </button>
            </div>

            {/* File Switcher Tabs */}
            <div className="flex items-center gap-1.5 p-2 bg-[#050914] overflow-x-auto border-b border-white/5 no-scrollbar">
              {ANDROID_PROJECT_FILES.map((file) => (
                <button
                  key={file.path}
                  onClick={() => setSelectedFile(file)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                    selectedFile.path === file.path
                      ? 'bg-[#F5B72C] text-[#050914] font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {file.path.split('/').pop()}
                </button>
              ))}
            </div>

            {/* Code Body */}
            <div className="p-4 flex-1 overflow-y-auto bg-[#050914] font-mono text-xs text-amber-100 leading-relaxed">
              <div className="flex justify-between items-center pb-2 text-slate-400 border-b border-white/10 mb-2">
                <span className="text-[11px] text-amber-300/80">{selectedFile.path}</span>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 text-xs px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-[#FFD85A] transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? (language === 'ar' ? 'تم النسخ!' : 'Copied!') : (language === 'ar' ? 'نسخ الكود' : 'Copy Code')}</span>
                </button>
              </div>
              <pre className="whitespace-pre overflow-x-auto text-[11px]">
                {selectedFile.content}
              </pre>
            </div>

            {/* Modal Footer */}
            <div className="p-3 border-t border-[#F5B72C]/20 bg-[#0A1735] flex items-center justify-between">
              <span className="text-xs text-amber-200/60">
                Package: com.shamsalnahar.music
              </span>
              <button
                onClick={() => setShowAndroidModal(false)}
                className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
              >
                {language === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Install App & APK Options Modal */}
      <InstallModal
        isOpen={showInstallModal}
        onClose={() => setShowInstallModal(false)}
        language={language}
        onTriggerPWAInstall={onTriggerPWAInstall}
        isPWAInstallable={isPWAInstallable}
      />
    </div>
  );
};
