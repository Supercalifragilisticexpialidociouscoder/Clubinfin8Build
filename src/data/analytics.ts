export const analyticsData = {
  overview: {
    totalMembers: 865,
    totalEvents: 141,
    totalRegistrations: 4230,
    totalCertificates: 1856,
    activeClubs: 8,
    avgAttendance: 78,
  },
  monthlyRegistrations: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    data: [180, 220, 350, 280, 190, 240, 420, 380, 310, 520, 290, 150],
  },
  clubPerformance: {
    labels: ['Technical', 'I&E', 'Media', 'Sports', 'Fin-Lit', 'Cultural', 'Women Emp.', 'Film'],
    members: [156, 98, 134, 187, 112, 210, 145, 86],
    events: [24, 18, 20, 15, 12, 22, 16, 14],
    colors: ['#2563EB', '#DC2626', '#7C3AED', '#059669', '#0891B2', '#EA580C', '#DB2777', '#4F46E5'],
  },
  eventTypes: {
    labels: ['Workshops', 'Competitions', 'Seminars', 'Hackathons', 'Bootcamps', 'Exhibitions'],
    data: [42, 35, 22, 18, 14, 10],
  },
  participationTrend: {
    labels: ['2021', '2022', '2023', '2024', '2025', '2026'],
    data: [320, 580, 890, 1450, 2800, 4230],
  },
  departmentWise: {
    labels: ['CSE', 'IT', 'ECE', 'EEE', 'Mech', 'Civil', 'Others'],
    data: [320, 185, 112, 78, 65, 42, 63],
  },
  recentTrends: [
    { metric: 'New Registrations', value: 142, change: 18, period: 'This Month' },
    { metric: 'Events Conducted', value: 8, change: 12, period: 'This Month' },
    { metric: 'Certificates Issued', value: 234, change: 25, period: 'This Month' },
    { metric: 'Active Members', value: 685, change: -3, period: 'vs Last Month' },
    { metric: 'Avg. Attendance', value: 78, change: 5, period: 'vs Last Month' },
    { metric: 'New Achievements', value: 6, change: 50, period: 'vs Last Month' },
  ],
};
