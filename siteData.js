import logo from '../assets/images/logo.png';

export const SITE_STORY = {
  id: 'atma-rekha',
  title: 'Atma Rekha',
  author: 'Atma Rekha Team',
  category: 'Fantasy',
  status: 'Work in Progress',
  coverImage: logo,
  description:
    'In an age when divine light has long faded, two destined souls rise against the return of the ancient Asurs.',
  likes: 0,
};

export const CHAPTERS = [
  'Ghar Ki Chhaya',
  'Raat Ka Pashchima',
  'Khamoshi Ka Saaya',
  'Aakasmik Mulaqat',
  'Van Ka Rahasya',
  'Jagrit Astitva',
  'Gehraaiyon Ki Pukar',
  'Prakaash Ke Antargat',
].map((title, index) => ({
  id: `atma-rekha-${index + 1}`,
  _id: `atma-rekha-${index + 1}`,
  chapterNumber: index + 1,
  title,
  createdAt: new Date(2026, 0, index + 1).toISOString(),
  pages: [],
  pdfUrl: null,
}));

export const ANNOUNCEMENTS = [
  {
    id: 'launch',
    title: 'Atma Rekha is taking shape',
    content:
      'The website is being prepared as the home for the manga, its chapters, lore, and future community features.',
    createdAt: new Date(2026, 7, 1).toISOString(),
  },
  {
    id: 'supabase-ready',
    title: 'A clean foundation for the next phase',
    content:
      'The frontend is now independent from the old Express/MongoDB server. Supabase can be connected later without carrying the legacy backend forward.',
    createdAt: new Date(2026, 7, 8).toISOString(),
  },
];
