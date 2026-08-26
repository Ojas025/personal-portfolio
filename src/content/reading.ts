export interface ReadingItem {
  id: string;
  title: string;
  author?: string;
  type: "Paper" | "Book" | "Article";
  year?: string;
  link: string;
}

export const READING_ITEMS: ReadingItem[] = [
  {
    id: "attention-is-all-you-need",
    title: "Attention Is All You Need",
    author: "Vaswani et al.",
    type: "Paper",
    year: "2017",
    link: "https://arxiv.org/abs/1706.03762",
  },
  {
    id: "ddia",
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    type: "Book",
    year: "2017",
    link: "https://dataintensive.net",
  },
  {
    id: "reflexion",
    title: "Reflexion: Language Agents with Verbal Reinforcement Learning",
    author: "Shinn et al.",
    type: "Paper",
    year: "2023",
    link: "https://arxiv.org/abs/2303.11366",
  },
  {
    id: "crafting-interpreters",
    title: "Crafting Interpreters",
    author: "Robert Nystrom",
    type: "Book",
    year: "2021",
    link: "https://craftinginterpreters.com",
  },
  {
    id: "swe-bench",
    title: "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?",
    author: "Jimenez et al.",
    type: "Paper",
    year: "2023",
    link: "https://arxiv.org/abs/2310.06770",
  },
  {
    id: "scaling-laws",
    title: "Scaling Laws for Neural Language Models",
    author: "Kaplan et al.",
    type: "Paper",
    year: "2020",
    link: "https://arxiv.org/abs/2001.08361",
  },
  {
    id: "lora",
    title: "LoRA: Low-Rank Adaptation of Large Language Models",
    author: "Hu et al.",
    type: "Paper",
    year: "2021",
    link: "https://arxiv.org/abs/2106.09685",
  },
  {
    id: "chinchilla",
    title: "Training Compute-Optimal Large Language Models (Chinchilla)",
    author: "Hoffmann et al.",
    type: "Paper",
    year: "2022",
    link: "https://arxiv.org/abs/2203.15556",
  },
  {
    id: "bitter-lesson",
    title: "The Bitter Lesson",
    author: "Rich Sutton",
    type: "Article",
    year: "2019",
    link: "http://www.incompleteideas.net/IncIdeas/BitterLesson.html",
  },
  {
    id: "dsp-y",
    title: "DSPy: Compiling Declarative Language Model Calls into Pipelines",
    author: "Khattab et al.",
    type: "Paper",
    year: "2023",
    link: "https://arxiv.org/abs/2310.03714",
  },
];
