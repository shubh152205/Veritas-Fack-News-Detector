export interface Source {
  title: string;
  uri: string;
}

export enum VerdictType {
  TRUE = 'TRUE',
  FALSE = 'FALSE',
  MISLEADING = 'MISLEADING',
  UNVERIFIED = 'UNVERIFIED',
  MIXED = 'MIXED'
}

export interface AnalysisResult {
  id: string;
  timestamp: number;
  query: string;
  verdict: VerdictType;
  summary: string;
  fullText: string;
  sources: Source[];
}

export interface AnalysisState {
  isLoading: boolean;
  error: string | null;
  currentResult: AnalysisResult | null;
  history: AnalysisResult[];
}
