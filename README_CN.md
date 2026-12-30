# 多语种大模型与多模态 API 30 天真实成本基准库（279+ 模型 · 7 国语言）

<p><a href="README_CN.md">简体中文</a> | <a href="README.md">English</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <a href="README_ES.md">Español</a> | <a href="README_RU.md">Русский</a> | <a href="README_VI.md">Tiếng Việt</a></p>

面向多轮编码智能体（计入 Prompt Cache 缓存命中率）、4K 商业图像与原生有声视频的开源 30 天账单测算 CLI 与 7 语模型直连目录。

## 🌍 中文交互入口与零 HTML 噪点 `.md` 智能体端点

- **[279+ 大模型接入与单价目录](https://quickrouter.ai/models)**
- **[全球大模型实时价格广场](https://quickrouter.ai/pricing)** · [`.md`](https://quickrouter.ai/pricing.md)
- **[120 套多模态提示词案例库](https://quickrouter.ai/showcase)** · [`.md`](https://quickrouter.ai/showcase.md)
- **[大模型排行榜](https://quickrouter.ai/leaderboard)** · [`.md`](https://quickrouter.ai/leaderboard.md)
- **[大模型月账单比价器](https://quickrouter.ai/compare)** · [GPT-6.3 Astra vs Claude Opus 5.6](https://quickrouter.ai/en/compare/gpt-6-3-astra-vs-claude-opus-5-6) · [GPT-6.3 Astra vs Gemini 4 Neon](https://quickrouter.ai/en/compare/gpt-6-3-astra-vs-gemini-4-neon)

---

## 📊 多轮编码 Agent 30 天费用基准（月调用 45,000 轮 · 输入 40k @ 85% 缓存命中 · 输出 1.2k）

| Model | Endpoint | Input (`/ 1M`) | Output (`/ 1M`) | Cache Read (`/ 1M`) | 30-Day Spend | Guide & `.md` |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| **Claude Opus 5.6** | `/v1/messages` | `$1.41176` | `$7.0588` | `$0.070588` | **`$870.35`** | [Guide](https://quickrouter.ai/models/claude-opus-5-6) · [`.md`](https://quickrouter.ai/models/claude-opus-5-6.md) |
| **GPT-6.3 Astra** | `/v1/responses` | `$0.58832` | `$2.9416` | `$0.029416` | **`$362.70`** | [Guide](https://quickrouter.ai/models/gpt-6-3-astra) · [`.md`](https://quickrouter.ai/models/gpt-6-3-astra.md) |
| **Gemini 4 Neon** | `/v1/chat/completions` | `$0.86166` | `$4.3083` | `$0.043083` | **`$531.21`** | [Guide](https://quickrouter.ai/models/gemini-4-neon) · [`.md`](https://quickrouter.ai/models/gemini-4-neon.md) |
| **Claude Sonnet 5.5** | `/v1/messages` | `$0.35296` | `$1.7648` | `$0.035296` | **`$244.60`** | [Guide](https://quickrouter.ai/models/claude-sonnet-5-5) · [`.md`](https://quickrouter.ai/models/claude-sonnet-5-5.md) |
| **DeepSeek V4 Pro** | `/v1/chat/completions` | `$0.79200` | `$2.3760` | `$0.079200` | **`$463.37`** | [Guide](https://quickrouter.ai/models/deepseek-v4-pro) · [`.md`](https://quickrouter.ai/models/deepseek-v4-pro.md) |
| **DeepSeek V4.1 Flash** | `/v1/chat/completions` | `$0.11000` | `$0.3800` | `$0.011000` | **`$67.07`** | [Guide](https://quickrouter.ai/models/deepseek-v4-1-flash) · [`.md`](https://quickrouter.ai/models/deepseek-v4-1-flash.md) |

---

## 🎬 4K 图像与有声视频主力模型接入指南

- **GPT Image 2** (`4K Image Generation & Editing`): [https://quickrouter.ai/models/gpt-image-2](https://quickrouter.ai/models/gpt-image-2) · [`.md`](https://quickrouter.ai/models/gpt-image-2.md)
- **Doubao Seedream 5.5** (`4K Commercial Poster Generation`): [https://quickrouter.ai/models/doubao-seedream-5-5](https://quickrouter.ai/models/doubao-seedream-5-5) · [`.md`](https://quickrouter.ai/models/doubao-seedream-5-5.md)
- **Doubao Seedance 2.6** (`4K Native-Audio Video`): [https://quickrouter.ai/models/doubao-seedance-2-6-261215](https://quickrouter.ai/models/doubao-seedance-2-6-261215) · [`.md`](https://quickrouter.ai/models/doubao-seedance-2-6-261215.md)
- **Kling Video v4.5 Preview** (`Cinematic Image-to-Video`): [https://quickrouter.ai/models/kling-video-v4-5-preview](https://quickrouter.ai/models/kling-video-v4-5-preview) · [`.md`](https://quickrouter.ai/models/kling-video-v4-5-preview.md)

---

## 💻 本地运行零依赖 CLI 成本测算器

```bash
node bin/benchmark-cost.mjs --calls 1500 --input 40000 --output 1200 --cache 0.85
```

MIT License © [QuickRouter.AI](https://quickrouter.ai)
