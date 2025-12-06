import { GroupStat, AnovaRow, RawGroupData, AnalysisResult } from '../types';

// Declare jStat from global scope (loaded via CDN)
declare const jStat: any;

export const calculateAnalysis = (groups: RawGroupData[]): AnalysisResult => {
  // 1. Calculate Group Stats
  const groupStats: GroupStat[] = groups.map(g => {
    const n = g.values.length;
    if (n === 0) return { group: g.name, mean: 0, sd: 0, n: 0, raw_data: [] };

    const sum = g.values.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    const variance = g.values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / (n - 1 || 1);
    const sd = Math.sqrt(variance);

    return {
      group: g.name,
      mean,
      sd,
      n,
      raw_data: g.values
    };
  });

  // 2. ANOVA Calculation
  // Flatten all data for Grand Mean
  const allValues = groups.flatMap(g => g.values);
  const N = allValues.length;
  const k = groups.length;

  if (N === 0 || k === 0) {
    return { groupStats, anovaTable: [], grandMean: 0, totalN: 0 };
  }

  const grandSum = allValues.reduce((a, b) => a + b, 0);
  const grandMean = grandSum / N;

  // SS Total
  const ssTotal = allValues.reduce((a, b) => a + Math.pow(b - grandMean, 2), 0);

  // SS Between (Treatment)
  const ssBetween = groups.reduce((acc, g) => {
    const n = g.values.length;
    const gMean = n > 0 ? g.values.reduce((a, b) => a + b, 0) / n : 0;
    return acc + n * Math.pow(gMean - grandMean, 2);
  }, 0);

  // SS Within (Error)
  const ssWithin = ssTotal - ssBetween;

  // Degrees of Freedom
  const dfBetween = k - 1;
  const dfWithin = N - k;
  const dfTotal = N - 1;

  // Mean Squares
  const msBetween = ssBetween / dfBetween;
  const msWithin = ssWithin / dfWithin;

  // F Statistic
  const fStat = msWithin !== 0 ? msBetween / msWithin : 0;

  // P-value
  let pValue: number | null = null;
  try {
    if (typeof jStat !== 'undefined' && msWithin !== 0) {
        // jStat.centralF.cdf(x, df1, df2) gives P(X < x). We want P(X > x) = 1 - cdf
        const cdf = jStat.centralF.cdf(fStat, dfBetween, dfWithin);
        pValue = 1 - cdf;
    }
  } catch (e) {
    console.error("jStat calculation failed", e);
  }

  const anovaTable: AnovaRow[] = [
    {
      source: "Between Groups",
      df: dfBetween,
      ss: ssBetween,
      ms: msBetween,
      fStat: fStat,
      pValue: pValue
    },
    {
      source: "Within Groups",
      df: dfWithin,
      ss: ssWithin,
      ms: msWithin,
      fStat: null,
      pValue: null
    },
    {
      source: "Total",
      df: dfTotal,
      ss: ssTotal,
      ms: 0, // Not typically reported
      fStat: null,
      pValue: null
    }
  ];

  return { groupStats, anovaTable, grandMean, totalN: N };
};
