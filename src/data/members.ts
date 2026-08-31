export const mockStudentProfile = {
  id: 'stu-001',
  name: 'Arjun Reddy',
  rollNumber: '24XX1A0501',
  department: 'Computer Science & Engineering',
  year: '3rd Year',
  email: 'arjun.r@clubinfin8.edu',
  profileColor: '#2563EB',
  clubs: [
    { clubId: 'technical', clubName: 'Technical Club', role: 'President', joinedDate: '2024-09-10' },
    { clubId: 'sports', clubName: 'Sports Club', role: 'Member', joinedDate: '2024-10-15' }
  ],
  eventsAttended: [
    { eventId: 'evt-001', eventTitle: 'Full Stack Web Development Workshop', date: '2026-08-15', status: 'registered' as const },
    { eventId: 'evt-003', eventTitle: 'Inter-Department Football Tournament', date: '2026-08-25', status: 'attended' as const }
  ],
  certificates: [
    { id: 'INF8-2026-001', title: 'Winner - Code Sprint 3.0', issuedDate: '2026-07-15', eventName: 'Code Sprint 3.0', type: 'Winner' }
  ],
  achievements: [
    'Smart India Hackathon Finalist',
    'Code Sprint 3.0 Winner'
  ]
};
