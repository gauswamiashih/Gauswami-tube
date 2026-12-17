export type MediaCategory =
  | 'All'
  | 'Cinema'
  | 'Architecture'
  | 'Design'
  | 'Sound'
  | 'Technology'
  | 'Documentary';

export interface Creator {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  subscribersLabel: string;
  verified: boolean;
}

export interface ChapterMark {
  id: string;
  label: string;
  seconds: number;
}

export interface MediaItem {
  id: string;
  title: string;
  synopsis: string;
  category: Exclude<MediaCategory, 'All'>;
  durationSeconds: number;
  publishedAt: string;
  views: number;
  thumbnailUrl: string;
  streamUrl: string;
  aspectLabel: string;
  featured?: boolean;
  creator: Creator;
  chapters: ChapterMark[];
}
