import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ErrorBar,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell
} from 'recharts';
import { GroupStat } from '../types';

interface VisualizationProps {
  stats: GroupStat[];
}

export const Visualization: React.FC<VisualizationProps> = ({ stats }) => {
  // Prepare data for Bar Chart (Means + SD)
  const barData = stats.map(s => ({
    name: s.group,
    mean: Number(s.mean.toFixed(1)),
    error: [Number((s.mean - s.sd).toFixed(1)), Number((s.mean + s.sd).toFixed(1))],
    sd: Number(s.sd.toFixed(1))
  }));

  const scatterData: { x: string; y: number; index: number }[] = [];
  stats.forEach((group, gIndex) => {
    group.raw_data.forEach((score) => {
      scatterData.push({
        x: group.group,
        y: score,
        index: gIndex
      });
    });
  });

  const COLORS = ['#60a5fa', '#34d399', '#fbbf24']; // Blue, Emerald, Amber (lighter for dark mode)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      {/* Chart 1: Means Comparison */}
      <div className="bg-slate-800 p-5 rounded-lg shadow-lg border border-slate-700">
        <h4 className="text-sm font-semibold text-slate-300 mb-4">Mean Password Strength by Group</h4>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={{stroke: '#475569'}} tickLine={{stroke: '#475569'}} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={{stroke: '#475569'}} tickLine={{stroke: '#475569'}} />
              <Tooltip 
                cursor={{fill: '#1e293b'}}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9', borderRadius: '6px' }}
                itemStyle={{ color: '#f1f5f9' }}
              />
              <Bar dataKey="mean" name="Mean Score" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                <ErrorBar dataKey="sd" width={4} strokeWidth={2} stroke="#93c5fd" />
                {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Distribution Scatter */}
      <div className="bg-slate-800 p-5 rounded-lg shadow-lg border border-slate-700">
        <h4 className="text-sm font-semibold text-slate-300 mb-4">Distribution of Individual Scores</h4>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="x" type="category" allowDuplicatedCategory={false} stroke="#94a3b8" tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={{stroke: '#475569'}} tickLine={{stroke: '#475569'}} />
              <YAxis dataKey="y" type="number" domain={[0, 100]} name="Score" unit="" stroke="#94a3b8" tick={{fill: '#94a3b8'}} axisLine={{stroke: '#475569'}} tickLine={{stroke: '#475569'}} />
              <ZAxis type="number" range={[60, 60]} />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3', stroke: '#475569' }} 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9', borderRadius: '6px' }}
              />
              <Scatter name="Scores" data={scatterData} fill="#8884d8">
                {scatterData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.index % COLORS.length]} fillOpacity={0.8} stroke="#fff" strokeWidth={1} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
