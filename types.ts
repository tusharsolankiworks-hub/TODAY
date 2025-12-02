export enum Operator {
  Add = '+',
  Subtract = '-',
  Multiply = '×',
  Divide = '÷',
  Percent = '%',
  None = ''
}

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: number;
}

export interface CalculatorState {
  currentValue: string;
  previousValue: string | null;
  operator: Operator;
  history: HistoryItem[];
  isNewNumber: boolean;
}

export interface AIResponse {
  answer: string;
  steps?: string[];
}