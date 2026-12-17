export interface CritiqueEntry {
  id: string;
  mediaId: string;
  author: string;
  handle: string;
  createdAt: string;
  body: string;
  upvotes: number;
  timestampRef?: number;
}

export interface WatchNote {
  id: string;
  mediaId: string;
  timestampSeconds: number;
  content: string;
  createdAt: string;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  mediaIds: string[];
  createdAt: string;
}

export type AppRoute =
  | { view: 'feed' }
  | { view: 'watch'; mediaId: string; startAt?: number }
  | { view: 'playlists' }
  | { view: 'settings' };
