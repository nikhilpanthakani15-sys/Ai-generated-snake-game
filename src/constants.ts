import { Track } from './types';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'Aether-AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder audio
    duration: 372,
    color: '#00f3ff'
  },
  {
    id: '2',
    title: 'Cyber Dreamscape',
    artist: 'Synth-Mind',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: 425,
    color: '#ff00ff'
  },
  {
    id: '3',
    title: 'Digital Horizon',
    artist: 'Binary Bard',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: 318,
    color: '#39ff14'
  }
];

export const GAME_CONFIG = {
  GRID_SIZE: 20,
  INITIAL_SPEED: 150,
  MIN_SPEED: 60,
  SPEED_INCREMENT: 2
};
