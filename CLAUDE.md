# CLAUDE.md — Belanjaku
## Instruksi untuk Claude Code Terminal

> Baca file ini PERTAMA sebelum menulis kode apapun.

---

## Identitas Project

**Nama:** Belanjaku
**Deskripsi:** Aplikasi daftar belanja pribadi, offline-first, sangat sederhana
**Platform:** React Native + Expo SDK 54, Android & iOS
**Bahasa:** TypeScript (strict mode)
**Bahasa UI:** Bahasa Indonesia

---

## File Wajib Baca Sebelum Implementasi

1. **`PRD-Belanjaku.md`** → Fitur final, data model, UI layout
2. **`TECH_STACK.md`** → Versi package, urutan install, konfigurasi
3. **`DESIGN_SYSTEM.md`** → Warna, tipografi, komponen visual

---

## Aturan Tidak Boleh Dilanggar

### Tech Rules
- Expo SDK `~54.0.0`, React Native `0.81.x`
- NativeWind `^4.2.1` (bukan 4.1.x)
- Reanimated `~4.1.1` (v4, New Architecture)
- `@tabler/icons-react-native` `^3.44.0` — import per icon
- `AsyncStorage` untuk storage
- **TIDAK ADA** expo-router — pakai `App.tsx` langsung (1 screen)
- **TIDAK ADA** Zustand — `useState` + `AsyncStorage` cukup
- **JANGAN** tambahkan `react-native-worklets/plugin` di babel.config.js
- **JANGAN** buat `postcss.config.js`

### Design Rules
- Background semua screen: `#0D0F1A` (dark navy, BUKAN pure black)
- Card item: `#1A1F35`
- Tombol CTA (Tambah, Bersihkan): `#8C1A26` (crimson)
- Centang: `#00C9A7` (teal)
- Circle belum beli: outline `#C04B5A`
- **TIDAK ADA** box-shadow
- Font: Inter (semua weight dari `@expo-google-fonts/inter`)
- Icon: Tabler Icons, `strokeWidth={1.75}`, bukan emoji
- `useSafeAreaInsets()` di App.tsx — edge-to-edge Android

### Code Style Rules
- TypeScript strict, tidak boleh ada `any`
- Setiap komponen punya file `.tsx` terpisah di `components/`
- Tidak ada inline style jika ada NativeWind class yang sesuai
- Semua string teks UI dalam Bahasa Indonesia

---

## Struktur Folder

```
belanjaku/
├── App.tsx                     ← root, 1 screen
├── components/
│   ├── Header.tsx               ← judul + tombol Bersihkan
│   ├── ProgressBar.tsx          ← bar teal + label X/Y item
│   ├── SectionHeader.tsx        ← "BELUM DIBELI" / "SUDAH DIBELI" + badge
│   ├── ShoppingItem.tsx         ← satu baris item (circle + nama + trash)
│   ├── AddItemInput.tsx         ← input + tombol Tambah (fixed bottom)
│   └── ClearConfirmDialog.tsx   ← dialog konfirmasi bersihkan
├── hooks/
│   └── useShoppingList.ts       ← state items + AsyncStorage read/write
├── constants/
│   └── colors.ts                ← semua token warna
├── types/
│   └── index.ts                 ← type ShoppingItem
├── utils/
│   └── uuid.ts                  ← generateId()
├── global.css
├── tailwind.config.js
├── babel.config.js
├── metro.config.js
└── app.json
```

---

## Urutan Implementasi

```
1. Init project + install deps (sesuai TECH_STACK.md)
2. Setup babel, metro, tailwind, global.css, app.json
3. Setup font Inter di App.tsx (useFonts)
4. types/index.ts → type ShoppingItem
5. constants/colors.ts → semua token warna
6. utils/uuid.ts → generateId()
7. hooks/useShoppingList.ts → useState + AsyncStorage logic
8. components/ShoppingItem.tsx
9. components/SectionHeader.tsx
10. components/ProgressBar.tsx
11. components/Header.tsx
12. components/AddItemInput.tsx
13. components/ClearConfirmDialog.tsx
14. App.tsx → rakit semua
```

---

## Referensi Cepat

```typescript
// Colors
import { Colors } from '@/constants/colors';
Colors.primary    // '#8C1A26'
Colors.checked    // '#00C9A7'
Colors.background // '#0D0F1A'

// Icon
import { IconTrash } from '@tabler/icons-react-native';
<IconTrash size={18} color={Colors.icon} strokeWidth={1.75} />

// Safe area
import { useSafeAreaInsets } from 'react-native-safe-area-context';
const { top, bottom } = useSafeAreaInsets();

// Storage key
const STORAGE_KEY = 'belanjaku:items';
```
