#!/bin/bash

echo "🍅 Building Kawaii Pomodoro Timer for all platforms 🍅"
echo "================================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Create necessary directories
mkdir -p dist-desktop
mkdir -p dist-mobile
mkdir -p www
mkdir -p assets

# Generate icons
echo -e "${YELLOW}📱 Generating app icons...${NC}"
node assets/generate-icons.js

# Build Desktop App (Windows)
echo -e "${YELLOW}💻 Building Windows Desktop App...${NC}"
if [ -f "package-desktop.json" ]; then
    cp package-desktop.json package.json
    npm install
    
    # For Windows executable
    npm run build-win-portable
    
    echo -e "${GREEN}✅ Windows app built successfully!${NC}"
    echo "   Output: dist-desktop/KawaiiPomodoro-Portable.exe"
else
    echo -e "${RED}❌ package-desktop.json not found${NC}"
fi

# Build Mobile App (Android)
echo -e "${YELLOW}📱 Building Android App...${NC}"
if [ -f "package-mobile.json" ]; then
    # Prepare mobile version
    cp package-mobile.json package.json
    
    # Copy files to www directory for Capacitor
    cp index.html www/
    cp style.css www/
    cp script-mobile.js www/script.js
    
    # Copy assets
    cp -r assets www/
    
    # Install dependencies
    npm install
    
    # Add Android platform
    npx cap add android
    
    # Sync with Capacitor
    npx cap sync
    
    echo -e "${GREEN}✅ Android project ready!${NC}"
    echo "   To build APK:"
    echo "   1. Open Android Studio: npx cap open android"
    echo "   2. Build > Build APK"
    echo ""
    echo "   Or use command line:"
    echo "   cd android && ./gradlew assembleDebug"
else
    echo -e "${RED}❌ package-mobile.json not found${NC}"
fi

echo ""
echo -e "${GREEN}🎉 Build process complete! 🎉${NC}"
echo ""
echo "📦 Next steps:"
echo "   Windows: Run dist-desktop/KawaiiPomodoro-Portable.exe"
echo "   Android: Open android/ in Android Studio or run ./gradlew assembleDebug"