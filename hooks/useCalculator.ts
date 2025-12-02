import { useState, useCallback } from 'react';
import { CalculatorState, HistoryItem, Operator } from '../types';

const INITIAL_STATE: CalculatorState = {
  currentValue: '0',
  previousValue: null,
  operator: Operator.None,
  history: [],
  isNewNumber: true,
};

export const useCalculator = () => {
  const [state, setState] = useState<CalculatorState>(INITIAL_STATE);

  const formatNumber = (num: number): string => {
    const s = num.toString();
    if (s.length > 12) return num.toPrecision(12).replace(/\.?0+$/, '');
    return s;
  };

  const calculate = (a: number, b: number, op: Operator): number => {
    switch (op) {
      case Operator.Add: return a + b;
      case Operator.Subtract: return a - b;
      case Operator.Multiply: return a * b;
      case Operator.Divide: 
        if (b === 0) throw new Error("Div by 0");
        return a / b;
      default: return b;
    }
  };

  const inputDigit = useCallback((digit: string) => {
    setState(prev => {
      if (prev.isNewNumber) {
        return { ...prev, currentValue: digit, isNewNumber: false };
      }
      // Prevent multiple decimals
      if (digit === '.' && prev.currentValue.includes('.')) return prev;
      
      // Prevent leading zeros unless decimal
      if (prev.currentValue === '0' && digit !== '.') return { ...prev, currentValue: digit };

      // Limit length
      if (prev.currentValue.replace('.', '').length >= 12) return prev;

      return { ...prev, currentValue: prev.currentValue + digit };
    });
  }, []);

  const inputOperator = useCallback((op: Operator) => {
    setState(prev => {
      // If we just hit an operator, just change the operator
      if (prev.operator !== Operator.None && prev.isNewNumber) {
        return { ...prev, operator: op };
      }

      // If there is a pending operation, calculate it first
      if (prev.previousValue && prev.operator !== Operator.None) {
        const a = parseFloat(prev.previousValue);
        const b = parseFloat(prev.currentValue);
        const result = calculate(a, b, prev.operator);
        const resultStr = formatNumber(result);
        
        // Add to history
        const newItem: HistoryItem = {
          id: Date.now().toString(),
          expression: `${prev.previousValue} ${prev.operator} ${prev.currentValue}`,
          result: resultStr,
          timestamp: Date.now()
        };

        return {
          ...prev,
          previousValue: resultStr,
          currentValue: resultStr,
          operator: op,
          isNewNumber: true,
          history: [newItem, ...prev.history].slice(0, 50)
        };
      }

      return {
        ...prev,
        operator: op,
        previousValue: prev.currentValue,
        isNewNumber: true
      };
    });
  }, []);

  const executeEquals = useCallback(() => {
    setState(prev => {
      if (!prev.previousValue || prev.operator === Operator.None) return prev;

      const a = parseFloat(prev.previousValue);
      const b = parseFloat(prev.currentValue);
      let resultStr = 'Error';
      
      try {
        const result = calculate(a, b, prev.operator);
        resultStr = formatNumber(result);
      } catch (e) {
        resultStr = 'Error';
      }

      const newItem: HistoryItem = {
        id: Date.now().toString(),
        expression: `${prev.previousValue} ${prev.operator} ${prev.currentValue}`,
        result: resultStr,
        timestamp: Date.now()
      };

      return {
        ...prev,
        previousValue: null,
        currentValue: resultStr,
        operator: Operator.None,
        isNewNumber: true,
        history: [newItem, ...prev.history].slice(0, 50)
      };
    });
  }, []);

  const clear = useCallback(() => {
    setState({ ...INITIAL_STATE, history: state.history });
  }, [state.history]);

  const toggleSign = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentValue: (parseFloat(prev.currentValue) * -1).toString()
    }));
  }, []);

  const percentage = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentValue: (parseFloat(prev.currentValue) / 100).toString()
    }));
  }, []);

  const deleteDigit = useCallback(() => {
    setState(prev => {
      if (prev.isNewNumber) return prev;
      if (prev.currentValue.length === 1) {
        return { ...prev, currentValue: '0', isNewNumber: true };
      }
      return { ...prev, currentValue: prev.currentValue.slice(0, -1) };
    });
  }, []);

  return {
    state,
    inputDigit,
    inputOperator,
    executeEquals,
    clear,
    toggleSign,
    percentage,
    deleteDigit
  };
};