<div align="center">

<img src="docs/cover.svg" width="100%" alt="Folkbench MCP · Báo cáo hằng ngày, so sánh trạm và kỹ năng tác nhân">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/vi/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-badge) [![MCP](https://img.shields.io/badge/MCP-stdio-191921?style=flat-square)](#quickstart) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Nhà tài trợ](#sponsors) · [Folkbench MCP](#mcp) · [Bắt đầu nhanh](#quickstart)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · **Tiếng Việt**

</div>

# Folkbench · Đo lường thực tế & so sánh giá API relay AI

Khi dùng dịch vụ trung chuyển API bên thứ ba cho Claude, GPT hay Gemini, cùng một mô hình nhưng đổi nhà cung cấp hoặc đổi nhóm tính phí là tốc độ, độ ổn định cho tác vụ dài và chi phí thực tế đã khác nhau rất nhiều. [Folkbench](https://folkbench.com/vi/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-home) đo hằng ngày tỷ lệ sẵn sàng, độ trễ, giá cước và độ nhất quán của mô hình. Bạn có thể xem bảng xếp hạng trên web, tự kiểm tra endpoint đang dùng, hoặc gắn [Folkbench MCP](#mcp) vào trợ lý lập trình để so sánh và tính tiền ngay trong khung chat.

[Xếp hạng](https://folkbench.com/vi/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-rankings) · [So sánh nhà cung cấp](https://folkbench.com/vi/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-compare) · [Kiểm tra mô hình](https://folkbench.com/vi/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-arena) · [Kiểm tra nhanh](https://folkbench.com/vi/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-quick-test) · [Nghiên cứu](https://folkbench.com/vi/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-research)

<details>
<summary>Lối tắt theo nhu cầu: thư mục, bảng xếp hạng, kiểm tra nhanh & nghiên cứu</summary>

| Bạn cần kiểm tra gì | Vào thẳng đây |
| :--- | :--- |
| Bên nào có đúng mô hình tôi cần? | [Thư mục](https://folkbench.com/vi/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-stations) · [So sánh trạm](https://folkbench.com/vi/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-compare) |
| Chạy tác vụ dài có ổn không? Token đầu ra nhanh cỡ nào? | [Độ ổn định](https://folkbench.com/vi/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-stability) · [Độ trễ](https://folkbench.com/vi/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-latency) |
| Một phiên code thực tế tốn khoảng bao nhiêu? | [Chi phí phiên](https://folkbench.com/vi/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-cost) |
| Folkbench kiểm tra việc giảm chất lượng hay đổi mô hình thế nào? | [Kiểm tra mô hình](https://folkbench.com/vi/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-arena) · [Phương pháp](https://folkbench.com/vi/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-methods) |
| Đọc các bài phân tích và thực nghiệm ở đâu? | [Blog](https://folkbench.com/vi/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-blog) · [Nghiên cứu](https://folkbench.com/vi/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-research) · [Trang nghiên cứu](https://research.folkbench.com/) |

Muốn thử tuyến bạn đang dùng? Mở [kiểm tra nhanh](https://folkbench.com/vi/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-quick-test) trên web: không cần đăng nhập được 2 lượt/ngày, còn [đăng ký và đăng nhập](https://folkbench.com/register?lang=vi&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-register) được 5 lượt/ngày kèm đọc danh sách mô hình từ endpoint của bạn (hạn mức tách biệt với MCP).

</details>

<a id="sponsors"></a>

## Nhà tài trợ

Các nhà cung cấp sau đồng hành cùng hoạt động đo lường hằng ngày và vận hành của Folkbench. Nội dung giới thiệu và ưu đãi do từng nhà tài trợ cung cấp (hãy xem điều khoản mới nhất trên trang của họ; liên kết có thể có hoa hồng). Khu vực tài trợ tách biệt hoàn toàn với bảng xếp hạng đo lường.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_vi"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/modelflare-dark.png"><img src="docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_vi"><b>Modelflare</b></a> là cổng AI do Havenbyte LLC (đăng ký tại Hoa Kỳ) vận hành, gom hơn 80 mô hình — gồm GPT, Claude, Gemini, Grok cùng tạo ảnh và video — trên một nền tảng duy nhất, sẵn sàng hợp tác doanh nghiệp trên toàn cầu.</p>
<p><b>Bảo đảm tỷ lệ trúng cache:</b> một số nhóm OpenAI (Price Priority, Stable, Premium) cam kết tỷ lệ trúng cache mỗi ngày lần lượt 65%, 75% và 85%. Nếu lưu lượng hợp lệ thấp hơn mục tiêu, phần chênh lệch được tự động cộng lại vào bảng sử dụng sau khi tất toán.</p>
<p><b>Gói giá ưu đãi:</b> nạp một lần US$20 mở nhóm ưu đãi GPT (hệ số 0,015×) và US$50 mở nhóm ưu đãi Claude (0,1×). Đăng ký qua <a href="https://folkbench.com/go/modelflare?source=readme_vi">liên kết riêng này</a> để nhận US$0,25 tín dụng dùng thử.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_vi"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/sponsors/fluxlane-dark.png"><img src="docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_vi"><b>FluxLane</b></a><br>Cổng API dành cho lập trình viên và nhóm dùng GPT, Claude, Gemini, DeepSeek, GLM với định tuyến theo chính sách, chuyển dự phòng đa tuyến và báo cáo kiểm tra mô hình. Doanh nghiệp và trường đại học tại Trung Quốc có thể yêu cầu hợp đồng, hóa đơn và chuyển khoản. Hệ số từ 0,1×, tặng US$2 tín dụng dùng thử cho người dùng mới.</td>
</tr>
</table>

Quan tâm vị trí tài trợ trên README? Xem gói nâng cao tại [Đăng ký dịch vụ](https://folkbench.com/vi/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-sponsors) (hiển thị sau khi duyệt).

<a id="mcp"></a>

## Folkbench MCP

Kết nối Folkbench với **Claude Code, Codex, Cursor hoặc VS Code** để tra cứu số đo hằng ngày, so sánh nhiều nhà cung cấp, ước tính chi phí theo lượng token thực tế của bạn hoặc tìm bài nghiên cứu ngay trong chat — mọi số liệu đều kèm ngày lưu trữ và đường dẫn nguồn.

Đây là máy chủ MCP mã nguồn mở gọn nhẹ, chạy cục bộ qua stdio, không cần cài thư viện ngoài và **hoàn toàn chỉ đọc**: chỉ truy vấn dữ liệu công khai của Folkbench, không chuyển tiếp yêu cầu suy luận, không đổi tuyến và không chạy bài kiểm tra mới. Bạn chỉ cần một khóa Folkbench MCP; các API key mô hình vẫn nằm nguyên ở máy cục bộ.

<a id="comparison"></a>

> Dùng Folkbench so sánh GPT-6.3 Astra của Modelflare và FluxLane giúp tôi. Tôi định chạy 100 lượt review code, mỗi lượt tầm 100k token đầu vào và 20k đầu ra — bên nào ổn định hơn và tổng tiền chênh bao nhiêu?

**Ví dụ câu trả lời**: theo [số đo ngày 21 tháng 12 năm 2026](https://folkbench.com/data/v1/daily/2026-12-21.json), **Modelflare cao hơn 14,10 điểm phần trăm về độ ổn định**, còn FluxLane có tỷ lệ sẵn sàng cao hơn. Tính theo giá ngày đó, 100 lượt review rẻ hơn khoảng **0,06 CNY** trên Modelflare.

| Nhà cung cấp và nhóm | Mẫu | Sẵn sàng | Ổn định | Ước tính (100 lượt) |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/vi/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-example-modelflare) · `openai-first-topup` | 157 | 98,09% | 95,45% | 15,94 CNY |
| [FluxLane](https://folkbench.com/vi/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81,35% | 16,00 CNY |

<details>
<summary>Xem chi tiết phép tính, hạng gốc và kết quả thăm dò</summary>

Cả hai nhóm [GPT-6.3 Astra](https://folkbench.com/vi/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-example-model) dùng chung cửa sổ 24 giờ: từ 13:00 ngày 20/12 đến 13:00 ngày 21/12 (UTC). Đơn giá tính bằng CNY / triệu token:

| Hạng | Nhà cung cấp | Đầu vào | Đầu ra | Khớp / có thể so sánh |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689 / 690 |
| 6 | FluxLane | 0,80 | 4,00 | Chưa có dữ liệu |

100 lượt tương đương 10 triệu token đầu vào và 2 triệu đầu ra, tính trực tiếp theo đơn giá chưa làm tròn (chưa gồm giảm giá cache, thử lại và phụ phí):

- Modelflare: `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane: `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

Lượt thăm dò trực tiếp của Modelflare chạy lúc 00:15 UTC ngày 21/12; bản lưu này chưa có lượt thăm dò trực tiếp tương ứng cho nhóm FluxLane nêu trên.

- Bản ghi: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Tham số `compare_relays` (sau 30 ngày kiểm tra qua liên kết JSON trên; ngày gần đây xem bằng `list_snapshots`):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

<a id="quickstart"></a>

### Bắt đầu nhanh

**[Tải mã nguồn](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Tạo khóa](https://folkbench.com/vi/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-keys#keys)**　|　Mẫu theo ứng dụng: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

1. **Tạo khóa MCP:** [đăng ký Folkbench](https://folkbench.com/register?lang=vi&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-register), xác minh email rồi vào **Bảng điều khiển cá nhân → Khóa truy cập** để tạo khóa mới (khóa đầy đủ chỉ hiện một lần nên hãy lưu ngay).
2. **Tải về & đặt biến môi trường:** cần Node.js 22.18+ (hoặc 24 LTS). Chỉ cần tải và giải nén kho mã — **không cần `npm install` hay build**. Đặt khóa vào biến môi trường `FOLKBENCH_MCP_KEY` mà ứng dụng khách đọc được khi khởi chạy.
3. **Thêm vào cấu hình ứng dụng:** xem [hướng dẫn cấu hình ứng dụng khách](docs/clients.md#setup) và đổi đường dẫn mẫu thành đường dẫn tuyệt đối trên máy bạn. Với [Codex](https://developers.openai.com/codex/mcp/), thêm đoạn này vào `~/.codex/config.toml`:

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

4. **Khởi động lại và thử hỏi:** mở đoạn chat mới và hỏi thử:
   > "Xem báo cáo ngày mới nhất trên Folkbench: có những mô hình Claude nào đã có số đo thực tế, mỗi mô hình mấy nhà cung cấp, kèm ngày lưu trữ và nguồn?"

### Một vài câu hỏi dùng ngay

| Mục tiêu | Dán cho trợ lý |
| :--- | :--- |
| Xem báo cáo ngày | Xem báo cáo mới nhất của Folkbench có những mô hình Claude nào đã đo thực tế. Tôi chọn một cái rồi bạn so sánh cỡ mẫu, tỷ lệ sẵn sàng và độ ổn định từng nhóm kèm link nguồn. |
| Ước tính chi phí | Lấy giá đầu vào/đầu ra của GPT-6.3 Astra trên Folkbench cho mức 100k token đầu vào + 20k đầu ra mỗi lượt, gom theo loại tiền (bỏ qua nhóm chưa có giá). |
| So sánh độ trễ Gemini | Tìm các mô hình Gemini có số đo trên Folkbench rồi so sánh thời gian tới token đầu tiên, cỡ mẫu và khung đo trên bảng hiện tại. |
| Kiểm tra thăm dò trực tiếp | Tra kết quả thăm dò trực tiếp trên Folkbench cho một nhà cung cấp, mô hình và nhóm cụ thể — cho xem số lần khớp, số mẫu, thời điểm đo, không có thì báo rõ. |
| Tìm bài nghiên cứu | Tìm các nghiên cứu của Folkbench về cường độ suy luận, gửi tôi ngày đăng, ý chính và link bài gốc. |

<a id="tools"></a>

<details>
<summary>8 công cụ chỉ đọc tích hợp sẵn</summary>

| Công cụ | Chức năng |
| :--- | :--- |
| `get_daily_digest` | Đọc báo cáo ngày mới nhất hoặc theo ngày: độ phủ mô hình, trạm mới và bài viết (truyền `model_id` trả tối đa 5 trạm đã đo). |
| `get_station` | Tra nhà cung cấp theo tên/slug: mô hình hỗ trợ, nhóm, mức an toàn dữ liệu và chính sách hoàn tiền. |
| `get_model_rankings` | Lấy các nhóm đã đo của một mô hình gồm cỡ mẫu, tỷ lệ sẵn sàng, độ ổn định, độ trễ và chi phí phiên ước tính. |
| `compare_relays` | So sánh 2–5 nhà cung cấp cho cùng một mô hình mà vẫn giữ nguyên thứ hạng gốc. |
| `get_integrity` | Xem kết quả thăm dò trực tiếp theo ngày cho đúng trạm, mô hình, giao thức và nhóm. |
| `get_prices` | Đối chiếu giá tham chiếu chính thức với báo giá nhóm kèm đơn vị, loại tiền và ngày ghi nhận. |
| `list_snapshots` | Liệt kê ngày lưu trữ và phiên bản đã công bố trong 30 ngày gần nhất (giờ Bắc Kinh). |
| `search_content` | Tìm bài blog và nghiên cứu theo từ khóa và ngôn ngữ, trả tóm tắt và link nguồn. |

</details>

<a id="skills"></a>

### 3 Agent Skills tùy chọn

Muốn có sẵn quy trình lặp lại cho việc đối chiếu báo cáo ngày, tính chênh lệch chi phí hoặc trích dẫn nghiên cứu, chỉ cần chép thư mục tương ứng (gồm `SKILL.md`) vào thư mục skills của ứng dụng khách:

[Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

- [**folkbench-daily**](skills/folkbench-daily/SKILL.md) — Đối chiếu hai bản báo cáo ngày gần nhất để phát hiện nhóm biến động tỷ lệ sẵn sàng
- [**folkbench-compare**](skills/folkbench-compare/SKILL.md) — Tính chênh lệch chi phí theo lưu lượng ngày của bạn (vd. 1 triệu đầu vào / 200k đầu ra)
- [**folkbench-research**](skills/folkbench-research/SKILL.md) — Tìm và trích dẫn các nghiên cứu của Folkbench như chủ đề cường độ suy luận

<details>
<summary>Câu hỏi thường gặp & hạn mức</summary>

**Cứ chọn trạm đứng hạng #1 có chắc hợp nhất không?**
Hãy kiểm tra đúng mô hình và nhóm giá trước. Với tác vụ agent chạy dài, ưu tiên độ ổn định và cỡ mẫu; với chat tương tác, xem kỹ thời gian tới token đầu tiên. Dùng `compare_relays` để đặt 2–5 nhà cung cấp cạnh nhau cùng ngày và `get_prices` để đối chiếu giá.

**Máy chủ có khẳng định được nhà cung cấp đổi mô hình không?**
Nó trả về dữ liệu thăm dò trực tiếp đã công bố cho một trạm, mô hình, nhóm và giao thức cụ thể — một câu trả lời đơn lẻ hay tỷ lệ khớp chưa đủ để kết luận đổi mô hình. Để kiểm tra endpoint của riêng bạn, hãy dùng kiểm tra nhanh trên web và đừng dán API key vào khung chat.

**Có giống báo cáo đăng trong nhóm Telegram không?**
Nhóm Telegram luân phiên đăng một mô hình lúc 10:00 và 18:00 (giờ Bắc Kinh), còn MCP đọc [bản lưu hằng ngày](https://folkbench.com/data/v1/daily.json) theo yêu cầu cho bất kỳ mô hình nào bạn hỏi. Việc công bố chạy lúc 20:30 và giữ nguyên bản cũ nếu không đổi hoặc lỗi (xem [các ngày đã công bố](https://folkbench.com/data/v1/history.json)). MCP không đọc và không gửi tin nhắn nhóm.

**Cách đọc và trích dẫn phép so sánh**
Hãy ghi rõ Folkbench, ngày lưu trữ, phiên bản và URL nguồn. Bảng so sánh đã đo chỉ gồm các tuyến đã công bố có tỷ lệ sẵn sàng đo được và tối thiểu 3 mẫu; nhóm chỉ có báo giá sẽ hiện riêng khi tra giá. Thứ tự công bố có thể gồm vị trí thương mại hoặc biên tập — luôn đối chiếu mô hình, nhóm, cửa sổ đo và đơn vị; dữ liệu thiếu sẽ để trống.

**Chi phí & giới hạn gọi**
Phiên bản đầu miễn phí và tính hạn mức riêng với kiểm tra nhanh trên web:
- Tối đa **3 khóa hoạt động** mỗi tài khoản đã xác minh, dùng chung **30 lệnh/phút, 500 lệnh/ngày và 3 lệnh đồng thời** (đặt lại lúc nửa đêm giờ Bắc Kinh).
- Bắt tay kết nối và liệt kê công cụ không tốn hạn mức; lệnh gọi công cụ đã tiếp nhận vẫn tính kể cả khi thực thi lỗi.
- Bảng điều khiển lưu siêu dữ liệu cuộc gọi trong 30 ngày, không lưu đối số hay nội dung trả về.

</details>

### Cộng đồng & giấy phép

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Blog Folkbench](https://folkbench.com/vi/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-blog)

Gặp lỗi? Mở issue kèm phiên bản ứng dụng khách, mô hình, ngày lưu trữ và các bước tái hiện (nhớ xóa khóa và dữ liệu cá nhân trước).

Mã nguồn và kỹ năng dùng giấy phép [Apache-2.0](LICENSE); dữ liệu công khai theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Tên, logo, hình ảnh thương hiệu Folkbench và tài liệu bên thứ ba được bảo lưu riêng.

<p align="center"><b><a href="https://folkbench.com/vi/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=vi-footer">folkbench.com ↗</a></b></p>
