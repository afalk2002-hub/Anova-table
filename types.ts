export interface AnovaRow {
  source: string;
  df: number;
  ss: number;
  ms: number;
  fStat: number | null;
  pValue: number | null;
}

export interface GroupStat {
  group: string;
  mean: number;
  sd: number;
  n: number;
  raw_data: number[];
}

export interface RawGroupData {
  id: string;
  name: string;
  values: number[];
}

export interface AnalysisResult {
  anovaTable: AnovaRow[];
  groupStats: GroupStat[];
  grandMean: number;
  totalN: number;
}
