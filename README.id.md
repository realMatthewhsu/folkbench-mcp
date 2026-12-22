<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Laporan harian, perbandingan relay, dan keterampilan agen">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/id/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Sponsor](#sponsors) · [Folkbench MCP](#mcp) · [Mulai cepat](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Bahasa Indonesia** · [Tiếng Việt](README.vi.md)

</div>

# Folkbench · Benchmark & Perbandingan Harga API Relay AI

Saat memakai relay API pihak ketiga untuk Claude, GPT, atau Gemini, model yang sama persis bisa terasa sangat berbeda tergantung penyedia dan grup tarifnya — mulai dari kecepatan, kestabilan di sesi panjang, hingga total biaya riil. [Folkbench](https://folkbench.com/id/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-home) mengukur ketersediaan, latensi, harga, dan konsistensi model setiap hari. Anda bisa cek peringkat di situs, uji endpoint Anda sendiri, atau hubungkan [Folkbench MCP](#mcp) agar asisten coding Anda langsung membandingkan rute dan menghitung estimasi biaya di chat.

[Peringkat](https://folkbench.com/id/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-rankings) · [Bandingkan penyedia](https://folkbench.com/id/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-compare) · [Pemeriksaan model](https://folkbench.com/id/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-arena) · [Uji cepat](https://folkbench.com/id/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-quick-test) · [Riset](https://folkbench.com/id/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-research)

<details>
<summary>Pintasan cepat: direktori, peringkat, uji cepat & riset</summary>

| Yang ingin Anda cek | Langsung ke sini |
| :--- | :--- |
| Penyedia mana saja yang punya model yang saya cari? | [Direktori](https://folkbench.com/id/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-stations) · [Bandingkan relay](https://folkbench.com/id/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-compare) |
| Apakah sesi panjang stabil? Seberapa cepat token pertama muncul? | [Stabilitas](https://folkbench.com/id/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-stability) · [Latensi](https://folkbench.com/id/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-latency) |
| Kira-kira habis berapa untuk satu sesi coding? | [Biaya sesi](https://folkbench.com/id/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-cost) |
| Bagaimana Folkbench mengecek penurunan kualitas atau penggantian model? | [Pemeriksaan model](https://folkbench.com/id/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-arena) · [Metodologi](https://folkbench.com/id/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-methods) |
| Di mana bisa baca laporan eksperimen dan analisis lengkap? | [Blog](https://folkbench.com/id/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-blog) · [Riset](https://folkbench.com/id/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-research) · [Situs riset](https://research.folkbench.com/) |

Ingin mengecek rute yang sedang dipakai? Coba [uji cepat](https://folkbench.com/id/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-quick-test) di situs: tanpa login dapat 2 kali uji per hari, dan setelah [daftar & masuk](https://folkbench.com/register?lang=id&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-register) menjadi 5 kali per hari plus bisa menarik daftar model dari endpoint Anda (kuotanya terpisah dari MCP).

</details>

<a id="sponsors"></a>

## Sponsor

Penyedia berikut mendukung pengujian harian dan operasional Folkbench. Deskripsi dan promo disediakan langsung oleh sponsor (cek ketentuan terbaru di situs masing-masing; tautan dapat menghasilkan komisi). Penempatan sponsor sepenuhnya terpisah dari peringkat hasil pengukuran.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_id"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_id"><b>Modelflare</b></a> adalah gateway AI yang dikelola Havenbyte LLC (terdaftar di AS), menghadirkan lebih dari 80 model — termasuk GPT, Claude, Gemini, Grok, serta model gambar dan video — dalam satu platform, terbuka untuk kemitraan dan kebutuhan enterprise global.</p>
<p><b>Jaminan rasio cache:</b> grup OpenAI tertentu (Price Priority, Stable, Premium) menjamin rasio kena cache harian 65%, 75%, dan 85% sesuai grup. Jika permintaan yang memenuhi syarat berada di bawah target, selisihnya otomatis dikreditkan ke dasbor penggunaan setelah penyelesaian.</p>
<p><b>Tarif khusus:</b> satu kali isi saldo US$20 membuka grup tarif khusus GPT (pengali 0,015×) dan US$50 membuka grup tarif khusus Claude (0,1×). Daftar lewat <a href="https://folkbench.com/go/modelflare?source=readme_id">tautan eksklusif ini</a> untuk mendapatkan kredit US$0,25.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_id"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_id"><b>FluxLane</b></a><br>Gateway API untuk developer dan tim yang memakai GPT, Claude, Gemini, DeepSeek, dan GLM — dilengkapi perutean kebijakan, failover multi-rute, dan laporan uji model. Perusahaan dan universitas di Tiongkok dapat meminta kontrak, faktur, dan transfer bank. Tarif mulai 0,1× dengan kredit uji US$2 untuk pengguna baru.</td>
</tr>
</table>

Tertarik memasang slot sponsor di README? Lihat detail paket lanjutan di [Daftarkan layanan Anda](https://folkbench.com/id/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-sponsors) (terbit setelah peninjauan).

<a id="mcp"></a>

## Folkbench MCP

Hubungkan Folkbench ke **Claude Code, Codex, Cursor, atau VS Code** agar Anda bisa mengecek laporan harian, membandingkan beberapa penyedia, menghitung perkiraan biaya sesuai volume token Anda, atau mencari artikel riset langsung dari chat — lengkap dengan tanggal arsip dan tautan sumber.

Ini adalah server MCP sumber terbuka yang ringan, berjalan lokal lewat stdio tanpa dependensi pihak ketiga, dan **sepenuhnya hanya-baca**: hanya mengambil data publik Folkbench — tidak meneruskan permintaan inferensi, tidak mengubah rute, dan tidak menjalankan tes baru. Cukup pakai kunci Folkbench MCP; API key penyedia model Anda tetap aman di klien lokal.

<a id="comparison"></a>

> Bandingkan GPT-6.3 Astra di Modelflare dan FluxLane pakai Folkbench. Saya mau jalanin 100 kali code review, masing-masing sekitar 100 ribu token input dan 20 ribu token output — grup mana yang lebih stabil dan beda biayanya berapa?

**Contoh jawaban**: berdasarkan [pengukuran 21 Desember 2026](https://folkbench.com/data/v1/daily/2026-12-21.json), **stabilitas Modelflare unggul 14,10 poin persentase**, sementara FluxLane mencatat ketersediaan lebih tinggi. Dengan tarif hari itu, 100 kali review lebih hemat sekitar **0,06 CNY** di Modelflare.

| Penyedia dan grup | Sampel | Ketersediaan | Stabilitas | Estimasi (100 kali) |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/id/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-example-modelflare) · `openai-first-topup` | 157 | 98,09% | 95,45% | 15,94 CNY |
| [FluxLane](https://folkbench.com/id/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81,35% | 16,00 CNY |

<details>
<summary>Lihat rincian hitung, peringkat asli, dan hasil probe</summary>

Kedua grup [GPT-6.3 Astra](https://folkbench.com/id/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-example-model) memakai jendela 24 jam yang sama: 20 Desember 13.00 hingga 21 Desember 13.00 UTC. Tarif dalam CNY per juta token:

| Peringkat | Penyedia | Masukan | Keluaran | Kecocokan / sebanding |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689 / 690 |
| 6 | FluxLane | 0,80 | 4,00 | Belum ada data |

Total 100 review = 10 juta token masukan dan 2 juta token keluaran, dihitung dari tarif asli tanpa pembulatan (belum termasuk diskon cache, retry, dan biaya tambahan):

- Modelflare: `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane: `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

Probe langsung Modelflare diukur pada 21 Desember pukul 00.15 UTC; arsip periode ini belum memuat probe langsung yang sebanding untuk grup FluxLane tersebut.

- Cuplikan: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Argumen `compare_relays` (lewat 30 hari bisa dicek lewat tautan JSON di atas; untuk tanggal terbaru gunakan `list_snapshots`):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

<a id="quickstart"></a>

### Mulai cepat

**[Unduh kode](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Buat kunci](https://folkbench.com/id/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-keys#keys)**　|　Templat klien: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. **Buat kunci MCP:** [daftar di Folkbench](https://folkbench.com/register?lang=id&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-register), verifikasi email, lalu buat kunci di **Dasbor pribadi → Kunci akses** (kunci lengkap hanya tampil sekali, langsung simpan).
2. **Unduh & set variabel lingkungan:** butuh Node.js 22.18+ (atau 24 LTS). Cukup unduh dan ekstrak repositori — **tanpa `npm install` dan tanpa build**. Setel `FOLKBENCH_MCP_KEY` di lingkungan yang menjalankan klien Anda.
3. **Masukkan ke konfigurasi klien:** ikuti [panduan konfigurasi klien](docs/clients.md#setup) lalu ganti path contoh dengan path absolut lokal Anda. Untuk [Codex](https://developers.openai.com/codex/mcp/), tambahkan ke `~/.codex/config.toml`:

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

4. **Restart & coba tanya:** buka obrolan baru di klien dan tanyakan:
   > "Cek laporan harian Folkbench terbaru — model Claude apa saja yang punya data pengukuran, berapa penyedia untuk tiap model, plus tanggal arsip dan sumbernya?"

### Contoh pertanyaan siap pakai

| Tujuan | Salin ke asisten |
| :--- | :--- |
| Cek laporan harian | Lihat laporan Folkbench terbaru untuk model Claude yang punya pengukuran. Setelah saya pilih satu, bandingkan jumlah sampel, ketersediaan, dan stabilitas tiap grup beserta tautan sumbernya. |
| Hitung biaya token | Ambil tarif input/output GPT-6.3 Astra di Folkbench untuk 100 ribu token input + 20 ribu output per panggilan, kelompokkan per mata uang (lewati yang belum ada harga). |
| Bandingkan latensi Gemini | Cari model Gemini yang terukur di Folkbench, lalu bandingkan waktu token pertama, jumlah sampel, dan jendela pengamatan di papan saat ini. |
| Cek probe langsung | Cek catatan probe langsung di Folkbench untuk penyedia, model, dan grup tertentu — tampilkan jumlah kecocokan, sampel, waktu ukur, dan beri tahu kalau belum ada datanya. |
| Cari artikel riset | Cari riset Folkbench tentang intensitas penalaran, lalu kasih tanggal terbit, ringkasan inti, dan tautan aslinya. |

<a id="tools"></a>

<details>
<summary>8 alat bawaan hanya-baca</summary>

| Alat | Fungsi |
| :--- | :--- |
| `get_daily_digest` | Membaca laporan harian terbaru atau tanggal tertentu: cakupan model, relay baru, dan artikel (hingga 5 relay terukur bila diberi `model_id`). |
| `get_station` | Mencari penyedia lewat nama/slug: daftar model, grup, keamanan data, dan ketentuan pengembalian dana. |
| `get_model_rankings` | Menampilkan grup terukur suatu model beserta sampel, ketersediaan, stabilitas, latensi, dan estimasi biaya sesi. |
| `compare_relays` | Membandingkan 2–5 penyedia untuk satu model yang sama sambil mempertahankan peringkat aslinya. |
| `get_integrity` | Mengambil catatan probe langsung bertanggal untuk penyedia, model, protokol, dan grup tertentu. |
| `get_prices` | Membandingkan harga acuan resmi dengan tarif grup lengkap beserta satuan, mata uang, dan tanggal. |
| `list_snapshots` | Mendaftar tanggal arsip dan versi yang terbit dalam 30 hari kalender terakhir (waktu Beijing). |
| `search_content` | Mencari artikel blog dan riset berdasarkan kata kunci dan bahasa, beserta ringkasan dan tautan sumber. |

</details>

<a id="skills"></a>

### 3 Agent Skills opsional

Jika ingin alur kerja cepat untuk diff harian, perhitungan biaya, atau sitasi riset, cukup salin folder yang diinginkan (beserta `SKILL.md`) ke direktori skills klien Anda:

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

- [**folkbench-daily**](skills/folkbench-daily/SKILL.md) — Membandingkan dua laporan harian terakhir untuk menyorot perubahan ketersediaan
- [**folkbench-compare**](skills/folkbench-compare/SKILL.md) — Menghitung selisih biaya harian sesuai volume Anda (mis. 1 juta input / 200 ribu output)
- [**folkbench-research**](skills/folkbench-research/SKILL.md) — Menemukan dan mengutip studi Folkbench seperti soal intensitas penalaran

<details>
<summary>Pertanyaan umum & batas penggunaan</summary>

**Apakah peringkat #1 selalu yang paling cocok?**
Cek dulu model dan grup tarif yang persis sama. Untuk tugas agen yang panjang, utamakan stabilitas dan ukuran sampel; untuk penggunaan interaktif, lihat waktu sampai token pertama. Gunakan `compare_relays` untuk membandingkan 2–5 penyedia di tanggal yang sama dan `get_prices` untuk memeriksa tarifnya.

**Bisakah server membuktikan penggantian atau downgrade model?**
Server mengambil catatan probe langsung yang diterbitkan untuk penyedia, model, grup, dan protokol tertentu — satu jawaban atau rasio kecocokan saja belum membuktikan penggantian. Untuk mengecek endpoint Anda sendiri, gunakan uji cepat di situs dan jangan tempel API key penyedia ke dalam chat.

**Apakah ini sama dengan laporan di Telegram?**
Grup Telegram menampilkan satu model secara bergilir pukul 10.00 dan 18.00 waktu Beijing. MCP membaca [arsip harian](https://folkbench.com/data/v1/daily.json) sesuai permintaan untuk model apa pun yang Anda tanyakan. Publikasi berjalan pukul 20.30 dan mempertahankan arsip sebelumnya bila tidak ada perubahan atau gagal (lihat [tanggal terbit](https://folkbench.com/data/v1/history.json)). MCP tidak membaca ataupun mengirim pesan grup.

**Bagaimana cara membaca & mengutip perbandingan?**
Sertakan Folkbench, tanggal arsip, versi, dan URL sumber. Perbandingan terukur hanya memuat rute terbitan dengan ketersediaan terukur dan minimal 3 sampel; entri harga saja tampil terpisah saat cek harga. Urutan peringkat bisa mencakup penempatan komersial atau editorial — selalu periksa model, grup, jendela waktu, dan satuan; data yang belum tersedia dibiarkan kosong.

**Biaya & kuota**
Versi awal gratis dan dihitung terpisah dari uji cepat di situs:
- Maksimal **3 kunci aktif** per akun terverifikasi, berbagi kuota **30 panggilan/menit, 500/hari, dan 3 bersamaan** (reset tengah malam waktu Beijing).
- Handshake dan penemuan alat gratis; panggilan alat yang diterima tetap dihitung meski gagal dieksekusi.
- Dasbor menyimpan metadata panggilan selama 30 hari tanpa menyimpan argumen maupun respons.

</details>

### Komunitas & lisensi

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Blog Folkbench](https://folkbench.com/id/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-blog)

Menemukan bug? Buat issue dengan versi klien, model, tanggal arsip, dan langkah reproduksi (hapus kunci dan data pribadi terlebih dahulu).

Kode dan skills berlisensi [Apache-2.0](LICENSE); cuplikan data publik di bawah [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nama, logo, aset merek Folkbench, dan materi pihak ketiga tetap dilindungi.

<p align="center"><b><a href="https://folkbench.com/id/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=id-footer">folkbench.com ↗</a></b></p>
