# CRTXMath

Kalkulator edukasi multi-mode bertema kosmik (Matematika, Fisika, Kimia, Informatika, Bahasa, IPS, Catatan terenkripsi, Editor Kode, dan lainnya). Berjalan sepenuhnya di browser — tanpa server, tanpa proses build.

## Menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

Hosting gratis: di repo buka Settings → Pages → Source: **GitHub Actions**. Workflow `.github/workflows/build.yml` otomatis mengecek sintaks JS dan menerbitkan situs setiap push ke `main`.

## Struktur

```
index.html                  Kerangka HTML (semua mode & panel)
assets/
├─ css/
│  ├─ 01–03-*.css           Gaya inti: fondasi, kalkulator, panel
│  └─ 10–16-*.css           Ekstensi: logo, loader galaxy, HUD, pengaturan,
│                           mode animasi, layout HP, dropdown kaca
├─ js/
│  ├─ boot/layout-boot.js   Deteksi mode tampilan (HP/desktop) — jalan paling awal
│  ├─ app/00–18-*.js        Logika aplikasi (lihat tabel di bawah)
│  └─ ext/                  Jam/FPS/Pengaturan dan dropdown kaca
└─ img/favicon.jpg
```

| Berkas JS | Isi |
|---|---|
| `00-galaxy-loader` | Layar loading galaxy |
| `01-core-state` | Keadaan umum, riwayat, tab, menu mode |
| `02-storage-notes` | Penyimpanan, brankas catatan terenkripsi, kamus pengguna |
| `03-ui-animation-settings` | Animasi tombol/panel, pengaturan animasi |
| `04-calculator` | Kalkulator standar |
| `05-solvers-math` | Pemecah Matematika |
| `06-solvers-science` | Fisika, Relativitas, Kimia |
| `07-informatika-editor` | Informatika & Editor Kode |
| `08-text-number-tool` | Alat Teks↔Angka |
| `09-support-developer` | Dukung Developer |
| `10-language-tools` | Bahasa, kamus, aksara Jepang |
| `11-calculus-social` | Kalkulus, ekonomi, geografi |
| `12-initial-render` | Render awal form mode |
| `13-planet-animation` | Animasi planet & bintang |
| `14-haptic-tactile` | Umpan balik sentuhan / haptic |
| `15-solver-overrides` | Versi pemecah yang menimpa versi sebelumnya |
| `16-kamus-engine` | Mesin kamus & terjemahan |
| `17-window-exports` | Ekspor fungsi ke `window` |
| `18-bootstrap` | Inisialisasi saat aplikasi mulai |

## Catatan penting untuk kontributor

- **Urutan `<script>` di `index.html` tidak boleh diubah.** Berkas-berkas ini adalah skrip klasik yang berbagi satu lingkup global (bukan ES module), sehingga berkas yang lebih belakang bergantung pada yang lebih awal.
- Berkas `15-solver-overrides.js` sengaja menimpa beberapa fungsi (`solveLinear`, `solveKuadrat`, `solvePythagoras`, `solveLogPertidaksamaan`, `solveAturanSinus`) yang juga ada di `05-solvers-math.js`. Versi di `15` yang berlaku.
- Editor Kode (mode Python) memuat [Skulpt](https://skulpt.org) dari CDN, jadi butuh internet untuk fitur itu saja.
- Data catatan dan pengaturan disimpan di browser pengguna (localStorage / IndexedDB).

## Lisensi

MIT — lihat berkas `LICENSE`.
