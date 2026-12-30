# Benchmark Chi Phí API Mô Hình AI Đa Phương Thức (279+ Mô Hình · Tiếng Việt)

<p><a href="README_CN.md">简体中文</a> | <a href="README.md">English</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <a href="README_ES.md">Español</a> | <a href="README_RU.md">Русский</a> | <a href="README_VI.md">Tiếng Việt</a></p>

Công cụ CLI mã nguồn mở tính toán chi phí 30 ngày thực tế cho Coding Agent (tính cả tỷ lệ trúng bộ nhớ đệm Prompt Cache), tạo ảnh 4K và video có âm thanh.

## 🌍 Cổng Tra Cứu Tiếng Việt & Endpoint `.md` Thuần Văn Bản Cho Agent

- **[Danh mục 279+ Mô hình AI (Tiếng Việt)](https://quickrouter.ai/vi/models)**
- **[Bảng Giá API Thời Gian Thực](https://quickrouter.ai/vi/pricing)** · [`.md`](https://quickrouter.ai/pricing.md)
- **[Thư viện 120 Prompt Đa Phương Thức](https://quickrouter.ai/vi/showcase)** · [`.md`](https://quickrouter.ai/showcase.md)
- **[Bảng Xếp Hạng Mô Hình AI](https://quickrouter.ai/vi/leaderboard)** · [`.md`](https://quickrouter.ai/leaderboard.md)
- **[So Sánh Chi Phí Mô Hình](https://quickrouter.ai/en/compare)** · [GPT-6.3 Astra vs Claude Opus 5.6](https://quickrouter.ai/en/compare/gpt-6-3-astra-vs-claude-opus-5-6) · [GPT-6.3 Astra vs Gemini 4 Neon](https://quickrouter.ai/en/compare/gpt-6-3-astra-vs-gemini-4-neon)

---

## 📊 Ước Tính Chi Phí 30 Ngày Cho Coding Agent (45.000 lượt/tháng · 40k đầu vào @ 85% cache · 1,2k đầu ra)

| Model | Endpoint | Input (`/ 1M`) | Output (`/ 1M`) | Cache Read (`/ 1M`) | 30-Day Spend | Guide & `.md` |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| **Claude Opus 5.6** | `/v1/messages` | `$1.41176` | `$7.0588` | `$0.070588` | **`$870.35`** | [Guide](https://quickrouter.ai/vi/models/claude-opus-5-6) · [`.md`](https://quickrouter.ai/vi/models/claude-opus-5-6.md) |
| **GPT-6.3 Astra** | `/v1/responses` | `$0.58832` | `$2.9416` | `$0.029416` | **`$362.70`** | [Guide](https://quickrouter.ai/vi/models/gpt-6-3-astra) · [`.md`](https://quickrouter.ai/vi/models/gpt-6-3-astra.md) |
| **Gemini 4 Neon** | `/v1/chat/completions` | `$0.86166` | `$4.3083` | `$0.043083` | **`$531.21`** | [Guide](https://quickrouter.ai/vi/models/gemini-4-neon) · [`.md`](https://quickrouter.ai/vi/models/gemini-4-neon.md) |
| **Claude Sonnet 5.5** | `/v1/messages` | `$0.35296` | `$1.7648` | `$0.035296` | **`$244.60`** | [Guide](https://quickrouter.ai/vi/models/claude-sonnet-5-5) · [`.md`](https://quickrouter.ai/vi/models/claude-sonnet-5-5.md) |
| **DeepSeek V4 Pro** | `/v1/chat/completions` | `$0.79200` | `$2.3760` | `$0.079200` | **`$463.37`** | [Guide](https://quickrouter.ai/vi/models/deepseek-v4-pro) · [`.md`](https://quickrouter.ai/vi/models/deepseek-v4-pro.md) |
| **DeepSeek V4.1 Flash** | `/v1/chat/completions` | `$0.11000` | `$0.3800` | `$0.011000` | **`$67.07`** | [Guide](https://quickrouter.ai/vi/models/deepseek-v4-1-flash) · [`.md`](https://quickrouter.ai/vi/models/deepseek-v4-1-flash.md) |

---

## 🎬 Mô Hình Tạo Ảnh 4K & Video Có Tiếng Nổi Bật

- **GPT Image 2** (`4K Image Generation & Editing`): [https://quickrouter.ai/vi/models/gpt-image-2](https://quickrouter.ai/vi/models/gpt-image-2) · [`.md`](https://quickrouter.ai/vi/models/gpt-image-2.md)
- **Doubao Seedream 5.5** (`4K Commercial Poster Generation`): [https://quickrouter.ai/vi/models/doubao-seedream-5-5](https://quickrouter.ai/vi/models/doubao-seedream-5-5) · [`.md`](https://quickrouter.ai/vi/models/doubao-seedream-5-5.md)
- **Doubao Seedance 2.6** (`4K Native-Audio Video`): [https://quickrouter.ai/vi/models/doubao-seedance-2-6-261215](https://quickrouter.ai/vi/models/doubao-seedance-2-6-261215) · [`.md`](https://quickrouter.ai/vi/models/doubao-seedance-2-6-261215.md)
- **Kling Video v4.5 Preview** (`Cinematic Image-to-Video`): [https://quickrouter.ai/vi/models/kling-video-v4-5-preview](https://quickrouter.ai/vi/models/kling-video-v4-5-preview) · [`.md`](https://quickrouter.ai/vi/models/kling-video-v4-5-preview.md)

---

## 💻 Chạy Công Cụ CLI Tính Chi Phí Cục Bộ

```bash
node bin/benchmark-cost.mjs --calls 1500 --input 40000 --output 1200 --cache 0.85
```

MIT License © [QuickRouter.AI](https://quickrouter.ai/vi)
