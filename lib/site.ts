// Hand-written facts for the homepage. Everything live (commits, stars,
// downloads) comes from lib/github.ts and lib/hf.ts instead.
// Source for roles, writing and recognition: LinkedIn public snapshot
// dated 2026-11-15 plus the previous version of this site. Don't add
// anything that isn't in one of those.

export const site = {
  name: "Alamedin Sabit",
  handle: "Lameda12",
  hf: "RedBullet12",
  url: "https://www.alamedinsabit.me",
  email: "asabitt29@gmail.com",
  location: "halifax, ns",
  timeZone: "America/Halifax",
  description:
    "Alamedin Sabit builds BoringX and fine-tunes small open models for Kazakh. A live log of what he ships, from GitHub and Hugging Face.",
};

export const links = {
  github: "https://github.com/Lameda12",
  huggingface: "https://huggingface.co/RedBullet12",
  linkedin: "https://www.linkedin.com/in/alamedin-sabit",
  x: "https://x.com/amadisabit",
  email: `mailto:${site.email}`,
};

// How often the live data refreshes (seconds). Used by fetch() and the page.
export const REVALIDATE = 21600;

export const tldr: { text: string; href?: string }[] = [
  {
    text: "fine-tuned liquid ai's lfm3-1.7b to answer in kazakh. liquid ai reposted it.",
    href: "https://huggingface.co/RedBullet12/LFM3-1.7B-Kazakh",
  },
  { text: "nvidia 6g developer program grant, mar 2026." },
  { text: "3rd place, mission accepted hackathon (mda space / shiftkey labs), oct 2025." },
  { text: "ex-ai engineer intern at soup (oct 2026): fp8 → nf4 checkpoint reader for layer-streamed moe training." },
  { text: "applied cs at dalhousie, 2024–2028. exchange at city university of hong kong, winter 2027." },
  { text: "open to software engineering and applied ml internships for summer 2027." },
];

// Command block tabs. The Ollama and llama.cpp lines are copied from the
// model card at hf.co/RedBullet12/LFM3-1.7B-Kazakh-GGUF, which lists both
// quant files (Q4_K_M, Q8_0) and says LFM3 needs Ollama v0.40.12+.
// TODO: not executed in the build environment (no Ollama there). Run it once
// on a laptop and delete this TODO.
export const commands = [
  { id: "ollama", label: "ollama", cmd: "ollama run hf.co/RedBullet12/LFM3-1.7B-Kazakh-GGUF:Q4_K_M" },
  {
    id: "llama.cpp",
    label: "llama.cpp",
    cmd: "llama-cli -hf RedBullet12/LFM3-1.7B-Kazakh-GGUF:Q4_K_M --temp 0.3 --top-p 0.9 --repeat-penalty 1.15",
  },
  { id: "boringx", label: "boringx", cmd: "open https://boringx.vercel.app" },
];

export const proof = ["reposted by liquid ai", "nvidia 6g developer program", "mda space hackathon, 3rd"];

// Offline Kazakh document extraction, Nov 2026. Approximate values as reported.
export const benchmark = {
  title: "offline kazakh document extraction: field accuracy",
  rows: [
    { model: "Qwen3.5-2B", value: 88 },
    { model: "ISSAI Qwen3.5-4B-Kazakh", value: 72 },
    { model: "LFM3-1.7B-Kazakh (mine)", value: 66, mine: true },
    { model: "LFM3-1.7B (base)", value: 62 },
  ],
  method:
    "24 synthetic kazakh and kazakh-russian documents. fields: names, iin/bin, dates, amounts, iban, extracted to json. llama.cpp on cpu, macbook air, fully offline.",
  caveat:
    "early results, synthetic docs, not reviewed by native speakers. qwen3.5-2b scores highest but invented values for missing fields 11 of 31 times.",
  post: "https://www.linkedin.com/posts/alamedin-sabit_88-field-accuracy-looks-good-until-you-check-activity-7524164590209974272-oncG",
};

