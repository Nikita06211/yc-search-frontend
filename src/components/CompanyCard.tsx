'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Sparkles, ExternalLink } from 'lucide-react';
import { Match, ViewMode } from '@/types';
import { cn } from '@/lib/utils';

interface CompanyCardProps {
  company: Match;
  view: ViewMode;
  isTopMatch?: boolean;
}

export function CompanyCard({ company, view, isTopMatch = false }: CompanyCardProps) {
  const score = Math.round(company.score * 100);
  const isGoodMatch = company.score >= 0.35 && company.score < 0.45;
  const isOtherMatch = company.score < 0.35;

  if (view === 'detailed') {
    return (
      <Card className="bg-slate-900 border-slate-800 overflow-hidden hover:border-slate-700 transition-all group relative">
        {isTopMatch && (
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        )}
        <CardContent className="p-6 relative">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-slate-100 mb-1">{company.name}</h3>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Sparkles className={cn(
                  "w-3 h-3",
                  isTopMatch && "text-amber-500",
                  isGoodMatch && "text-orange-500",
                  isOtherMatch && "text-slate-500"
                )} />
                <span>Relevance Score</span>
              </div>
            </div>

            {isTopMatch && (
              <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/10">
                <Sparkles className="w-3 h-3 mr-1" />
                Top Match
              </Badge>
            )}
          </div>

          <div className="mb-6 flex items-center gap-4">
            <Progress
              value={company.score * 100}
              className="h-2 bg-slate-800"
              indicatorClassName={
                isTopMatch
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                  : isGoodMatch
                  ? 'bg-orange-500'
                  : 'bg-slate-500'
              }
            />
            <span className={cn(
              "text-sm font-medium w-12 text-right",
              isTopMatch && "text-amber-500",
              isGoodMatch && "text-orange-500",
              isOtherMatch && "text-slate-400"
            )}>
              {score}%
            </span>
          </div>

          <p className="text-slate-400 leading-relaxed mb-6 line-clamp-3">
            {company.description}
          </p>

          <Button
            onClick={() => window.open(company.website, '_blank')}
            className="bg-amber-600 hover:bg-amber-700 text-white"
          >
            Visit Website <ExternalLink className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Compact view
  return (
    <Card className="bg-slate-900 border-slate-800 hover:border-slate-700 transition-all">
      <CardContent className="p-4 flex justify-between items-center">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-slate-100">{company.name}</h3>
          <p className="text-sm text-slate-500 line-clamp-1">{company.description}</p>
        </div>

        <div className="flex items-center gap-4 ml-4">
          <span className={cn(
            "font-semibold text-sm min-w-[50px] text-right",
            isTopMatch && "text-amber-500",
            isGoodMatch && "text-orange-500",
            isOtherMatch && "text-slate-400"
          )}>
            {score}%
          </span>

          <Button
            size="sm"
            onClick={() => window.open(company.website, '_blank')}
            className="bg-amber-600 hover:bg-amber-700 text-white shrink-0"
          >
            Visit <ExternalLink className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

