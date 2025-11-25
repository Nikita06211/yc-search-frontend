'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Search, ExternalLink, Sparkles, Loader2, LayoutGrid, List, ChevronLeft, ChevronRight } from 'lucide-react';

interface Match {
  score: number;
  name: string;
  description: string;
  website: string;
}

interface SearchResponse {
  success: boolean;
  matches: Match[];
  total: number;
}

interface GroupedMatches {
  topMatches: Match[];
  goodMatches: Match[];
  otherMatches: Match[];
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [view, setView] = useState<'detailed' | 'compact'>('detailed');

  const handleSearch = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

      if (!baseUrl) {
        console.error('NEXT_PUBLIC_BASE_URL is not defined');
        return;
      }

      const res = await fetch(`${baseUrl}/search`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, page, limit }),
      });

      const data: SearchResponse = await res.json();
      setResults(data.matches);
      setTotal(data.total);


      if (!res.ok) throw new Error('Failed to fetch results');
      if (data.success) {
        setResults(data.matches);
      }
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  useEffect(() => {
    if (searched) handleSearch();
  }, [page]);

  // Group matches by score
  const groupMatchesByScore = (matches: Match[]): GroupedMatches => {
    return {
      topMatches: matches.filter(m => m.score >= 0.45),
      goodMatches: matches.filter(m => m.score >= 0.35 && m.score < 0.45),
      otherMatches: matches.filter(m => m.score < 0.35)
    };
  };

  const groupedMatches = groupMatchesByScore(results);
  const totalPages = Math.ceil(total / limit);
  const startResult = (page - 1) * limit + 1;
  const endResult = Math.min(page * limit, total);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl space-y-8 mt-12">

        {/* Header */}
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

        {/* Search box */}
        <div className="relative max-w-2xl mx-auto w-full">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>

            <div className="relative bg-slate-900 rounded-lg p-2 flex flex-col gap-2 border border-slate-800">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about YC companies..."
                className="w-full bg-transparent border-none text-slate-200 placeholder:text-slate-600 
                           focus:ring-0 resize-none min-h-[100px] p-4 text-base"
              />

              <div className="flex justify-between items-center px-2 pb-2">
                <span className="text-xs text-slate-600">
                  Press <kbd className="bg-slate-800 px-1 rounded text-slate-400">Enter</kbd> to send
                </span>

                <Button
                  onClick={handleSearch}
                  disabled={loading}
                  className="bg-amber-600 hover:bg-amber-700 text-white font-medium px-6"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Search className="w-4 h-4 mr-2" />}
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        {searched && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-semibold">
                  <span className="text-amber-500">{total}</span> <span className="text-slate-200">Companies Found</span>
                </h2>
                <p className="text-sm text-slate-500 mt-1">Showing {startResult}-{endResult} of {total} results</p>
              </div>

              <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-1">
                <button
                  onClick={() => setView('detailed')}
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
                  onClick={() => setView('compact')}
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
            </div>

            {/* Score-based Grouping */}
            <div className="space-y-8">
              {/* Top Matches */}
              {groupedMatches.topMatches.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-semibold text-amber-500 uppercase tracking-wider">
                      Top Matches (45%+)
                    </h3>
                    <div className="flex-1 h-px bg-gradient-to-r from-amber-500/30 to-transparent"></div>
                  </div>
                  <div className="grid gap-4">
                    {groupedMatches.topMatches.map((company, index) =>
                      view === 'detailed' ? (
                        <Card
                          key={index}
                          className="bg-slate-900 border-slate-800 overflow-hidden hover:border-slate-700 transition-all group relative"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          <CardContent className="p-6 relative">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="text-xl font-bold text-slate-100 mb-1">{company.name}</h3>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                  <Sparkles className="w-3 h-3 text-amber-500" />
                                  <span>Relevance Score</span>
                                </div>
                              </div>

                              <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/10">
                                <Sparkles className="w-3 h-3 mr-1" />
                                Top Match
                              </Badge>
                            </div>

                            <div className="mb-6 flex items-center gap-4">
                              <Progress
                                value={company.score * 100}
                                className="h-2 bg-slate-800"
                                indicatorClassName="bg-gradient-to-r from-amber-500 to-orange-500"
                              />
                              <span className="text-sm font-medium text-amber-500 w-12 text-right">
                                {Math.round(company.score * 100)}%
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
                      ) : (
                        <Card key={index} className="bg-slate-900 border-slate-800 hover:border-slate-700 transition-all group">
                          <CardContent className="p-4 flex justify-between items-center">
                            <div className="flex-1 min-w-0">
                              <h3 className="text-lg font-semibold text-slate-100">{company.name}</h3>
                              <p className="text-sm text-slate-500 line-clamp-1">{company.description}</p>
                            </div>

                            <div className="flex items-center gap-4 ml-4">
                              <span className="text-amber-500 font-semibold text-sm min-w-[50px] text-right">
                                {Math.round(company.score * 100)}%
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
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Good Matches */}
              {groupedMatches.goodMatches.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-semibold text-orange-500 uppercase tracking-wider">
                      Good Matches (35-45%)
                    </h3>
                    <div className="flex-1 h-px bg-gradient-to-r from-orange-500/30 to-transparent"></div>
                  </div>
                  <div className="grid gap-4">
                    {groupedMatches.goodMatches.map((company, index) =>
                      view === 'detailed' ? (
                        <Card
                          key={index}
                          className="bg-slate-900 border-slate-800 overflow-hidden hover:border-slate-700 transition-all group"
                        >
                          <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="text-xl font-bold text-slate-100 mb-1">{company.name}</h3>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                  <Sparkles className="w-3 h-3 text-orange-500" />
                                  <span>Relevance Score</span>
                                </div>
                              </div>
                            </div>

                            <div className="mb-6 flex items-center gap-4">
                              <Progress
                                value={company.score * 100}
                                className="h-2 bg-slate-800"
                                indicatorClassName="bg-orange-500"
                              />
                              <span className="text-sm font-medium text-orange-500 w-12 text-right">
                                {Math.round(company.score * 100)}%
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
                      ) : (
                        <Card key={index} className="bg-slate-900 border-slate-800 hover:border-slate-700 transition-all">
                          <CardContent className="p-4 flex justify-between items-center">
                            <div className="flex-1 min-w-0">
                              <h3 className="text-lg font-semibold text-slate-100">{company.name}</h3>
                              <p className="text-sm text-slate-500 line-clamp-1">{company.description}</p>
                            </div>

                            <div className="flex items-center gap-4 ml-4">
                              <span className="text-orange-500 font-semibold text-sm min-w-[50px] text-right">
                                {Math.round(company.score * 100)}%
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
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Other Matches */}
              {groupedMatches.otherMatches.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                      Other Matches (&lt;35%)
                    </h3>
                    <div className="flex-1 h-px bg-gradient-to-r from-slate-500/30 to-transparent"></div>
                  </div>
                  <div className="grid gap-4">
                    {groupedMatches.otherMatches.map((company, index) =>
                      view === 'detailed' ? (
                        <Card
                          key={index}
                          className="bg-slate-900 border-slate-800 overflow-hidden hover:border-slate-700 transition-all group"
                        >
                          <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h3 className="text-xl font-bold text-slate-100 mb-1">{company.name}</h3>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                  <Sparkles className="w-3 h-3 text-slate-500" />
                                  <span>Relevance Score</span>
                                </div>
                              </div>
                            </div>

                            <div className="mb-6 flex items-center gap-4">
                              <Progress
                                value={company.score * 100}
                                className="h-2 bg-slate-800"
                                indicatorClassName="bg-slate-500"
                              />
                              <span className="text-sm font-medium text-slate-400 w-12 text-right">
                                {Math.round(company.score * 100)}%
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
                      ) : (
                        <Card key={index} className="bg-slate-900 border-slate-800 hover:border-slate-700 transition-all">
                          <CardContent className="p-4 flex justify-between items-center">
                            <div className="flex-1 min-w-0">
                              <h3 className="text-lg font-semibold text-slate-100">{company.name}</h3>
                              <p className="text-sm text-slate-500 line-clamp-1">{company.description}</p>
                            </div>

                            <div className="flex items-center gap-4 ml-4">
                              <span className="text-slate-400 font-semibold text-sm min-w-[50px] text-right">
                                {Math.round(company.score * 100)}%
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
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {/* Pagination */}
      {searched && total > limit && (
        <div className="flex justify-center items-center gap-2 mt-8 pb-8">
          <button
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              page === 1
                ? 'text-slate-600 cursor-not-allowed'
                : 'text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
              // Show first page, last page, current page, and pages around current
              if (
                pageNum === 1 ||
                pageNum === totalPages ||
                (pageNum >= page - 1 && pageNum <= page + 1)
              ) {
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`min-w-[40px] h-10 px-3 rounded-lg text-sm font-medium transition-all ${
                      pageNum === page
                        ? 'bg-amber-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              } else if (pageNum === page - 2 || pageNum === page + 2) {
                return (
                  <span key={pageNum} className="text-slate-600 px-2">
                    ...
                  </span>
                );
              }
              return null;
            })}
          </div>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage(p => p + 1)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              page >= totalPages
                ? 'text-slate-600 cursor-not-allowed'
                : 'text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </main>
  );
}
