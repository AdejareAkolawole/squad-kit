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
  x: number; // % from left
  y: number; // % from top
  onBench: boolean;
  isSub?: boolean;
}

export interface FormationRow {
  count: number;
  y: number;
}

export type TacticStyle = 'run' | 'pass' | 'press' | 'dribble';

export interface TacticArrow {
  id: string;
  x1: number; y1: number;  // start % (0-100)
  x2: number; y2: number;  // end % (0-100)
  style: TacticStyle;
}

export interface MatchInfo {
  opponent: string;
  date: string;
  venue: string;
}
