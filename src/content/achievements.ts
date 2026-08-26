export interface Achievement {
  id: string;
  title: string;
  description: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "sih", title: "Grand Finalist — Smart India Hackathon 2024", description: "Selected among top 100 teams from more than 49,000 teams nationwide." },
  { id: "nec", title: "National Entrepreneurship Challenge 2025", description: "Co-led technical team for E-Cell IIT Bombay's NEC; achieved Rank 107 nationally." },
  { id: "ciphers", title: "Co-Head, Programming Department — Ciphers Community", description: "Led programming initiatives, workshops, and hackathon preparation for 100+ students." },
  { id: "leetcode", title: "LeetCode", description: "Solved 500+ data-structures and algorithms problems." },
];
