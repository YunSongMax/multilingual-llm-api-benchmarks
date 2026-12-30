# Multilingual LLM & Multimodal API Cost Benchmarks (279+ Models · 7 Languages)

<p><a href="README_CN.md">简体中文</a> | <a href="README.md">English</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <a href="README_ES.md">Español</a> | <a href="README_RU.md">Русский</a> | <a href="README_VI.md">Tiếng Việt</a></p>

Open-source 30-day multi-turn coding agent & prompt-cache cost simulator (`CLI` + `SKILL.md`) paired with native 7-language API model directories and zero-HTML `.md` specifications.

## 🌍 Live Interactive Hubs & Zero-HTML Agent Endpoints

- **[279+ AI Model Directory](https://quickrouter.ai/en/models)**
- **[Lowest-Tier Live API Pricing](https://quickrouter.ai/en/pricing)** · [`.md`](https://quickrouter.ai/pricing.md)
- **[120 Multimodal Prompt Showcase](https://quickrouter.ai/en/showcase)** · [`.md`](https://quickrouter.ai/showcase.md)
- **[AI Model Leaderboard](https://quickrouter.ai/en/leaderboard)** · [`.md`](https://quickrouter.ai/leaderboard.md)
- **[Head-to-Head Cost Comparisons](https://quickrouter.ai/en/compare)** · [GPT-6.3 Astra vs Claude Opus 5.6](https://quickrouter.ai/en/compare/gpt-6-3-astra-vs-claude-opus-5-6) · [GPT-6.3 Astra vs Gemini 4 Neon](https://quickrouter.ai/en/compare/gpt-6-3-astra-vs-gemini-4-neon)

---

## 📊 30-Day Coding Agent Spend (45,000 Turns/Mo · 40k Input @ 85% Cache Hit · 1.2k Output)

| Model | Endpoint | Input (`/ 1M`) | Output (`/ 1M`) | Cache Read (`/ 1M`) | 30-Day Spend | Guide & `.md` |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| **Claude Opus 5.6** | `/v1/messages` | `$1.41176` | `$7.0588` | `$0.070588` | **`$870.35`** | [Guide](https://quickrouter.ai/en/models/claude-opus-5-6) · [`.md`](https://quickrouter.ai/en/models/claude-opus-5-6.md) |
| **GPT-6.3 Astra** | `/v1/responses` | `$0.58832` | `$2.9416` | `$0.029416` | **`$362.70`** | [Guide](https://quickrouter.ai/en/models/gpt-6-3-astra) · [`.md`](https://quickrouter.ai/en/models/gpt-6-3-astra.md) |
| **Gemini 4 Neon** | `/v1/chat/completions` | `$0.86166` | `$4.3083` | `$0.043083` | **`$531.21`** | [Guide](https://quickrouter.ai/en/models/gemini-4-neon) · [`.md`](https://quickrouter.ai/en/models/gemini-4-neon.md) |
| **Claude Sonnet 5.5** | `/v1/messages` | `$0.35296` | `$1.7648` | `$0.035296` | **`$244.60`** | [Guide](https://quickrouter.ai/en/models/claude-sonnet-5-5) · [`.md`](https://quickrouter.ai/en/models/claude-sonnet-5-5.md) |
| **DeepSeek V4 Pro** | `/v1/chat/completions` | `$0.79200` | `$2.3760` | `$0.079200` | **`$463.37`** | [Guide](https://quickrouter.ai/en/models/deepseek-v4-pro) · [`.md`](https://quickrouter.ai/en/models/deepseek-v4-pro.md) |
| **DeepSeek V4.1 Flash** | `/v1/chat/completions` | `$0.11000` | `$0.3800` | `$0.011000` | **`$67.07`** | [Guide](https://quickrouter.ai/en/models/deepseek-v4-1-flash) · [`.md`](https://quickrouter.ai/en/models/deepseek-v4-1-flash.md) |

---

## 🎬 4K Image & Native-Audio Video Reference Benchmarks

- **GPT Image 2** (`4K Image Generation & Editing`): [https://quickrouter.ai/en/models/gpt-image-2](https://quickrouter.ai/en/models/gpt-image-2) · [`.md`](https://quickrouter.ai/en/models/gpt-image-2.md)
- **Doubao Seedream 5.5** (`4K Commercial Poster Generation`): [https://quickrouter.ai/en/models/doubao-seedream-5-5](https://quickrouter.ai/en/models/doubao-seedream-5-5) · [`.md`](https://quickrouter.ai/en/models/doubao-seedream-5-5.md)
- **Doubao Seedance 2.6** (`4K Native-Audio Video`): [https://quickrouter.ai/en/models/doubao-seedance-2-6-261215](https://quickrouter.ai/en/models/doubao-seedance-2-6-261215) · [`.md`](https://quickrouter.ai/en/models/doubao-seedance-2-6-261215.md)
- **Kling Video v4.5 Preview** (`Cinematic Image-to-Video`): [https://quickrouter.ai/en/models/kling-video-v4-5-preview](https://quickrouter.ai/en/models/kling-video-v4-5-preview) · [`.md`](https://quickrouter.ai/en/models/kling-video-v4-5-preview.md)

---

## 💻 Run the Zero-Dependency 30-Day Cost CLI

```bash
node bin/benchmark-cost.mjs --calls 1500 --input 40000 --output 1200 --cache 0.85
```

MIT License © [QuickRouter.AI](https://quickrouter.ai/en)
