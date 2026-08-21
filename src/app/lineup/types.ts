export interface Player {
  id: number;
  name: string;
  number: number;
  role: string;
  isCaptain: boolean;
  yellowCards: number; // 0, 1, 2
  redCard: boolean;
  isInjured: boolean;
  goals: number;
  assists: number;
  onBench: boolean;
  x: number; // % from left
  y: number; // % from top
  onBench: boolean;
}

export interface FormationRow {
  count: number;
  y: number;
}

export interface MatchInfo {
  opponent: string;
  date: string;
  venue: string;
}
