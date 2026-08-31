export const reports = [
  {
    id: 'rep-1',
    clubId: 'technical',
    clubName: 'Technical Club',
    eventTitle: 'Code Sprint 3.0',
    date: '2026-07-15',
    status: 'published' as const,
    attendees: 168,
    summary: 'The 3rd edition of Code Sprint saw participation from over 160 students. Participants solved 5 complex algorithmic problems within a 3-hour timeframe.',
    highlights: [
      'Top 3 winners solved all 5 problems under 2 hours.',
      'Introduction of a new problem category: System Design.',
      'Sponsored prizes worth $500 distributed.'
    ]
  },
  {
    id: 'rep-2',
    clubId: 'media',
    clubName: 'Media Club',
    eventTitle: 'Photography & Content Creation Bootcamp',
    date: '2026-07-10',
    status: 'published' as const,
    attendees: 45,
    summary: 'An intensive bootcamp on camera basics, framing, lighting, and post-processing using Adobe Lightroom.',
    highlights: [
      'Hands-on outdoor shoot session.',
      'Guest lecture by professional wildlife photographer.',
      'Best photograph award presented.'
    ]
  },
  {
    id: 'rep-3',
    clubId: 'sports',
    clubName: 'Sports Club',
    eventTitle: 'Inter-Department Football Tournament',
    date: '2026-07-05',
    status: 'draft' as const,
    attendees: 250,
    summary: 'The annual football clash between departments. 16 teams participated over 3 days.',
    highlights: [
      'Computer Science Dept won the tournament.',
      'Over 200 spectators per match.',
      'Fair play award given to Civil Dept.'
    ]
  },
  {
    id: 'rep-4',
    clubId: 'innovation-entrepreneurship',
    clubName: 'Innovation & Entrepreneurship Club',
    eventTitle: 'Startup Pitch Day',
    date: '2026-07-20',
    status: 'published' as const,
    attendees: 15,
    summary: '15 student founders pitched their business models to industry experts for seed funding.',
    highlights: [
      '3 startups received seed funding commitments.',
      'Networking session with 5 local angel investors.',
      'Media coverage by regional business daily.'
    ]
  }
];
