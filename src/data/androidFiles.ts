export interface AndroidFile {
  path: string;
  language: 'kotlin' | 'xml' | 'groovy' | 'properties';
  content: string;
}

export const ANDROID_PROJECT_FILES: AndroidFile[] = [
  {
    path: 'app/src/main/AndroidManifest.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools"
    package="com.shamsalnahar.music">

    <!-- Only minimal required permission for YouTube streaming -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />

    <application
        android:allowBackup="true"
        android:dataExtractionRules="@xml/data_extraction_rules"
        android:fullBackupContent="@xml/backup_rules"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.ShamsAlNahar"
        tools:targetApi="34">
        
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:label="@string/app_name"
            android:theme="@style/Theme.ShamsAlNahar"
            android:configChanges="orientation|screenSize|screenLayout|keyboardHidden">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`,
  },
  {
    path: 'app/src/main/res/values/strings.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">Shams Al Nahar</string>
    <string name="app_subtitle">Romantic songs dedicated to my beloved ❤️</string>
    <string name="hero_quote">Every song here... is only for you ❤️</string>
    <string name="listen_now">Listen Now 🎵</string>
    <string name="tab_home">Home</string>
    <string name="tab_songs">Songs</string>
    <string name="tab_favorites">Favorites</string>
    <string name="tab_dedication">Dedication</string>
    <string name="tab_birthday">Birthday</string>
    <string name="tab_settings">Settings</string>
</resources>`,
  },
  {
    path: 'app/src/main/res/values-ar/strings.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">شمس النهار</string>
    <string name="app_subtitle">أغاني رومانسية إهداء لحبيبتي ❤️</string>
    <string name="hero_quote">كل أغنية هنا... لكِ وحدك ❤️</string>
    <string name="listen_now">استمع الآن 🎵</string>
    <string name="tab_home">الرئيسية</string>
    <string name="tab_songs">الأغاني</string>
    <string name="tab_favorites">المفضلة</string>
    <string name="tab_dedication">الإهداء</string>
    <string name="tab_birthday">ميلادها</string>
    <string name="tab_settings">الإعدادات</string>
</resources>`,
  },
  {
    path: 'app/build.gradle.kts',
    language: 'groovy',
    content: `plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}

android {
    namespace = "com.shamsalnahar.music"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.shamsalnahar.music"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }
    kotlinOptions {
        jvmTarget = "11"
    }
    buildFeatures {
        compose = true
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.ui.graphics)
    implementation(libs.androidx.compose.ui.tooling.preview)
    implementation(libs.androidx.compose.material3)
    
    // Official Android YouTube Player (PierfrancescoSoffritti android-youtube-player)
    implementation("com.pierfrancescosoffritti.androidyoutubeplayer:core:12.1.0")
    
    // Coil for luxury image loading
    implementation("io.coil-kt:coil-compose:2.7.0")
}`,
  },
  {
    path: 'app/src/main/java/com/shamsalnahar/music/MainActivity.kt',
    language: 'kotlin',
    content: `package com.shamsalnahar.music

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import com.shamsalnahar.music.ui.theme.ShamsAlNaharTheme
import com.shamsalnahar.music.ui.screens.MainAppContainer

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            ShamsAlNaharTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = Color(0xFF050914)
                ) {
                    MainAppContainer()
                }
            }
        }
    }
}`,
  },
  {
    path: 'app/src/main/java/com/shamsalnahar/music/ui/theme/Color.kt',
    language: 'kotlin',
    content: `package com.shamsalnahar.music.ui.theme

import androidx.compose.ui.graphics.Color

val DeepNavy = Color(0xFF050914)
val DarkBlue = Color(0xFF0A1735)
val GoldPrimary = Color(0xFFF5B72C)
val GoldBright = Color(0xFFFFD85A)
val WarmOrange = Color(0xFFFF9D35)
val PureWhite = Color(0xFFFFFFFF)
val GlassBackground = Color(0xB30A1735)`,
  },
];
