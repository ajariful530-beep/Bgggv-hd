
import React from 'react';
import { PortfolioItem, GradingService } from './types';

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: '1',
    title: 'Midnight Embers',
    category: 'Cinematic Narrative',
    imageUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800',
    afterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    title: 'Luminous Sands',
    category: 'High-End Commercial',
    imageUrl: 'https://images.unsplash.com/photo-1509233725247-49e657c54213?auto=format&fit=crop&q=80&w=800',
    afterUrl: 'https://images.unsplash.com/photo-1509233725247-49e657c54213?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    title: 'Azure Rhythm',
    category: 'Artistic Music Video',
    imageUrl: 'https://images.unsplash.com/photo-1493238792040-d710d73aa2a3?auto=format&fit=crop&q=80&w=800',
    afterUrl: 'https://images.unsplash.com/photo-1493238792040-d710d73aa2a3?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '4',
    title: 'Concrete Soul',
    category: 'Urban Documentary',
    imageUrl: 'https://images.unsplash.com/photo-1449156001931-82830078e514?auto=format&fit=crop&q=80&w=800',
    afterUrl: 'https://images.unsplash.com/photo-1449156001931-82830078e514?auto=format&fit=crop&q=80&w=800',
  },
];

export const SERVICES: GradingService[] = [
  {
    title: 'HDR Mastering',
    description: 'Transformative high dynamic range grading for Dolby Vision and HDR10+ theatrical standards.',
    icon: 'flare'
  },
  {
    title: 'Custom Look Dev',
    description: 'Bespoke LUT creation and emulsion modeling to give your production a unique, signature footprint.',
    icon: 'auto_fix_high'
  },
  {
    title: 'Film Print Emulation',
    description: 'Sophisticated photochemical modeling to replicate the organic texture and grain of classic film stocks.',
    icon: 'movie_filter'
  }
];
