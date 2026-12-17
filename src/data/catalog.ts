import type { MediaItem } from '../types/media';

const SAMPLE_CDN =
  import.meta.env.VITE_MEDIA_CDN_BASE ??
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample';

export const CURATED_CATALOG: MediaItem[] = [
  {
    id: 'obsidian-horizon',
    title: 'Obsidian Horizon — Brutalist Concrete & Light Studies',
    synopsis:
      'An architectural short film examining monolithic concrete structures across Kyoto and Zurich at blue hour, scored with analog modular tape loops.',
    category: 'Architecture',
    durationSeconds: 596,
    publishedAt: '2026-11-18',
    views: 148200,
    thumbnailUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    streamUrl: `${SAMPLE_CDN}/BigBuckBunny.mp4`,
    aspectLabel: '4K · 24fps',
    featured: true,
    creator: {
      id: 'studio-monolith',
      name: 'Atelier Monolith',
      handle: '@atelier.monolith',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
      subscribersLabel: '210K members',
      verified: true,
    },
    chapters: [
      { id: 'c1', label: 'Preface: Shadow Weight', seconds: 0 },
      { id: 'c2', label: 'Kyoto Courtyard Geometry', seconds: 145 },
      { id: 'c3', label: 'Zurich Concrete Cantilevers', seconds: 340 },
    ],
  },
  {
    id: 'analog-synth-craft',
    title: 'Inside the Brass-Panel Synthesizer Workshop',
    synopsis:
      'Hand-soldering discrete oscillator boards and tuning warm harmonic filters in a Berlin basement studio.',
    category: 'Sound',
    durationSeconds: 653,
    publishedAt: '2026-11-29',
    views: 89400,
    thumbnailUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80',
    streamUrl: `${SAMPLE_CDN}/ElephantsDream.mp4`,
    aspectLabel: 'HD · 60fps',
    creator: {
      id: 'klangwerk',
      name: 'Klangwerk Lab',
      handle: '@klangwerk',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
      subscribersLabel: '94K members',
      verified: true,
    },
    chapters: [
      { id: 'c1', label: 'Circuit Layout', seconds: 0 },
      { id: 'c2', label: 'Filter Calibration', seconds: 210 },
      { id: 'c3', label: 'Live Tape Session', seconds: 420 },
    ],
  },
  {
    id: 'nordic-rail-nights',
    title: 'Midnight Sleeper: Oslo to Bergen in Winter',
    synopsis:
      'Seven hours across frozen alpine plateaus captured on 35mm digital cinema lenses without narration.',
    category: 'Cinema',
    durationSeconds: 888,
    publishedAt: '2026-12-03',
    views: 312900,
    thumbnailUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    streamUrl: `${SAMPLE_CDN}/TearsOfSteel.mp4`,
    aspectLabel: '4K · HDR',
    creator: {
      id: 'nord-frame',
      name: 'NordFrame',
      handle: '@nordframe',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80',
      subscribersLabel: '420K members',
      verified: true,
    },
    chapters: [
      { id: 'c1', label: 'Central Station Departure', seconds: 0 },
      { id: 'c2', label: 'Finse Plateau Crossing', seconds: 310 },
      { id: 'c3', label: 'Fjord Descent', seconds: 615 },
    ],
  },
  {
    id: 'type-grid-systems',
    title: 'Swiss Grid Discipline for Modern Digital Interfaces',
    synopsis:
      'Why hairline borders, tabular numerals, and generous negative space outperform heavy card shadows.',
    category: 'Design',
    durationSeconds: 512,
    publishedAt: '2026-12-06',
    views: 64100,
    thumbnailUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    streamUrl: `${SAMPLE_CDN}/Sintel.mp4`,
    aspectLabel: '1080p',
    creator: {
      id: 'forma-press',
      name: 'Forma Press',
      handle: '@formapress',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80',
      subscribersLabel: '78K members',
      verified: false,
    },
    chapters: [
      { id: 'c1', label: 'Baseline Rhythm', seconds: 0 },
      { id: 'c2', label: 'Monospace Metadata', seconds: 180 },
      { id: 'c3', label: 'Contrast Calibration', seconds: 360 },
    ],
  },
  {
    id: 'silicon-photonics',
    title: 'Optical Interconnects: Moving Data with Photons',
    synopsis:
      'Inside cleanroom lithography labs building laser waveguides for next-generation compute clusters.',
    category: 'Technology',
    durationSeconds: 734,
    publishedAt: '2026-12-10',
    views: 195300,
    thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    streamUrl: `${SAMPLE_CDN}/ForBiggerBlazes.mp4`,
    aspectLabel: '4K · 60fps',
    creator: {
      id: 'core-foundry',
      name: 'Core Foundry',
      handle: '@corefoundry',
      avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80',
      subscribersLabel: '530K members',
      verified: true,
    },
    chapters: [
      { id: 'c1', label: 'Copper Bottleneck', seconds: 0 },
      { id: 'c2', label: 'Waveguide Etching', seconds: 260 },
    ],
  },
  {
    id: 'desert-observatory',
    title: 'Atacama Silence — Life at 5,000 Meters',
    synopsis:
      'A documentary portrait of radio astronomers calibrating millimeter-wave dishes beneath the driest sky on Earth.',
    category: 'Documentary',
    durationSeconds: 940,
    publishedAt: '2026-12-14',
    views: 274500,
    thumbnailUrl: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80',
    streamUrl: `${SAMPLE_CDN}/ForBiggerEscapes.mp4`,
    aspectLabel: '4K · 24fps',
    creator: {
      id: 'meridian-docs',
      name: 'Meridian Docs',
      handle: '@meridiandocs',
      avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=160&q=80',
      subscribersLabel: '310K members',
      verified: true,
    },
    chapters: [
      { id: 'c1', label: 'Chajnantor Plateau', seconds: 0 },
      { id: 'c2', label: 'Cryogenic Receivers', seconds: 320 },
      { id: 'c3', label: 'First Light', seconds: 680 },
    ],
  },
];
