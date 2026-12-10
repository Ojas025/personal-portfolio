export interface Achievement {
  id: string;
  category: string;
  title: string;
  metric: string;
  metricLabel: string;
  description: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  { id: "sih", category: "HACKATHON", title: "Grand Finalist — Smart India Hackathon 2024", metric: "TOP 100", metricLabel: "49,000+ TEAMS", description: "Selected among top 100 teams nationwide after multi-stage evaluations." },
  { id: "nec", category: "COMPETITION", title: "National Entrepreneurship Challenge 2025", metric: "RANK 107", metricLabel: "NATIONALLY", description: "Co-led technical team for E-Cell IIT Bombay's national challenge." },
  { id: "ciphers", category: "LEADERSHIP", title: "Co-Head — Ciphers Community", metric: "100+", metricLabel: "STUDENTS LED", description: "Led programming initiatives, workshops, and hackathon training." },
  { id: "leetcode", category: "ALGORITHMS", title: "LeetCode", metric: "500+", metricLabel: "SOLVED", description: "Solved data-structures and algorithms problems; practiced consistently." },
];
