# Бенчмарки стоимости LLM и мультимодальных API (279+ моделей · Русский)

<p><a href="README_CN.md">简体中文</a> | <a href="README.md">English</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <a href="README_ES.md">Español</a> | <a href="README_RU.md">Русский</a> | <a href="README_VI.md">Tiếng Việt</a></p>

Открытый CLI-калькулятор 30-дневных расходов для кодирующих ИИ-агентов с учётом кэширования промптов (Prompt Cache), генерации 4K-изображений и видео со звуком.

## 🌍 Русскоязычные разделы и чистые `.md` эндпоинты для ИИ-агентов

- **[Каталог 279+ ИИ-моделей на русском](https://quickrouter.ai/ru/models)**
- **[Тарифы API в реальном времени](https://quickrouter.ai/ru/pricing)** · [`.md`](https://quickrouter.ai/pricing.md)
- **[Галерея из 120 мультимодальных промптов](https://quickrouter.ai/ru/showcase)** · [`.md`](https://quickrouter.ai/showcase.md)
- **[Рейтинг моделей ИИ](https://quickrouter.ai/ru/leaderboard)** · [`.md`](https://quickrouter.ai/leaderboard.md)
- **[Сравнение стоимости моделей](https://quickrouter.ai/en/compare)** · [GPT-6.3 Astra vs Claude Opus 5.6](https://quickrouter.ai/en/compare/gpt-6-3-astra-vs-claude-opus-5-6) · [GPT-6.3 Astra vs Gemini 4 Neon](https://quickrouter.ai/en/compare/gpt-6-3-astra-vs-gemini-4-neon)

---

## 📊 Расчёт месячного бюджета агента разработки (45 000 запросов/мес · 40k ввод @ 85% кэш · 1.2k вывод)

| Model | Endpoint | Input (`/ 1M`) | Output (`/ 1M`) | Cache Read (`/ 1M`) | 30-Day Spend | Guide & `.md` |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| **Claude Opus 5.6** | `/v1/messages` | `$1.41176` | `$7.0588` | `$0.070588` | **`$870.35`** | [Guide](https://quickrouter.ai/ru/models/claude-opus-5-6) · [`.md`](https://quickrouter.ai/ru/models/claude-opus-5-6.md) |
| **GPT-6.3 Astra** | `/v1/responses` | `$0.58832` | `$2.9416` | `$0.029416` | **`$362.70`** | [Guide](https://quickrouter.ai/ru/models/gpt-6-3-astra) · [`.md`](https://quickrouter.ai/ru/models/gpt-6-3-astra.md) |
| **Gemini 4 Neon** | `/v1/chat/completions` | `$0.86166` | `$4.3083` | `$0.043083` | **`$531.21`** | [Guide](https://quickrouter.ai/ru/models/gemini-4-neon) · [`.md`](https://quickrouter.ai/ru/models/gemini-4-neon.md) |
| **Claude Sonnet 5.5** | `/v1/messages` | `$0.35296` | `$1.7648` | `$0.035296` | **`$244.60`** | [Guide](https://quickrouter.ai/ru/models/claude-sonnet-5-5) · [`.md`](https://quickrouter.ai/ru/models/claude-sonnet-5-5.md) |
| **DeepSeek V4 Pro** | `/v1/chat/completions` | `$0.79200` | `$2.3760` | `$0.079200` | **`$463.37`** | [Guide](https://quickrouter.ai/ru/models/deepseek-v4-pro) · [`.md`](https://quickrouter.ai/ru/models/deepseek-v4-pro.md) |
| **DeepSeek V4.1 Flash** | `/v1/chat/completions` | `$0.11000` | `$0.3800` | `$0.011000` | **`$67.07`** | [Guide](https://quickrouter.ai/ru/models/deepseek-v4-1-flash) · [`.md`](https://quickrouter.ai/ru/models/deepseek-v4-1-flash.md) |

---

## 🎬 Флагманские модели 4K-изображений и аудио-видео на русском

- **GPT Image 2** (`4K Image Generation & Editing`): [https://quickrouter.ai/ru/models/gpt-image-2](https://quickrouter.ai/ru/models/gpt-image-2) · [`.md`](https://quickrouter.ai/ru/models/gpt-image-2.md)
- **Doubao Seedream 5.5** (`4K Commercial Poster Generation`): [https://quickrouter.ai/ru/models/doubao-seedream-5-5](https://quickrouter.ai/ru/models/doubao-seedream-5-5) · [`.md`](https://quickrouter.ai/ru/models/doubao-seedream-5-5.md)
- **Doubao Seedance 2.6** (`4K Native-Audio Video`): [https://quickrouter.ai/ru/models/doubao-seedance-2-6-261215](https://quickrouter.ai/ru/models/doubao-seedance-2-6-261215) · [`.md`](https://quickrouter.ai/ru/models/doubao-seedance-2-6-261215.md)
- **Kling Video v4.5 Preview** (`Cinematic Image-to-Video`): [https://quickrouter.ai/ru/models/kling-video-v4-5-preview](https://quickrouter.ai/ru/models/kling-video-v4-5-preview) · [`.md`](https://quickrouter.ai/ru/models/kling-video-v4-5-preview.md)

---

## 💻 Запуск локального CLI-калькулятора

```bash
node bin/benchmark-cost.mjs --calls 1500 --input 40000 --output 1200 --cache 0.85
```

MIT License © [QuickRouter.AI](https://quickrouter.ai/ru)
