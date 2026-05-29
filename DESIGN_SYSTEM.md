# DESIGN_SYSTEM.md — Belanjaku
## Design System · Dark Navy · Shopping List

> Referensi visual: `WhatsApp Image 2026-05-14 at 18.13.58.jpeg`

---

## 1. Color Tokens

```typescript
// constants/colors.ts
export const Colors = {
  // Backgrounds
  background:   '#0D0F1A',  // layar utama (dark navy)
  surface:      '#1A1F35',  // card item

  // Brand / CTA
  primary:      '#8C1A26',  // tombol Tambah & Bersihkan (crimson)
  primaryText:  '#FFFFFF',  // teks di atas tombol merah

  // Status item
  unchecked:    '#C04B5A',  // outline circle belum dibeli (merah-pink)
  checked:      '#00C9A7',  // fill circle sudah dibeli (teal)

  // Progress bar
  progressFill: '#00C9A7',  // teal
  progressTrack:'#2D2D50',  // dark purple

  // Text
  textPrimary:   '#FFFFFF',  // teks item belum dibeli
  textChecked:   '#6B6B8A',  // teks item sudah dibeli (muted)
  textLabel:     '#9E9EBB',  // section header uppercase

  // Utility
  border:        '#2A2D45',  // border card (subtle)
  badgeBg:       '#252840',  // background badge jumlah item
  icon:          '#6B6B8A',  // icon trash
} as const;
```

---

## 2. Typography

- **Font:** Inter (via `@expo-google-fonts/inter`)
- **Weights yang dipakai:** 400 (Regular), 600 (SemiBold), 700 (Bold)

| Elemen | Style |
|--------|-------|
| "Belanjaku" (judul) | Inter Bold, 28px, #FFFFFF |
| "DAFTAR BELANJA" (label) | Inter SemiBold, 11px, #9E9EBB, uppercase, letter-spacing |
| Nama item belum dibeli | Inter Regular, 16px, #FFFFFF |
| Nama item sudah dibeli | Inter Regular, 16px, #6B6B8A, strikethrough |
| Section header | Inter SemiBold, 12px, #9E9EBB, uppercase |
| Badge angka | Inter Bold, 12px, #FFFFFF |
| "X/Y item" (progress label) | Inter Regular, 12px, #9E9EBB |
| Placeholder input | Inter Regular, 15px, #6B6B8A |
| Tombol Tambah / Bersihkan | Inter SemiBold, 14px, #FFFFFF |

---

## 3. Komponen

### 3.1 Card Item
```
background:   #1A1F35
borderRadius: 12px
padding:      14px 16px
marginBottom: 8px
border:       none (warna background sudah cukup kontras)
```

### 3.2 Circle Toggle (checkbox kustom)
- **Belum dibeli:** lingkaran outline, warna `#C04B5A`, size 24px
- **Sudah dibeli:** lingkaran filled `#00C9A7` + icon ✓ putih, size 24px

### 3.3 Tombol Tambah & Bersihkan
```
background:   #8C1A26
borderRadius: 10px
padding:      12px 18px
text:         Inter SemiBold, #FFFFFF
```

### 3.4 Progress Bar
```
track:        height 6px, borderRadius 3px, background #2D2D50
fill:         background #00C9A7, borderRadius 3px
```

### 3.5 Input
```
background:   #1A1F35
borderRadius: 10px
padding:      14px 16px
color:        #FFFFFF
placeholderColor: #6B6B8A
font:         Inter Regular, 15px
```

### 3.6 Section Header
```
text:         "BELUM DIBELI" / "SUDAH DIBELI"
style:        uppercase, Inter SemiBold, 12px, #9E9EBB
marginBottom: 8px
```

### 3.7 Badge Jumlah
```
background:   #252840
borderRadius: 999px
padding:      2px 8px
text:         Inter Bold, 12px, #FFFFFF
marginLeft:   8px
```

---

## 4. Layout & Spacing

- Screen horizontal padding: **16px**
- Jarak antar item: **8px**
- Jarak section ke section: **20px**
- Input + Tambah: **fixed bottom**, di atas safe area

---

## 5. Icon

- Library: `@tabler/icons-react-native`
- Trash icon: `IconTrash`, size 18, color `#6B6B8A`, strokeWidth 1.75
- Checkmark di dalam circle: pakai View/SVG sederhana (bukan Tabler)

---

## 6. Anti-Patterns

| ❌ Jangan | ✅ Pakai |
|-----------|---------|
| Pure black (#000000) background | Dark navy #0D0F1A |
| Purple accent (#6C63FF) | Crimson #8C1A26 (tombol) + Teal #00C9A7 (centang) |
| Box shadow | Tidak ada shadow, warna background sudah kontras |
| Emoji sebagai icon | Tabler Icons |
| Gradient | Warna solid saja |
