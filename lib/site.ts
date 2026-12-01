// Hand-written facts for the site. Live numbers (stars, downloads, weekly
// commits) come from lib/github.ts and lib/hf.ts.
// Sources: LinkedIn public snapshot dated 2026-11-15 and the previous version
// of this site. Don't add anything that isn't in one of those.

export const site = {
  name: "Alamedin Sabit",
  handle: "Lameda12",
  hf: "RedBullet12",
  url: "https://www.alamedinsabit.me",
  email: "asabitt29@gmail.com",
  description:
    "Alamedin Sabit builds BoringX and fine-tunes small open models for Kazakh. CS at Dalhousie, open to Summer 2027 internships.",
};

// Substack URL has been in the repo since the blog redesign (lib/substack.ts).
export const links = [
  { label: "GitHub", handle: "Lameda12", href: "https://github.com/Lameda12" },
  { label: "Hugging Face", handle: "RedBullet12", href: "https://huggingface.co/RedBullet12" },
  { label: "LinkedIn", handle: "alamedin-sabit", href: "https://www.linkedin.com/in/alamedin-sabit" },
  { label: "X", handle: "@amadisabit", href: "https://x.com/amadisabit" },
  { label: "Substack", handle: "@alamedin", href: "https://substack.com/@alamedin" },
];

export const linkedin = "https://www.linkedin.com/in/alamedin-sabit";

// How often live data refreshes (seconds).
export const REVALIDATE = 21600;

export const work = [
  { org: "BoringX", role: "creator", when: "Nov 2026 – now", href: "https://github.com/Lameda12/BoringX" },
  { org: "Soup", role: "AI engineer intern", when: "Oct 2026", href: "https://trysoup.dev" },
  { org: "Freedom Bank Kazakhstan", role: "network systems intern", when: "Jun – Jul 2026" },
];

export const facts = [
  "Kazakh fine-tune reposted by Liquid AI",
  "NVIDIA 6G Developer Program grant",
  "3rd place, MDA Space Mission Accepted hackathon",
  "3,000-subscriber YouTube channel, two videos over 1M views",
];

export const model = {
  page: "https://huggingface.co/RedBullet12/LFM3-1.7B-Kazakh-GGUF",
  command: "ollama run hf.co/RedBullet12/LFM3-1.7B-Kazakh-GGUF",
};

export type Project = { name: string; line: string; href: string; repo?: string; wide?: boolean };

// Stars are filled in live from GitHub by repo name. Shelved repos
// (TradeLock, commitcraft, Comply) are intentionally not listed.
export const products: Project[] = [
  {
    name: "BoringX",
    line: "40+ browser tools for pdf, image, data and dev work, plus a sandbox that chains them. Everything runs client-side: no accounts, no uploads, MIT.",
    href: "https://boringx.vercel.app",
    repo: "BoringX",
    wide: true,
  },
  { name: "call_human", line: "AI coding tutor that never writes your code.", href: "https://call-human.vercel.app", repo: "call_human" },
  { name: "Orderable", line: "MCP server so agents can order from independent restaurants.", href: "https://orderable-mcp.vercel.app", repo: "OrderAble" },
  { name: "OpenPango", line: "Agent harness for post-purchase ops with a hash-chained tool log.", href: "https://open-pango.vercel.app", repo: "OpenPango" },
  { name: "studytube", line: "TikTok-style 90-second study clips, no login.", href: "https://studytube-36f.pages.dev", repo: "studytube" },
  { name: "Yomi", line: "Daily path puzzle with a predicted solve time.", href: "https://yomi-pi-topaz.vercel.app", repo: "yomi" },
  { name: "SatelLocator", line: "Live 3D tracker for every active satellite. 3rd at MDA Space.", href: "https://satellocator.vercel.app", repo: "Mission-Accepted-Space-Hackathon-2025" },
  { name: "AniScope", line: "Anime discovery with obsessive metadata.", href: "https://ani-scoupe.vercel.app", repo: "AniScoupe" },
];

export const openSource: Project[] = [
  { name: "OrcaNote", line: "Private dictation and meeting notes for Mac, on-device.", href: "https://github.com/Lameda12/OrcaNote", repo: "OrcaNote" },
  { name: "r2t", line: "Inspect a repo, get a Docker launch bundle you can read first.", href: "https://github.com/Lameda12/r2t", repo: "r2t" },
  { name: "vivomusicano", line: "Webcam gesture synth that runs in the browser.", href: "https://github.com/Lameda12/vivomusicano", repo: "vivomusicano" },
  { name: "togyz-zero", line: "AlphaZero-style engine for Togyz Kumalak.", href: "https://github.com/Lameda12/togyz-zero", repo: "togyz-zero" },
  { name: "microgpt-learning", line: "A GPT from scratch in PyTorch.", href: "https://github.com/Lameda12/microgpt-learning", repo: "microgpt-learning" },
  { name: "Eye-Draw", line: "Draw with your eyes, OpenCV gaze tracking.", href: "https://github.com/Lameda12/Eye-Draw", repo: "Eye-Draw" },
];

// One line per Hugging Face repo, keyed by repo id. Repos not listed here are
// still shown (from the live API) with their type as the line.
export const hfLines: Record<string, { line: string; proof?: string; wide?: boolean }> = {
  "RedBullet12/LFM3-1.7B-Kazakh": {
    line: "LoRA fine-tune of Liquid AI's LFM3-1.7B on 52k Kazakh instruction pairs. Answers in Kazakh where the base model read it as Kyrgyz or Ukrainian.",
    proof:
      "Kazakh document extraction, field accuracy: Qwen3.5-2B ~88%, ISSAI Qwen3.5-4B-Kazakh ~72%, mine ~66%, LFM3-1.7B base ~62%. Synthetic docs, early results.",
    wide: true,
  },
  "RedBullet12/LFM3-1.7B-Kazakh-GGUF": { line: "GGUF build (Q4_K_M, Q8_0) for llama.cpp, LM Studio and Ollama." },
  "RedBullet12/m5-air-mlx-finetune-bench": { line: "QLoRA throughput and peak memory with mlx-lm on a MacBook Air M5, 24 GB." },
  "RedBullet12/kazqad-bge-m3-index": { line: "FAISS index over 823,889 Kazakh Wikipedia passages, BAAI/bge-m3." },
  "RedBullet12/kazakh-rag-qa": { line: "Ask questions in Kazakh, get answers. Gradio space." },
};

// LinkedIn posts. TODO: snapshot is from 2026-11-15 (the 11-17 post was added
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
    href: "https://www.linkedin.com/posts/alamedin-sabit_88-field-accuracy-looks-good-until-you-check-activity-7524164590209974272-oncG",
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
