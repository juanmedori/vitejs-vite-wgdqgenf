import { ReactNode } from "react";

export interface Achievement {
  awardId: number;
  details: string[];
}

export interface Team {
  id: number;
  name: string;
  alias: string;
  color: string;
  icon: ReactNode;
  rank: number;
  record: string;
  pct: number;
  gb: string;
  prob: number;
  fantasy: { pf: number; pa: number; diff: string };
  real: { pts: number; reb: number; ast: number; stl: number; blk: number; to: number; pf: number; dd: number; td: number };
  jornadas: { w: number; l: number; t: number; eff: number };
  streak: string;
  moves: number;
  note: string;
  draftPick: number;
  badges: string[];
  achievements: Achievement[];
}

export interface Award {
  id: number;
  name: string;
  desc: string;
  img: string;
  winners: number[];
}

export interface Matchup {
  id: number;
  teamAId: number;
  teamBId: number;
  season: { a: number; b: number };
  historic: { a: number; b: number };
}

export interface RecordItem {
  title: string;
  val: string;
  holder: string;
  teamIds?: number[];
  type: "positive" | "negative" | "neutral";
}

export interface NewsItem {
  text: string;
  icon: any; 
  color: string;
}

export type InjuryStatus = 
  | 'OUT' | 'DOUBTFUL' | 'QUESTIONABLE' | 'PROBABLE' | 'PLAYING' | 'INFO' 
  | 'RET' | 'AR' | 'LR' | 'QR' | 'PR' | 'DR' | 'NOTE'
  | '2ndHalf' | 'STARTS' | 'B' | 'BN' | 'OFF_INJ';

export type ReportCategory = 'REPORTE MÉDICO' | 'REPORTE TÉCNICO' | 'REPORTE PERSONAL' | 'NOTA DE COACH';

export interface InjuryReport { 
  id: string; 
  playerName: string; 
  team: string; 
  position: string; 
  status: InjuryStatus; 
  category: ReportCategory; 
  details: string; 
  timestamp: string; 
  matchupInfo?: string; 
  isNew?: boolean; 
  gravity?: string; 
}