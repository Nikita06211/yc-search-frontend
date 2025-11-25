'use client';

import { Card, CardContent } from '@/components/ui/card';

export function ResultsLoadingSkeleton() {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Skeleton */}
      <div className="flex justify-between items-center">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-slate-800 rounded-lg animate-pulse"></div>
          <div className="h-4 w-64 bg-slate-800 rounded animate-pulse"></div>
        </div>
        <div className="h-10 w-48 bg-slate-800 rounded-lg animate-pulse"></div>
      </div>

      {/* Cards Skeleton */}
      <div className="space-y-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-4">
            <div className="h-5 w-32 bg-slate-800 rounded animate-pulse"></div>
            <div className="grid gap-4">
              {[1, 2].map((j) => (
                <Card key={j} className="bg-slate-900 border-slate-800">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-start">
                        <div className="space-y-2 flex-1">
                          <div className="h-6 w-48 bg-slate-800 rounded animate-pulse"></div>
                          <div className="h-4 w-32 bg-slate-800 rounded animate-pulse"></div>
                        </div>
                        <div className="h-6 w-24 bg-slate-800 rounded animate-pulse"></div>
                      </div>
                      <div className="h-2 w-full bg-slate-800 rounded animate-pulse"></div>
                      <div className="space-y-2">
                        <div className="h-4 w-full bg-slate-800 rounded animate-pulse"></div>
                        <div className="h-4 w-3/4 bg-slate-800 rounded animate-pulse"></div>
                      </div>
                      <div className="h-10 w-32 bg-slate-800 rounded animate-pulse"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

