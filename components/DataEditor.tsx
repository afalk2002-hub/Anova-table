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
    const numberArray = value.split(/[\n,\s]+/)
        .map(s => s.trim())
        .filter(s => s !== '' && !isNaN(Number(s)))
        .map(Number);
    
    newData[index] = { ...newData[index], values: numberArray };
    onChange(newData);
  };

  // Note: Delete functionality visuals added to match image, but kept disabled or resets to empty for now as groups are fixed in this specific prompt context (Occupational stages).
  // Actually, let's just make it clear/empty the group values instead of deleting the group structure to maintain the 3 specific groups.
  const clearGroup = (index: number) => {
      const newData = [...data];
      newData[index] = { ...newData[index], values: [] };
      onChange(newData);
  };

  return (
    <div className="space-y-4">
      {data.map((group, idx) => (
        <div key={group.id} className="bg-slate-800 p-4 rounded-lg border border-slate-700 shadow-sm group">
          <div className="flex justify-between items-center mb-3">
              <span className="font-medium text-slate-200 text-sm">{group.name}</span>
              <button 
                onClick={() => clearGroup(idx)}
                className="text-slate-500 hover:text-red-400 transition-colors"
                title="Clear values"
              >
                  <TrashIcon className="w-4 h-4" />
              </button>
          </div>
          <textarea
            className="w-full h-24 p-3 text-sm font-mono border border-slate-600 rounded bg-slate-900 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 resize-none text-slate-300 placeholder-slate-600"
            defaultValue={group.values.join(', ')}
            key={`input-${group.id}-${group.values.length}`} 
            onBlur={(e) => handleScoreChange(idx, e.target.value)}
            placeholder="e.g. 65, 78, 82"
            spellCheck={false}
          />
        </div>
      ))}
    </div>
  );
};
