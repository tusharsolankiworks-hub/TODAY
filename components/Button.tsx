import React from 'react';

interface ButtonProps {
  label: React.ReactNode;
  onClick: () => void;
  variant?: 'number' | 'operator' | 'action' | 'accent' | 'feature';
  className?: string;
  double?: boolean;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, variant = 'number', className = '', double = false }) => {
  const baseStyles = "h-16 md:h-20 rounded-2xl text-xl md:text-2xl font-medium transition-all duration-150 active:scale-95 flex items-center justify-center select-none";
  
  const variants = {
    number: "bg-calc-surface text-white hover:bg-slate-700",
    operator: "bg-calc-operator text-white hover:bg-amber-500 shadow-lg shadow-amber-900/20",
    action: "bg-calc-action text-slate-900 hover:bg-slate-400 font-semibold",
    accent: "bg-calc-accent text-white hover:bg-cyan-500",
    feature: "bg-gradient-to-br from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-purple-900/30"
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${double ? 'col-span-2' : ''} ${className}`}
      aria-label={typeof label === 'string' ? label : 'calculator button'}
    >
      {label}
    </button>
  );
};

export default Button;