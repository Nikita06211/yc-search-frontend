export interface Match {
  score: number;
  name: string;
  description: string;
  website: string;
}

export interface SearchResponse {
  success: boolean;
  matches: Match[];
  total: number;
}

export interface GroupedMatches {
  topMatches: Match[];
  goodMatches: Match[];
  otherMatches: Match[];
}

export type ViewMode = 'detailed' | 'compact';

