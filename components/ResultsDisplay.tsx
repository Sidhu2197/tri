import React from 'react';
import type { ErrorInfo } from '../types';
import { CodeBracketIcon, LightBulbIcon, ExclamationTriangleIcon } from './icons/MiscIcons';

const getIcon = (type: ErrorInfo['errorType']) => {
  switch (type) {
    case 'Error':
      return <ExclamationTriangleIcon className="w-6 h-6 text-red-400" />;
    case 'Warning':
      return <ExclamationTriangleIcon className="w-6 h-6 text-yellow-400" />;
    case 'Suggestion':
      return <LightBulbIcon className="w-6 h-6 text-sky-400" />;
    default:
      return null;
  }
};

const getBorderColor = (type: ErrorInfo['errorType']) => {
  switch (type) {
    case 'Error':
      return 'border-red-600/50';
    case 'Warning':
      return 'border-yellow-600/50';
    case 'Suggestion':
      return 'border-sky-600/50';
    default:
      return 'border-slate-700';
  }
};

const ResultsDisplay: React.FC<{ results: ErrorInfo[] }> = ({ results }) => {
  if (results.length === 0) {
    return (
      <div className="mt-8 bg-slate-800 border border-slate-700 rounded-lg p-6 text-center">
        <h2 className="text-xl font-semibold text-green-400 mb-2">Analysis Complete!</h2>
        <p className="text-slate-400">No major errors or warnings found in this project. It looks clean!</p>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-6">
      <h2 className="text-2xl font-bold text-white tracking-tight">Analysis Results</h2>
      <div className="space-y-4">
        {results.map((item, index) => (
          <div key={index} className={`bg-slate-800/50 border ${getBorderColor(item.errorType)} rounded-lg overflow-hidden shadow-lg`}>
            <div className="p-4 sm:p-5">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  {getIcon(item.errorType)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold uppercase tracking-wider text-slate-400">{item.errorType}</span>
                  </div>
                  <p className="mt-1 text-lg font-semibold text-slate-100">{item.description}</p>
                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-500 font-mono">
                    <CodeBracketIcon className="w-5 h-5" />
                    <span>{item.filePath}</span>
                    {item.lineNumber && <span>:L{item.lineNumber}</span>}
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-700/50">
                <p className="text-slate-300 whitespace-pre-wrap"><span className="font-semibold text-cyan-400">Suggestion: </span>{item.suggestion}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultsDisplay;
