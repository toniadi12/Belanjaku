# TECH_STACK.md — Belanjaku
## Panduan Instalasi & Konfigurasi

---

## 1. Environment Requirements

```
Node.js    >= 20.x
npm        >= 10.x
Expo Go    client 5408 (SDK 54) — di HP / emulator
```

---

## 2. Package (Hanya yang Diperlukan)

```json
{
  "dependencies": {
    "expo": "~54.0.0",
    "react": "19.1.0",
    "react-native": "0.81.x",

    "react-native-safe-area-context": "~5.6.0",
    "react-native-screens": "~4.4.0",
    "expo-status-bar": "~2.2.0",
    "expo-constants": "~17.0.0",

    "nativewind": "^4.2.1",
    "react-native-reanimated": "~4.1.1",
    "react-native-svg": "~15.11.0",

    "@tabler/icons-react-native": "^3.44.0",

    "@react-native-async-storage/async-storage": "^2.1.0",

    "expo-font": "~13.0.0",
    "@expo-google-fonts/inter": "^0.2.3"
  },
  "devDependencies": {
    "@babel/core": "^7.25.0",
    "@types/react": "~19.0.0",
    "tailwindcss": "^3.4.17",
    "typescript": "~5.7.0"
  }
}
```

### Tidak dipakai (sengaja dihilangkan)
- ❌ `expo-router` — app 1 screen, pakai App.tsx langsung
- ❌ `zustand` — state sederhana, useState + AsyncStorage cukup
- ❌ `react-native-gifted-charts` — tidak ada chart
- ❌ `expo-haptics` — tidak perlu
- ❌ `expo-local-authentication` — tidak perlu
- ❌ `expo-file-system` — tidak perlu
- ❌ `expo-sharing` — tidak perlu

---

## 3. Urutan Install

```bash
# 1. Init project di folder current
npx create-expo-app@latest . --template blank-typescript

# 2. Core safe area + screens
npx expo install react-native-safe-area-context react-native-screens \
  expo-status-bar expo-constants

# 3. SVG dulu (peer dep Tabler Icons)
npx expo install react-native-svg

# 4. Tabler Icons
npm install @tabler/icons-react-native@^3.44.0

# 5. NativeWind (versi spesifik!)
npx expo install nativewind@^4.2.1
npm install tailwindcss@^3.4.17

# 6. Reanimated
npx expo install react-native-reanimated@~4.1.1

# 7. Storage
npx expo install @react-native-async-storage/async-storage

# 8. Font Inter
npx expo install expo-font @expo-google-fonts/inter
```

---

## 4. Konfigurasi Files

### babel.config.js
```js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
      'nativewind/babel',
    ],
    plugins: ['react-native-reanimated/plugin'],
  };
};
```

### metro.config.js
```js
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);
module.exports = withNativeWind(config, { input: './global.css' });
```

### global.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### tailwind.config.js
```js
module.exports = {
  content: ['./App.tsx', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#0D0F1A',
        surface:    '#1A1F35',
        primary:    '#8C1A26',
        checked:    '#00C9A7',
        unchecked:  '#C04B5A',
        'progress-track': '#2D2D50',
        'text-primary':   '#FFFFFF',
        'text-checked':   '#6B6B8A',
        'text-label':     '#9E9EBB',
        border:     '#2A2D45',
        'badge-bg': '#252840',
      },
    },
  },
  plugins: [],
};
```

### app.json (minimal)
```json
{
  "expo": {
    "name": "Belanjaku",
    "slug": "belanjaku",
    "version": "1.0.0",
    "sdkVersion": "54.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "dark",
    "backgroundColor": "#0D0F1A",
    "splash": {
      "backgroundColor": "#0D0F1A"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#0D0F1A"
      },
      "package": "com.belanjaku.app",
      "edgeToEdgeEnabled": true
    },
    "ios": {
      "bundleIdentifier": "com.belanjaku.app",
      "supportsTablet": false
    },
    "plugins": ["expo-font"]
  }
}
```

---

## 5. Gotcha SDK 54

| Issue | Solusi |
|-------|--------|
| NativeWind + Reanimated v4 | Pakai nativewind `^4.2.1`, bukan `^4.1.x` |
| Edge-to-edge Android | `useSafeAreaInsets` wajib di App.tsx |
| Font loading | Await `useFonts()` sebelum render |
| Tabler Icons import | Per-icon: `import { IconTrash } from '@tabler/icons-react-native'` |
| `create-expo-app` di folder existing | Gunakan `.` sebagai nama — tidak overwrite file `.md` yang sudah ada |
