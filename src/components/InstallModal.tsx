import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Smartphone, Download, Check, Sparkles, ExternalLink, QrCode, Play, Copy } from 'lucide-react';
import { downloadAndroidProjectZip } from '../utils/downloadAndroidZip';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'ar' | 'en';
  onTriggerPWAInstall?: () => void;
  isPWAInstallable?: boolean;
}

export const InstallModal: React.FC<InstallModalProps> = ({
  isOpen,
  onClose,
  language,
  onTriggerPWAInstall,
  isPWAInstallable = false,
}) => {
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeMethod, setActiveMethod] = useState<'direct' | 'apk' | 'builder'>('direct');

  if (!isOpen) return null;

  const handleDownloadZip = async () => {
    setDownloadingZip(true);
    try {
      await downloadAndroidProjectZip();
    } catch (e) {
      console.error('Error downloading zip:', e);
    } finally {
      setTimeout(() => setDownloadingZip(false), 1200);
    }
  };

  const handleCopyAppUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-gradient-to-b from-[#12285a] via-[#0c1c42] to-[#060f26] border-2 border-[#F5B72C]/50 rounded-3xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-[0_20px_50px_rgba(2,6,22,0.9)] overflow-hidden"
        >
          {/* Header */}
          <div className="p-5 border-b border-[#F5B72C]/20 flex items-center justify-between bg-gradient-to-r from-[#173372] via-[#102554] to-[#173372]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-[#F5B72C] to-[#FFD85A] text-[#050914] shadow-lg">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg">
                  {language === 'ar' ? 'تثبيت تطبيق شمس النهار على الموبايل 📱' : 'Install Shams Al Nahar App on Mobile 📱'}
                </h3>
                <p className="text-xs text-amber-200/80">
                  {language === 'ar' ? 'تطبيق أندرويد متكامل APK و WebAPK' : 'Native Android APK & WebAPK'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white text-xl font-bold p-2"
            >
              ✕
            </button>
          </div>

          {/* Method Selection Tabs */}
          <div className="flex border-b border-[#F5B72C]/20 bg-[#050914] p-1.5 gap-1.5">
            <button
              onClick={() => setActiveMethod('direct')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                activeMethod === 'direct'
                  ? 'bg-[#FFD85A] text-[#050914] shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {language === 'ar' ? '1. تثبيت فوري للموبايل ⚡' : '1. Instant Mobile Install ⚡'}
            </button>
            <button
              onClick={() => setActiveMethod('apk')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                activeMethod === 'apk'
                  ? 'bg-[#FFD85A] text-[#050914] shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {language === 'ar' ? '2. مشروع Android Studio 📦' : '2. Android Studio Project 📦'}
            </button>
            <button
              onClick={() => setActiveMethod('builder')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                activeMethod === 'builder'
                  ? 'bg-[#FFD85A] text-[#050914] shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {language === 'ar' ? '3. توليد APK مباشر 🌐' : '3. Online APK Builder 🌐'}
            </button>
          </div>

          {/* Content Area */}
          <div className="p-5 overflow-y-auto space-y-4 text-xs sm:text-sm text-amber-100/90">
            {activeMethod === 'direct' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#050914]/90 border border-[#F5B72C]/30 space-y-3">
                  <div className="flex items-center gap-2 text-[#FFD85A] font-bold">
                    <Sparkles className="w-4 h-4" />
                    <span>{language === 'ar' ? 'تثبيت WebAPK فوري على الهاتف:' : 'Instant WebAPK Installation:'}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {language === 'ar'
                      ? 'يمكنك تثبيت التطبيق الآن على أي هاتف أندرويد ليعمل بكامل الشاشة مع أيقونة "شمس النهار" الذهبية الفاخرة بدون أي متجر.'
                      : 'You can install the app directly on any Android phone with full screen support and golden app icon.'}
                  </p>

                  {isPWAInstallable && onTriggerPWAInstall ? (
                    <button
                      onClick={onTriggerPWAInstall}
                      className="w-full py-3 px-4 rounded-xl font-bold text-xs sm:text-sm text-[#050914] bg-gradient-to-r from-[#FFF6D5] via-[#FFD85A] to-[#F5B72C] shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>{language === 'ar' ? 'اضغط هنا لتثبيت التطبيق على الموبايل فوراً' : 'Click Here to Install App on Mobile Now'}</span>
                    </button>
                  ) : (
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-2">
                      <p className="font-bold">
                        {language === 'ar' ? '📱 للتثبيت من متصفح جوجل كروم على الموبايل:' : '📱 From Chrome on Mobile:'}
                      </p>
                      <ol className="list-decimal list-inside space-y-1 text-[11px] text-slate-300">
                        <li>{language === 'ar' ? 'اضغط على زر القائمة (الثلاث نقاط ⋮) أعلى المتصفح' : 'Tap the 3-dots menu (⋮) in Chrome'}</li>
                        <li>{language === 'ar' ? 'اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية"' : 'Select "Install App" or "Add to Home Screen"'}</li>
                        <li>{language === 'ar' ? 'سيظهر تطبيق "شمس النهار" على شاشة هاتفك كتطبيق أندرويد مستقل' : 'Shams Al Nahar will appear as a standalone app on your home screen'}</li>
                      </ol>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-[#050914] border border-white/10">
                  <span className="text-xs text-slate-400 font-mono truncate max-w-[240px]">
                    {window.location.href}
                  </span>
                  <button
                    onClick={handleCopyAppUrl}
                    className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-[#F5B72C]/20 hover:bg-[#F5B72C]/40 text-[#FFD85A] transition-colors"
                  >
                    {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLink ? (language === 'ar' ? 'تم النسخ!' : 'Copied!') : (language === 'ar' ? 'نسخ رابط التطبيق' : 'Copy App Link')}</span>
                  </button>
                </div>
              </div>
            )}

            {activeMethod === 'apk' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#050914]/90 border border-[#F5B72C]/30 space-y-3">
                  <div className="flex items-center gap-2 text-[#FFD85A] font-bold">
                    <Download className="w-4 h-4" />
                    <span>{language === 'ar' ? 'تحميل كود أندرويد ستوديو كامل (Kotlin + Gradle):' : 'Download Complete Android Studio Project:'}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {language === 'ar'
                      ? 'يحتوي الملف على كود Kotlin الأصلي وواجهة Jetpack Compose كاملة، مع إعدادات الـ Gradle ومشغل اليوتيوب المعتمد.'
                      : 'Includes full Kotlin source code, Jetpack Compose UI, Gradle scripts, and YouTube Player library.'}
                  </p>

                  <button
                    id="download-android-zip-btn"
                    onClick={handleDownloadZip}
                    disabled={downloadingZip}
                    className="w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-[#050914] bg-gradient-to-r from-[#FFF6D5] via-[#FFD85A] to-[#F5B72C] shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Download className="w-4 h-4" />
                    <span>
                      {downloadingZip
                        ? (language === 'ar' ? 'جاري ضغط وتحميل ملفات المشروع...' : 'Generating ZIP...')
                        : (language === 'ar' ? 'تحميل مشروع Android Studio كاملاً (ZIP)' : 'Download Android Studio Project (.zip)')}
                    </span>
                  </button>
                </div>

                {/* Gradle Command snippet */}
                <div className="p-3 rounded-xl bg-[#050914] border border-white/10 space-y-1.5 font-mono text-xs">
                  <p className="text-[#FFD85A] font-bold text-[11px]">
                    {language === 'ar' ? 'أمر استخراج ملف الـ APK داخل Android Studio:' : 'Command to Build APK in Android Studio:'}
                  </p>
                  <pre className="p-2 rounded bg-black/50 text-emerald-400 select-all overflow-x-auto">
                    ./gradlew assembleDebug
                  </pre>
                  <p className="text-[10px] text-slate-400">
                    {language === 'ar'
                      ? 'مسار الـ APK الناتج: app/build/outputs/apk/debug/app-debug.apk'
                      : 'APK Output path: app/build/outputs/apk/debug/app-debug.apk'}
                  </p>
                </div>
              </div>
            )}

            {activeMethod === 'builder' && (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#050914]/90 border border-[#F5B72C]/30 space-y-3">
                  <div className="flex items-center gap-2 text-[#FFD85A] font-bold">
                    <ExternalLink className="w-4 h-4" />
                    <span>{language === 'ar' ? 'توليد ملف APK موقع في دقيقة (أونلاين مجاناً):' : 'Generate Signed APK in 1 Minute (Online):'}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {language === 'ar'
                      ? 'يمكنك تحويل هذا الرابط مباشرة إلى ملف APK موقع من خلال أدوات بناء APK المعتمدة رسمياً من مايكروسوفت وجوجل (PWABuilder):'
                      : 'You can convert this app into a signed Android APK in seconds using PWABuilder by Microsoft:'}
                  </p>

                  <ol className="list-decimal list-inside space-y-1 text-xs text-slate-300">
                    <li>{language === 'ar' ? 'انسخ رابط هذا التطبيق' : 'Copy this app URL'}</li>
                    <li>{language === 'ar' ? 'افتح موقع PWABuilder.com' : 'Open PWABuilder.com'}</li>
                    <li>{language === 'ar' ? 'الصق الرابط واضغط "Package For Stores -> Android (APK)"' : 'Paste link and click "Package -> Android"'}</li>
                    <li>{language === 'ar' ? 'حمّل ملف الـ APK الجاهز وثبته على هاتفك فوراً' : 'Download the ready APK and install it'}</li>
                  </ol>

                  <a
                    href="https://www.pwabuilder.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-[#FFD85A] font-bold text-xs transition-colors"
                  >
                    <span>{language === 'ar' ? 'فتح موقع PWABuilder.com ↗' : 'Open PWABuilder.com ↗'}</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#F5B72C]/20 bg-[#0A1735] flex items-center justify-between">
            <span className="text-xs text-amber-200/70">
              {language === 'ar' ? 'شمس النهار ❤️ تطبيق أندرويد فاخر' : 'Shams Al Nahar ❤️ Luxury Android App'}
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-[#F5B72C]/20 hover:bg-[#F5B72C]/30 text-[#FFD85A] text-xs font-bold transition-colors"
            >
              {language === 'ar' ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
