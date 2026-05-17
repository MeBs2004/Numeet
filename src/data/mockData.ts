export const features = [
  { icon: 'Calendar', title: 'Calendar Sync', description: 'Two-way sync with Google, Outlook, and Apple Calendar in real time.' },
  { icon: 'Users', title: 'Team Scheduling', description: 'Round-robin, collective, and priority-based team booking flows.' },
  { icon: 'Zap', title: 'Automation', description: 'Workflows, reminders, and follow-ups that run while you focus.' },
  { icon: 'BarChart3', title: 'Analytics', description: 'Conversion funnels, no-show rates, and booking insights at a glance.' },
  { icon: 'Clock', title: 'Availability Controls', description: 'Buffers, minimum notice, and daily limits per event type.' },
  { icon: 'Globe', title: 'Timezone Support', description: 'Detect and display guest timezones worldwide.' },
  { icon: 'Video', title: 'Zoom Integration', description: 'Generate meeting links for every confirmed booking.' },
  { icon: 'LayoutGrid', title: 'Booking Management', description: 'Reschedule, cancel, and manage all meetings from one hub.' },
]

export const steps = [
  { step: 1, title: 'Create Event', description: 'Set duration, availability, and booking questions in seconds.' },
  { step: 2, title: 'Share Booking Link', description: 'Send your personalized link via email, SMS, or embed on your site.' },
  { step: 3, title: 'Get Booked Instantly', description: 'Guests pick a time; you get notified and calendar updates.' },
]

export const testimonials = [
  { name: 'Sarah Chen', role: 'Head of Sales', company: 'TechNova', rating: 5, review: 'NUMEET cut our scheduling back-and-forth by 80%. Clean UI and our reps actually use it.', avatar: 'SC' },
  { name: 'Marcus Webb', role: 'Founder', company: 'PixelFlow', rating: 5, review: 'We switched from Calendly in a week. Team routing and analytics are miles ahead.', avatar: 'MW' },
  { name: 'Elena Rodriguez', role: 'VP Operations', company: 'CloudSync', rating: 5, review: 'Clean, fast, and our clients love the booking experience. Worth every penny.', avatar: 'ER' },
  { name: 'James Park', role: 'Product Lead', company: 'Nexlify', rating: 5, review: 'The dashboard alone sold us. Finally scheduling that matches our brand.', avatar: 'JP' },
  { name: 'Aisha Okonkwo', role: 'CEO', company: 'Innovexa', rating: 5, review: 'Enterprise-grade without enterprise friction. Onboarding took 15 minutes.', avatar: 'AO' },
]

export const dashboardStats = [
  { label: 'Total Bookings', value: 2847, change: '+12.5%', trend: 'up' },
  { label: 'This Week', value: 142, change: '+8.2%', trend: 'up' },
  { label: 'Completion Rate', value: 94, suffix: '%', change: '+2.1%', trend: 'up' },
  { label: 'Avg. Response', value: 2.4, suffix: 'h', change: '-15%', trend: 'down' },
]

export const upcomingMeetings = [
  { id: 1, title: 'Product Demo', guest: 'Alex Morgan', time: 'Today, 2:00 PM', type: '30 Min', status: 'confirmed' },
  { id: 2, title: 'Sales Call', guest: 'Jordan Lee', time: 'Today, 4:30 PM', type: '15 Min', status: 'confirmed' },
  { id: 3, title: 'Consultation', guest: 'Sam Taylor', time: 'Tomorrow, 10:00 AM', type: '1 Hour', status: 'pending' },
  { id: 4, title: 'Team Sync', guest: 'Internal', time: 'Tomorrow, 3:00 PM', type: '30 Min', status: 'confirmed' },
]

export const eventTypes = [
  { id: 1, name: '15 Min Call', duration: 15, color: '#5B4FCF', active: true, bookings: 342 },
  { id: 2, name: '30 Min Meeting', duration: 30, color: '#7B6FD6', active: true, bookings: 521 },
  { id: 3, name: '1 Hour Consultation', duration: 60, color: '#9D93E3', active: true, bookings: 189 },
  { id: 4, name: 'Team Meeting', duration: 45, color: '#0B9B8F', active: false, bookings: 87 },
]

export const integrations = [
  { id: 'google', name: 'Google Calendar', description: 'Sync events and availability with Google Calendar', connected: true, icon: 'Calendar' },
  { id: 'zoom', name: 'Zoom', description: 'Auto-create Zoom meetings for every booking', connected: true, icon: 'Video' },
  { id: 'google-meet', name: 'Google Meet', description: 'Generate Google Meet links for confirmed bookings', connected: false, icon: 'Video' },
  { id: 'teams', name: 'Microsoft Teams', description: 'Teams video calls and calendar sync', connected: false, icon: 'Users' },
]

export const bookingGrowthData = [
  { month: 'Jan', bookings: 420, meetings: 380 },
  { month: 'Feb', bookings: 480, meetings: 440 },
  { month: 'Mar', bookings: 520, meetings: 490 },
  { month: 'Apr', bookings: 610, meetings: 570 },
  { month: 'May', bookings: 720, meetings: 680 },
  { month: 'Jun', bookings: 840, meetings: 790 },
]

export const weeklyMeetingsData = [
  { day: 'Mon', count: 24 },
  { day: 'Tue', count: 32 },
  { day: 'Wed', count: 28 },
  { day: 'Thu', count: 35 },
  { day: 'Fri', count: 22 },
  { day: 'Sat', count: 8 },
  { day: 'Sun', count: 4 },
]

