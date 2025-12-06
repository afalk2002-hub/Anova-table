import React from 'react';
import { AnovaRow } from '../types';

interface AnovaTableProps {
  data: AnovaRow[];
}

export const AnovaTable: React.FC<AnovaTableProps> = ({ data }) => {
  const fValue = data[0]?.fStat;
  const pValue = data[0]?.pValue;
  const isSignificant = pValue !== null && pValue < 0.05;

  return (
    <div className="flex flex-col h-full space-y-4">
        {/* Table Card */}
        <div className="overflow-hidden rounded-lg shadow-lg border border-slate-700 bg-slate-800">
        <div className="px-6 py-4 border-b border-slate-700 bg-slate-900/50">
            <h3 className="text-lg font-semibold text-slate-100">ANOVA Summary Table</h3>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-300">
            <thead className="text-xs text-slate-400 uppercase bg-slate-900/30 border-b border-slate-700">
                <tr>
                <th scope="col" className="px-6 py-3 font-medium">Source of Variation</th>
                <th scope="col" className="px-6 py-3 font-medium text-right">SS (Sum of Squares)</th>
                <th scope="col" className="px-6 py-3 font-medium text-right">df (Degrees of Freedom)</th>
                <th scope="col" className="px-6 py-3 font-medium text-right">MS (Mean Square)</th>
                <th scope="col" className="px-6 py-3 font-medium text-right">F-statistic</th>
                </tr>
            </thead>
            <tbody>
                {data.map((row, index) => {
                const isTotal = row.source === 'Total';
                return (
                    <tr key={index} className={`border-b border-slate-700 ${isTotal ? 'bg-slate-800/50' : 'hover:bg-slate-700/30'} transition-colors`}>
                    <td className={`px-6 py-4 font-medium ${isTotal ? 'text-slate-400' : 'text-slate-100'}`}>{row.source}</td>
                    <td className="px-6 py-4 text-right font-mono">{row.ss.toFixed(3)}</td>
                    <td className="px-6 py-4 text-right font-mono">{row.df}</td>
                    <td className="px-6 py-4 text-right font-mono">{row.ms ? row.ms.toFixed(3) : ''}</td>
                    <td className="px-6 py-4 text-right font-mono font-bold text-white">
                        {row.fStat !== null ? row.fStat.toFixed(3) : ''}
                    </td>
                    </tr>
                );
                })}
            </tbody>
            </table>
        </div>
        </div>

        {/* Interpretation Box (Static/Scientific style as requested) */}
        {fValue !== undefined && fValue !== null && (
            <div className="bg-[#172554] rounded-lg border border-blue-900 p-5 shadow-sm">
                <h4 className="text-blue-400 font-bold mb-2 text-sm uppercase tracking-wide">Interpretation</h4>
                <p className="text-blue-100 text-sm leading-relaxed">
                    The calculated F-statistic is <span className="font-mono font-bold text-white">{fValue.toFixed(3)}</span>. 
                    To determine if this result is statistically significant, you must compare it to a critical F-value from an F-distribution table.
                    The P-value is <span className={`font-mono font-bold ${isSignificant ? 'text-emerald-400' : 'text-orange-400'}`}>
                        {pValue !== null ? (pValue < 0.001 ? '< 0.001' : pValue.toFixed(4)) : 'N/A'}
                    </span>.
                </p>
                <p className="text-blue-200 text-sm leading-relaxed mt-2">
                    {isSignificant 
                        ? "Since the p-value is less than 0.05, you can reject the null hypothesis and conclude that there is a statistically significant difference between the means of the groups."
                        : "Since the p-value is greater than 0.05, you cannot reject the null hypothesis. There is not enough evidence to claim a significant difference between the group means."}
                </p>
            </div>
        )}
    </div>
  );
};