// Headlines for the ship feed, keyed by GitHub repo name or HF repo id.
// Anything not listed here gets a headline built from live data.
export const headlines: Record<string, { title: string; line?: string }> = {
  BoringX: {
    title: "BoringX passes 40 browser tools, all client-side",
    line: "pdf, image, data and dev tools plus a sandbox that chains them. no accounts, no uploads, mit.",
  },
  "RedBullet12/LFM3-1.7B-Kazakh": {
    title: "Kazakh fine-tune of Liquid AI's LFM3-1.7B ships open weights",
    line: "lora sft on 52k kazakh instruction pairs, about an hour on one a100. reposted by liquid ai.",
  },
  "RedBullet12/LFM3-1.7B-Kazakh-GGUF": {
    title: "Kazakh LFM3 fine-tune ships GGUF build for llama.cpp and Ollama",
    line: "q4_k_m and q8_0 quants.",
  },
  "RedBullet12/m5-air-mlx-finetune-bench": {
    title: "How fast does QLoRA train on a MacBook Air M5? Benchmark dataset",
    line: "mlx-lm throughput and peak memory on 24 gb, plus gguf/ollama export results.",
  },
  "RedBullet12/kazqad-bge-m3-index": {
    title: "FAISS index over 823,889 Kazakh Wikipedia passages",
    line: "kazqad passages embedded with baai/bge-m3.",
  },
  "RedBullet12/kazakh-rag-qa": { title: "Kazakh RAG QA: ask in Kazakh, get answers (Gradio space)" },
  OrcaNote: { title: "OrcaNote: private dictation and meeting notes, all on-device" },
  studytube: { title: "studytube: 90-second study clips from 7,021 videos Hacker News recommends" },
  "togyz-zero": { title: "togyz-zero: AlphaZero-style engine for Togyz Kumalak" },
  ClearWeek: { title: "ClearWeek: plain code finds the shift conflict, Gemini only picks the wording" },
  "klangfeld-bridge": { title: "Can a bridge power its own sensor? Vibration-harvesting experiment" },
  Aether: { title: "Aether: apps that keep working when the internet breaks" },
  r2t: { title: "r2t: point it at a repo, get a Docker launch bundle you can read first" },
  yomi: { title: "Yomi: a daily path puzzle that learns what makes puzzles hard for people" },
  vivomusicano: { title: "Vivomusicano: play chords with your hands through a webcam" },
};

// Ships that live outside GitHub/HF. Dates are the LinkedIn post dates.
export const manualShips = [
  {
    id: "kazakh-doc-extraction",
    title: "88% field accuracy looks good until you check what the model does when the answer is missing",
    href: benchmark.post,
    source: "linkedin.com",
    date: "2026-11-05",
    line: "offline kazakh document extraction benchmark, 4 small models.",
  },
  {
    id: "sixth-sense",
    title: "Sixth Sense: EEG caregiver-assistance prototype at the SURGE Neuro-Hackathon",
    href: "https://www.linkedin.com/posts/alamedin-sabit_github-ra-chaelsixthsense-a-caregiver-activity-7507817522302337024-lHDZ",
    source: "linkedin.com",
    date: "2026-09-21",
    line: "team of five at dalhousie. didn't win.",
  },
];

export type Project = { name: string; line: string; href: string; repo?: string };

// Stars are filled in live from GitHub by repo name.
export const products: Project[] = [
  { name: "BoringX", line: "40+ client-side browser tools and a sandbox to chain them.", href: "https://boringx.vercel.app", repo: "BoringX" },
  { name: "call_human", line: "ai coding tutor that never writes your code.", href: "https://call-human.vercel.app", repo: "call_human" },
  { name: "Orderable", line: "mcp server so agents can order from independent restaurants.", href: "https://orderable-mcp.vercel.app", repo: "OrderAble" },
  { name: "OpenPango", line: "agent harness for post-purchase ops, hash-chained tool log.", href: "https://open-pango.vercel.app", repo: "OpenPango" },
  { name: "studytube", line: "tiktok-style 90-second study clips, no login.", href: "https://studytube-36f.pages.dev", repo: "studytube" },
  { name: "Yomi", line: "daily path puzzle with a predicted solve time.", href: "https://yomi-pi-topaz.vercel.app", repo: "yomi" },
  { name: "SatelLocator", line: "live 3d tracker for every active satellite. 3rd at mda space.", href: "https://satellocator.vercel.app", repo: "Mission-Accepted-Space-Hackathon-2025" },
  { name: "AniScope", line: "anime discovery with obsessive metadata.", href: "https://ani-scoupe.vercel.app", repo: "AniScoupe" },
];

