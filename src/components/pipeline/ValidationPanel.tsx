import React, { useState } from 'react';
import { ValidationReport, ValidationCheckItem } from '../../types';
import {
  ShieldCheck,
  AlertTriangle,
  XCircle,
  CheckCircle2,
  RefreshCw,
  Wrench,
  HelpCircle,
  FileCode,
} from 'lucide-react';

interface ValidationPanelProps {
  report: ValidationReport;
  onRevalidate: () => void;
  onFixAutomatically?: (checkId: string) => void;
  onExplainCheck?: (check: ValidationCheckItem) => void;
  onOpenFile?: (filePath: string, line?: number) => void;
}

export const ValidationPanel: React.FC<ValidationPanelProps> = ({
  report,
  onRevalidate,
  onFixAutomatically,
  onExplainCheck,
  onOpenFile,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [isValidating, setIsValidating] = useState(false);

  const checks = Array.isArray(report?.checks) ? report.checks : [];
  const categories = ['ALL', ...Array.from(new Set(checks.map((c) => c?.category).filter(Boolean)))];

  const filteredChecks = checks.filter(
    (c) => activeCategory === 'ALL' || c.category === activeCategory
  );

  const passedCount = checks.filter((c) => c.status === 'PASSED').length;
  const failedCount = checks.filter((c) => c.status === 'FAILED').length;
  const isOverallPassed = report?.overallStatus === 'VALIDATED';

  const handleRunRevalidation = () => {
    setIsValidating(true);
    setTimeout(() => {
      setIsValidating(false);
      onRevalidate();
    }, 600);
  };

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#111116] overflow-hidden shadow-md font-sans space-y-3 p-4">
      {/* Validation Header */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center ${
              isOverallPassed
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                : 'bg-rose-500/15 text-rose-300 border border-rose-400/30'
            }`}
          >
            {isOverallPassed ? (
              <ShieldCheck size={16} />
            ) : (
              <AlertTriangle size={16} />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-[14px] font-bold text-white tracking-tight">
                Structured Validation Suite
              </h4>
              <span
                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                  isOverallPassed
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                }`}
              >
                {report.overallStatus}
              </span>
            </div>
            <p className="text-[11px] text-zinc-400">{report.summary}</p>
          </div>
        </div>

        <button
          onClick={handleRunRevalidation}
          disabled={isValidating}
          className="h-7 px-3 rounded-lg bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-300 border border-cyan-400/30 text-[11px] font-mono flex items-center gap-1.5 cursor-pointer transition-all shrink-0"
        >
          <RefreshCw
            size={12}
            className={isValidating ? 'animate-spin text-cyan-300' : ''}
          />
          <span>{isValidating ? 'Validating...' : 'Re-run Suite'}</span>
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto text-[11px] font-mono pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`h-6 px-2.5 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-white/[0.12] text-white font-bold border border-white/[0.2]'
                : 'bg-white/[0.03] text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Checks List */}
      <div className="space-y-2 font-mono text-[12px]">
        {filteredChecks.map((check) => {
          const isPassed = check.status === 'PASSED';
          const isFailed = check.status === 'FAILED';

          return (
            <div
              key={check.id}
              className={`p-3 rounded-lg border space-y-1.5 ${
                isFailed
                  ? 'bg-rose-950/20 border-rose-500/30'
                  : 'bg-[#14141c] border-white/[0.06]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {isPassed ? (
                    <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle size={14} className="text-rose-400 shrink-0" />
                  )}
                  <span className="text-white font-semibold">{check.name}</span>
                  <span className="text-[10px] text-zinc-500 bg-white/[0.04] px-1.5 py-0.2 rounded">
                    {check.category}
                  </span>
                </div>

                <span
                  className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                    isPassed
                      ? 'text-emerald-300 bg-emerald-500/10'
                      : 'text-rose-300 bg-rose-500/20'
                  }`}
                >
                  {check.status}
                </span>
              </div>

              <p className="text-zinc-300 text-[11px] font-sans pl-6 leading-relaxed">
                {check.details}
              </p>

              {/* Code link / failure actions */}
              {check.filePath && (
                <div className="pl-6 flex items-center justify-between pt-1 border-t border-white/[0.04]">
                  <button
                    onClick={() => onOpenFile && onOpenFile(check.filePath!, check.lineNumber)}
                    className="text-cyan-300 text-[11px] flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <FileCode size={11} />
                    <span>{check.filePath}:{check.lineNumber || 1}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {onExplainCheck && (
                      <button
                        onClick={() => onExplainCheck(check)}
                        className="text-zinc-400 hover:text-white text-[11px] flex items-center gap-1 cursor-pointer"
                      >
                        <HelpCircle size={11} /> Explain
                      </button>
                    )}
                    {check.fixSuggestion && onFixAutomatically && (
                      <button
                        onClick={() => onFixAutomatically(check.id)}
                        className="px-2 py-0.5 rounded bg-cyan-400/20 text-cyan-300 hover:bg-cyan-400/30 text-[11px] flex items-center gap-1 cursor-pointer font-bold"
                      >
                        <Wrench size={10} /> Fix Automatically
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
