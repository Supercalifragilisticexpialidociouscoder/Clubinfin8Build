export const announcements = [
  {
    id: 'ann-1',
    title: 'Welcome to the new Club Infin8 Platform',
    content: 'We are thrilled to launch the official Club Infin8 digital ecosystem. All event registrations and club activities will now be managed through this portal.',
    type: 'institution' as const,
    date: '2026-07-25',
    priority: 'high' as const,
    author: 'Admin Office'
  },
  {
    id: 'ann-2',
    clubId: 'technical',
    clubName: 'Technical Club',
    title: 'Registrations Open: Full Stack Workshop',
    content: 'Registration for the Full Stack Web Development Workshop is now open. Limited seats available. Book your spot via the events portal.',
    type: 'club' as const,
    date: '2026-07-27',
    priority: 'normal' as const,
    author: 'Arjun Reddy'
  },
  {
    id: 'ann-3',
    clubId: 'sports',
    clubName: 'Sports Club',
    title: 'Football Tournament Schedule Released',
    content: 'The brackets and match schedule for the Inter-Department Football Tournament have been published. Team captains, please check your emails.',
    type: 'club' as const,
    date: '2026-07-26',
    priority: 'normal' as const,
    author: 'Mr. Venkat Reddy'
  },
  {
    id: 'ann-4',
    title: 'Infin8 Access Maintenance',
    content: 'The Infin8 Access authentication system will undergo scheduled maintenance this Sunday from 2 AM to 4 AM. Login services will be unavailable.',
    type: 'institution' as const,
    date: '2026-07-24',
    priority: 'urgent' as const,
    author: 'IT Services'
  },
  {
    id: 'ann-5',
    clubId: 'film',
    clubName: 'Film Club',
    title: 'Call for Short Film Submissions',
    content: 'We are accepting entries for the upcoming Annual Film Festival. Submit your short films (under 15 mins) by August 15th.',
    type: 'club' as const,
    date: '2026-07-20',
    priority: 'normal' as const,
    author: 'Rohan Gupta'
  }
];
