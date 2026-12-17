import type { MediaCategory } from '../types/media';
import type { CritiqueEntry } from '../types/workspace';

export const MEDIA_CATEGORIES: MediaCategory[] = [
  'All',
  'Cinema',
  'Architecture',
  'Design',
  'Sound',
  'Technology',
  'Documentary',
];

export const INITIAL_CRITIQUES: CritiqueEntry[] = [
  {
    id: 'cr-1',
    mediaId: 'obsidian-horizon',
    author: 'Elena Vance',
    handle: '@elenavance',
    createdAt: '2d ago',
    body: 'The way natural twilight hits the raw board-formed concrete at 02:25 feels almost sculptural.',
    upvotes: 42,
    timestampRef: 145,
  },
  {
    id: 'cr-2',
    mediaId: 'obsidian-horizon',
    author: 'Kenji Takahashi',
    handle: '@kenjit',
    createdAt: '1d ago',
    body: 'Cleanest pacing I have seen all month. No rushed cuts, just pure spatial awareness.',
    upvotes: 19,
  },
  {
    id: 'cr-3',
    mediaId: 'nordic-rail-nights',
    author: 'Soren Lindqvist',
    handle: '@slindqvist',
    createdAt: '3d ago',
    body: 'Watching this in Focus Mode with headphones on is genuinely meditative.',
    upvotes: 64,
    timestampRef: 310,
  },
];
