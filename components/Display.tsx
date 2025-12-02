import React from 'react';
import { Operator } from '../types';

interface DisplayProps {
  value: string;
  previousValue: string | null;
  operator: Operator;
}

const Display: React.FC<DisplayProps> = ({ value, previousValue, operator }) => {
  return (
    <div className="w-full bg-calc-display p-6 rounded-2xl mb-4 text-right shadow-inner border border-white/5 relative overflow-hidden h-32 flex flex-col justify-end">
      {/* Previous operation indicator */}
      <div className="text-gray-400 text-sm font-mono h-6 mb-1 opacity-70 truncate">
        {previousValue} {operator !== Operator.None ? operator : ''}
      </div>
      
      {/* Main Display */}
      <div className="text-5xl md:text-6xl font-light tracking-tight truncate text-white">
        {value}
      </div>
      
      {/* Decorative ambient glow */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-50"></div>
    </div>
  );
};

export default Display;