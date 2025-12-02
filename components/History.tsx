import React from 'react';
import { HistoryItem } from '../types';

interface HistoryProps {
  history: HistoryItem[];
  isOpen: boolean;
  onClose: () => void;
}

const History: React.FC<HistoryProps> = ({ history, isOpen, onClose }) => {
  return (
    <div 
      className={`absolute inset-y-0 left-0 w-72 bg-calc-surface/95 backdrop-blur-md transform transition-transform duration-300 ease-in-out z-20 border-r border-white/10 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
    >
      <div className="p-4 flex flex-col h-full">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/10">
          <h2 className="text-xl font-semibold text-gray-200">History</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-slate-600">
          {history.length === 0 ? (
            <div className="text-center text-gray-500 mt-10">No calculations yet</div>
          ) : (
            history.map((item) => (
              <div key={item.id} className="p-3 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-colors border border-white/5">
                <div className="text-sm text-gray-400 text-right mb-1 font-mono">{item.expression}</div>
                <div className="text-xl text-cyan-400 text-right font-medium">{item.result}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default History;