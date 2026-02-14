import React, { ReactNode } from 'react';
import { ShieldCheck } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white">
              <ShieldCheck size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Sentinel <span className="text-blue-600">Advisory</span></span>
          </div>
          <div className="text-sm font-medium text-slate-500 hidden sm:block">
            AI-Powered Travel Risk Analysis
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {children}
      </main>
      <footer className="border-t border-slate-200 mt-auto bg-white">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Sentinel Advisory. Powered by Google Gemini. Information for reference only.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
