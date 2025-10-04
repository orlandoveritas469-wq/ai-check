
import React from 'react';
import { SparklesIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4 md:p-6 border-b border-slate-700">
        <div className="flex justify-center items-center gap-4 mb-2">
            <SparklesIcon className="w-10 h-10 text-brand-secondary" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-brand-secondary to-brand-primary text-transparent bg-clip-text">
                AI Photo Editor
            </h1>
        </div>
        <p className="text-slate-400 max-w-2xl mx-auto">
            Upload your photo, describe the changes you want, and let Gemini's <span className="font-semibold text-slate-300">'Nano Banana'</span> model work its magic.
        </p>
    </header>
  );
};

export default Header;
