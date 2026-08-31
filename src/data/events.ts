export type EventType = {
  id: string;
  clubId: string;
  clubName: string;
  title: string;
  description: string;
  longDescription: string;
  type: string;
  date: string;
  endDate?: string;
  time: string;
  venue: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  registrationStatus: 'open' | 'closed' | 'full';
  participantCount: number;
  maxParticipants: number;
  eligibility: string;
  tags: string[];
  schedule: { time: string; activity: string; }[];
  speakers: { name: string; designation?: string; topic?: string; }[];
  rules: string[];
  organizers: { name: string; role: string; contact: string; }[];
};

export const events: EventType[] = [
  {
    id: 'evt-001',
    clubId: 'technical',
    clubName: 'Technical Club',
    title: 'Full Stack Web Development Workshop',
    description: 'Learn modern web development using React, Next.js, and Node.js.',
    longDescription: 'A comprehensive 2-day workshop covering everything from frontend UI design to backend API creation and database integration. Perfect for beginners and intermediate developers.',
    type: 'Workshop',
    date: '2026-08-15',
    time: '10:00 AM - 4:00 PM',
    venue: 'Main Auditorium',
    status: 'upcoming',
    registrationStatus: 'open',
    participantCount: 120,
    maxParticipants: 200,
    eligibility: 'All Years',
    tags: ['Web Dev', 'React', 'Coding'],
    schedule: [
      { time: '10:00 AM', activity: 'Introduction to Web Dev' },
      { time: '11:30 AM', activity: 'React Basics' },
      { time: '02:00 PM', activity: 'Backend with Node.js' }
    ],
    speakers: [
      { name: 'Arjun Reddy', designation: 'Tech Lead', topic: 'Modern Web Architecture' }
    ],
    rules: [
      'Bring your own laptop',
      'Pre-install Node.js and VS Code',
      'Basic HTML/CSS knowledge required'
    ],
    organizers: [
      { name: 'Dr. Ramesh Kumar', role: 'Faculty Coordinator', contact: 'ramesh.k@clubinfin8.edu' }
    ]
  },
  {
    id: 'evt-002',
    clubId: 'media',
    clubName: 'Media Club',
    title: 'Photography & Content Creation Bootcamp',
    description: 'Master the art of photography and digital storytelling.',
    longDescription: 'Join us for an intensive bootcamp on camera basics, framing, lighting, and post-processing using Adobe Lightroom and Premiere Pro.',
    type: 'Bootcamp',
    date: '2026-08-20',
    time: '09:00 AM - 5:00 PM',
    venue: 'Media Lab, Block B',
    status: 'upcoming',
    registrationStatus: 'open',
    participantCount: 45,
    maxParticipants: 50,
    eligibility: 'All Years',
    tags: ['Photography', 'Editing', 'Media'],
    schedule: [
      { time: '09:00 AM', activity: 'Camera Basics' },
      { time: '01:00 PM', activity: 'Outdoor Shoot' },
      { time: '03:00 PM', activity: 'Editing Session' }
    ],
    speakers: [],
    rules: ['DSLR or good smartphone camera required'],
    organizers: [
      { name: 'Karthik Iyer', role: 'Student Lead', contact: 'media@clubinfin8.edu' }
    ]
  },
  {
    id: 'evt-003',
    clubId: 'sports',
    clubName: 'Sports Club',
    title: 'Inter-Department Football Tournament',
    description: 'The annual football clash between departments.',
    longDescription: 'Cheer for your department in the most anticipated football tournament of the year. 16 teams, 1 champion.',
    type: 'Tournament',
    date: '2026-08-25',
    endDate: '2026-08-28',
    time: '04:00 PM - 07:00 PM',
    venue: 'Main Ground',
    status: 'upcoming',
    registrationStatus: 'closed',
    participantCount: 16,
    maxParticipants: 16,
    eligibility: 'Registered Teams Only',
    tags: ['Football', 'Sports', 'Tournament'],
    schedule: [],
    speakers: [],
    rules: ['Standard FIFA rules apply', 'Department ID card mandatory'],
    organizers: [
      { name: 'Mr. Venkat Reddy', role: 'Sports Director', contact: 'sports@clubinfin8.edu' }
    ]
  },
  {
    id: 'evt-004',
    clubId: 'financial-literacy',
    clubName: 'Financial Literacy Club',
    title: 'Stock Market Basics',
    description: 'An introductory seminar on equity investing and trading.',
    longDescription: 'Learn how the stock market works, how to analyze companies, and the basics of building a long-term investment portfolio.',
    type: 'Seminar',
    date: '2026-07-28',
    time: '02:00 PM - 04:00 PM',
    venue: 'Seminar Hall 1',
    status: 'ongoing',
    registrationStatus: 'full',
    participantCount: 100,
    maxParticipants: 100,
    eligibility: 'All Years',
    tags: ['Finance', 'Investing', 'Stocks'],
    schedule: [],
    speakers: [
      { name: 'Dr. Meena Gupta', designation: 'Finance Professor', topic: 'Introduction to Markets' }
    ],
    rules: [],
    organizers: [
      { name: 'Neha Singh', role: 'President', contact: 'finance@clubinfin8.edu' }
    ]
  },
  {
    id: 'evt-005',
    clubId: 'innovation-entrepreneurship',
    clubName: 'Innovation & Entrepreneurship Club',
    title: 'Startup Pitch Day',
    description: 'Pitch your startup ideas to a panel of investors and mentors.',
    longDescription: 'The flagship event of the I&E Club. Student founders get 5 minutes to pitch their business models to industry experts for a chance to win seed funding.',
    type: 'Competition',
    date: '2026-07-20',
    time: '10:00 AM - 05:00 PM',
    venue: 'Incubation Center',
    status: 'completed',
    registrationStatus: 'closed',
    participantCount: 15,
    maxParticipants: 15,
    eligibility: 'Shortlisted Startups',
    tags: ['Startup', 'Pitch', 'Business'],
    schedule: [],
    speakers: [],
    rules: [],
    organizers: [
      { name: 'Priya Menon', role: 'President', contact: 'ie@clubinfin8.edu' }
    ]
  },
  {
    id: 'evt-006',
    clubId: 'film',
    clubName: 'Film Club',
    title: 'Short Film Screening',
    description: 'Screening of top 10 campus short films.',
    longDescription: 'Grab some popcorn and enjoy the creativity of our student filmmakers as we screen the best short films produced this semester.',
    type: 'Screening',
    date: '2026-07-22',
    time: '06:00 PM - 08:00 PM',
    venue: 'Open Air Theatre',
    status: 'completed',
    registrationStatus: 'closed',
    participantCount: 250,
    maxParticipants: 300,
    eligibility: 'Open to All',
    tags: ['Film', 'Entertainment', 'Screening'],
    schedule: [],
    speakers: [],
    rules: [],
    organizers: [
      { name: 'Rohan Gupta', role: 'President', contact: 'film@clubinfin8.edu' }
    ]
  },
  {
    id: 'evt-007',
    clubId: 'cultural',
    clubName: 'Cultural Club',
    title: 'Annual Cultural Fest',
    description: 'The biggest cultural extravaganza of the year.',
    longDescription: 'Three days of music, dance, art, and celebrations. Join us for the most awaited event of the academic year.',
    type: 'Fest',
    date: '2026-03-20',
    endDate: '2026-03-22',
    time: '09:00 AM - 10:00 PM',
    venue: 'Entire Campus',
    status: 'completed',
    registrationStatus: 'closed',
    participantCount: 2000,
    maxParticipants: 2000,
    eligibility: 'Open to All',
    tags: ['Fest', 'Cultural', 'Dance', 'Music'],
    schedule: [],
    speakers: [],
    rules: [],
    organizers: [
      { name: 'Aditi Verma', role: 'President', contact: 'cultural@clubinfin8.edu' }
    ]
  },
  {
    id: 'evt-008',
    clubId: 'women-empowerment',
    clubName: 'Women Empowerment Club',
    title: 'Women in Leadership Summit',
    description: 'Inspiring talks by female leaders across industries.',
    longDescription: 'A day of networking, panel discussions, and inspiring talks from successful female alumni and industry leaders.',
    type: 'Summit',
    date: '2026-07-18',
    time: '10:00 AM - 03:00 PM',
    venue: 'Conference Hall',
    status: 'completed',
    registrationStatus: 'closed',
    participantCount: 150,
    maxParticipants: 150,
    eligibility: 'Open to All',
    tags: ['Leadership', 'Women', 'Summit'],
    schedule: [],
    speakers: [],
    rules: [],
    organizers: [
      { name: 'Sneha Patel', role: 'President', contact: 'wec@clubinfin8.edu' }
    ]
  }
];

export function getEventsByClub(clubId: string) {
  return events.filter(e => e.clubId === clubId);
}

export function getEventById(id: string) {
  return events.find(e => e.id === id);
}
