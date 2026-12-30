---
name: multilingual-llm-api-benchmarks
description: Calculate 30-day multi-turn coding agent and multimodal API spend with prompt-cache hit ratios, and fetch zero-HTML .md model specs across 7 languages.
---

# Multilingual LLM & Multimodal API Cost Benchmark Skill

1. Run `node bin/benchmark-cost.mjs --calls <per_day> --input <tokens> --output <tokens> --cache <0..0.99>` to estimate 30-day spend.
2. Fetch live model pricing & protocol specs in pure Markdown:
   - `https://quickrouter.ai/pricing.md`
   - `https://quickrouter.ai/<lang>/models/<slug>.md` (`en`, `es`, `ru`, `vi`, `ja`, `ko`, or root `zh`)
