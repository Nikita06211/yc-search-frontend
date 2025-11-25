'use client';

import { ViewToggle } from './ViewToggle';
import { ViewMode } from '@/types';

interface ResultsHeaderProps {
  total: number;
  startResult: number;
  endResult: number;
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export function ResultsHeader({ 
  total, 
  startResult, 
  endResult, 
  view, 
  onViewChange 
}: ResultsHeaderProps) {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-semibold">
          <span className="text-amber-500">{total}</span> <span className="text-slate-200">Companies Found</span>
        </h2>
        <p className="text-sm text-slate-500 mt-1">Showing {startResult}-{endResult} of {total} results</p>
      </div>

      <ViewToggle view={view} onViewChange={onViewChange} />
    </div>
  );
}

