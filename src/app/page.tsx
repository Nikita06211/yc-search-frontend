'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { Search, ExternalLink, Sparkles, Loader2 } from 'lucide-react';

interface Match {
  score: number;
  name: string;
  description: string;
  website: string;
}

interface SearchResponse {
  success: boolean;
  matches: Match[];
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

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
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) {
        throw new Error('Failed to fetch results');
      }

      const data: SearchResponse = await res.json();
      if (data.success) {
        setResults(data.matches);
      }
    } catch (error) {
      console.error('Error searching:', error);
      // Handle error appropriately in UI if needed
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl space-y-8 mt-12">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <Badge variant="secondary" className="bg-slate-800 text-amber-500 hover:bg-slate-800 px-4 py-1 rounded-full border-amber-500/20 border">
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

        {/* Search Section */}
        <div className="relative max-w-2xl mx-auto w-full">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-slate-900 rounded-lg p-2 flex flex-col gap-2 border border-slate-800">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about YC companies... (e.g., 'Show me ed-tech startups' or 'Companies hiring engineers')"
                className="w-full bg-transparent border-none text-slate-200 placeholder:text-slate-600 focus:ring-0 resize-none min-h-[100px] p-4 text-base"
              />
              <div className="flex justify-between items-center px-2 pb-2">
                <span className="text-xs text-slate-600">Press <kbd className="bg-slate-800 px-1 rounded text-slate-400">Enter</kbd> to send</span>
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

        {/* Results Section */}
        {searched && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-amber-500">
                {results.length} Companies Found
              </h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white">
                  Detailed
                </Button>
                <Button variant="ghost" size="sm" className="text-slate-500 hover:text-slate-300">
                  Compact
                </Button>
              </div>
            </div>

            <div className="grid gap-4">
              {results.map((company, index) => (
                <Card key={index} className="bg-slate-900 border-slate-800 overflow-hidden hover:border-slate-700 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-slate-100 mb-1">{company.name}</h3>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Sparkles className="w-3 h-3 text-amber-500" />
                          <span>Relevance Score</span>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-slate-950/50 text-amber-500 border-amber-500/20">
                        <Sparkles className="w-3 h-3 mr-1" />
                        Top Match
                      </Badge>
                    </div>

                    <div className="mb-6 flex items-center gap-4">
                      <Progress value={company.score * 100} className="h-2 bg-slate-800" indicatorClassName="bg-amber-500" />
                      <span className="text-sm font-medium text-amber-500 w-12 text-right">
                        {Math.round(company.score * 100)}%
                      </span>
                    </div>

                    <p className="text-slate-400 leading-relaxed mb-6 line-clamp-3">
                      {company.description}
                    </p>

                    <Button
                      variant="default"
                      className="bg-amber-600 hover:bg-amber-700 text-white w-auto"
                      onClick={() => window.open(company.website, '_blank')}
                    >
                      Visit Website
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}

              {results.length === 0 && !loading && (
                <div className="text-center py-12 text-slate-500">
                  No companies found matching your criteria.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
