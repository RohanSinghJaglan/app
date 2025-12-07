# SecretEye — Investor Ready

The world's first matrimonial network verified by family trust chains.

## 🚀 Features

- **Midnight Premium UI**: Glassmorphism, dark mode, smooth animations.
- **Trust Graph**: Visualize connections between families.
- **Family Dashboard**: Manage your network health.
- **PWA First**: Installable on Android/iOS.

## 🛠️ Tech Stack

- **Next.js**: React Framework
- **Tailwind CSS**: Styling
- **Framer Motion**: Animations
- **Capacitor**: Mobile Native Wrapper

## 🤖 SoulSync AI Companion

New in v2.0! A floating AI assistant that helps you:
- Plan dates based on budget and vibe.
- Find matches that fit your specific criteria.
- Get conversation starters.

**Setup:**
1. Get a Gemini API Key from Google AI Studio.
2. Create a `.env.local` file:
   ```bash
   NEXT_PUBLIC_GEMINI_API_KEY=your_key_here
   ```

## 📱 Quickstart

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the dev server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000).

## 📦 Mobile Build

Generate the APK for demo day:

\`\`\`bash
./scripts/pack-mobile.sh capacitor
\`\`\`

## 📂 Documentation

- [Investor Script](docs/investor_script.md)
- [Architecture](docs/architecture.md)
