export const dashboardMetrics = {
  students_active: 120,
  avg_mood_score: 6.2,
  high_risk_cases: 8
};

export const counsellorSlots = [
  { id: 1, date: '2025-01-15', time: '10:00 AM', status: 'available', counsellor: 'Dr. Sarah Johnson' },
  { id: 2, date: '2025-01-15', time: '2:00 PM', status: 'booked', counsellor: 'Dr. Mike Chen' },
  { id: 3, date: '2025-01-16', time: '11:00 AM', status: 'available', counsellor: 'Dr. Emily Davis' },
  { id: 4, date: '2025-01-16', time: '3:00 PM', status: 'available', counsellor: 'Dr. Sarah Johnson' },
  { id: 5, date: '2025-01-17', time: '9:00 AM', status: 'booked', counsellor: 'Dr. Mike Chen' },
];

export const resources = {
  videos: [
    { id: 1, title: 'Mindful Breathing Techniques', duration: '10:30', thumbnail: '/api/placeholder/300/200' },
    { id: 2, title: 'Managing Anxiety', duration: '15:45', thumbnail: '/api/placeholder/300/200' },
    { id: 3, title: 'Sleep Better Tonight', duration: '12:20', thumbnail: '/api/placeholder/300/200' },
  ],
  audio: [
    { id: 1, title: 'Meditation for Beginners', duration: '20:00', file: 'meditation.mp3' },
    { id: 2, title: 'Nature Sounds for Relaxation', duration: '30:00', file: 'nature_sounds.mp3' },
    { id: 3, title: 'Guided Body Scan', duration: '25:15', file: 'body_scan.mp3' },
  ],
  guides: [
    { id: 1, title: 'Stress Management Guide', pages: 24, file: 'stress_guide.pdf' },
    { id: 2, title: 'Building Resilience', pages: 18, file: 'resilience_guide.pdf' },
    { id: 3, title: 'Healthy Sleep Habits', pages: 12, file: 'sleep_guide.pdf' },
  ]
};

export const chartData = [
  { name: 'Mon', mood: 6.5, sessions: 45 },
  { name: 'Tue', mood: 5.8, sessions: 52 },
  { name: 'Wed', mood: 6.2, sessions: 38 },
  { name: 'Thu', mood: 7.1, sessions: 61 },
  { name: 'Fri', mood: 6.8, sessions: 48 },
  { name: 'Sat', mood: 7.3, sessions: 35 },
  { name: 'Sun', mood: 6.9, sessions: 42 },
];