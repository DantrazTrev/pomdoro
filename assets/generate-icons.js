// Script to generate app icon as SVG (since we can't generate actual images)
// In production, you would use tools like sharp or jimp to generate PNG icons

const fs = require('fs');
const path = require('path');

// Cute tomato icon SVG
const iconSVG = `<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#f093fb;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="tomato" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#ff6b6b;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#ee5a24;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Background -->
  <rect width="512" height="512" rx="100" fill="url(#bg)"/>
  
  <!-- Tomato body -->
  <ellipse cx="256" cy="280" rx="140" ry="130" fill="url(#tomato)"/>
  
  <!-- Tomato highlights -->
  <ellipse cx="220" cy="250" rx="30" ry="40" fill="#ff8787" opacity="0.6"/>
  <ellipse cx="200" cy="240" rx="15" ry="20" fill="#ffffff" opacity="0.4"/>
  
  <!-- Cute face -->
  <circle cx="210" cy="280" r="8" fill="#2d3748"/>
  <circle cx="302" cy="280" r="8" fill="#2d3748"/>
  <path d="M 230 310 Q 256 330 282 310" stroke="#2d3748" stroke-width="4" fill="none" stroke-linecap="round"/>
  
  <!-- Tomato stem/leaves -->
  <path d="M 256 150 L 240 180 L 256 170 L 272 180 Z" fill="#4ade80"/>
  <ellipse cx="256" cy="165" rx="25" ry="10" fill="#22c55e"/>
  
  <!-- Hearts decoration -->
  <text x="100" y="420" font-family="Arial" font-size="40" fill="#ff6b9d">💕</text>
  <text x="370" y="420" font-family="Arial" font-size="40" fill="#ff6b9d">💕</text>
</svg>`;

// Create assets directory if it doesn't exist
const assetsDir = path.join(__dirname);
if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
}

// Save SVG icon
fs.writeFileSync(path.join(assetsDir, 'icon.svg'), iconSVG);

// Create a simple PNG placeholder (this would normally be generated from the SVG)
console.log('Icon SVG created at assets/icon.svg');
console.log('Note: For production, convert this SVG to PNG formats:');
console.log('  - icon.png (512x512) for Electron');
console.log('  - icon.ico for Windows');
console.log('  - Various sizes for Android (mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi)');
console.log('');
console.log('Recommended tools:');
console.log('  - sharp: npm install sharp');
console.log('  - electron-icon-builder: npm install electron-icon-builder');
console.log('  - Android Asset Studio: https://romannurik.github.io/AndroidAssetStudio/');