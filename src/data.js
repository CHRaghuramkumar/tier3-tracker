export const PHASES = [
  {
    id: "foundation",
    title: "Foundation — DSA core",
    weeks: "Week 1–4",
    accent: "#3B82F6",
    accentBg: "#EFF6FF",
    icon: "⬡",
    items: [
      {
        week: "Week 1–2",
        tasks: [
          { id: "t1", text: "Arrays, strings, hashmaps — solve 20 easies on LeetCode", tag: "dsa" },
          { id: "t2", text: "Two pointers, sliding window patterns — solve 10 mediums", tag: "dsa" },
          { id: "t3", text: "Big-O analysis: time + space for every solution you write", tag: "dsa" },
          { id: "t4", text: "Set up GitHub profile: bio, pinned repos, README.md", tag: "portfolio" },
        ],
      },
      {
        week: "Week 3–4",
        tasks: [
          { id: "t5", text: "Linked lists, stacks, queues — 15 problems (mix easy/medium)", tag: "dsa" },
          { id: "t6", text: "Binary trees, BST — traversals, LCA, validate BST — 15 problems", tag: "dsa" },
          { id: "t7", text: "Recursion + backtracking fundamentals — 10 problems", tag: "dsa" },
          { id: "t8", text: "Start open-source voice-agent starter repo on GitHub", tag: "portfolio" },
        ],
      },
    ],
  },
  {
    id: "intermediate",
    title: "Intermediate DSA + system design",
    weeks: "Week 5–8",
    accent: "#10B981",
    accentBg: "#ECFDF5",
    icon: "◈",
    items: [
      {
        week: "Week 5–6",
        tasks: [
          { id: "t9", text: "Graphs: BFS, DFS, topological sort, shortest path — 15 problems", tag: "dsa" },
          { id: "t10", text: "Dynamic programming 1D: climbing stairs, coin change — 10 problems", tag: "dsa" },
          { id: "t11", text: "Read 'Designing Data-Intensive Applications' chapters 1–4", tag: "system-design" },
          { id: "t12", text: "Study: load balancers, caching (Redis), CDN, DNS basics", tag: "system-design" },
        ],
      },
      {
        week: "Week 7–8",
        tasks: [
          { id: "t13", text: "DP 2D: LCS, knapsack, grid paths — 10 problems", tag: "dsa" },
          { id: "t14", text: "Heaps, priority queues, tries — 10 problems", tag: "dsa" },
          { id: "t15", text: "Design URL shortener, rate limiter, chat system (practice)", tag: "system-design" },
          { id: "t16", text: "Study: databases (SQL vs NoSQL), indexing, sharding, replication", tag: "system-design" },
          { id: "t17", text: "Publish voice-agent starter repo with docs + demo video", tag: "portfolio" },
        ],
      },
    ],
  },
  {
    id: "depth",
    title: "AI/ML depth + advanced system design",
    weeks: "Week 9–12",
    accent: "#F59E0B",
    accentBg: "#FFFBEB",
    icon: "◇",
    items: [
      {
        week: "Week 9–10",
        tasks: [
          { id: "t18", text: "ML fundamentals: linear/logistic regression, decision trees, SVMs", tag: "ai-ml" },
          { id: "t19", text: "Neural networks: backprop, SGD, batch norm, dropout — code from scratch", tag: "ai-ml" },
          { id: "t20", text: "Transformers deep dive: attention, positional encoding, BERT vs GPT", tag: "ai-ml" },
          { id: "t21", text: "Design: real-time voice agent system at scale (your domain!)", tag: "system-design" },
          { id: "t22", text: "Design: notification system, distributed task queue", tag: "system-design" },
        ],
      },
      {
        week: "Week 11–12",
        tasks: [
          { id: "t23", text: "RAG architecture: chunking, embeddings, vector DBs, reranking", tag: "ai-ml" },
          { id: "t24", text: "LLM serving: batching, KV cache, quantization, speculative decoding", tag: "ai-ml" },
          { id: "t25", text: "Fine-tuning: LoRA, RLHF/DPO concepts, evaluation metrics", tag: "ai-ml" },
          { id: "t26", text: "Design: ML model serving pipeline, A/B testing for LLMs", tag: "system-design" },
          { id: "t27", text: "Write blog post: 'Building production voice agents — lessons learned'", tag: "portfolio" },
        ],
      },
    ],
  },
  {
    id: "final",
    title: "Mock interviews + final prep",
    weeks: "Week 13–16",
    accent: "#EF4444",
    accentBg: "#FEF2F2",
    icon: "◆",
    items: [
      {
        week: "Week 13–14",
        tasks: [
          { id: "t28", text: "LeetCode contest practice: 2 contests/week, target 3/4 solved", tag: "dsa" },
          { id: "t29", text: "Revisit weak topics: re-solve failed problems from weeks 1–12", tag: "dsa" },
          { id: "t30", text: "Mock system design interview (2 sessions on Pramp)", tag: "mock" },
          { id: "t31", text: "Prepare 5 STAR stories from Apollo (scale, debugging, optimization)", tag: "mock" },
        ],
      },
      {
        week: "Week 15–16",
        tasks: [
          { id: "t32", text: "Mock coding interviews: 4 sessions (Pramp, Interviewing.io)", tag: "mock" },
          { id: "t33", text: "Mock ML/AI interview: explain transformer, design RAG system", tag: "mock" },
          { id: "t34", text: "Mock behavioral: 'tell me about debugging a hard production issue'", tag: "mock" },
          { id: "t35", text: "Final resume polish: quantified achievements, tailored per company", tag: "portfolio" },
          { id: "t36", text: "Start applying: Google, Microsoft, Sarvam, Ola Krutrim — 5 apps/week", tag: "portfolio" },
        ],
      },
    ],
  },
];

