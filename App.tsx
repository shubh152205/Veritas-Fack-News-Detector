import React, { useState, useEffect } from 'react';
import { AnalysisForm } from './components/AnalysisForm';
import { ResultCard } from './components/ResultCard';
import { HistoryList } from './components/HistoryList';
import { analyzeClaim } from './services/geminiService';
import { AnalysisResult, AnalysisState } from './types';
import { ShieldCheck, BookOpen, Activity, Globe } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'veritas_history';

const App: React.FC = () => {
  const [state, setState] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    currentResult: null,
    history: [],
  });

  // Load history on mount
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setState(s => ({ ...s, history: parsed }));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const handleAnalyze = async (text: string) => {
    setState(s => ({ ...s, isLoading: true, error: null }));
    
    try {
      const analysisData = await analyzeClaim(text);
      
      const newResult: AnalysisResult = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        query: text,
        ...analysisData
      };

      setState(s => {
        const newHistory = [newResult, ...s.history].slice(0, 10); // Keep last 10
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newHistory));
        return {
          ...s,
          isLoading: false,
          currentResult: newResult,
          history: newHistory
        };
      });

    } catch (err: any) {
      setState(s => ({ 
        ...s, 
        isLoading: false, 
        error: err.message || "An unexpected error occurred." 
      }));
    }
  };

  const handleSelectHistory = (result: AnalysisResult) => {
    setState(s => ({ ...s, currentResult: result, error: null }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 bg-opacity-90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <ShieldCheck className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                Veritas
              </span>
            </div>
            <div className="flex items-center space-x-6 text-sm font-medium text-slate-500">
              <a href="#" className="hover:text-indigo-600 transition-colors hidden sm:block">How it works</a>
              <a href="#" className="hover:text-indigo-600 transition-colors hidden sm:block">About</a>
              <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>
              <div className="flex items-center space-x-1 text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100">
                <Activity size={14} />
                <span className="text-xs font-bold">System Operational</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white border-b border-slate-100">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Detect Fake News with <br className="hidden md:block"/>
            <span className="text-indigo-600">AI & Real-Time Search</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-500 mb-10">
            Paste a headline, article, or rumor. Veritas analyzes claims against millions of real-time sources to verify factual accuracy instantly.
          </p>
          
          <AnalysisForm onAnalyze={handleAnalyze} isLoading={state.isLoading} />
        </div>
      </div>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar (History) - visible on desktop */}
          <div className="hidden lg:block lg:col-span-1">
             <div className="sticky top-24">
               <HistoryList 
                 history={state.history} 
                 onSelect={handleSelectHistory} 
                 selectedId={state.currentResult?.id} 
               />
               
               {state.history.length === 0 && (
                 <div className="bg-slate-100 rounded-xl p-6 text-center border border-slate-200 border-dashed">
                   <BookOpen className="mx-auto text-slate-300 mb-2" size={32} />
                   <p className="text-sm text-slate-500 font-medium">No recent history</p>
                   <p className="text-xs text-slate-400 mt-1">Your verified claims will appear here.</p>
                 </div>
               )}
             </div>
          </div>

          {/* Center Content (Results) */}
          <div className="lg:col-span-3">
            {state.error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{state.error}</span>
              </div>
            )}

            {!state.currentResult && !state.isLoading && state.history.length > 0 && (
               <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
                 <div className="bg-indigo-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                   <Globe className="text-indigo-500" size={32} />
                 </div>
                 <h3 className="text-lg font-bold text-slate-800">Ready to Verify</h3>
                 <p className="text-slate-500 max-w-md mx-auto mt-2">
                   Select a previous check from the history or enter a new claim above to get started.
                 </p>
               </div>
            )}

            {state.currentResult && (
              <ResultCard result={state.currentResult} />
            )}
            
            {/* Mobile History (Only visible on small screens below results) */}
            <div className="lg:hidden mt-12">
              <HistoryList 
                  history={state.history} 
                  onSelect={handleSelectHistory} 
                  selectedId={state.currentResult?.id} 
              />
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Veritas Fact Checker. Powered by Gemini & Google Search.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
