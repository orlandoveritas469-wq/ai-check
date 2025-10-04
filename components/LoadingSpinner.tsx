
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-slate-800 bg-opacity-80 flex flex-col justify-center items-center z-20 animate-fade-in">
      <div className="w-16 h-16 border-4 border-slate-500 border-t-brand-secondary rounded-full animate-spinner-rotate"></div>
      <p className="mt-4 text-lg text-slate-300">Nano Banana is thinking...</p>
    </div>
  );
};

export default LoadingSpinner;
