import JSZip from 'jszip';
import { ANDROID_PROJECT_FILES } from '../data/androidFiles';

export async function downloadAndroidProjectZip() {
  const zip = new JSZip();

  // Add all Android files
  ANDROID_PROJECT_FILES.forEach((file) => {
    zip.file(file.path, file.content);
  });

  // Add README.md with full APK build commands
  const readmeContent = `# شمس النهار - Shams Al Nahar Android Music App
تطبيق أندرويد موسيقي رومانسي فاخر مهداة لشمس النهار

## متطلبات التشغيل وبناء الـ APK:
1. قم بفتح هذا المجلد في Android Studio (Ladybug / Koala أو أحدث).
2. تأكد من توفر Android SDK 35 و JDK 17 / 21.
3. قم بتنفيذ الأمر التالي في التيرمنال لإنشاء الـ APK التجريبي (Debug APK):
   ./gradlew assembleDebug

4. ستجد ملف الـ APK الناتج داخل المسار:
   app/build/outputs/apk/debug/app-debug.apk

5. لإنشاء ملف APK نهائي جاهز للنشر (Release APK):
   ./gradlew assembleRelease

مبروك! يمكنك الآن نقل ملف الـ APK إلى هاتفك وتثبيته فوراً ❤️
`;

  zip.file('README_ARABIC.md', readmeContent);

  // Generate zip file
  const blob = await zip.generateAsync({ type: 'blob' });

  // Trigger download
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ShamsAlNahar_Android_Studio_Project.zip';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
