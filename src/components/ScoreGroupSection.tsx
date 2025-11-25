'use client';

import { Match, ViewMode } from '@/types';
import { CompanyCard } from './CompanyCard';

interface ScoreGroupSectionProps {
  title: string;
  matches: Match[];
  view: ViewMode;
  color: 'amber' | 'orange' | 'slate';
  isTopMatch?: boolean;
}

export function ScoreGroupSection({ 
  title, 
  matches, 
  view, 
  color,
  isTopMatch = false 
}: ScoreGroupSectionProps) {
  if (matches.length === 0) return null;

  const titleColorClass = {
    amber: 'text-amber-500',
    orange: 'text-orange-500',
    slate: 'text-slate-500'
  };

  const gradientColorClass = {
    amber: 'from-amber-500/30',
    orange: 'from-orange-500/30',
    slate: 'from-slate-500/30'
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <h3 className={`text-sm font-semibold ${titleColorClass[color]} uppercase tracking-wider`}>
          {title}
        </h3>
        <div className={`flex-1 h-px bg-gradient-to-r ${gradientColorClass[color]} to-transparent`}></div>
      </div>
      <div className="grid gap-4">
        {matches.map((company, index) => (
          <CompanyCard
            key={index}
            company={company}
            view={view}
            isTopMatch={isTopMatch}
          />
        ))}
      </div>
    </div>
  );
}

