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
export type TacticZoneStyle = 'press' | 'defend' | 'attack' | 'neutral';
export type TacticTool = TacticStyle | 'zone-circle' | 'zone-rect' | 'text';
export type TacticPhase = 'attack' | 'defend' | 'transition';

export interface TacticArrow {
  id: string;
  x1: number; y1: number;
  x2: number; y2: number;
  style: TacticStyle;
  seq?: number;
  snapStartId?: number;
  snapEndId?: number;
}

export interface TacticZone {
  id: string;
  shape: 'circle' | 'rect';
  x: number; y: number; // % — center for circle, top-left for rect
  w: number; h: number; // % dimensions (circle: w=h=diameter)
  zoneStyle: TacticZoneStyle;
}

export interface TacticText {
  id: string;
  x: number; y: number;
  text: string;
}

export interface TacticPhaseData {
  arrows: TacticArrow[];
  zones: TacticZone[];
  texts: TacticText[];
}

export interface MatchInfo {
  opponent: string;
  date: string;
  venue: string;
}
