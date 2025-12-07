#!/bin/bash
set -e

# SecretEye Mobile Packaging Script
# Usage: ./scripts/pack-mobile.sh [capacitor|pwabuilder]

MODE=$1

if [ -z "$MODE" ]; then
  echo "Usage: ./scripts/pack-mobile.sh [capacitor|pwabuilder]"
  exit 1
fi

echo "📦 Starting packaging process for $MODE..."

# 1. Build the PWA
echo "🏗️  Building Next.js project..."
npm run build

if [ "$MODE" == "capacitor" ]; then
  echo "📱 Capacitor mode selected."
  
  # Check if capacitor is initialized
  if [ ! -f "capacitor.config.json" ] && [ ! -f "capacitor.config.ts" ]; then
    echo "⚙️  Initializing Capacitor..."
    npx cap init SecretEye com.secreteye.app --web-dir public
    npm install @capacitor/android
    npx cap add android
  fi

  echo "❓ Enter the URL where your PWA is deployed (e.g., https://secreteye.vercel.app):"
  read -r DEPLOY_URL

  if [ -z "$DEPLOY_URL" ]; then
    echo "⚠️  No URL provided. Using localhost (might not work on device)."
    DEPLOY_URL="http://10.0.2.2:3000"
  fi

  # Update capacitor config to point to server
  # We use a temporary sed or just overwrite for this script
  echo "🔧 Configuring Capacitor to point to $DEPLOY_URL..."
  cat > capacitor.config.json <<EOF
{
  "appId": "com.secreteye.app",
  "appName": "SecretEye",
  "webDir": "public",
  "server": {
    "url": "$DEPLOY_URL",
    "cleartext": true
  },
  "bundledWebRuntime": false
}
EOF

  echo "🔄 Syncing Capacitor..."
  npx cap sync

  echo "🚀 Opening Android Studio..."
  echo "   (Please build the APK from Build > Build Bundle(s) / APK(s) > Build APK)"
  npx cap open android

elif [ "$MODE" == "pwabuilder" ]; then
  echo "🌐 PWABuilder mode selected."
  echo "   PWABuilder requires a live URL."
  echo "   1. Deploy your app (e.g., 'vercel deploy')."
  echo "   2. Go to https://www.pwabuilder.com."
  echo "   3. Enter your URL."
  echo "   4. Click 'Build Store Package' -> Android."
  echo "   5. Download the APK."
  
  echo "✅ Done. Follow the manual steps above."
fi
