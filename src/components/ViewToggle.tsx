'use client';

import { LayoutGrid, List } from 'lucide-react';
import { ViewMode } from '@/types';

interface ViewToggleProps {
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-1">
      <button
        onClick={() => onViewChange('detailed')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          view === 'detailed'
            ? 'bg-amber-600 text-white shadow-sm'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        <LayoutGrid className="w-4 h-4" />
        Detailed
      </button>
      <button
        onClick={() => onViewChange('compact')}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          view === 'compact'
            ? 'bg-amber-600 text-white shadow-sm'
            : 'text-slate-400 hover:text-slate-200'
        }`}
      >
        <List className="w-4 h-4" />
        Compact
      </button>
    </div>
  );
}

