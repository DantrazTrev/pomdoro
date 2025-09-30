# 🍅💕 Kawaii Pomodoro Timer - Build Instructions

## 📱 Platforms Supported
- **Windows Desktop** (exe file)  
- **Android Mobile** (APK file)

---

## 🚀 Quick Start

### Prerequisites
1. **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
2. **Git** - [Download](https://git-scm.com/)

For Android:
3. **Android Studio** - [Download](https://developer.android.com/studio)
4. **Java JDK 11+** - Usually comes with Android Studio

---

## 💻 Building for Windows Desktop

### Easy Method (One Click):
1. Double-click `build-windows.bat`
2. Wait for the build to complete
3. Find your app at: `dist-desktop/KawaiiPomodoro-Portable.exe`
4. Double-click the exe to run!

### Manual Method:
```bash
# Install dependencies
cp package-desktop.json package.json
npm install

# Build portable exe (no installation needed)
npm run build-win-portable

# Or build installer version
npm run build-win
```

### Output Files:
- **Portable Version**: `dist-desktop/KawaiiPomodoro-Portable.exe` (recommended)
  - No installation required
  - Can run from USB drive
  - Perfect for sharing

- **Installer Version**: `dist-desktop/Kawaii Pomodoro Timer Setup.exe`
  - Traditional Windows installer
  - Creates Start Menu shortcuts
  - Installs to Program Files

---

## 📱 Building for Android

### Method 1: Using Android Studio (Recommended for Beginners)

1. **Prepare the project:**
```bash
# Copy mobile package file
cp package-mobile.json package.json

# Install dependencies
npm install

# Prepare files for mobile
mkdir -p www
cp index.html style.css www/
cp script-mobile.js www/script.js
cp -r assets www/

# Add Android platform
npx cap add android

# Sync project
npx cap sync
```

2. **Open in Android Studio:**
```bash
npx cap open android
```

3. **In Android Studio:**
   - Wait for Gradle sync to complete
   - Click `Build` → `Build Bundle(s) / APK(s)` → `Build APK(s)`
   - Find APK at: `android/app/build/outputs/apk/debug/app-debug.apk`

### Method 2: Command Line Build

```bash
# After preparing the project (step 1 above)
cd android

# Build debug APK
./gradlew assembleDebug

# Build release APK (requires signing)
./gradlew assembleRelease
```

### Installing on Android Phone:

1. **Enable Developer Mode:**
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times
   - Go back to Settings → Developer Options
   - Enable "Install from Unknown Sources"

2. **Transfer and Install:**
   - Transfer the APK to your phone (email, Google Drive, USB, etc.)
   - Open the APK file on your phone
   - Follow installation prompts

---

## 🛠️ Troubleshooting

### Windows Build Issues:

**Issue**: "electron-builder not found"
```bash
npm install -g electron-builder
```

**Issue**: "Cannot create exe"
- Run as Administrator
- Check antivirus isn't blocking
- Ensure enough disk space (500MB+)

### Android Build Issues:

**Issue**: "Android SDK not found"
- Install Android Studio
- Set ANDROID_HOME environment variable
- Or create local.properties in android/ folder:
```
sdk.dir=C:\\Users\\YourName\\AppData\\Local\\Android\\Sdk
```

**Issue**: "Gradle build failed"
```bash
cd android
./gradlew clean
./gradlew build
```

**Issue**: "Device not compatible"
- Minimum Android version: 5.0 (API 21)
- Enable WebView in Android settings

---

## 📦 Distribution

### For Windows:
Simply share the `KawaiiPomodoro-Portable.exe` file! No installation needed.

### For Android:
Share the `app-debug.apk` file. Recipients need to:
1. Enable "Install from Unknown Sources"
2. Open the APK file
3. Install and enjoy!

### Upload to Stores:
- **Microsoft Store**: Use the MSIX package format
- **Google Play Store**: Build signed release APK/AAB

---

## 🎨 Customization

### Change App Icon:
1. Create a 512x512 PNG image
2. For Windows: Convert to .ico format
3. For Android: Generate multiple sizes (use Android Asset Studio)
4. Replace files in `assets/` folder

### Change Colors:
Edit these files:
- `style.css` - Web app colors
- `android-resources/colors.xml` - Android theme colors

### Change Timer Defaults:
Edit `script.js` or `script-mobile.js`:
```javascript
timer.minutes = 25; // Change default work time
```

---

## 💕 Tips for Your GF

1. **Windows Version**:
   - Can minimize to system tray
   - Keyboard shortcuts work (Space to start, P to pause, R to reset)
   - Can set "Always on Top" from View menu

2. **Android Version**:
   - Works offline
   - Sends cute notifications
   - Has haptic feedback (vibration)
   - Battery efficient

3. **Both Versions**:
   - Click the timer face for cute surprises!
   - Customize timer lengths in settings
   - Sound effects can be toggled on/off
   - Tracks total Pomodoros completed

---

## 🆘 Need Help?

If you run into issues:
1. Check you have latest Node.js
2. Delete `node_modules` and reinstall
3. For Android, ensure Android Studio is fully set up
4. Try the build scripts instead of manual commands

The app is designed to be cute, functional, and easy to use! Enjoy your productivity sessions! 🍅💕✨