#!/usr/bin/env node
import { readFileSync } from "node:fs";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, idx, arr) => {
    if (cur.startsWith("--")) acc.push([cur.slice(2), Number(arr[idx + 1])]);
    return acc;
  }, [])
);

const calls = Number.isFinite(args.calls) ? args.calls : 1500;
const input = Number.isFinite(args.input) ? args.input : 40000;
const output = Number.isFinite(args.output) ? args.output : 1200;
const cache = Number.isFinite(args.cache) ? Math.min(0.99, Math.max(0, args.cache)) : 0.85;

const data = JSON.parse(readFileSync(new URL("../benchmarks/workloads.json", import.meta.url), "utf8"));
console.log(`30-Day Agent Spend Benchmark (${calls} calls/day, ${input} in @ ${(cache * 100).toFixed(0)}% cache, ${output} out):\n`);
for (const m of data.models) {
  const perCall =
    ((input * (1 - cache) * m.input_1m) + (input * cache * m.cache_1m) + (output * m.output_1m)) / 1e6;
  const monthly = 30 * calls * perCall;
  const slug = m.slug || m.id;
  console.log(`- ${m.id.padEnd(20)} $${monthly.toFixed(2).padStart(8)} / mo   https://quickrouter.ai/en/models/${slug}`);
}
