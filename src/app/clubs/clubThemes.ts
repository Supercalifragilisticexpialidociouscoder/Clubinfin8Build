export type ClubTheme = {
  primary: string;
  secondary: string;
  heroCopy: string;
  visualLanguage: 'technical' | 'innovation' | 'media' | 'sports' | 'financial' | 'cultural' | 'empowerment' | 'film';
};

export const clubThemes: Record<string, ClubTheme> = {
  'technical': {
    primary: '#5B8CFF',
    secondary: '#00E5FF',
    heroCopy: 'BUILD THE FUTURE.',
    visualLanguage: 'technical'
  },
  'innovation-entrepreneurship': {
    primary: '#FF7A45',
    secondary: '#FFD166',
    heroCopy: 'THINK. BUILD. DISRUPT.',
    visualLanguage: 'innovation'
  },
  'media': {
    primary: '#FF3D81',
    secondary: '#A855F7',
    heroCopy: 'TELL STORIES THAT MOVE.',
    visualLanguage: 'media'
  },
  'sports': {
    primary: '#22C55E',
    secondary: '#A3E635',
    heroCopy: 'PLAY. PUSH. PREVAIL.',
    visualLanguage: 'sports'
  },
  'financial-literacy': {
    primary: '#F5B82E',
    secondary: '#84CC16',
    heroCopy: 'KNOW MONEY. OWN YOUR FUTURE.',
    visualLanguage: 'financial'
  },
  'cultural': {
    primary: '#F43F5E',
    secondary: '#FB7185',
    heroCopy: 'CELEBRATE WHAT CONNECTS US.',
    visualLanguage: 'cultural'
  },
  'women-empowerment': {
    primary: '#C026D3',
    secondary: '#F472B6',
    heroCopy: 'RISE. LEAD. EMPOWER.',
    visualLanguage: 'empowerment'
  },
  'film': {
    primary: '#E11D48',
    secondary: '#F97316',
    heroCopy: 'EVERY FRAME TELLS A STORY.',
    visualLanguage: 'film'
  }
};
