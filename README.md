# Массажист PWA

Russian-language PWA for massage therapists to manage patients and their massage recommendation programs.

## Features

- Patient list with search
- Upcoming visits calendar
- Detailed massage session cards with techniques, pressure, precautions
- Offline support via service worker
- Mobile-first responsive design

## Tech Stack

- React 19 + TypeScript
- Vite 6
- React Router 7
- vite-plugin-pwa (Workbox)

## Prerequisites

- **Node.js** v18+ (recommended: install via [nvm](https://github.com/nvm-sh/nvm))

```bash
# Install nvm (if not installed)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.0/install.sh | bash

# Install and use Node.js
nvm install 22
nvm use 22
```

## Setup & Run

```bash
# Clone the repo
git clone https://github.com/Albertmoiseev/massazhist-pwa.git
cd massazhist-pwa

# Install dependencies
npm install

# Start dev server
npm run dev

# Start dev server accessible on local network (for mobile testing)
npm run dev -- --host
```

The app will be available at `http://localhost:5173`.

## Production Build

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview -- --host
```

The production build enables the service worker for offline support.

## Deploy to Netlify

```bash
npm run build
npx netlify-cli deploy --dir=dist --prod
```

## Install as PWA on iOS

1. Open the app URL in Safari
2. Tap the Share button
3. Select "Add to Home Screen"
4. Open from the home screen to use in standalone mode
