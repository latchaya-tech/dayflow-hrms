import React from 'react';
import { Building2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 py-6 px-4 md:px-8 transition-colors">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 font-medium">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
            <Building2 className="w-3 h-3" />
          </div>
          <span className="font-extrabold text-slate-900 dark:text-white">Dayflow HRMS</span>
          <span>© 2026 Dayflow HRMS. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Terms & Conditions
          </a>
        </div>
      </div>
    </footer>
  );
};
