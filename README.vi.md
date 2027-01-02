<div align="center">

<img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/cover.svg" width="100%" alt="Folkbench MCP · Báo cáo hằng ngày, so sánh trạm và kỹ năng tác nhân">

[![Folkbench](https://img.shields.io/badge/folkbench.com-533afd?style=flat-square)](https://folkbench.com/vi/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-badge) [![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP%20%2B%20stdio-191921?style=flat-square)](#remote) [![Tools](https://img.shields.io/badge/MCP%20Tools-4%20public%20%7C%2010%20with%20key-21634e?style=flat-square)](#tools) [![Skills](https://img.shields.io/badge/Agent%20Skills-3-c8522b?style=flat-square)](#skills) [![Node](https://img.shields.io/badge/Node.js-22.18%2B-43524b?style=flat-square)](#quickstart) [![License](https://img.shields.io/badge/License-Apache--2.0-56566a?style=flat-square)](LICENSE)

**[Nhà tài trợ](#sponsors) · [Dùng thử không cần đăng nhập](#remote) · [Cách hoạt động](#mcp) · [Ví dụ thực tế](#comparison) · [Bắt đầu nhanh](#quickstart) · [10 Công cụ MCP](#tools) · [Agent Skills](#skills)**

[简体中文](README.md) · [English](README.en.md) · [繁體中文](README.zh-Hant.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Bahasa Indonesia](README.id.md) · **Tiếng Việt**

</div>

# Folkbench MCP

**Trang bị cho tác nhân lập trình AI dữ liệu đo lường trực tiếp, giá cước và kiểm tra độ nhất quán của các trạm trung chuyển API.**

**[Dùng thử không cần đăng nhập](#remote)** · `https://folkbench.com/mcp` · [Ứng dụng cục bộ dùng khóa cá nhân](#quickstart)

<a id="sponsors"></a>

## Nhà tài trợ

Các nhà cung cấp dưới đây góp phần duy trì hoạt động đo lường hằng ngày của Folkbench. Mô tả và ưu đãi do từng nhà tài trợ cung cấp (vui lòng xem điều kiện hiện hành trên trang của họ; liên kết có thể mang lại hoa hồng). Vị trí tài trợ tách biệt hoàn toàn khỏi bảng xếp hạng đã đo và dữ liệu MCP.

<table>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelflare?source=readme_vi"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/modelflare-light.png" width="140" alt="Modelflare"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelflare?source=readme_vi"><b>Modelflare</b></a> là cổng AI do Havenbyte LLC (công ty đăng ký tại Hoa Kỳ) vận hành, cung cấp hơn 200 mô hình — gồm GPT, Claude, Gemini, Grok cùng tạo ảnh và video — trên một nền tảng duy nhất; chào đón hợp tác thương mại và doanh nghiệp toàn cầu. Modelflare cũng có thể xuất hóa đơn.</p>
<p><b>Bảo đảm tỷ lệ trúng bộ nhớ đệm:</b> Một số nhóm OpenAI thuộc Price Priority, Stable và Premium bảo đảm tỷ lệ trúng bộ nhớ đệm mỗi ngày lần lượt là 65%, 75% hoặc 85%. Nếu lưu lượng đủ điều kiện thấp hơn mục tiêu, Modelflare tự động ghi có phần chênh lệch vào bảng sử dụng sau khi tất toán.</p>
<p><b>Giá đặc biệt:</b> Một lần nạp US$20 mở nhóm giá đặc biệt GPT (hệ số 0,015×), và một lần nạp US$50 mở nhóm giá đặc biệt Claude (hệ số 0,1×). Đăng ký qua <a href="https://folkbench.com/go/modelflare?source=readme_vi">liên kết riêng này</a> để nhận US$0,25 tín dụng dùng thử.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/fluxlane?source=readme_vi"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/fluxlane-light.png" width="140" alt="FluxLane"></picture></a></td>
<td><a href="https://folkbench.com/go/fluxlane?source=readme_vi"><b>FluxLane</b></a><br>Cổng API dành cho nhóm phát triển dùng GPT, Claude, Gemini, DeepSeek và GLM, hỗ trợ định tuyến theo chính sách, chuyển tuyến dự phòng đa đường và báo cáo kiểm tra mô hình. Doanh nghiệp và trường đại học tại Trung Quốc có thể yêu cầu hợp đồng, hóa đơn và chuyển khoản. Hệ số từ 0,1×, người dùng mới nhận CN¥2 tín dụng dùng thử.</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/cheapai?source=readme_vi"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@3092fb97d56d7997acd6dbea0e9ad03e98deade9/docs/images/sponsors/cheapai-light.png" width="140" alt="CheapAI"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/cheapai?source=readme_vi"><b>CheapAI</b></a> cung cấp dịch vụ trung chuyển API cho các mô hình ngôn ngữ lớn với chi phí thấp và cách sử dụng đơn giản. Bạn có thể nạp từ 20 CNY qua nhiều phương thức thanh toán phổ biến. Dịch vụ phù hợp với lập trình viên thường xuyên viết mã, chạy tập lệnh hàng loạt hoặc có ngân sách hạn chế.</p>
<p>Hệ thống tự động điều chỉnh <b>hệ số giá</b> theo thời gian thực dựa trên dung lượng còn trống của nhóm tài khoản. Hệ số áp dụng cho GPT có thể giảm xuống còn 0,06×. Mục tiêu là giảm chi phí mỗi lần gọi API và cố gắng duy trì độ sẵn sàng của dịch vụ.</p>
</td>
</tr>
<tr>
<td width="164" align="center"><a href="https://folkbench.com/go/modelpure?source=readme_vi"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-dark.png"><img src="https://cdn.jsdelivr.net/gh/realMatthewhsu/folkbench-mcp@15b07c2f647c4b3df89179130bce9f82c671f89a/docs/images/sponsors/modelpure-light.png" width="140" alt="Modelpure"></picture></a></td>
<td>
<p><a href="https://folkbench.com/go/modelpure?source=readme_vi"><b>Modelpure</b></a> cung cấp cho các nhà phát triển và doanh nghiệp trên toàn thế giới hơn 200 mô hình để lựa chọn, gồm 48 mô hình ngôn ngữ như GPT, Claude, Gemini và DeepSeek, 71 mô hình tạo ảnh như gpt-image, nano-banana, wan và seedream cùng 86 mô hình video như seedance, kling, wan và MiniMax. Danh mục đa dạng được cập nhật thường xuyên với các mô hình mới đang được ưa chuộng.</p>
<p><b>Hệ sinh thái tác nhân AI</b> · Có nhiều cách kết nối, bao gồm CLI để thiết lập tác nhân chỉ với một cú nhấp chuột. Bạn có thể nhanh chóng kết nối hơn 60 tác nhân phổ biến như WorkBuddy, Doubao Work, Qwen Work, Codex và Claude Code, đồng thời phân tích riêng mức sử dụng và chi phí của từng tác nhân. Dùng các mô hình tốt hơn ngay trong công cụ quen thuộc.</p>
<p><b>Bảo đảm bộ nhớ đệm</b> · Một số nhóm GPT bảo đảm tỷ lệ trúng bộ nhớ đệm hằng ngày lên tới 85% và tự động bù phần chênh lệch nếu không đạt mục tiêu.</p>
<p><b>Bảo đảm nạp tiền</b> · Bạn có thể yêu cầu hoàn tiền trong vòng 24 giờ mà không cần nêu lý do. Trong thời gian khuyến mãi, <a href="https://folkbench.com/go/modelpure?source=readme_vi">đăng ký nhận ngay 0,25 USD tín dụng</a>. Khi bạn bè đăng ký qua lời mời của bạn, cả hai đều có thể nhận thưởng 8% số tiền thực trả.</p>
<p><b>Ưu đãi mô hình</b> · Nạp một lần từ 20 USD để mở khóa nhóm Claude với hệ số 0,085× hoặc từ 50 USD để mở khóa nhóm GPT với hệ số 0,015×. Thưởng theo bậc nạp lên đến 15%, cộng thêm 3% khi nạp bằng tiền mã hóa, tổng mức thưởng tối đa là 18%.</p>
</td>
</tr>
</table>

Quan tâm đến tài trợ? Xem [Đăng ký dịch vụ](https://folkbench.com/vi/vendor-join?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-sponsors) để tìm hiểu gói nâng cao và vị trí tài trợ trên README (hiển thị sau khi duyệt).

<a id="remote"></a>

## Dùng thử không cần đăng nhập

Thêm máy chủ MCP từ xa vào ứng dụng, chọn **Streamable HTTP** rồi dán URL bên dưới. Bạn không cần cài Node.js hay nhập khóa.

```text
https://folkbench.com/mcp
```

> Tra cứu tỷ lệ khả dụng thực đo và giá của GPT-6.3 Astra trên Folkbench. Kèm theo liên kết nguồn.

- `get_model_overview` · `{"query":"GPT-6.3 Astra"}` · Một truy vấn trả về các nhóm đã đo trong bảng xếp hạng khả dụng hiện tại, số mẫu, giá từng nhóm và nguồn. Hãy ghi rõ phiên bản. Nếu tên chưa rõ, bạn chỉ nhận được danh sách ứng viên.
- `get_station` · Tìm thông tin nhà cung cấp theo tên hoặc mã định danh.
- `get_daily_digest` · Xem phạm vi và các mô hình nổi bật trong bản lưu công khai mới nhất.
- `search_content` · `{"kind":"brief","locale":"vi"}` · Xem các tin nhanh mới nhất. Đổi `kind` thành `blog` để xem bài viết hoặc `research` để xem nghiên cứu.

Bốn công cụ dùng chung hạn mức một truy vấn mỗi 60 phút cho mỗi địa chỉ IPv4 hoặc dải IPv6 `/64`, tối đa ba kết quả. Việc kết nối và lấy danh sách công cụ không tốn lượt. Truy vấn đã được tiếp nhận vẫn tính lượt dù thất bại. Khi hết lượt, hãy chờ theo thời gian trong `Retry-After`.

[Ứng dụng cục bộ dùng khóa cá nhân →](#quickstart)

<a id="mcp"></a>

## Ứng dụng cục bộ dùng khóa cá nhân

Folkbench MCP là **máy chủ Model Context Protocol (MCP)** chạy cục bộ, gọn nhẹ, không phụ thuộc thư viện ngoài (**10 công cụ chỉ đọc**) kèm **3 Agent Skills dùng ngay**, kết nối **Claude Code, Codex, Cursor và VS Code** trực tiếp với dữ liệu đo hằng ngày của [Folkbench](https://folkbench.com/vi/?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-home). Chỉ cần hỏi trong khung trò chuyện, tác nhân sẽ tự động so sánh 2–5 nhà cung cấp trong cùng khung thời gian, ước tính chi phí token thực tế, tra thăm dò trực tiếp và trích dẫn đúng phiên bản bản ghi cùng URL nguồn.

Để xem lịch sử, so sánh, lọc và đọc chi tiết phép thử, hãy dùng ứng dụng stdio cục bộ. Xác minh email để tạo khóa miễn phí với 500 lượt gọi mỗi ngày cho mỗi tài khoản.

```mermaid
flowchart LR
    A["Tác nhân lập trình AI<br/>Claude Code / Codex / Cursor / VS Code"]
    B["folkbench-mcp (cục bộ)<br/>stdio · JSON-RPC · 0 phụ thuộc"]
    C["Folkbench MCP API<br/>folkbench.com/api/mcp"]
    D["10 Công cụ chỉ đọc<br/>Báo cáo · Xếp hạng · So sánh · Giá · Thăm dò · Nghiên cứu"]

    A -- "stdio cục bộ (chỉ tên công cụ & đối số)" --> B
    B -- "HTTPS + FOLKBENCH_MCP_KEY" --> C
    C --> D
    D -- "kết quả có ngày lưu trữ, phiên bản & nguồn" --> A
```

- **Không phụ thuộc bên thứ ba:** Chạy thẳng `src/server.ts` trên Node.js 22.18+ / 24 LTS — không cần `npm install`, không cần bước biên dịch.
- **Tuyệt đối chỉ đọc:** Chỉ truy vấn bản lưu Folkbench đã công bố — **không chuyển tiếp suy luận, không đổi tuyến và không kích hoạt bài kiểm tra mới**.
- **Tách biệt khóa bảo mật:** Chỉ cần khóa MCP của Folkbench; khóa API nhà cung cấp mô hình của bạn nằm hoàn toàn ở máy cục bộ.

<a id="comparison"></a>

## Ví dụ thực tế: một câu hỏi, so sánh có đối chứng & tính chi phí

> Dùng Folkbench so sánh GPT-6.3 Astra trên Modelflare và FluxLane. Tôi cần 100 lượt rà soát mã, mỗi lượt 100.000 token đầu vào và 20.000 token đầu ra. Nhóm nào ổn định hơn, và tổng chi phí chênh bao nhiêu?

Tác nhân tự động lấy cùng khung đo và tính toán ngay:

**Ví dụ câu trả lời** · Trong [số đo ngày 21 tháng 12 năm 2026](https://folkbench.com/data/v1/daily/2026-12-21.json), **Modelflare cao hơn 14,10 điểm phần trăm về độ ổn định**, còn FluxLane có tỷ lệ sẵn sàng cao hơn. Theo đơn giá ngày hôm đó, 100 lượt rà soát rẻ hơn khoảng **0,06 CNY** trên Modelflare.

| Nhà cung cấp và nhóm | Mẫu | Tỷ lệ sẵn sàng | Độ ổn định | Chi phí 100 lượt |
| :--- | ---: | ---: | ---: | ---: |
| [Modelflare](https://folkbench.com/vi/services/modelflare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-example-modelflare) · `openai-first-topup` | 157 | 98,09% | 95,45% | 15,94 CNY |
| [FluxLane](https://folkbench.com/vi/services/fluxlane?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-example-fluxlane) · `GPT-PLUS｜优选线路` | 46 | 100% | 81,35% | 16,00 CNY |

<details>
<summary>Xem đối số công cụ, chi tiết phép tính, hạng đã công bố và kết quả thăm dò</summary>

Hai nhóm [GPT-6.3 Astra](https://folkbench.com/vi/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-example-model) dùng chung cửa sổ 24 giờ từ 13:00 ngày 20 tháng 12 đến 13:00 ngày 21 tháng 12 UTC. Giá tính bằng CNY mỗi triệu token:

| Hạng | Nhà cung cấp | Đầu vào | Đầu ra | Lần khớp / câu trả lời so được |
| ---: | :--- | ---: | ---: | ---: |
| 1 | Modelflare | 0,7968 | 3,984 | 689/690 |
| 6 | FluxLane | 0,80 | 4,00 | Không có dữ liệu |

100 lượt dùng 10 triệu token đầu vào và 2 triệu token đầu ra, tính từ đơn giá chưa làm tròn (chưa tính chiết khấu bộ nhớ đệm, lần thử lại hay phí phụ):

- Modelflare: `10 × 0,7968 + 2 × 3,984 = 15,936 CNY`
- FluxLane: `10 × 0,80 + 2 × 4,00 = 16,00 CNY`

Thăm dò trực tiếp Modelflare chạy lúc 00:15 UTC ngày 21 tháng 12; bản lưu này chưa có thăm dò trực tiếp so được cho nhóm FluxLane đó.

- Bản ghi: `public-eede3a37868bac4e481bc6f4d221ace3d528703bccb1086b18c49891e38e3932`
- Đối số tái lập cho `compare_relays` (sau 30 ngày, đối chiếu bằng liên kết bản lưu ở trên; với ngày gần đây, gọi `list_snapshots`):

```json
{"model_id":"gpt-6-3-astra","date":"2026-12-21","station_slugs":["modelflare","fluxlane"]}
```

</details>

### Thêm các câu lệnh bạn có thể giao cho tác nhân

| Mục tiêu | Sao chép vào trợ lý của bạn | Công cụ được gọi |
| :--- | :--- | :--- |
| Xem độ phủ hằng ngày | Liệt kê các mô hình Claude có tuyến đã đo trong báo cáo Folkbench mới nhất. Để tôi chọn một mô hình, rồi so sánh cỡ mẫu, tỷ lệ sẵn sàng và độ ổn định của từng nhóm vào ngày đó. Gắn nguồn. | `get_daily_digest` → `get_model_rankings` |
| Ước tính chi phí token | So sánh giá GPT-6.3 Astra trên Folkbench cho 100.000 token đầu vào và 20.000 token đầu ra. Nhóm ước tính theo loại tiền và đánh dấu giá còn thiếu. | `get_prices` |
| So sánh độ trễ Gemini | Dùng Folkbench tìm các mô hình Gemini có số đo. Để tôi chọn một mô hình, rồi so sánh thời gian tới token đầu tiên, cỡ mẫu và cửa sổ quan sát trên bảng hiện tại. Đánh dấu dữ liệu còn thiếu. | `get_daily_digest` → `get_model_rankings` |
| Tra thăm dò trực tiếp | Hỏi tôi nhà cung cấp, mô hình và nhóm. Lấy các thăm dò trực tiếp khớp từ Folkbench. Cho xem số lần khớp, số câu trả lời so được, mốc thời gian và nguồn. Đánh dấu bằng chứng còn thiếu. | `get_integrity` |
| Tìm bài nghiên cứu | Tìm nghiên cứu Folkbench về cường độ suy luận. Với mỗi bài, cho ngày, tóm tắt và liên kết bản gốc. | `search_content` |

<a id="quickstart"></a>

## Thiết lập trong 60 giây

**[Tải tệp ZIP](https://github.com/realMatthewhsu/folkbench-mcp/archive/refs/heads/main.zip) · [Tạo khóa miễn phí](https://folkbench.com/vi/account?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-keys#keys)**　|　Ứng dụng khách: [Claude Code](docs/clients.md#claude-code) · [Codex](docs/clients.md#codex) · [Cursor](docs/clients.md#cursor) · [VS Code](docs/clients.md#vs-code)

### 1. Lấy mã nguồn & khóa MCP (không cần `npm install`)

Yêu cầu **Node.js 22.18+ hoặc 24 LTS**. Clone kho mã (hoặc tải và giải nén tệp ZIP):

```bash
git clone https://github.com/realMatthewhsu/folkbench-mcp.git
```

Tiếp theo, [đăng ký Folkbench](https://folkbench.com/register?lang=vi&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-register), xác minh email, tạo khóa tại **Bảng điều khiển cá nhân → Khóa truy cập** (chỉ hiện một lần) và đặt biến môi trường `FOLKBENCH_MCP_KEY` trong môi trường khởi chạy ứng dụng khách.

### 2. Kết nối ứng dụng khách

Thay đường dẫn mẫu bằng đường dẫn tuyệt đối đến `folkbench-mcp/src/server.ts` (xem [hướng dẫn cấu hình ứng dụng khách](docs/clients.md#setup) cho Cursor và VS Code):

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

**Codex** (`~/.codex/config.toml` · [Tài liệu MCP Codex](https://developers.openai.com/codex/mcp/))

```toml
[mcp_servers.folkbench]
command = "node"
args = ["/absolute/path/to/folkbench-mcp/src/server.ts"]
env_vars = ["FOLKBENCH_MCP_KEY"]
```

### 3. Khởi động lại & kiểm tra

Khởi động lại ứng dụng khách, mở cuộc trò chuyện mới và thử:

> “Theo báo cáo Folkbench mới nhất, liệt kê các mô hình Claude có số đo, số nhà cung cấp của từng mô hình, ngày lưu trữ và nguồn.”

<a id="tools"></a>

## 10 công cụ MCP chỉ đọc tích hợp sẵn

Sau khi kết nối, ứng dụng khách sẽ tự động phát hiện cả 10 công cụ và gọi theo yêu cầu:

| Nhóm | Công cụ | Giá trị mang lại cho tác nhân |
| :--- | :--- | :--- |
| **Báo cáo ngày & bản ghi** | `get_daily_digest` | Báo cáo mới nhất hoặc theo ngày: độ phủ mô hình, trạm mới và bài viết gần đây (tối đa 5 trạm đã đo khi kèm `model_id`). |
| | `list_snapshots` | Các ngày và phiên bản bản lưu đã công bố trong 30 ngày lịch theo giờ Bắc Kinh. |
| **Mô hình và nhà cung cấp** | `search_models` | Tra ID chính xác theo tên hoặc bí danh và phân biệt từng phiên bản. |
| | `find_relays` | Lọc nhóm đã đo theo độ khả dụng, thời gian đến token đầu tiên, độ bảo mật hoặc ngân sách. Ước tính chi phí theo số token đầu vào và đầu ra. |
| **Xếp hạng & so sánh** | `get_model_rankings` | Các nhóm đã đo của một mô hình gồm cỡ mẫu, tỷ lệ sẵn sàng, độ ổn định, độ trễ và chi phí phiên ước tính. |
| | `compare_relays` | So sánh trực tiếp 2–5 nhà cung cấp cho đúng một mô hình mà vẫn giữ nguyên hạng gốc. |
| **Trạm & giá cước** | `get_station` | Tra nhà cung cấp theo tên hoặc mã ngắn: mô hình hỗ trợ, nhóm, mức an toàn dữ liệu và điều kiện hoàn tiền. |
| | `get_prices` | Giá tham chiếu chính thức đặt cạnh báo giá nhóm, kèm đơn vị, loại tiền và ngày. |
| **Thăm dò & nghiên cứu** | `get_integrity` | Hồ sơ thăm dò trực tiếp có ngày cho đúng trạm, mô hình, giao thức và nhóm. |
| | `search_content` | Chọn `kind` để nhận tối đa 3 kết quả mỗi trang, gồm tiêu đề, tóm tắt, ngày và liên kết gốc. Dùng `locale` để chọn ngôn ngữ và `query` để tìm theo từ khóa. Khi bỏ qua `kind`, công cụ tìm cả bài blog và nghiên cứu. |

<a id="skills"></a>

## 3 Agent Skills dùng ngay

Ngoài các công cụ MCP, kho mã đi kèm 3 kỹ năng quy trình theo chuẩn Agent Skills — hướng dẫn tác nhân đối chiếu đúng ngày, tách biệt tiền tệ và trích dẫn nguồn rõ ràng.

**Cài bằng một lệnh:**

```bash
npx skills add realMatthewhsu/folkbench-mcp
```

Hoặc sao chép thư mục kỹ năng bạn cần (gồm `SKILL.md`) vào thư mục của ứng dụng khách: [Codex](https://developers.openai.com/codex/skills/) → `~/.agents/skills/` · [Claude Code](https://code.claude.com/docs/en/skills) → `~/.claude/skills/`

| Kỹ năng | Phù hợp khi | Ví dụ câu lệnh |
| :--- | :--- | :--- |
| [**folkbench-daily**](skills/folkbench-daily/SKILL.md) | Đối chiếu 2 báo cáo hằng ngày gần nhất để phát hiện biến động sẵn sàng | “So sánh độ phủ và tỷ lệ sẵn sàng của hai ngày công bố gần nhất.” |
| [**folkbench-compare**](skills/folkbench-compare/SKILL.md) | Cân nhắc chi phí và độ ổn định theo lưu lượng token mỗi ngày của bạn | “So sánh hai nhóm này với 1 triệu token đầu vào và 200 nghìn token đầu ra mỗi ngày.” |
| [**folkbench-research**](skills/folkbench-research/SKILL.md) | Tìm và trích dẫn bài blog, nghiên cứu hoặc tin nhanh | “Tóm tắt bằng tiếng Việt ba tin nhanh mới nhất của Folkbench, kèm ngày và liên kết gốc.” |

## Web Folkbench & Câu hỏi thường gặp

Muốn xem trực tiếp trên trình duyệt hoặc kiểm tra nhanh endpoint bạn đang sử dụng?

[Xếp hạng](https://folkbench.com/vi/rankings?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-rankings) · [So sánh nhà cung cấp](https://folkbench.com/vi/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-compare) · [Kiểm tra mô hình](https://folkbench.com/vi/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-arena) · [Kiểm tra nhanh](https://folkbench.com/vi/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-quick-test) · [Nghiên cứu](https://folkbench.com/vi/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-research)

<details>
<summary>Khám phá thư mục web, bảng xếp hạng và phương pháp của Folkbench</summary>

| Điều bạn muốn kiểm tra | Xem ở đâu |
| :--- | :--- |
| Ai cung cấp mô hình này? | [Thư mục](https://folkbench.com/vi/stations?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-stations) · [So sánh trạm](https://folkbench.com/vi/stations/compare?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-compare) |
| Tác vụ dài có giữ được không? Câu trả lời bắt đầu sau bao lâu? | [Độ ổn định](https://folkbench.com/vi/rankings/stability?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-stability) · [Độ trễ](https://folkbench.com/vi/rankings/latency?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-latency) |
| Một phiên lập trình có thể tốn bao nhiêu? | [Chi phí phiên](https://folkbench.com/vi/rankings/cost?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-cost) |
| Folkbench kiểm tra hành vi mô hình thế nào? | [Kiểm tra mô hình](https://folkbench.com/vi/arena?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-arena) · [Phương pháp](https://folkbench.com/vi/methodology?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-methods) |
| Xem lại thí nghiệm ở đâu? | [Blog](https://folkbench.com/vi/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-blog) · [Nghiên cứu](https://folkbench.com/vi/research?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-research) · [Trang nghiên cứu](https://research.folkbench.com/) |

Chạy [kiểm tra nhanh](https://folkbench.com/vi/evaluations/api-quality?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-quick-test) cho tuyến bạn đang dùng — khách có 2 lượt/ngày, còn [đăng ký tài khoản](https://folkbench.com/register?lang=vi&mode=register&utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-register) nâng lên 5 lượt/ngày và xem được danh sách mô hình từ endpoint của chính bạn (hạn mức riêng với MCP).

</details>

<details>
<summary>Câu hỏi thường gặp và hạn mức miễn phí</summary>

**Có nên chỉ chọn hạng 1 trên bảng xếp hạng không?**
Hãy kiểm tra đúng mô hình và nhóm giá trước. Với tác vụ tác nhân chạy dài, ưu tiên độ ổn định và cỡ mẫu; với trò chuyện tương tác, chú ý thời gian tới token đầu tiên. Dùng `compare_relays` để đặt 2–5 nhà cung cấp cùng ngày lên bàn cân và `get_prices` để đối chiếu giá mới nhất.

**Máy chủ MCP có chứng minh được trạm đổi mô hình không?**
Nó trả về hồ sơ thăm dò trực tiếp đã công bố cho một nhà cung cấp, mô hình, nhóm và giao thức cụ thể — riêng một câu trả lời hay tỷ lệ khớp chưa phải bằng chứng tuyệt đối. Để kiểm tra endpoint của bạn, hãy dùng kiểm tra nhanh trên web và không đưa khóa nhà cung cấp vào khung chat.

**Đây có phải báo cáo đăng trên Telegram không?**
Nhóm Telegram xoay vòng đăng các mô hình tiêu biểu lúc 10:00 và 18:00 giờ Bắc Kinh. MCP đọc [bản lưu hằng ngày](https://folkbench.com/data/v1/daily.json) theo yêu cầu cho bất kỳ mô hình nào bạn hỏi. Việc công bố diễn ra lúc 20:30 giờ Bắc Kinh (giữ bản ghi trước nếu dữ liệu không đổi hoặc lần chạy lỗi — xem [các ngày đã công bố](https://folkbench.com/data/v1/history.json)). MCP không đọc và không gửi tin nhắn nhóm.

**Cách trích dẫn hoặc đọc một phép so sánh?**
Ghi rõ Folkbench, ngày lưu trữ, phiên bản bản ghi và URL nguồn. Bảng đã đo chỉ gồm các tuyến đã công bố có tỷ lệ sẵn sàng đo được và ít nhất 3 mẫu; mục chỉ có trong danh mục hiện riêng ở tra cứu giá. Thứ tự công bố có thể gồm vị trí thương mại hoặc biên tập — luôn đối chiếu mô hình, nhóm, cửa sổ đo, tiền tệ và đơn vị (dữ liệu thiếu để trống).

**Chi phí và hạn mức gọi**
Phiên bản đầu hoàn toàn miễn phí và tách biệt với kiểm tra nhanh trên web:
- Tối đa **3 khóa đang hoạt động** mỗi tài khoản đã xác minh, dùng chung **30 lệnh/phút, 500 lệnh/ngày và 3 lệnh đồng thời** (đặt lại vào nửa đêm giờ Bắc Kinh).
- Bắt tay và khám phá công cụ miễn phí; lệnh đã tiếp nhận vẫn tính hạn mức dù thực thi thất bại.
- Bảng điều khiển lưu siêu dữ liệu lệnh trong 30 ngày và không bao giờ lưu đối số hay nội dung trả về.

</details>

### Cộng đồng và giấy phép

[Telegram](https://t.me/+C_E8eL1ZevM4MTY9) · [QQ 203286875](https://qm.qq.com/q/71NzSTrPVK) · [Blog Folkbench](https://folkbench.com/vi/blog?utm_source=github&utm_medium=readme&utm_campaign=folkbench-mcp&utm_content=vi-blog)

Phát hiện lỗi? Hãy mở issue kèm phiên bản ứng dụng khách, mô hình, ngày lưu trữ và các bước tái hiện (nhớ gỡ khóa và thông tin cá nhân trước).

Mã nguồn và kỹ năng dùng giấy phép [Apache-2.0](LICENSE); bản ghi công khai phát hành theo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Tên, logo, hình ảnh thương hiệu Folkbench và tài sản bên thứ ba vẫn được bảo lưu.

<p align="center"><b><a href="https://folkbench.com/vi/?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=folkbench-mcp&amp;utm_content=vi-footer">folkbench.com ↗</a></b></p>
