# Blueprint: Laporan Kuliah ITEBA v2 (WordCraft `.docx` / `.dotx` -> `.pdf`)

Template resmi laporan dan makalah kuliah Institut Teknologi Batam (ITEBA), diselaraskan dari dokumen referensi `Kelompok 1 - Aqidah Islamiyah dan Rukun Iman.docx` dengan Cover bersih, header BAB 2 baris, serta **Daftar Tabel** dan **Daftar Gambar** otomatis.

- **Reusable WordCraft Template:** [Laporan Kuliah.dotx](../templates/Laporan%20Kuliah.dotx)
- **Official Institution Logo:** [iteba-logo.png](../assets/iteba-logo.png) (`768 × 268 px`)

## Page & Typography Contract

- **Paper Size:** A4 (`595.3 × 841.9 pt` / `210 × 297 mm`).
- **Margins (`4-4-3-3 cm`):** Top `113.4 pt` (4 cm), Left `113.4 pt` (4 cm), Bottom `85.05 pt` (3 cm), Right `85.05 pt` (3 cm), Header `36 pt`, Footer `36 pt`, Gutter `0 pt`. Usable text width = `396.85 pt`.
- **Typography:** **Times New Roman** seluruh dokumen (`000000` hitam):
  - `Normal`: Times New Roman, 12 pt, rata kiri-kanan (`justify`), spasi baris `1.5`, spacing `before: 0 pt`, `after: 4 pt` (paragraf isi bab menggunakan first-line indent `~28 pt`; daftar/caption/TOC tanpa indentasi baris pertama).
  - `Title` (Cover): Times New Roman, Bold, rata tengah (`center`), ALL CAPS (`16 pt` jenis laporan, `14 pt` nama mata kuliah & judul laporan), spasi baris `1.5`.
  - `Heading 1`: Times New Roman, 12 pt, Bold, rata tengah (`center`), ALL CAPS, spasi baris `1.5`, `before: 12 pt`, `after: 6 pt`, `pageBreakBefore: true` pada awal bab baru. Header setiap BAB menggunakan **2 baris dalam 1 `Heading 1`** (`BAB I` + *soft line break* + `PENDAHULUAN`) agar rapi di halaman isi dan tetap sejajar 1 baris di `DAFTAR ISI`.
  - `Heading 2`: Times New Roman, 12 pt, Bold, rata kiri (`left`), spasi baris `1.5`, `before: 8 pt`, `after: 4 pt`.
  - `Heading 3`: Times New Roman, 12 pt, Bold, rata kiri (`left`), spasi baris `1.5`, `before: 6 pt`, `after: 3 pt`.
  - `Caption Tabel`: Times New Roman, 10 pt, Bold, rata tengah (`center`), spasi `1.15`, `before: 8 pt`, `after: 3 pt` (diletakkan di **ATAS** tabel).
  - `Caption Gambar`: Times New Roman, 10 pt, Italic, rata tengah (`center`), spasi `1.15`, `before: 2 pt`, `after: 8 pt` (diletakkan di **BAWAH** gambar).

## 3-Section Page Numbering Structure

1. **Section 1 — Halaman Sampul (Cover Page):**
   - **Header/Footer:** Kosong (tanpa nomor halaman).
   - **Urutan elemen (rata tengah):**
     1. `[JENIS LAPORAN]` (`16 pt`, Bold, ALL CAPS, contoh: `LAPORAN PERANCANGAN PROJECT INDIVIDU UTS`)
     2. `[NAMA MATA KULIAH]` (`14 pt`, Bold, ALL CAPS, tanpa awalan `"MATA KULIAH:"` dan tanpa SKS)
     3. `[JUDUL LAPORAN]` (`14 pt`, Bold, ALL CAPS)
     4. Spasi vertikal lega (2 baris kosong atas & bawah) mengapit Logo resmi ITEBA ([iteba-logo.png](../assets/iteba-logo.png), lebar `240 pt`)
     5. `Disusun Oleh:` (**Bold**) -> `[Nama Mahasiswa] ([NIM])` (**Regular**)
     6. `Dosen Pengampu:` (**Bold**) -> `[Nama Dosen Pengampu]` (**Regular**)
     7. Blok institusi (`12 pt`, Bold, ALL CAPS):
        - `PROGRAM STUDI TEKNIK KOMPUTER` (tanpa informasi semester)
        - `FAKULTAS TEKNOLOGI INFORMASI (FTIN)`
        - `INSTITUT TEKNOLOGI BATAM (ITEBA)`
        - `TAHUN AKADEMIK 2026/2027`
   - Diakhiri dengan Section Break (`layout.break { kind: "nextPage" }`).

2. **Section 2 — Bagian Awal (`Front Matter`):**
   - **Penomoran Halaman:** Angka Romawi kecil (`lowerRoman`, mulai `i`), posisi **Bawah Tengah (Bottom Center)**, header kosong, tidak terhubung (`linkToPrevious` OFF) ke Section 1.
   - **Urutan halaman terpisah (`Heading 1` agar ikut terindeks di `DAFTAR ISI`):**
     - `KATA PENGANTAR` atau `PERNYATAAN PENGGUNAAN ALAT BANTU AI & KEASLIAN KARYA` (`i`) + tempat/tanggal & tanda tangan penulis rata kanan.
     - `DAFTAR ISI` (`references.toc`, 3 level, rata kanan nomor halaman dengan titik pemandu / `dot` leader).
     - `DAFTAR TABEL` (daftar `TOC 1` dengan *tab stop* rata kanan `396.85 pt` `dot` leader + *cross-reference* `PAGEREF` dinamis ke bookmark setiap `Caption Tabel`).
     - `DAFTAR GAMBAR` (daftar `TOC 1` dengan *tab stop* rata kanan `396.85 pt` `dot` leader + *cross-reference* `PAGEREF` dinamis ke bookmark setiap `Caption Gambar`).
   - Diakhiri dengan Section Break (`layout.break { kind: "nextPage" }`).

3. **Section 3 — Isi Utama (`Main Body`):**
   - **Penomoran Halaman:** Angka Arab (`decimal`, mulai `1`), posisi **Kanan Atas (Top Right)**, footer ditimpa spasi `1 pt` non-inherited agar angka Romawi tidak ikut terbawa ke isi utama.
   - **Kerangka Bawaan 4 BAB Fleksibel:**
     - `BAB I` / `PENDAHULUAN` (`1.1 Latar Belakang`, `1.2 Rumusan Masalah`, `1.3 Tujuan`).
     - `BAB II` / `TINJAUAN PUSTAKA` (`2.1 Landasan Teori`, `2.2 Analisis Kebutuhan / Studi Terkait` + contoh `Tabel 2.1`).
     - `BAB III` / `PEMBAHASAN` (`3.1 Perancangan / Metode` + contoh `Gambar 3.1`, `3.2 Hasil dan Analisis`).
     - `BAB IV` / `PENUTUP` (`4.1 Kesimpulan`, `4.2 Saran`).
     - `DAFTAR PUSTAKA` (`Heading 1`) & `LAMPIRAN` (`Heading 1`).

## Verification

- Jalankan `inspect_document` (0 heading level terlewat, 3 section pagination, `Caption Tabel`/`Caption Gambar` & bookmark terverifikasi, `DAFTAR ISI`/`DAFTAR TABEL`/`DAFTAR GAMBAR` mencantumkan nomor halaman valid).
- Jalankan `font.missing {}` (pastikan daftar font kosong karena seluruh gaya memakai Times New Roman).
- Jalankan `file.strictReport {}` atau `--strict` sebelum ekspor final `.pdf`.
