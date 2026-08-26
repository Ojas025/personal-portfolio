export interface StatusBarProps {
  mode: string;
  model: string;
  effort: string;
  usedTokens: number;
  totalTokens: number;
  onCycleMode: () => void;
  onCycleModel: () => void;
  onCycleEffort: () => void;
}
