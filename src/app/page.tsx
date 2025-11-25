'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { SearchBar } from '@/components/SearchBar';
import { ResultsHeader } from '@/components/ResultsHeader';
import { ResultsLoadingSkeleton } from '@/components/ResultsLoadingSkeleton';
import { ScoreGroupSection } from '@/components/ScoreGroupSection';
import { Pagination } from '@/components/Pagination';
import { Match, SearchResponse, ViewMode } from '@/types';
import { groupMatchesByScore } from '@/utils/matchUtils';

export default function Home() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [view, setView] = useState<ViewMode>('detailed');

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

  useEffect(() => {
    if (searched) handleSearch();
  }, [page]);

  const groupedMatches = groupMatchesByScore(results);
  const totalPages = Math.ceil(total / limit);
  const startResult = (page - 1) * limit + 1;
  const endResult = Math.min(page * limit, total);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl space-y-8 mt-12">
        <PageHeader />

        <SearchBar
          query={query}
          loading={loading}
          onQueryChange={setQuery}
          onSearch={handleSearch}
        />

        {searched && (
          <>
            {loading ? (
              <ResultsLoadingSkeleton />
            ) : (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <ResultsHeader
                  total={total}
                  startResult={startResult}
                  endResult={endResult}
                  view={view}
                  loading={loading}
                  onViewChange={setView}
                />

                {total > 0 ? (
                  <div className="space-y-8">
                    <ScoreGroupSection
                      title="Top Matches (45%+)"
                      matches={groupedMatches.topMatches}
                      view={view}
                      color="amber"
                      isTopMatch={true}
                    />

                    <ScoreGroupSection
                      title="Good Matches (35-45%)"
                      matches={groupedMatches.goodMatches}
                      view={view}
                      color="orange"
                    />

                    <ScoreGroupSection
                      title="Other Matches (<35%)"
                      matches={groupedMatches.otherMatches}
                      view={view}
                      color="slate"
                    />
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-slate-400 text-lg">No companies found. Try a different search query.</p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {searched && total > limit && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </main>
  );
}
