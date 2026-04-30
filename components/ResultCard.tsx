import React from 'react';
import { AnalysisResult, VerdictType } from '../types';
import { ShieldCheck, ShieldAlert, ShieldX, HelpCircle, ExternalLink, Quote } from 'lucide-react';

interface ResultCardProps {
  result: AnalysisResult;
}

const VerdictConfig = {
  [VerdictType.TRUE]: {
    color: 'text-green-700',
    bg: 'bg-green-50',
    border: 'border-green-200',
    icon: ShieldCheck,
    label: 'Verified True',
    description: 'This claim is supported by credible sources.'
  },
  [VerdictType.FALSE]: {
    color: 'text-red-700',
    bg: 'bg-red-50',
    border: 'border-red-200',
    icon: ShieldX,
    label: 'False Information',
    description: 'This claim has been debunked or contradicted by credible sources.'
  },
  [VerdictType.MISLEADING]: {
    color: 'text-orange-700',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    icon: ShieldAlert,
    label: 'Misleading',
    description: 'This claim contains elements of truth but is presented in a deceptive way.'
  },
  [VerdictType.UNVERIFIED]: {
    color: 'text-slate-700',
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    icon: HelpCircle,
    label: 'Unverified',
    description: 'Insufficient evidence to conclusively prove or disprove this claim.'
  },
  [VerdictType.MIXED]: {
    color: 'text-yellow-700',
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    icon: ShieldAlert,
    label: 'Mixed Accuracy',
    description: 'This claim contains both true and false elements.'
  }
};

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const config = VerdictConfig[result.verdict] || VerdictConfig[VerdictType.UNVERIFIED];
  const Icon = config.icon;

  // Function to strip the first "VERDICT: ..." line for display if present
  const formatAnalysisText = (text: string) => {
    return text.replace(/^VERDICT:.*(\r\n|\r|\n)/i, '').trim();
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 animate-fade-in-up">
      <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-slate-100">
        {/* Header / Verdict Banner */}
        <div className={`p-6 border-b ${config.border} ${config.bg} flex flex-col md:flex-row md:items-center justify-between gap-4`}>
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-full bg-white shadow-sm ${config.color}`}>
              <Icon size={32} />
            </div>
            <div>
              <h2 className={`text-2xl font-bold ${config.color}`}>{config.label}</h2>
              <p className={`text-sm ${config.color} opacity-90`}>{config.description}</p>
            </div>
          </div>
          <div className="text-right">
             <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Analyzed on</span>
             <p className="text-sm font-medium text-slate-600">{new Date(result.timestamp).toLocaleDateString()} at {new Date(result.timestamp).toLocaleTimeString()}</p>
          </div>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                <Quote size={20} className="mr-2 text-indigo-500" /> 
                Claim Analyzed
              </h3>
              <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-indigo-500 italic text-slate-700">
                "{result.query}"
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3">Analysis</h3>
              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap font-sans text-base">
                 {/* 
                   We are rendering the Markdown directly as text with whitespace preservation. 
                   For a production app, we might use a Markdown library, but this ensures no external dependency issues for this format.
                   We highlight section headers manually with some basic regex replacing if we wanted, 
                   but the 'prose' class helps standard formatting.
                 */}
                 {formatAnalysisText(result.fullText)}
              </div>
            </div>
          </div>

          {/* Sidebar / Sources */}
          <div className="space-y-6">
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 h-full">
              <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                <ExternalLink size={20} className="mr-2 text-blue-500" />
                Verified Sources
              </h3>
              
              {result.sources.length > 0 ? (
                <ul className="space-y-3">
                  {result.sources.map((source, index) => (
                    <li key={index} className="group">
                      <a 
                        href={source.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block p-3 bg-white rounded-lg border border-slate-200 hover:border-blue-400 hover:shadow-sm transition-all"
                      >
                        <p className="text-sm font-semibold text-slate-800 group-hover:text-blue-600 line-clamp-2">
                          {source.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-1 truncate">
                          {new URL(source.uri).hostname}
                        </p>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-8 text-slate-400">
                  <p className="text-sm">No direct web sources returned by the analysis tool.</p>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-xs text-slate-400 text-center leading-relaxed">
                  <strong>Disclaimer:</strong> AI can make mistakes. Please check the sources provided above to verify the information independently.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
