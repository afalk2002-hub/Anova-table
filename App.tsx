import React, { useState, useMemo } from 'react';
import { generateSyntheticData } from './services/geminiService';
import { RawGroupData } from './types';
import { AnovaTable } from './components/AnovaTable';
import { Visualization } from './components/Visualization';
import { DataEditor } from './components/DataEditor';
import { DetailedCalculations } from './components/DetailedCalculations';
import { calculateAnalysis } from './utils/stats';
import { ArrowPathIcon, CalculatorIcon } from '@heroicons/react/24/outline';

// Initial groups with empty values as requested
const INITIAL_GROUPS: RawGroupData[] = [
  { id: '1', name: "Students", values: [] },
  { id: '2', name: "Working Professionals", values: [] },
  { id: '3', name: "Retirees", values: [] }
];

const App: React.FC = () => {
  const [rawData, setRawData] = useState<RawGroupData[]>(INITIAL_GROUPS);
  const [loadingData, setLoadingData] = useState<boolean>(false);
  const [showResults, setShowResults] = useState<boolean>(false);

  const analysis = useMemo(() => calculateAnalysis(rawData), [rawData]);

  // Check if at least one group has data to enable calculation
  const hasData = rawData.some(g => g.values.length > 0);

  const handleGenerateData = async () => {
    setLoadingData(true);
    try {
      const newData = await generateSyntheticData();
      setRawData(newData);
      setShowResults(true); // Auto-show results if generating sample data
    } catch (err) {
      console.error(err);
      alert("Could not generate new data. Please try again.");
    } finally {
      setLoadingData(false);
    }
  };

  const handleCalculate = () => {
    if (hasData) {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setRawData(INITIAL_GROUPS);
    setShowResults(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-blue-500 selection:text-white">
      <div className="max-w-[1600px] mx-auto p-4 lg:p-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Statistical Evaluation of Password Strength</h1>
            <p className="text-slate-400 text-sm mt-1">One-Way ANOVA: Students vs. Professionals vs. Retirees</p>
          </div>
          <div className="flex gap-3">
             <button 
                onClick={handleReset}
                className="text-xs font-medium text-slate-400 hover:text-white px-3 py-2 transition-colors"
             >
                Reset
             </button>
             <button 
                onClick={handleGenerateData}
                disabled={loadingData}
                className="text-xs font-medium bg-slate-800 hover:bg-slate-700 text-blue-400 hover:text-blue-300 border border-slate-700 px-4 py-2 rounded-md transition-all flex items-center gap-2"
             >
                <ArrowPathIcon className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
                {loadingData ? 'Generating...' : 'Fill Sample Data'}
             </button>
          </div>
        </div>

        {/* Main Layout */}
        <div className={`grid grid-cols-1 ${showResults ? 'xl:grid-cols-12' : 'place-items-center'} gap-6 transition-all duration-500`}>
          
          {/* Input Section */}
          <div className={`${showResults ? 'xl:col-span-3 w-full' : 'w-full max-w-2xl'} flex flex-col gap-6 transition-all duration-500`}>
            <div className={`bg-slate-800/50 p-1 rounded-xl border border-slate-700/50 ${!showResults ? 'shadow-2xl shadow-blue-900/10' : ''}`}>
               <div className="px-4 py-3 border-b border-slate-800/50 flex justify-between items-center">
                  <h2 className="font-bold text-lg text-white">1. Input Data</h2>
                  {!showResults && <span className="text-xs text-slate-500 uppercase tracking-wider">Step 1</span>}
               </div>
               <div className="p-4 bg-slate-900/30 rounded-b-lg">
                  <p className="text-xs text-slate-400 mb-4">
                    Enter password strength scores (0-100) for each group below. Separate values with commas.
                  </p>
                  <DataEditor data={rawData} onChange={setRawData} />
                  
                  {!showResults && (
                    <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
                      <button
                        onClick={handleCalculate}
                        disabled={!hasData}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-all transform hover:scale-105 active:scale-95 ${
                          hasData 
                            ? 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-900/50' 
                            : 'bg-slate-700 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <CalculatorIcon className="w-5 h-5" />
                        Calculate Statistics
                      </button>
                    </div>
                  )}
               </div>
            </div>
          </div>

          {/* Results Section - Only visible after calculation */}
          {showResults && (
            <>
              {/* MIDDLE: Results */}
              <div className="xl:col-span-5 flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 w-full">
                 <div className="bg-slate-800/50 p-1 rounded-xl border border-slate-700/50 h-full flex flex-col">
                    <div className="px-4 py-3 border-b border-transparent">
                      <h2 className="font-bold text-lg text-white">2. Results</h2>
                    </div>
                    <div className="p-2 flex-grow">
                       <AnovaTable data={analysis.anovaTable} />
                    </div>
                 </div>
              </div>

              {/* RIGHT: Detailed Calculations */}
              <div className="xl:col-span-4 flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 w-full">
                 <DetailedCalculations analysis={analysis} />
              </div>
            </>
          )}

        </div>

        {/* Bottom Section: Visualizations */}
        {showResults && (
            <div className="mt-8 border-t border-slate-800 pt-8 animate-in fade-in zoom-in-95 duration-1000">
                <h2 className="font-bold text-lg text-white mb-2">Visual Analysis</h2>
                <Visualization stats={analysis.groupStats} />
            </div>
        )}
      </div>
    </div>
  );
};

export default App;