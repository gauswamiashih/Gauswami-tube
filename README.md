# Kino — Curated Cinema & Creators

A minimalist, high-contrast obsidian video-streaming web platform built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS**, deployable to **Vercel** and packaged for Android via **Capacitor**.

## Core Features
- **Editorial Obsidian Aesthetic:** Monochrome palette (`#0A0A0C` / `#131317`) with `Plus Jakarta Sans` & `JetBrains Mono` typography and 1px hairline borders.
- **Custom Theater Player:** Custom seek bar in Warm Amber (`#E5A93C`), playback speed selector (`0.75x`–`2x`), Picture-in-Picture, and fullscreen support.
- **Focus Mode:** Dims surrounding interface chrome while watching (`C`).
- **Timestamped Watch Notes:** Save personal notes linked to exact video timestamps.
- **Custom Collections & Floating Mini-Player:** Organize films into playlists and keep playback docked while browsing.
- **Keyboard Shortcuts:** `Space`/`K` play-pause, `J`/`L` seek ±10s, `M` mute, `F` fullscreen, `C` focus mode, `/` search, `?` shortcuts modal.

## Local Web Development
```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment
1. Verify types, lint, and production bundle:
   ```bash
   npm run typecheck && npm run lint && npm run build
   ```
2. Deploy to Vercel (SPA rewrites and security/cache headers are preconfigured in `vercel.json`):
   ```bash
   npx vercel --prod
   ```

## Android APK Build (Capacitor)
1. Sync the production web bundle into the native Android project:
   ```bash
   npm run build
   npx cap sync android
   ```
2. Build an installable debug APK:
   ```bash
   cd android
   ./gradlew assembleDebug
   ```
   Output APK: `android/app/build/outputs/apk/debug/app-debug.apk`
3. Or build a release APK:
   ```bash
   cd android
   ./gradlew assembleRelease
   ```
