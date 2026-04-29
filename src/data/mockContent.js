import heroImg from '../assets/hero_banner.png';
import socialImg from '../assets/social_engineering.png';
import mainframeImg from '../assets/mainframe_access.png';
import t1 from '../assets/trending_1.png';
import t2 from '../assets/trending_2.png';
import t3 from '../assets/trending_3.png';
import t4 from '../assets/trending_4.png';
import t5 from '../assets/trending_5.png';
import top1 from '../assets/top10_1.png';
import top2 from '../assets/top10_2.png';
import top3 from '../assets/top10_3.png';
import playerPoster from '../assets/player_poster.png';

export const HERO = {
  id: 'quantum-heist',
  badge: 'ORIGINAL',
  track: 'CYBERSECURITY MASTERY • SEASON 1',
  title: 'THE QUANTUM HEIST',
  description:
    'A rogue artificial intelligence has locked down the world\'s financial core. Learn advanced encryption and network penetration through the eyes of a digital insurgent.',
  image: heroImg,
  posterImage: playerPoster,
  videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
};

export const CONTINUE_WATCHING = [
  {
    id: 'social-engineering',
    title: 'SOCIAL ENGINEERING',
    episode: 'S1E4',
    duration: '34min',
    progress: 62,
    image: socialImg,
    description: 'Master psychological manipulation and social hacking techniques.',
  },
  {
    id: 'mainframe-access',
    title: 'MAINFRAME ACCESS',
    episode: 'S1E2',
    duration: '38min',
    progress: 28,
    image: mainframeImg,
    description: 'Breach the most fortified system in the world.',
  },
  {
    id: 'quantum-heist',
    title: 'THE QUANTUM HEIST',
    episode: 'S1E1',
    duration: '48min',
    progress: 45,
    image: heroImg,
    description: 'The heist that started it all.',
  },
];

export const TRENDING = [
  { id: 'tr1', title: 'SILK PROTOCOL', image: t1, rating: '98%' },
  { id: 'tr2', title: 'RED EYE', image: t2, rating: '95%' },
  { id: 'tr3', title: 'VORTEX', image: t3, rating: '91%' },
  { id: 'tr4', title: 'GLOBAL NET', image: t4, rating: '89%' },
  { id: 'tr5', title: 'CHIP BREACH', image: t5, rating: '87%' },
];

export const TOP_10 = [
  { id: 'top1', rank: 1, title: 'BINARY RAIN', image: top1 },
  { id: 'top2', rank: 2, title: 'DATA HEIST', image: top2 },
  { id: 'top3', rank: 3, title: 'CRIMSON CODE', image: top3 },
];

export const EPISODES = [
  {
    id: 'quantum-heist',
    number: 1,
    title: 'The Grid Paradox',
    show: 'The Quantum Heist',
    season: 1,
    duration: 2891, // seconds = 48:11
    description: 'Marcus Zero breaches the Nexus Protocol firewall for the first time.',
    videoSrc: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    poster: playerPoster,
    chapter: 'CHAPTER ONE: THE GRID PARADOX',
  },
];

export function getAllContent() {
  return {
    hero: HERO,
    continueWatching: CONTINUE_WATCHING,
    trending: TRENDING,
    top10: TOP_10,
  };
}

export function getContentById(id) {
  return (
    EPISODES.find((e) => e.id === id) ||
    CONTINUE_WATCHING.find((c) => c.id === id) ||
    TRENDING.find((t) => t.id === id) ||
    TOP_10.find((t) => t.id === id) ||
    null
  );
}
