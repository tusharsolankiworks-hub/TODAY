import React, { useState, useEffect } from 'react';
import { useCalculator } from './hooks/useCalculator';
import Display from './components/Display';
import Button from './components/Button';
import History from './components/History';
import AISolver from './components/AISolver';
import { Operator } from './types';

const App = () => {
  const {
    state,
    inputDigit,
    inputOperator,
    executeEquals,
    clear,
    toggleSign,
    percentage,
    deleteDigit
  } = useCalculator();

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { key } = event;
      
      if (/[0-9]/.test(key)) {
        inputDigit(key);
      } else if (key === '.') {
        inputDigit('.');
      } else if (key === '+' || key === 'Add') {
        inputOperator(Operator.Add);
      } else if (key === '-' || key === 'Subtract') {
        inputOperator(Operator.Subtract);
      } else if (key === '*' || key === 'x' || key === 'Multiply') {
        inputOperator(Operator.Multiply);
      } else if (key === '/') {
        event.preventDefault(); // prevent quick find in firefox
        inputOperator(Operator.Divide);
      } else if (key === 'Enter' || key === '=') {
        executeEquals();
      } else if (key === 'Backspace') {
        deleteDigit();
      } else if (key === 'Escape') {
        clear();
      } else if (key === '%') {
        percentage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputDigit, inputOperator, executeEquals, deleteDigit, clear, percentage]);

  return (
    <div className="min-h-screen bg-calc-bg flex items-center justify-center p-4 md:p-8 relative">
      {/* Background decoration */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-sm relative z-10">
        <History 
          history={state.history} 
          isOpen={isHistoryOpen} 
          onClose={() => setIsHistoryOpen(false)} 
        />
        
        <AISolver 
          isOpen={isAIModalOpen}
          onClose={() => setIsAIModalOpen(false)}
        />

        <div className="bg-calc-surface/80 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/5 relative overflow-hidden">
          {/* Header Controls */}
          <div className="flex justify-between items-center mb-4">
             <button 
              onClick={() => setIsHistoryOpen(true)}
              className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              title="History"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8v4l3 3"></path><circle cx="12" cy="12" r="10"></circle></svg>
            </button>
            
            <div className="text-xs font-medium text-gray-500 tracking-widest uppercase">SmartCalc</div>

            <button 
              onClick={() => setIsAIModalOpen(true)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500 hover:text-white text-xs font-semibold transition-all border border-indigo-500/30"
              title="Ask AI"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5c0-5.523 4.477-10 10-10z"></path></svg>
              <span>AI</span>
            </button>
          </div>

          <Display 
            value={state.currentValue} 
            previousValue={state.previousValue} 
            operator={state.operator} 
          />

          <div className="grid grid-cols-4 gap-3 md:gap-4">
            {/* Row 1 */}
            <Button label="AC" onClick={clear} variant="action" />
            <Button label="+/-" onClick={toggleSign} variant="action" />
            <Button label="%" onClick={percentage} variant="action" />
            <Button label="÷" onClick={() => inputOperator(Operator.Divide)} variant="operator" />

            {/* Row 2 */}
            <Button label="7" onClick={() => inputDigit('7')} />
            <Button label="8" onClick={() => inputDigit('8')} />
            <Button label="9" onClick={() => inputDigit('9')} />
            <Button label="×" onClick={() => inputOperator(Operator.Multiply)} variant="operator" />

            {/* Row 3 */}
            <Button label="4" onClick={() => inputDigit('4')} />
            <Button label="5" onClick={() => inputDigit('5')} />
            <Button label="6" onClick={() => inputDigit('6')} />
            <Button label="-" onClick={() => inputOperator(Operator.Subtract)} variant="operator" />

            {/* Row 4 */}
            <Button label="1" onClick={() => inputDigit('1')} />
            <Button label="2" onClick={() => inputDigit('2')} />
            <Button label="3" onClick={() => inputDigit('3')} />
            <Button label="+" onClick={() => inputOperator(Operator.Add)} variant="operator" />

            {/* Row 5 */}
            <Button label="0" onClick={() => inputDigit('0')} double className="rounded-l-2xl" />
            <Button label="." onClick={() => inputDigit('.')} />
            <Button label="=" onClick={executeEquals} variant="operator" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;