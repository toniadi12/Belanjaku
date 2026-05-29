# Belanjaku

**Daftar belanja sederhana, offline-first, untuk Android & iOS.**

[![Expo SDK](https://img.shields.io/badge/Expo-SDK%2054-000020?logo=expo)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.81-61DAFB?logo=react)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![NativeWind](https://img.shields.io/badge/NativeWind-4.2-38BDF8?logo=tailwindcss)](https://www.nativewind.dev)

---

## Tentang

Belanjaku adalah aplikasi daftar belanja minimalis yang dirancang untuk satu alur sederhana:

> **Tulis di rumah → tutup HP → buka di pasar → daftar masih ada → tap Bersihkan setelah selesai belanja.**

Tidak ada login, tidak ada cloud, tidak ada iklan. Semua data tersimpan lokal di perangkat (AsyncStorage) sehingga berfungsi penuh tanpa internet.

---

## Fitur

- Tambah, centang, hapus item belanja
- Pisahkan otomatis **Belum Dibeli** vs **Sudah Dibeli**
- Progress bar real-time
- Bersihkan semua dengan konfirmasi
- Persistensi lokal (offline-first)
- Dark theme OLED-friendly
- Animasi halus dengan Reanimated v4
- Edge-to-edge Android, safe area iOS

---

## Tech Stack

| Layer     | Library                 | Versi      |
| --------- | ----------------------- | ---------- |
| Runtime   | Expo SDK                | `~54.0.0`  |
| Framework | React Native            | `0.81.5`   |
| Bahasa    | TypeScript (strict)     | `~5.9.2`   |
| Styling   | NativeWind + StyleSheet | `^4.2.1`   |
| Animasi   | Reanimated v4           | `~4.1.1`   |
| Worklets  | react-native-worklets   | `^0.5.1`   |
| Storage   | AsyncStorage            | `^2.1.0`   |
| Ikon      | Tabler Icons            | `^3.44.0`  |
| Font      | Inter (Google Fonts)    | `^0.2.3`   |

---

## Struktur Project

```text
belanjaku/
├── App.tsx                          # Root, 1 screen
├── components/
│   ├── Header.tsx                   # Judul + tombol Bersihkan
│   ├── ProgressBar.tsx              # Bar progress teal
│   ├── SectionHeader.tsx            # "BELUM DIBELI" / "SUDAH DIBELI"
│   ├── ShoppingItem.tsx             # Baris item (circle + nama + trash)
│   ├── AddItemInput.tsx             # Input fixed bottom
│   ├── ClearConfirmDialog.tsx       # Modal konfirmasi bersihkan
│   ├── LoadingScreen.tsx            # Loading state saat font/data dimuat
│   └── EmptyState.tsx               # Pesan saat belum ada item
├── hooks/
│   └── useShoppingList.ts           # State + AsyncStorage logic
├── constants/
│   ├── colors.ts                    # Token warna
│   └── styles.ts                    # SharedStyles (CTA button)
├── types/
│   └── index.ts                     # Type ShoppingItem
├── utils/
│   └── uuid.ts                      # generateId()
├── babel.config.js
├── metro.config.js
├── tailwind.config.js
├── global.css
└── app.json
```

---

## Walkthrough — Cara Pakai Aplikasi

### 1. Buka aplikasi

Splash screen tampil sebentar, kemudian masuk ke layar utama.

### 2. Tambah item

Ketik nama barang di input bawah, tekan tombol **Tambah** atau enter di keyboard.
Item akan muncul di section **Belum Dibeli** dengan animasi spring.

### 3. Centang saat sudah beli

Tap lingkaran di kiri item. Item akan pindah otomatis ke section **Sudah Dibeli** dengan teks coret.

### 4. Hapus per item

Tap ikon **trash** di sebelah kanan untuk menghapus satu item.

### 5. Pantau progress

Bar teal di atas menunjukkan rasio item yang sudah dibeli dari total.

### 6. Bersihkan semua

Setelah selesai belanja, tap tombol **Bersihkan** di kanan atas. Konfirmasi → semua item dihapus permanen, siap untuk daftar belanja berikutnya.

### 7. Tutup & buka lagi

Data tersimpan di AsyncStorage. Tutup HP, buka kembali — daftar belanja masih utuh.

---

## Setup Development

### Prasyarat

- **Node.js** 20+
- **npm** atau yarn
- **Expo Go** SDK 54 di HP Android/iOS, atau **Android Studio / Xcode** untuk emulator
- **Git**

### Install

```bash
git clone https://github.com/toniadi12/Belanjaku.git
cd Belanjaku
npm install --legacy-peer-deps
```

> Catatan: `--legacy-peer-deps` diperlukan karena beberapa peer dependency Reanimated v4.

### Jalankan

```bash
npx expo start --clear
```

Scan QR code dengan **Expo Go** di Android, atau gunakan kamera di iOS.

---

## Build Standalone APK (untuk Tester)

Tester **tidak perlu** install Expo Go. Build standalone APK via EAS Build:

### 1. Login Expo

```bash
npm install -g eas-cli
eas login
```

### 2. Build APK preview

```bash
eas build --platform android --profile preview
```

Selesai (~10–15 menit), Expo akan kirim link download APK. Bagikan link ke tester, mereka install langsung di HP Android.

### 3. (Opsional) Build production AAB

```bash
eas build --platform android --profile production
```

Untuk submit ke Google Play Store.

---

## Skema Warna

| Token         | Hex       | Pakai untuk                   |
| ------------- | --------- | ----------------------------- |
| `background`  | `#0D0F1A` | Background screen             |
| `surface`     | `#1A1F35` | Card item, input              |
| `primary`     | `#8C1A26` | Tombol CTA (Tambah, Bersihkan)|
| `checked`     | `#00C9A7` | Centang & progress            |
| `unchecked`   | `#C04B5A` | Outline circle belum dibeli   |
| `textPrimary` | `#FFFFFF` | Teks utama                    |
| `textLabel`   | `#9E9EBB` | Teks label/secondary          |

---

## Convention Code

- **TypeScript strict** — tidak ada `any`
- **StyleSheet.create** — tidak ada inline style object di JSX
- **SharedStyles** — token style yang dipakai lintas component
- **Per-icon import** dari `@tabler/icons-react-native` (bundle lebih kecil)
- **Bahasa Indonesia** untuk semua teks UI

---

## Lisensi

Dirilis di bawah [MIT License](./LICENSE).
