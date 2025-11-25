'use client';

import { ViewToggle } from './ViewToggle';
import { ViewMode } from '@/types';
import { Loader2 } from 'lucide-react';

interface ResultsHeaderProps {
  total: number;
  startResult: number;
  endResult: number;
  view: ViewMode;
  loading?: boolean;
  onViewChange: (view: ViewMode) => void;
}

export function ResultsHeader({ 
  total, 
  startResult, 
  endResult, 
  view,
  loading = false,
  onViewChange 
}: ResultsHeaderProps) {
  return (
    <div className="flex justify-between items-center">
      <div>
        {loading ? (
          <div className="flex items-center gap-2">
            <Loader2 className="w-6 h-6 text-amber-500 animate-spin" />
            <h2 className="text-2xl font-semibold text-slate-200">
              Searching...
            </h2>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-semibold">
              <span className="text-amber-500">{total}</span> <span className="text-slate-200">Companies Found</span>
            </h2>
            {total > 0 && (
              <p className="text-sm text-slate-500 mt-1">Showing {startResult}-{endResult} of {total} results</p>
            )}
          </>
        )}
      </div>

      {!loading && <ViewToggle view={view} onViewChange={onViewChange} />}
    </div>
  );
}

