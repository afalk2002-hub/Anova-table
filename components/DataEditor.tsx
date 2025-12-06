import React from 'react';
import { RawGroupData } from '../types';
import { TrashIcon } from '@heroicons/react/24/outline';

interface DataEditorProps {
  data: RawGroupData[];
  onChange: (newData: RawGroupData[]) => void;
}

export const DataEditor: React.FC<DataEditorProps> = ({ data, onChange }) => {
  const handleScoreChange = (index: number, value: string) => {
    const newData = [...data];
    // Allow typing, only parse when it looks like numbers
    const numberArray = value.split(/[\n,\s]+/)
        .map(s => s.trim())
        .filter(s => s !== '' && !isNaN(Number(s)))
        .map(Number);
    
    // We store the raw string in a real app to allow invalid intermediate states, 
    // but here we just update the values directly for simplicity as requested.
    newData[index] = { ...newData[index], values: numberArray };
    onChange(newData);
  };

  const clearGroup = (index: number) => {
      const newData = [...data];
      newData[index] = { ...newData[index], values: [] };
      onChange(newData);
  };

  return (
    <div className="space-y-4">
      {data.map((group, idx) => (
        <div key={group.id} className="bg-slate-800 p-4 rounded-lg border border-slate-700 shadow-sm group focus-within:ring-1 focus-within:ring-blue-500/50 transition-all">
          <div className="flex justify-between items-center mb-3">
              <span className="font-medium text-slate-200 text-sm">{group.name}</span>
              <button 
                onClick={() => clearGroup(idx)}
                className="text-slate-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                title="Clear values"
              >
                  <TrashIcon className="w-4 h-4" />
              </button>
          </div>
          <textarea
            className="w-full h-24 p-3 text-sm font-mono border border-slate-600 rounded bg-slate-900 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 resize-none text-slate-300 placeholder-slate-600 outline-none transition-all"
            defaultValue={group.values.join(', ')}
            key={`input-${group.id}-${group.values.length}`} // Key helps force re-render when external data changes
            onBlur={(e) => handleScoreChange(idx, e.target.value)}
            placeholder="e.g. 65, 72, 80"
            spellCheck={false}
          />
        </div>
      ))}
    </div>
  );
};