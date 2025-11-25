'use client';

import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';

export function PageHeader() {
  return (
    <div className="text-center space-y-4">
      <Badge
        variant="secondary"
        className="bg-slate-800 text-amber-500 hover:bg-slate-800 px-4 py-1 rounded-full border-amber-500/20 border"
      >
        <Sparkles className="w-3 h-3 mr-2" />
        Powered by AI
      </Badge>

      <h1 className="text-5xl font-bold tracking-tight">
        Explore <span className="text-amber-500">YC Companies</span>
      </h1>

      <p className="text-slate-400 text-lg max-w-2xl mx-auto">
        Chat with our AI to discover Y Combinator startups. Get instant insights,
        company descriptions, and relevance scores.
      </p>
    </div>
  );
}

