<div align="center">

<img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/cover.svg" width="100%" alt="Folkbench MCP · Laporan harian, perbandingan relay, dan keterampilan agen">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/id/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-badge) [![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-191921?style=flat-square)](#remote) [![Tools](https://img.shields.io/badge/MCP%20Tools-4%20public%20%7C%2010%20with%20key-21634e?style=flat-square)](#tools) [![Skills](https://img.shields.io/badge/Agent%20Skills-3-c8522b?style=flat-square)](#skills) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Sponsor](#sponsors) · [Coba tanpa masuk](#remote) · [Cara kerja](#mcp) · [Contoh langsung](#comparison) · [Mulai cepat](#quickstart) · [10 Alat MCP](#tools) · [Agent Skills](#skills)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Bahasa Indonesia** · [Tiếng Việt](README.vi.md)

</div>

# Folkbench MCP

**Beri agen pemrograman AI Anda akses langsung ke benchmark, harga, dan pemeriksaan integritas relay API.**

**[Coba tanpa masuk](#remote)** · `https://folkbench.com/mcp` · [Klien lokal dengan kunci pribadi](#quickstart)

<a id="sponsors"></a>

## Sponsor

Penyedia berikut turut mendukung pengujian harian dan operasional Folkbench. Deskripsi dan penawaran disediakan oleh masing-masing sponsor (periksa ketentuan terbaru di situs mereka; tautan dapat menghasilkan komisi). Penempatan sponsor sepenuhnya terpisah dari peringkat terukur dan data MCP.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_id"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_id"><b>Modelflare</b></a> adalah gateway AI yang dioperasikan Havenbyte LLC, perusahaan terdaftar di Amerika Serikat, menyediakan lebih dari 200 model — termasuk GPT, Claude, Gemini, Grok, serta pembuatan gambar dan video — dalam satu platform. Kemitraan bisnis dan pertanyaan perusahaan dari seluruh dunia diterima. Modelflare juga dapat menerbitkan faktur.</p>
<p><b>Jaminan rasio kena cache:</b> Grup OpenAI tertentu pada kategori Price Priority, Stable, dan Premium menjamin rasio kena cache harian 65%, 75%, atau 85%, sesuai grup. Jika permintaan yang memenuhi syarat berada di bawah target, Modelflare otomatis mengkredit selisihnya ke dasbor penggunaan Anda setelah penyelesaian.</p>
<p><b>Tarif khusus:</b> Satu isi saldo US$20 membuka grup tarif khusus GPT (pengali 0,015×), dan satu isi saldo US$50 membuka grup tarif khusus Claude (pengali 0,1×). Daftar lewat <a href="https://folkbench.com/go/modelflare?source=readme_id">tautan eksklusif ini</a> untuk mendapatkan kredit uji US$0,25.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_id"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_id"><b>FluxLane</b></a><br>Gateway API untuk tim pengembang yang memakai GPT, Claude, Gemini, DeepSeek, dan GLM, dilengkapi perutean berbasis kebijakan, jalur cadangan multi-rute, dan laporan uji model. Perusahaan dan universitas di Tiongkok dapat meminta kontrak, faktur, dan transfer bank. Pengali mulai dari 0,1×, dengan kredit uji CN¥2 untuk pengguna baru.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_id"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/cheapai?source=readme_id"><b>CheapAI</b></a> menyediakan akses API yang terjangkau dan mudah digunakan untuk model bahasa besar. Isi ulang saldo mulai dari 20 CNY dengan beberapa metode pembayaran yang umum digunakan. Layanan ini cocok untuk pengembang yang sering menulis kode, menjalankan skrip secara massal, atau memiliki anggaran terbatas.</p>
<p>Dengan <b>tarif dinamis</b>, sistem otomatis menyesuaikan pengali harga berdasarkan kapasitas yang tersedia di kumpulan akun secara real time. Pengali untuk GPT bisa turun hingga 0,06×. Tujuannya adalah menekan biaya per panggilan sekaligus menjaga ketersediaan layanan.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelpure?source=readme_id"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-light.png" width="140" alt="Modelpure"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelpure?source=readme_id"><b>Modelpure</b></a> menawarkan lebih dari 200 pilihan model untuk pengembang dan perusahaan di seluruh dunia, termasuk 48 model bahasa seperti GPT, Claude, Gemini, dan DeepSeek, 71 model gambar seperti gpt-image, nano-banana, wan, dan seedream, serta 86 model video seperti seedance, kling, wan, dan MiniMax. Koleksinya luas dan terus bertambah dengan model baru yang populer.</p>
<p><b>Ekosistem agen</b> · Tersedia berbagai cara untuk menghubungkan agen, termasuk CLI dengan pengaturan sekali klik. Hubungkan lebih dari 60 agen populer seperti WorkBuddy, Doubao Work, Qwen Work, Codex, dan Claude Code dengan cepat dan analisis penggunaan serta biaya tiap agen secara terpisah. Gunakan model yang lebih baik di alat yang sudah Anda kenal.</p>
<p><b>Jaminan cache</b> · Grup GPT tertentu menjamin rasio cache hit harian hingga 85%. Jika target tidak tercapai, selisihnya otomatis dikompensasi.</p>
<p><b>Jaminan isi saldo</b> · Anda dapat meminta pengembalian dana dalam 24 jam tanpa memberikan alasan. Selama masa promo, <a href="https://folkbench.com/go/modelpure?source=readme_id">daftar dan dapatkan kredit US$0,25</a>. Jika teman mendaftar melalui undangan Anda, Anda dan teman masing-masing bisa mendapat bonus sebesar 8% dari jumlah yang benar-benar dibayarkan.</p>
<p><b>Promo model</b> · Isi saldo minimal US$20 dalam satu transaksi untuk membuka grup Claude dengan pengali 0,085× atau minimal US$50 untuk membuka grup GPT dengan pengali 0,015×. Bonus bertingkat mencapai 15% sesuai nominal isi saldo. Isi saldo dengan kripto memberikan tambahan 3%, sehingga total bonus mencapai 18%.</p>
</td>
</tr>
</table>

Tertarik menjadi sponsor? Kunjungi [Daftarkan layanan Anda](https://folkbench.com/id/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-sponsors) untuk info paket lanjutan dan slot sponsor README (diterbitkan setelah ditinjau).

<a id="remote"></a>

## Coba tanpa masuk

Tambahkan server MCP jarak jauh di klien Anda, pilih **Streamable HTTP**, lalu tempel URL di bawah. Anda tidak perlu memasang Node.js atau memasukkan kunci.

```text
https://folkbench.com/mcp
```

> Gunakan Folkbench untuk memeriksa hasil pengukuran ketersediaan dan harga GPT-6.3 Astra. Sertakan tautan sumber.

- `get_model_overview` · `{"query":"GPT-6.3 Astra"}` · Dapatkan grup yang diukur dalam peringkat ketersediaan saat ini, jumlah sampel, harga grup terkait, dan sumber dalam satu kueri. Cantumkan versi. Nama yang ambigu hanya menampilkan kandidat.
- `get_station` · Cari profil penyedia berdasarkan nama atau slug.
- `get_daily_digest` · Lihat cakupan dan model unggulan dari arsip publik terbaru.
- `search_content` · `{"kind":"brief","locale":"id"}` · Baca kabar singkat terbaru. Ubah `kind` menjadi `blog` untuk artikel atau `research` untuk riset.

Keempat alat berbagi kuota satu kueri per alamat IPv4 atau jaringan IPv6 `/64` setiap 60 menit, dengan maksimal tiga hasil. Koneksi dan penemuan alat tidak memakai kuota. Kueri yang diterima tetap dihitung meski gagal. Jika kuota habis, tunggu sesuai nilai `Retry-After`.

[Klien lokal dengan kunci pribadi →](#quickstart)

<a id="mcp"></a>

## Klien lokal dengan kunci pribadi

Folkbench MCP adalah **server Model Context Protocol (MCP)** lokal yang ringan tanpa dependensi eksternal (**10 alat hanya-baca**) plus **3 Agent Skills siap pakai** yang menghubungkan **Claude Code, Codex, Cursor, dan VS Code** langsung ke pengukuran harian [Folkbench](https://folkbench.com/id/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-home). Ajukan pertanyaan di obrolan, dan agen Anda otomatis membandingkan 2–5 penyedia dalam jendela yang sama, menghitung estimasi biaya token nyata, memeriksa probe langsung, serta menyertakan versi cuplikan dan URL sumber.

Untuk riwayat, perbandingan, filter, dan detail pengujian, gunakan klien stdio lokal. Verifikasi email Anda untuk membuat kunci gratis dengan batas 500 panggilan per akun per hari.

```mermaid
flowchart LR
    A["Agen Pemrograman AI<br/>Claude Code / Codex / Cursor / VS Code"]
    B["folkbench-mcp (lokal)<br/>stdio · JSON-RPC · 0 dependensi"]
    C["Folkbench MCP API<br/>folkbench.com/api/mcp"]
    D["10 Alat Hanya-Baca<br/>Ringkasan · Peringkat · Bandingkan · Harga · Probe · Riset"]

    A -- "stdio lokal (hanya nama alat & argumen)" --> B
    B -- "HTTPS + FOLKBENCH_MCP_KEY" --> C
    C --> D
    D -- "hasil bersumber dengan tanggal & versi arsip" --> A
```

- **Tanpa dependensi pihak ketiga:** Menjalankan `src/server.ts` langsung di Node.js 22.18+ / 24 LTS — tanpa `npm install`, tanpa tahap build.
- **Sepenuhnya hanya-baca:** Hanya membaca arsip Folkbench yang sudah terbit — **tidak pernah meneruskan inferensi, mengganti rute Anda, atau memicu pengujian baru**.
- **Isolasi kunci:** Hanya memerlukan kunci MCP Folkbench; kunci API penyedia model Anda tetap aman di klien lokal.

<a id="comparison"></a>

## Contoh langsung: satu prompt, perbandingan terverifikasi & hitungan biaya

> Bandingkan GPT-6.3 Astra di Modelflare dan FluxLane lewat Folkbench. Saya butuh 100 tinjauan kode, masing-masing 100.000 token masukan dan 20.000 token keluaran. Grup mana yang lebih stabil, dan berapa selisih biaya totalnya?

Agen Anda otomatis menarik jendela pengukuran yang sama lalu menghitung biayanya:

**Contoh jawaban** · Pada [pengukuran 21 Desember 2026](https://folkbench.com/data/v1/daily/2026-12-21.json), **stabilitas Modelflare lebih tinggi 14,10 poin persentase**, sedangkan FluxLane mencatat ketersediaan lebih tinggi. Dengan tarif hari itu, 100 tinjauan lebih hemat sekitar **0,06 CNY** di Modelflare.

| Penyedia dan grup | Sampel | Ketersediaan | Stabilitas | Biaya 100 tinjauan |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/id/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-example-modelflare) · `openai-first-topup` | 157 | 98,09% | 95,45% | 15,94 CNY |
| [FluxLane](https://folkbench.com/id/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81,35% | 16,00 CNY |

<details>
<summary>Lihat argumen alat, rincian hitungan, peringkat terbitan, dan hasil probe</summary>

Kedua grup [GPT-6.3 Astra](https://folkbench.com/id/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-example-model) berbagi jendela 24 jam yang sama: 20 Desember pukul 13.00 hingga 21 Desember pukul 13.00 UTC. Tarif dalam CNY per juta token:

| Peringkat | Penyedia | Masukan | Keluaran | Kecocokan / jawaban sebanding |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689/690 |
| 6 | FluxLane | 0,80 | 4,00 | Tidak ada data |

100 tinjauan memakai 10 juta token masukan dan 2 juta token keluaran, dihitung dari tarif belum dibulatkan (di luar diskon cache, percobaan ulang, dan biaya tambahan):

- Modelflare: `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane: `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

Probe langsung Modelflare berjalan pada 21 Desember pukul 00.15 UTC; arsip ini tidak memuat probe langsung yang sebanding untuk grup FluxLane tersebut.

- Cuplikan: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Argumen `compare_relays` yang dapat direproduksi (setelah 30 hari, cek lewat tautan arsip di atas; untuk tanggal terbaru, panggil `list_snapshots`):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

### Prompt lain yang bisa langsung Anda berikan ke agen

| Tujuan | Salin ke asisten Anda | Alat yang dipanggil |
| :--- | :--- | :--- |
| Cek cakupan harian | Daftarkan model Claude dengan rute terukur pada laporan Folkbench terbaru. Biarkan saya memilih satu, lalu bandingkan ukuran sampel, ketersediaan, dan stabilitas tiap grup pada tanggal itu. Sertakan sumbernya. | `get_daily_digest` → `get_model_rankings` |
| Perkiraan biaya token | Bandingkan harga GPT-6.3 Astra di Folkbench untuk 100.000 token masukan dan 20.000 token keluaran. Kelompokkan perkiraan menurut mata uang dan tandai harga yang tidak ada. | `get_prices` |
| Bandingkan latensi Gemini | Cari model Gemini yang punya pengukuran di Folkbench. Biarkan saya memilih satu, lalu bandingkan waktu sampai token pertama, ukuran sampel, dan jendela pengamatan pada papan saat ini. Tandai data yang tidak ada. | `get_daily_digest` → `get_model_rankings` |
| Periksa probe langsung | Tanyakan penyedia, model, dan grup. Ambil probe langsung yang cocok dari Folkbench. Tunjukkan kecocokan, jawaban yang sebanding, stempel waktu, dan sumber. Tandai bukti yang tidak ada. | `get_integrity` |
| Cari riset | Cari riset Folkbench tentang intensitas penalaran. Berikan tanggal, ringkasan, dan tautan asli setiap tulisan. | `search_content` |

<a id="quickstart"></a>

## Penyiapan dalam 60 detik

**[Unduh ZIP](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Buat kunci gratis](https://folkbench.com/id/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-keys#keys)**　|　Klien: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

### 1. Ambil kode & kunci MCP (tanpa `npm install`)

Memerlukan **Node.js 22.18+ atau 24 LTS**. Kloning repositori (atau unduh dan ekstrak ZIP):

```bash
git clone https://github.com/realMatthewhsu/folkbench-mcp.git
```

Selanjutnya, [daftar di Folkbench](https://folkbench.com/register?lang=id&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-register), verifikasi email, buat kunci di **Dasbor pribadi → Kunci akses** (ditampilkan sekali), lalu ekspor sebagai `FOLKBENCH_MCP_KEY` di lingkungan yang menjalankan klien Anda.

### 2. Hubungkan klien Anda

Ganti jalur contoh dengan jalur absolut ke `folkbench-mcp/src/server.ts` (lihat [panduan konfigurasi klien](docs/clients.md#setup) untuk Cursor dan VS Code):

**Claude Code** (`.mcp.json`)

```json
{
  "mcpServers": {
    "folkbench": {
      "type": "stdio",
      "command": "node",
      "args": ["/absolute/path/to/folkbench-mcp/src/server.ts"],
      "env": { "FOLKBENCH_MCP_KEY": "${FOLKBENCH_MCP_KEY}" }
    }
  }
}
```

**Codex** (`~/.codex/config.toml` · [Dokumentasi MCP Codex](https://developers.openai.com/codex/mcp/))

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

### 3. Mulai ulang & uji

Mulai ulang klien, buka obrolan baru, lalu coba tanyakan:

> “Dari laporan Folkbench terbaru, daftarkan model Claude yang punya pengukuran, jumlah penyedia untuk masing-masing, tanggal arsip, dan sumbernya.”

<a id="tools"></a>

## 10 alat MCP bawaan hanya-baca

Setelah terhubung, klien Anda otomatis menemukan kesepuluh alat berikut dan memanggilnya sesuai kebutuhan:

| Kategori | Alat | Manfaat untuk agen Anda |
| :--- | :--- | :--- |
| **Laporan harian & arsip** | `get_daily_digest` | Laporan terbaru atau bertanggal: cakupan model, relay baru, dan artikel terbaru (hingga 5 relay terukur dengan `model_id`). |
| | `list_snapshots` | Tanggal dan versi arsip yang terbit dalam 30 hari kalender waktu Beijing terakhir. |
| **Model dan penyedia** | `search_models` | Temukan ID model yang tepat berdasarkan nama atau alias untuk setiap versi. |
| | `find_relays` | Saring grup terukur berdasarkan ketersediaan, waktu hingga token pertama, keamanan, atau anggaran. Perkirakan biaya dari jumlah token masukan dan keluaran. |
| **Peringkat & perbandingan** | `get_model_rankings` | Grup terukur suatu model lengkap dengan jumlah sampel, ketersediaan, stabilitas, latensi, dan estimasi biaya sesi. |
| | `compare_relays` | Perbandingan berdampingan 2–5 penyedia untuk satu model persis sambil mempertahankan peringkat aslinya. |
| **Stasiun & harga** | `get_station` | Pencarian penyedia menurut nama atau slug: model terdaftar, grup, tingkat keamanan data, dan ketentuan pengembalian dana. |
| | `get_prices` | Harga acuan resmi berdampingan dengan penawaran grup beserta satuan, mata uang, dan tanggal. |
| **Probe & riset** | `get_integrity` | Rekaman probe langsung bertanggal untuk stasiun, model, protokol, dan grup tertentu. |
| | `search_content` | Pilih `kind` untuk melihat hingga tiga hasil per halaman dengan judul, ringkasan, tanggal, dan tautan asli. Gunakan `locale` untuk bahasa dan `query` untuk kata kunci. Tanpa `kind`, pencarian mencakup blog dan riset. |

<a id="skills"></a>

## 3 Agent Skills siap pakai

Selain alat MCP, repositori ini menyertakan 3 skill alur kerja sesuai spesifikasi Agent Skills — membimbing agen menyelaraskan tanggal, memisahkan mata uang, dan mengutip sumber dengan rapi.

**Pasang dengan satu perintah:**

```bash
npx skills add realMatthewhsu/folkbench-mcp
```

Atau salin folder skill yang dipilih (termasuk `SKILL.md`) ke direktori klien Anda: [Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

| Skill | Cocok untuk | Contoh prompt |
| :--- | :--- | :--- |
| [**folkbench-daily**](skills/folkbench-daily/SKILL.md) | Membandingkan dua laporan harian terakhir untuk melihat perubahan ketersediaan | “Bandingkan cakupan dan ketersediaan pada dua tanggal terbitan terakhir.” |
| [**folkbench-compare**](skills/folkbench-compare/SKILL.md) | Menghitung rasio biaya dan stabilitas sesuai volume token harian Anda | “Bandingkan dua grup ini untuk 1 juta token masukan dan 200 ribu token keluaran per hari.” |
| [**folkbench-research**](skills/folkbench-research/SKILL.md) | Mencari dan mengutip artikel blog, riset, atau kabar singkat | “Rangkum tiga kabar singkat terbaru Folkbench dalam bahasa Indonesia beserta tanggal dan tautan aslinya.” |

## Situs web Folkbench & FAQ

Lebih suka menjelajah lewat browser atau menguji endpoint yang sudah Anda pakai?

[Peringkat](https://folkbench.com/id/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-rankings) · [Bandingkan penyedia](https://folkbench.com/id/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-compare) · [Pemeriksaan model](https://folkbench.com/id/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-arena) · [Uji cepat](https://folkbench.com/id/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-quick-test) · [Riset](https://folkbench.com/id/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-research)

<details>
<summary>Jelajahi direktori web, peringkat, dan metodologi Folkbench</summary>

| Hal yang ingin diperiksa | Lihat di sini |
| :--- | :--- |
| Siapa yang menyediakan model ini? | [Direktori](https://folkbench.com/id/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-stations) · [Bandingkan relay](https://folkbench.com/id/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-compare) |
| Seberapa kuat tugas panjang bertahan? Seberapa cepat jawaban mulai? | [Stabilitas](https://folkbench.com/id/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-stability) · [Latensi](https://folkbench.com/id/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-latency) |
| Berapa kira-kira biaya satu sesi pemrograman? | [Biaya sesi](https://folkbench.com/id/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-cost) |
| Bagaimana Folkbench memeriksa perilaku model? | [Pemeriksaan model](https://folkbench.com/id/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-arena) · [Metodologi](https://folkbench.com/id/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-methods) |
| Di mana eksperimen bisa ditinjau ulang? | [Blog](https://folkbench.com/id/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-blog) · [Riset](https://folkbench.com/id/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-research) · [Situs riset](https://research.folkbench.com/) |

Jalankan [uji cepat](https://folkbench.com/id/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-quick-test) untuk memeriksa rute yang sedang Anda pakai — tamu mendapat 2 pemeriksaan/hari, sedangkan [pengguna terdaftar](https://folkbench.com/register?lang=id&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-register) mendapat 5/hari sekaligus dapat membaca daftar model endpoint Anda sendiri (kuota terpisah dari MCP).

</details>

<details>
<summary>FAQ dan batas pemakaian gratis</summary>

**Haruskah langsung memilih peringkat #1?**
Periksa model dan grup tarif yang persis terlebih dahulu. Untuk tugas agen jangka panjang, utamakan stabilitas dan ukuran sampel; untuk obrolan interaktif, lihat waktu sampai token pertama. Gunakan `compare_relays` untuk menyandingkan 2–5 penyedia di tanggal yang sama dan `get_prices` untuk mengecek tarif terbaru.

**Bisakah server MCP membuktikan apakah relay mengganti model?**
Server mengembalikan rekaman probe langsung terbitan untuk penyedia, model, grup, dan protokol tertentu — satu jawaban atau rasio kecocokan saja bukan bukti mutlak. Untuk menguji endpoint Anda sendiri, gunakan uji cepat di situs dan jangan menempelkan kunci penyedia ke dalam obrolan.

**Apakah ini sama dengan laporan di Telegram?**
Grup Telegram bergilir memuat model pilihan pada pukul 10.00 dan 18.00 waktu Beijing. MCP membaca [arsip harian](https://folkbench.com/data/v1/daily.json) sesuai permintaan untuk model apa pun yang Anda tanyakan. Penerbitan berjalan pukul 20.30 waktu Beijing (cuplikan sebelumnya tetap dipakai jika tidak ada perubahan atau terjadi kegagalan — lihat [tanggal yang terbit](https://folkbench.com/data/v1/history.json)). MCP tidak pernah membaca atau mengirim pesan grup.

**Bagaimana cara mengutip atau menafsirkan perbandingan?**
Cantumkan Folkbench, tanggal arsip, versi cuplikan, dan URL sumber. Tabel terukur hanya memuat rute terbitan dengan ketersediaan terukur dan minimal 3 sampel; entri katalog saja muncul terpisah di pencarian harga. Urutan terbitan dapat mencakup penempatan komersial atau editorial — selalu verifikasi model, grup, jendela waktu, mata uang, dan satuan (data kosong dibiarkan kosong).

**Harga & batas pemakaian**
Rilis awal gratis dan dihitung terpisah dari uji cepat situs web:
- Hingga **3 kunci aktif** per akun terverifikasi, berbagi **30 panggilan/menit, 500 panggilan/hari, dan 3 panggilan bersamaan** (kuota harian direset pada tengah malam waktu Beijing).
- Jabat tangan dan penemuan alat gratis; panggilan yang diterima tetap dihitung walau eksekusi gagal.
- Dasbor menyimpan metadata panggilan selama 30 hari dan tidak pernah menyimpan argumen maupun respons.

</details>

### Komunitas dan lisensi

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Blog Folkbench](https://folkbench.com/id/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=id-blog)

Menemukan bug? Buka issue dengan mencantumkan versi klien, model, tanggal arsip, dan langkah reproduksi (hapus kunci dan data pribadi terlebih dahulu).

Kode sumber dan keterampilan berlisensi [Apache-2.0](LICENSE); cuplikan publik tersedia di bawah [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Nama, logo, materi merek Folkbench, dan aset pihak ketiga tetap dilindungi.

<p align="center"><b><a href="https://folkbench.com/id/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=id-footer">folkbench.com ↗</a></b></p>