export const openSource: Project[] = [
  { name: "OrcaNote", line: "private dictation and meeting notes for mac, on-device.", href: "https://github.com/Lameda12/OrcaNote", repo: "OrcaNote" },
  { name: "r2t", line: "inspect a repo, get a readable docker launch bundle.", href: "https://github.com/Lameda12/r2t", repo: "r2t" },
  { name: "vivomusicano", line: "webcam gesture synth, runs in the browser.", href: "https://github.com/Lameda12/vivomusicano", repo: "vivomusicano" },
  { name: "togyz-zero", line: "alphazero-style engine for togyz kumalak.", href: "https://github.com/Lameda12/togyz-zero", repo: "togyz-zero" },
  { name: "microgpt-learning", line: "a gpt from scratch in pytorch.", href: "https://github.com/Lameda12/microgpt-learning", repo: "microgpt-learning" },
  { name: "Eye-Draw", line: "draw with your eyes, opencv gaze tracking.", href: "https://github.com/Lameda12/Eye-Draw", repo: "Eye-Draw" },
];

export type Chapter = { when: string; role: string; org: string; href?: string; did: string };

export const chapters: Chapter[] = [
  {
    when: "nov 2026 – now",
    role: "creator & developer",
    org: "BoringX",
    href: "https://github.com/Lameda12/BoringX",
    did: "40 browser tools that run client-side → no accounts, no uploads, mit",
  },
  {
    when: "oct 2026",
    role: "ai engineer intern",
    org: "Soup",
    href: "https://trysoup.dev",
    did: "fp8 → nf4 checkpoint reader, pre-registered nf4 double-quant experiment on a100, resumable gpu stage runner",
  },
  {
    when: "jun – jul 2026",
    role: "network systems intern",
    org: "Freedom Bank Kazakhstan, astana",
    did: "cisco ir1101 zero-touch provisioning → starlink wan failover alongside lte",
  },
  {
    when: "sep – dec 2025",
    role: "ai and automation intern",
    org: "Climate Smart Ventures (AETP), singapore",
    did: "memo templates pre-filled from diligence data, n8n news pipeline → team moved from re-entry to verify-and-confirm",
  },
  {
    when: "jan – dec 2025",
    role: "founder & cto",
    org: "stealth startup",
    did: "shipped mintask as sole developer and designer",
  },
  {
    when: "may 2024 – nov 2026",
    role: "software engineer",
    org: "self-employed, halifax",
    did: "kazakh rag qa, gpt from scratch, tradelock, astergrav",
  },
  {
    when: "apr 2020 – dec 2025",
    role: "content creator",
    org: "youtube, meteor lyrics (now donedone)",
    did: "57 videos → 3,000 subscribers, two videos over 1m views",
  },
];

export const recognition = [
  { when: "mar 2026", what: "nvidia 6g developer program grant" },
  { when: "dec 2025", what: "lab2market ai2market discover certificate" },
  { when: "nov 2025", what: "dal innovates collide discover, 7-week program" },
  { when: "oct 2025", what: "3rd place, mission accepted hackathon, mda space / shiftkey labs (satellocator)" },
];

export const languages = "kazakh and russian (native), english (professional), french (elementary)";

// LinkedIn posts. TODO: snapshot is from 2026-11-15 (one post from 11-17 added
// by hand). Paste anything posted after 2026-11-17.
export const linkedinPosts = [
  {
    date: "2026-11-17",
    title: "Building AI that speaks my native language",
    href: "https://www.linkedin.com/posts/alamedin-sabit_building-ai-that-speaks-my-native-language-activity-7528551782709366785-wg0K",
  },
  {
    date: "2026-11-15",
    title: "I can build the product. Now I want to learn how to get someone to care.",
    href: "https://www.linkedin.com/posts/alamedin-sabit_i-can-build-the-product-now-i-want-to-learn-activity-7527563784140509184-qYxZ",
  },
  {
    date: "2026-11-05",
    title: "88% field accuracy looks good until you check what the model does when the answer is missing",
    href: benchmark.post,
  },
  {
    date: "2026-11-04",
    title: "I fine-tuned Liquid AI's new LFM3-1.7B to understand Kazakh",
    href: "https://www.linkedin.com/posts/alamedin-sabit_redbullet12lfm3-17b-kazakh-hugging-face-activity-7523592807887032320-3FmC",
  },
  {
    date: "2026-09-21",
    title: "SURGE Neuro-Hackathon recap: Sixth Sense",
    href: "https://www.linkedin.com/posts/alamedin-sabit_github-ra-chaelsixthsense-a-caregiver-activity-7507817522302337024-lHDZ",
  },
];
