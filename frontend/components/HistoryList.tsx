import React from 'react';
import { AnalysisResult, VerdictType } from '../types';
import { Clock, ChevronRight } from 'lucide-react';

interface HistoryListProps {
  history: AnalysisResult[];
  onSelect: (result: AnalysisResult) => void;
  selectedId?: string;
}

export const HistoryList: React.FC<HistoryListProps> = ({ history, onSelect, selectedId }) => {
  if (history.length === 0) return null;

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-4 h-fit">
      <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center">
        <Clock size={16} className="mr-2" />
        Recent Checks
      </h3>
      <ul className="space-y-2">
        {history.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => onSelect(item)}
              className={`w-full text-left p-3 rounded-lg text-sm transition-all border ${
                selectedId === item.id 
                  ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-200' 
                  : 'hover:bg-slate-50 border-transparent hover:border-slate-200'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className={`font-bold text-xs px-2 py-0.5 rounded-full mb-2 inline-block
                  ${item.verdict === VerdictType.TRUE ? 'bg-green-100 text-green-700' : 
                    item.verdict === VerdictType.FALSE ? 'bg-red-100 text-red-700' : 
                    'bg-slate-100 text-slate-700'}`}>
                  {item.verdict}
                </span>
                <span className="text-xs text-slate-400">
                   {new Date(item.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </span>
              </div>
              <p className="text-slate-800 font-medium line-clamp-2 leading-snug">
                {item.query}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
