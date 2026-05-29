# Product Requirements Document
## Belanjaku — Aplikasi Daftar Belanja Pribadi

**Version:** 1.0.0
**Platform:** React Native (Expo SDK 54) — Offline-first
**Target:** Android & iOS (personal use)
**Tanggal:** 29 Mei 2026
**Status:** Final

---

## 1. Executive Summary

**Belanjaku** adalah aplikasi daftar belanja sederhana untuk kebutuhan pribadi. User menulis daftar belanja di rumah, menutup HP, lalu membukanya kembali di pasar — daftar tetap ada. Item hilang hanya saat user klik "Bersihkan".

**Value Proposition:** Buat daftar belanja → tutup HP → buka di pasar → masih ada.

---

## 2. Target User

Satu orang, untuk kebutuhan pribadi. Tidak perlu login, tidak perlu akun.

---

## 3. Fitur (Final — Tidak Bertambah)

### 3.1 Tambah Item
- Input teks ("Nama barang...") di bagian bawah layar (fixed)
- Tombol **Tambah** di kanan input
- Tekan tombol atau submit keyboard → item masuk ke list "BELUM DIBELI"

### 3.2 Centang Item
- Tap lingkaran merah di kiri item → item pindah ke section "SUDAH DIBELI"
- Tampil: centang teal + teks strikethrough + muted
- Tap lagi → kembali ke "BELUM DIBELI" (toggle)

### 3.3 Hapus Satu Item
- Icon trash di kanan tiap item
- Tap trash → item langsung terhapus (tidak perlu konfirmasi)

### 3.4 Bersihkan Semua
- Tombol **Bersihkan** di header kanan atas
- Tap → muncul dialog konfirmasi
- Konfirmasi → semua item dihapus, list kosong

### 3.5 Progress Bar
- Menampilkan jumlah item sudah dibeli / total item
- Contoh: "8/12 item"
- Bar teal mengisi sesuai persentase

### 3.6 Persist Offline
- List tersimpan otomatis ke AsyncStorage
- Menutup dan membuka kembali app → list tetap ada
- Tidak perlu internet, tidak perlu login

---

## 4. UI Design Reference

Lihat: `WhatsApp Image 2026-05-14 at 18.13.58.jpeg`

### Layout (top to bottom)
```
┌─────────────────────────────────────────┐
│  DAFTAR BELANJA                         │
│  Belanjaku              [Bersihkan]      │  ← header
│                                         │
│  ████████████████░░░░░░░  8/12 item     │  ← progress bar
│                                         │
│  BELUM DIBELI  [4]                      │  ← section header + badge
│  ┌─────────────────────────────────┐    │
│  │  ○  Kecap asem manis       🗑   │    │  ← item belum dibeli
│  └─────────────────────────────────┘    │
│  ┌─────────────────────────────────┐    │
│  │  ○  Kecap manis            🗑   │    │
│  └─────────────────────────────────┘    │
│                                         │
│  SUDAH DIBELI  [8]                      │  ← section header + badge
│  ┌─────────────────────────────────┐    │
│  │  ✓  ~~Daon bawang~~        🗑   │    │  ← item sudah dibeli
│  └─────────────────────────────────┘    │
│                                         │
│  [Nama barang...              ] [Tambah]│  ← fixed bottom input
└─────────────────────────────────────────┘
```

### Warna (dari screenshot)
| Element | Warna |
|---------|-------|
| Background layar | `#0D0F1A` (dark navy) |
| Card item | `#1A1F35` (sedikit lebih terang) |
| Tombol Tambah & Bersihkan | `#8C1A26` (crimson) |
| Circle belum dibeli | outline `#C04B5A` (merah-pink) |
| Circle sudah dibeli | filled `#00C9A7` (teal) |
| Progress bar fill | `#00C9A7` (teal) |
| Progress bar track | `#2D2D50` (dark purple) |
| Teks primary | `#FFFFFF` |
| Teks item sudah dibeli | `#6B6B8A` + strikethrough |
| Section header | uppercase, `#9E9EBB` |
| Badge section | dark rounded, teks putih |

---

## 5. Data Model

```typescript
type ShoppingItem = {
  id: string;        // UUID
  name: string;      // nama barang
  checked: boolean;  // sudah dibeli atau belum
  createdAt: string; // ISO 8601
};

// AsyncStorage key
const STORAGE_KEY = 'belanjaku:items'; // ShoppingItem[]
```

---

## 6. Non-Functional Requirements

| Requirement | Target |
|-------------|--------|
| Offline | 100% — tidak butuh internet sama sekali |
| Persist | List tetap ada setelah app ditutup |
| Performa | Buka app < 2 detik |
| Platform | Android 8+ / iOS 14+ |

---

## 7. Out of Scope (Tidak Akan Dibangun)

- Budget tracking, chart, statistik
- Multiple list / kategori
- Login / akun / cloud sync
- Export CSV
- PIN lock
- Notifikasi
- Drag reorder
- Multi-user

---

*Dokumen ini final. Tidak ada tambahan fitur di luar yang tercantum di section 3.*
