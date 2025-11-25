import { Match, GroupedMatches } from '@/types';

export const groupMatchesByScore = (matches: Match[]): GroupedMatches => {
  return {
    topMatches: matches.filter(m => m.score >= 0.45),
    goodMatches: matches.filter(m => m.score >= 0.35 && m.score < 0.45),
    otherMatches: matches.filter(m => m.score < 0.35)
  };
};

