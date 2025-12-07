# SecretEye Technical Architecture

## Frontend
- **Framework**: Next.js 14 (Pages Router)
- **Styling**: Tailwind CSS v4 + Framer Motion
- **State**: React Context + Local Storage (Mock)
- **PWA**: `next-pwa` with Service Worker caching

## Backend (Mock/Stub)
- **API**: Next.js API Routes (`/pages/api/*`)
- **Database**: In-Memory JSON Store (simulating MongoDB/Postgres)
- **Auth**: OTP Mock (simulating Firebase Auth)

## Trust Engine
- **Algorithm**: Weighted Graph Traversal
- **Inputs**: 
  - ID Verification (Boolean)
  - Vouch Count (Integer)
  - Path Length (Dijkstra's Algorithm stub)

## Deployment
- **CI/CD**: GitHub Actions
- **Hosting**: Vercel Edge Network
- **Mobile**: Capacitor (Android/iOS wrapper)