export const eventTypeChartData = [
  { name: '15 Min Call', value: 342 },
  { name: '30 Min Meeting', value: 521 },
  { name: '1 Hour', value: 189 },
  { name: 'Team Meeting', value: 87 },
]

export const conversionData = [
  { stage: 'Views', value: 4200 },
  { stage: 'Started', value: 2100 },
  { stage: 'Selected', value: 1400 },
  { stage: 'Booked', value: 980 },
]

export const recentBookings = [
  { id: 1, guest: 'Emma Wilson', event: '30 Min Meeting', date: 'May 16, 2026', status: 'Confirmed' },
  { id: 2, guest: 'David Kim', event: '15 Min Call', date: 'May 16, 2026', status: 'Confirmed' },
  { id: 3, guest: 'Lisa Brown', event: '1 Hour Consultation', date: 'May 15, 2026', status: 'Completed' },
  { id: 4, guest: 'Ryan Foster', event: '30 Min Meeting', date: 'May 15, 2026', status: 'Cancelled' },
  { id: 5, guest: 'Nina Patel', event: '15 Min Call', date: 'May 14, 2026', status: 'Completed' },
]

export const timeSlots = ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM']

export const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export type AppointmentEventIcon =
  | 'search'
  | 'users'
  | 'puzzle'
  | 'phone'
  | 'user-plus'
  | 'presentation'
  | 'calendar'

export type AppointmentStatus = 'Upcoming' | 'Completed' | 'Cancelled' | 'No-show'

export interface Appointment {
  id: string
  bookingId: string
  timeStart: string
  timeEnd: string
  eventType: string
  eventIcon: AppointmentEventIcon
  hosts: { name: string; initials: string; color: string }[]
  customer: string
  customerEmail?: string
  paymentStatus: 'Free' | 'Paid' | 'Pending'
  status: AppointmentStatus
  meetingLink?: string
  videoProvider?: 'zoom' | 'google-meet' | 'teams' | 'none'
}

export interface AppointmentDateGroup {
  date: string
  appointments: Appointment[]
}

export const appointmentGroups: AppointmentDateGroup[] = [
  {
    date: '02-Nov-2026',
    appointments: [
      {
        id: '1',
        bookingId: 'ZY-00001',
        timeStart: '09:00 am',
        timeEnd: '09:30 am',
        eventType: 'Discovery call',
        eventIcon: 'search',
        hosts: [{ name: 'Bharat Sharma', initials: 'BS', color: '#5B4FCF' }],
        customer: 'Yi',
        paymentStatus: 'Free',
        status: 'Upcoming',
      },
      {
        id: '2',
        bookingId: 'ZY-00002',
        timeStart: '11:00 am',
        timeEnd: '11:45 am',
        eventType: 'Demo call',
        eventIcon: 'users',
        hosts: [{ name: 'Bharat Sharma', initials: 'BS', color: '#5B4FCF' }],
        customer: 'Marcus',
        paymentStatus: 'Free',
        status: 'Upcoming',
      },
      {
        id: '3',
        bookingId: 'ZY-00003',
        timeStart: '02:00 pm',
        timeEnd: '03:00 pm',
        eventType: 'Quarterly business review',
        eventIcon: 'presentation',
        hosts: [{ name: 'Bharat Sharma', initials: 'BS', color: '#5B4FCF' }],
        customer: 'Sarah',
        paymentStatus: 'Free',
        status: 'Upcoming',
      },
    ],
  },
  {
    date: '03-Nov-2026',
    appointments: [
      {
        id: '4',
        bookingId: 'ZY-00004',
        timeStart: '10:00 am',
        timeEnd: '10:30 am',
        eventType: 'Follow-up call',
        eventIcon: 'phone',
        hosts: [{ name: 'Bharat Sharma', initials: 'BS', color: '#5B4FCF' }],
        customer: 'Alex',
        paymentStatus: 'Free',
        status: 'Upcoming',
      },
      {
        id: '5',
        bookingId: 'ZY-00005',
        timeStart: '03:30 pm',
        timeEnd: '04:15 pm',
        eventType: 'Onboarding call',
        eventIcon: 'user-plus',
        hosts: [{ name: 'Bharat Sharma', initials: 'BS', color: '#5B4FCF' }],
        customer: 'Jordan',
        paymentStatus: 'Free',
        status: 'Upcoming',
      },
    ],
  },
  {
    date: '04-Nov-2026',
    appointments: [
      {
        id: '6',
        bookingId: 'ZY-00006',
        timeStart: '01:00 pm',
        timeEnd: '02:00 pm',
        eventType: 'Proposal meeting',
        eventIcon: 'puzzle',
        hosts: [
          { name: 'Bharat Sharma', initials: 'BS', color: '#5B4FCF' },
          { name: 'Sarah Chen', initials: 'SC', color: '#7B6FD6' },
          { name: 'Mike Ross', initials: 'MR', color: '#0B9B8F' },
        ],
        customer: 'Elena',
        paymentStatus: 'Free',
        status: 'Upcoming',
      },
    ],
  },
]

export const pastAppointmentGroups: AppointmentDateGroup[] = [
  {
    date: '28-Oct-2026',
    appointments: [
      {
        id: '7',
        bookingId: 'ZY-00087',
        timeStart: '02:00 pm',
        timeEnd: '02:30 pm',
        eventType: 'Discovery call',
        eventIcon: 'search',
        hosts: [{ name: 'Bharat Sharma', initials: 'BS', color: '#5B4FCF' }],
        customer: 'David',
        paymentStatus: 'Paid',
        status: 'Completed',
      },
    ],
  },
]
