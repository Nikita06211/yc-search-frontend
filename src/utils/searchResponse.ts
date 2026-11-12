import type { SearchResponse } from '../types';

// Treat JSON as untrusted: failure responses need not contain matches or total.
export function parseSearchResponse(value: unknown, ok: boolean): SearchResponse {
  if (!ok || !value || typeof value !== 'object') throw new Error('Search failed');
  const data = value as Record<string, unknown>;
  if (data.success !== true || !Array.isArray(data.matches) ||
      typeof data.total !== 'number' || !Number.isInteger(data.total) || data.total < 0) {
    throw new Error('Invalid search response');
  }
  const matches = data.matches.map((match: unknown) => {
    if (!match || typeof match !== 'object') throw new Error('Invalid company');
    const company = match as Record<string, unknown>;
    if (typeof company.score !== 'number' || !Number.isFinite(company.score)) {
      throw new Error('Invalid company score');
    }
    return {
      score: company.score,
      name: typeof company.name === 'string' ? company.name : 'Unnamed company',
      description: typeof company.description === 'string' ? company.description : '',
      website: typeof company.website === 'string' ? company.website : '',
    };
  });
  return { success: true, matches, total: data.total };
}