export const TAG_CONFIG = {
  dsa: { label: "DSA", color: "#3B82F6", bg: "#DBEAFE" },
  "system-design": { label: "System design", color: "#10B981", bg: "#D1FAE5" },
  "ai-ml": { label: "AI / ML", color: "#F59E0B", bg: "#FEF3C7" },
  portfolio: { label: "Portfolio", color: "#8B5CF6", bg: "#EDE9FE" },
  mock: { label: "Mock interview", color: "#EF4444", bg: "#FEE2E2" },
};

export const RESOURCES = {
  dsa: [
    { name: "NeetCode 150", url: "https://neetcode.io/practice" },
    { name: "LeetCode", url: "https://leetcode.com" },
    { name: "Grokking Coding Interview", url: "https://www.designgurus.io/course/grokking-the-coding-interview" },
    { name: "Striver's A2Z DSA Sheet", url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2" },
  ],
  "system-design": [
    { name: "DDIA Book", url: "https://dataintensive.net" },
    { name: "ByteByteGo (Alex Xu)", url: "https://bytebytego.com" },
    { name: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer" },
    { name: "Gaurav Sen — YouTube", url: "https://www.youtube.com/@gaborsen" },
  ],
  "ai-ml": [
    { name: "Karpathy — nn zero to hero", url: "https://karpathy.ai/zero-to-hero.html" },
    { name: "Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/" },
    { name: "Stanford CS229", url: "https://cs229.stanford.edu" },
    { name: "Hugging Face NLP Course", url: "https://huggingface.co/learn/nlp-course" },
  ],
  portfolio: [
    { name: "GitHub Profile README Guide", url: "https://docs.github.com/en/account-and-profile" },
    { name: "Dev.to (publish blogs)", url: "https://dev.to" },
    { name: "Hashnode (tech blog)", url: "https://hashnode.com" },
  ],
  mock: [
    { name: "Pramp (free)", url: "https://www.pramp.com" },
    { name: "Interviewing.io", url: "https://interviewing.io" },
    { name: "LeetCode Contests", url: "https://leetcode.com/contest/" },
  ],
};

export const ALL_TASKS = PHASES.flatMap((p) => p.items.flatMap((w) => w.tasks));
