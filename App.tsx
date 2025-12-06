import React, { useState, useMemo } from 'react';
import { generateSyntheticData } from './services/geminiService';
import { RawGroupData } from './types';
import { AnovaTable } from './components/AnovaTable';
import { Visualization } from './components/Visualization';
import { DataEditor } from './components/DataEditor';
import { DetailedCalculations } from './components/DetailedCalculations';
import { calculateAnalysis } from './utils/stats';
import { ArrowPathIcon } from '@heroicons/react/24/outline';

const INITIAL_GROUPS: RawGroupData[] = [
  { id: '1', name: "Students", values: [65, 78, 82, 85, 69] },
  { id: '2', name: "Working Professionals", values: [88, 92, 95, 79, 89] },
  { id: '3', name: "Retirees", values: [75, 80, 83, 71, 77] }
];

const App: React.FC = () => {
  const [rawData, setRawData] = useState<RawGroupData[]>(INITIAL_GROUPS);
  const [loadingData, setLoadingData] = useState<boolean>(false);

  const analysis = useMemo(() => calculateAnalysis(rawData), [rawData]);

  const handleGenerateData = async () => {
    setLoadingData(true);
    try {
      const newData = await generateSyntheticData();
      setRawData(newData);
    } catch (err) {
      console.error(err);
      alert("Could not generate new data. Please try again.");
    } finally {
      setLoadingData(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-blue-500 selection:text-white">
      <div className="max-w-[1600px] mx-auto p-4 lg:p-6">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Statistical Evaluation of Password Strength</h1>
            <p className="text-slate-400 text-sm">One-Way ANOVA: Students vs. Professionals vs. Retirees</p>
          </div>
          <button 
             onClick={handleGenerateData}
             disabled={loadingData}
             className="text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 px-3 py-2 rounded-md transition-all flex items-center gap-2"
          >
             <ArrowPathIcon className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
             {loadingData ? 'Generating...' : 'Regenerate Data'}
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          
          {/* LEFT: Input Data (Fixed width on large screens to match image style sidebar) */}
          <div className="xl:col-span-3 flex flex-col gap-6">
            <div className="bg-slate-800/50 p-1 rounded-xl border border-slate-700/50">
               <div className="px-4 py-3 border-b border-transparent">
                  <h2 className="font-bold text-lg text-white">1. Input Data</h2>
               </div>
               <div className="p-2">
                  <DataEditor data={rawData} onChange={setRawData} />
               </div>
            </div>
          </div>

          {/* MIDDLE: Results */}
          <div className="xl:col-span-5 flex flex-col gap-6">
             <div className="bg-slate-800/50 p-1 rounded-xl border border-slate-700/50 h-full">
                <div className="px-4 py-3 border-b border-transparent">
                  <h2 className="font-bold text-lg text-white">2. Results</h2>
                </div>
                <div className="p-2 h-full">
                   <AnovaTable data={analysis.anovaTable} />
                </div>
             </div>
          </div>

          {/* RIGHT: Detailed Calculations */}
          <div className="xl:col-span-4 flex flex-col gap-6">
             <DetailedCalculations analysis={analysis} />
          </div>

        </div>

        {/* Bottom Section: Visualizations */}
        <div className="mt-8 border-t border-slate-800 pt-8">
            <h2 className="font-bold text-lg text-white mb-2">Visual Analysis</h2>
            <Visualization stats={analysis.groupStats} />
        </div>
      </div>
    </div>
  );
};

export default App;
