import React, { useState, useCallback } from 'react';
import { Search, FileText, AlertCircle, X } from 'lucide-react';

interface AnalysisFormProps {
  onAnalyze: (text: string) => void;
  isLoading: boolean;
}

export const AnalysisForm: React.FC<AnalysisFormProps> = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      setError('Please enter some text to analyze.');
      return;
    }
    if (text.length < 10) {
      setError('Please enter at least 10 characters for a meaningful analysis.');
      return;
    }
    setError('');
    onAnalyze(text);
  };

  const handleClear = () => {
    setText('');
    setError('');
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-white rounded-xl shadow-xl p-6 border border-slate-100">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 mt-1">
              <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
                <FileText size={24} />
              </div>
            </div>
            <div className="flex-grow">
              <label htmlFor="claim-input" className="block text-sm font-medium text-slate-700 mb-2">
                Analyze a claim, news headline, or article snippet
              </label>
              <div className="relative">
                <textarea
                  id="claim-input"
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    if (error) setError('');
                  }}
                  rows={4}
                  className="w-full p-4 pr-10 text-slate-900 placeholder-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none text-base"
                  placeholder="Paste the text you want to verify here... e.g., 'Scientists have discovered a new continent in the Pacific Ocean.'"
                  disabled={isLoading}
                />
                {text && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="absolute top-3 right-3 text-slate-400 hover:text-slate-600 transition-colors"
                    disabled={isLoading}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
              
              {error && (
                <div className="mt-2 flex items-center text-red-500 text-sm animate-pulse">
                  <AlertCircle size={16} className="mr-1" />
                  {error}
                </div>
              )}

              <div className="mt-4 flex justify-between items-center">
                <span className="text-xs text-slate-400 font-medium">
                  {text.length} characters
                </span>
                <button
                  type="submit"
                  disabled={isLoading || !text.trim()}
                  className={`flex items-center space-x-2 px-6 py-2.5 rounded-lg font-semibold text-white transition-all transform active:scale-95
                    ${isLoading || !text.trim() 
                      ? 'bg-slate-300 cursor-not-allowed' 
                      : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg'}`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <Search size={18} />
                      <span>Check Facts</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
      
      <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-slate-500">
        <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>Fact Checking</span>
        <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span>Source Verification</span>
        <span className="flex items-center"><span className="w-2 h-2 rounded-full bg-purple-500 mr-2"></span>Bias Detection</span>
      </div>
    </div>
  );
};
