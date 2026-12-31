# Canary Starter App

A phone app for Android and iPhone: React and TypeScript, built with Vite, packaged with Capacitor. The person who owns this repository may not write code, so say what you changed in plain words.

## Where things are

- `src/App.tsx`: the first screen, with the app's name at the top. Start here.
- `src/storage.ts`: `useSaved`, which works like `useState` and keeps the value on the phone. It is not shared with other phones or people: accounts and shared data need a backend.
- `src/styles.css`: colours for light and dark (`--accent` first) and the layout.
- `src/ErrorScreen.tsx`: what shows in place of a blank screen when the code stops with an error. Keep it around `<App />` in `src/main.tsx`.
- `index.html`: the page itself. Keep `viewport-fit=cover`: the safe areas below need it.
- `resources/icon.png`: the app's icon, a 1024 × 1024 PNG with no transparency.

The app's name is also in `index.html`. The name under the icon on the phone comes from the Corenna project.

## What a phone app needs

- Keep content clear of the status bar, the camera and the gesture bar: pad the screen's edges with `var(--top)`, `var(--right)`, `var(--bottom)` and `var(--left)`.
- Make anything people tap at least 48px high, and give text boxes 16px text or larger: an iPhone zooms in on smaller text.
- The app is the files in `dist/`, stored on the phone. There is no server behind it, and it has to open with no connection.
- Everything in `src/` ships inside the app, where anyone can read it. Never put a password, a secret key or a signing file in this repository.

## Packages and phone features

- Camera, notifications, location and the like come from Capacitor's plugins. Add `@capacitor/core` and the plugin to `package.json`, both at `^8.0.0`: Corenna packages this app with Capacitor 8, and a newer major doesn't fit it.
- If you can run commands, use `npm install` so `package-lock.json` matches. If you can only edit files, changing `package.json` is enough: the build installs what it lists.
- There is no `android/`, `ios/` or `capacitor.config` file, and none is needed: the build makes them from the project's name and app ID.

## Check and build

- With a terminal: `npm run typecheck`, then `npm run build`.
- The phone app itself is built by Corenna (https://corenna.dev). If you have its tools, use `check_project`, then `trigger_build`. If you don't, the owner can start a build at https://corenna.dev/projects.
- Leave the files Corenna adds in `.github/workflows/` as they are.
