# 멀티모달 및 LLM API 30일 비용 벤치마크 (279+ 모델 · 한국어)

<p><a href="README_CN.md">简体中文</a> | <a href="README.md">English</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <a href="README_ES.md">Español</a> | <a href="README_RU.md">Русский</a> | <a href="README_VI.md">Tiếng Việt</a></p>

프롬프트 캐시 적중률(Prompt Cache)을 반영한 코딩 에이전트 월간 비용 계산 CLI 및 한국어 네이티브 모델별 API 요금·예시 디렉터리.

## 🌍 한국어 포털 & AI 에이전트용 `.md` 엔드포인트

- **[279+ AI 모델 요금 및 가이드 (한국어)](https://quickrouter.ai/ko/models)**
- **[실시간 API 요금표](https://quickrouter.ai/ko/pricing)** · [`.md`](https://quickrouter.ai/pricing.md)
- **[멀티모달 프롬프트 사례집 (120선)](https://quickrouter.ai/ko/showcase)** · [`.md`](https://quickrouter.ai/showcase.md)
- **[AI 모델 리더보드](https://quickrouter.ai/ko/leaderboard)** · [`.md`](https://quickrouter.ai/leaderboard.md)
- **[AI 모델 월별 비용 비교](https://quickrouter.ai/ko/compare)** · [GPT-6.3 Astra vs Claude Opus 5.6](https://quickrouter.ai/en/compare/gpt-6-3-astra-vs-claude-opus-5-6) · [GPT-6.3 Astra vs Gemini 4 Neon](https://quickrouter.ai/en/compare/gpt-6-3-astra-vs-gemini-4-neon)

---

## 📊 코딩 에이전트 30일 예상 비용 (월 45,000회 · 입력 40k @ 캐시 85% · 출력 1.2k)

| Model | Endpoint | Input (`/ 1M`) | Output (`/ 1M`) | Cache Read (`/ 1M`) | 30-Day Spend | Guide & `.md` |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| **Claude Opus 5.6** | `/v1/messages` | `$1.41176` | `$7.0588` | `$0.070588` | **`$870.35`** | [Guide](https://quickrouter.ai/ko/models/claude-opus-5-6) · [`.md`](https://quickrouter.ai/ko/models/claude-opus-5-6.md) |
| **GPT-6.3 Astra** | `/v1/responses` | `$0.58832` | `$2.9416` | `$0.029416` | **`$362.70`** | [Guide](https://quickrouter.ai/ko/models/gpt-6-3-astra) · [`.md`](https://quickrouter.ai/ko/models/gpt-6-3-astra.md) |
| **Gemini 4 Neon** | `/v1/chat/completions` | `$0.86166` | `$4.3083` | `$0.043083` | **`$531.21`** | [Guide](https://quickrouter.ai/ko/models/gemini-4-neon) · [`.md`](https://quickrouter.ai/ko/models/gemini-4-neon.md) |
| **Claude Sonnet 5.5** | `/v1/messages` | `$0.35296` | `$1.7648` | `$0.035296` | **`$244.60`** | [Guide](https://quickrouter.ai/ko/models/claude-sonnet-5-5) · [`.md`](https://quickrouter.ai/ko/models/claude-sonnet-5-5.md) |
| **DeepSeek V4 Pro** | `/v1/chat/completions` | `$0.79200` | `$2.3760` | `$0.079200` | **`$463.37`** | [Guide](https://quickrouter.ai/ko/models/deepseek-v4-pro) · [`.md`](https://quickrouter.ai/ko/models/deepseek-v4-pro.md) |
| **DeepSeek V4.1 Flash** | `/v1/chat/completions` | `$0.11000` | `$0.3800` | `$0.011000` | **`$67.07`** | [Guide](https://quickrouter.ai/ko/models/deepseek-v4-1-flash) · [`.md`](https://quickrouter.ai/ko/models/deepseek-v4-1-flash.md) |

---

## 🎬 4K 이미지 및 오디오 비디오 생성 모델 가이드

- **GPT Image 2** (`4K Image Generation & Editing`): [https://quickrouter.ai/ko/models/gpt-image-2](https://quickrouter.ai/ko/models/gpt-image-2) · [`.md`](https://quickrouter.ai/ko/models/gpt-image-2.md)
- **Doubao Seedream 5.5** (`4K Commercial Poster Generation`): [https://quickrouter.ai/ko/models/doubao-seedream-5-5](https://quickrouter.ai/ko/models/doubao-seedream-5-5) · [`.md`](https://quickrouter.ai/ko/models/doubao-seedream-5-5.md)
- **Doubao Seedance 2.6** (`4K Native-Audio Video`): [https://quickrouter.ai/ko/models/doubao-seedance-2-6-261215](https://quickrouter.ai/ko/models/doubao-seedance-2-6-261215) · [`.md`](https://quickrouter.ai/ko/models/doubao-seedance-2-6-261215.md)
- **Kling Video v4.5 Preview** (`Cinematic Image-to-Video`): [https://quickrouter.ai/ko/models/kling-video-v4-5-preview](https://quickrouter.ai/ko/models/kling-video-v4-5-preview) · [`.md`](https://quickrouter.ai/ko/models/kling-video-v4-5-preview.md)

---

## 💻 로컬 CLI 비용 계산기 실행

```bash
node bin/benchmark-cost.mjs --calls 1500 --input 40000 --output 1200 --cache 0.85
```

MIT License © [QuickRouter.AI](https://quickrouter.ai/ko)
