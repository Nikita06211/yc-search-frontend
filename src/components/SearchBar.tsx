'use client';

import { Button } from '@/components/ui/button';
import { Search, Loader2 } from 'lucide-react';

interface SearchBarProps {
  query: string;
  loading: boolean;
  onQueryChange: (value: string) => void;
  onSearch: () => void;
}

export function SearchBar({ query, loading, onQueryChange, onSearch }: SearchBarProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') onSearch();
  };

  return (
    <div className="relative max-w-2xl mx-auto w-full">
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>

        <div className="relative bg-slate-900 rounded-lg p-2 flex flex-col gap-2 border border-slate-800">
          <textarea
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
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
              onClick={onSearch}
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
  );
}

