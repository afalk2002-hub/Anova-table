import React from 'react';
import { AnalysisResult } from '../types';

interface DetailedCalculationsProps {
  analysis: AnalysisResult;
}

export const DetailedCalculations: React.FC<DetailedCalculationsProps> = ({ analysis }) => {
  const { anovaTable, groupStats, grandMean, totalN } = analysis;

  if (!anovaTable.length) return null;

  const between = anovaTable.find(r => r.source === "Between Groups")!;
  const within = anovaTable.find(r => r.source === "Within Groups")!;
  const total = anovaTable.find(r => r.source === "Total")!;

  return (
    <div className="bg-slate-800 rounded-lg shadow-lg border border-slate-700 h-full text-slate-300 overflow-hidden flex flex-col">
      <div className="px-5 py-3 border-b border-slate-700 bg-slate-900/50">
        <h3 className="font-semibold text-slate-100">Detailed Calculations</h3>
      </div>
      
      <div className="p-5 space-y-6 text-sm overflow-y-auto custom-scrollbar">
        
        {/* 1. Basic Stats */}
        <section>
          <h4 className="font-bold text-slate-100 mb-2">1. Basic Statistics</h4>
          <div className="space-y-1">
            <p>Number of groups (k): <span className="text-indigo-400 font-mono">{groupStats.length}</span></p>
            <p>Total observations (N): <span className="text-indigo-400 font-mono">{totalN}</span></p>
            {groupStats.map(g => (
                <p key={g.group}>Mean for '{g.group}': <span className="bg-slate-700 px-1 rounded text-slate-100 font-mono">{g.mean.toFixed(3)}</span></p>
            ))}
            <p className="mt-2">Grand Mean (x̄): <span className="text-emerald-400 font-bold font-mono">{grandMean.toFixed(3)}</span></p>
          </div>
        </section>

        {/* 2. Sum of Squares */}
        <section>
          <h4 className="font-bold text-slate-100 mb-2">2. Sum of Squares (SS)</h4>
          <div className="space-y-3">
            <div>
                <p className="flex justify-between">
                    <span>Between Groups (SSB):</span>
                    <span className="font-mono text-slate-100">{between.ss.toFixed(3)}</span>
                </p>
                <p className="text-xs text-slate-500">Formula: Σ nᵢ * (x̄ᵢ - x̄)²</p>
            </div>
            <div>
                <p className="flex justify-between">
                    <span>Within Groups (SSW):</span>
                    <span className="font-mono text-slate-100">{within.ss.toFixed(3)}</span>
                </p>
                <p className="text-xs text-slate-500">Formula: Σ (xᵢⱼ - x̄ᵢ)²</p>
            </div>
            <div className="pt-2 border-t border-slate-700">
                <p className="flex justify-between">
                    <span>Total (SST):</span>
                    <span className="font-mono text-slate-100">{total.ss.toFixed(3)}</span>
                </p>
                <p className="text-xs text-slate-500">Formula: SSB + SSW</p>
            </div>
          </div>
        </section>

        {/* 3. Degrees of Freedom */}
        <section>
          <h4 className="font-bold text-slate-100 mb-2">3. Degrees of Freedom (df)</h4>
          <div className="space-y-2">
             <div>
                 <p className="flex justify-between">
                    <span>Between Groups (df_b):</span>
                    <span className="bg-slate-700 px-1.5 rounded font-mono text-slate-100">{between.df}</span>
                 </p>
                 <p className="text-xs text-slate-500">Formula: k - 1 = {groupStats.length} - 1</p>
             </div>
             <div>
                 <p className="flex justify-between">
                    <span>Within Groups (df_w):</span>
                    <span className="bg-slate-700 px-1.5 rounded font-mono text-slate-100">{within.df}</span>
                 </p>
                 <p className="text-xs text-slate-500">Formula: N - k = {totalN} - {groupStats.length}</p>
             </div>
             <div>
                 <p className="flex justify-between">
                    <span>Total (df_t):</span>
                    <span className="font-mono text-slate-500">{total.df}</span>
                 </p>
                 <p className="text-xs text-slate-500">Formula: N - 1 = {totalN} - 1</p>
             </div>
          </div>
        </section>

        {/* 4. Mean Squares */}
        <section>
          <h4 className="font-bold text-slate-100 mb-2">4. Mean Squares (MS)</h4>
          <div className="space-y-2">
            <div>
                 <p className="flex justify-between">
                    <span>Between Groups (MSB):</span>
                    <span className="font-mono font-bold text-indigo-300">{between.ms.toFixed(3)}</span>
                 </p>
                 <p className="text-xs text-slate-500">Formula: SSB / df_b = {between.ss.toFixed(1)} / {between.df}</p>
            </div>
            <div>
                 <p className="flex justify-between">
                    <span>Within Groups (MSW):</span>
                    <span className="font-mono font-bold text-indigo-300">{within.ms.toFixed(3)}</span>
                 </p>
                 <p className="text-xs text-slate-500">Formula: SSW / df_w = {within.ss.toFixed(1)} / {within.df}</p>
            </div>
          </div>
        </section>

        {/* 5. F-Statistic */}
        <section className="bg-slate-700/50 p-3 rounded border border-slate-600">
          <h4 className="font-bold text-slate-100 mb-1">5. F-Statistic</h4>
          <div className="flex items-center gap-2">
             <span className="font-serif italic text-lg text-white">F = </span>
             <span className="font-mono text-xl font-bold text-emerald-400">{between.fStat?.toFixed(3)}</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">Formula: MSB / MSW = {between.ms.toFixed(2)} / {within.ms.toFixed(2)}</p>
        </section>

      </div>
    </div>
  );
};
