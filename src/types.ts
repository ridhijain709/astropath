export type ActiveTab = 'warroom' | 'prototype' | 'report';

export interface ComplianceItem {
  requirement: string;
  status: 'Done' | 'Build by Aug 17' | 'Verify before submit' | 'Write Aug 19';
  notes: string;
}

export interface TeardownItem {
  stage: string;
  currentAstroLive: string;
  userFriction: string;
  businessProblem: string;
  opportunity: string;
}

export interface CompetitorItem {
  behavior: string;
  astrolive: string;
  astrotalk: string;
  coStar: string;
  melooha: string;
  askSoma: string;
}

export interface OpportunityScore {
  id: number;
  title: string;
  severity: number;
  frequency: number;
  fit: number;
  unique: number;
  feasible: number;
  proto: number;
  viral: number;
  retention: number;
  revenue: number;
  total: number;
}

export interface JourneyStep {
  id: number;
  title: string;
  date: string;
  status: 'completed' | 'active' | 'upcoming';
  question?: string;
  nudge?: string;
}
