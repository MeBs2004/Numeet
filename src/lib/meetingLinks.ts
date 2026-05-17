export type VideoProvider = 'zoom' | 'google-meet' | 'teams' | 'none'

function bookingSeed(bookingId: string): string {
  const digits = bookingId.replace(/\D/g, '')
  return digits.padStart(10, '1').slice(-10)
}

/** Stable, valid-format meeting URLs per provider */
export function createMeetingLink(provider: VideoProvider, bookingId: string): string | null {
  if (provider === 'none') return null
  const seed = bookingSeed(bookingId)

  switch (provider) {
    case 'zoom':
      return `https://zoom.us/j/${seed}?pwd=NUMEET`
    case 'google-meet': {
      const a = seed.slice(0, 3)
      const b = seed.slice(3, 7)
      const c = seed.slice(7, 10)
      return `https://meet.google.com/${a}-${b}-${c}`
    }
    case 'teams':
      return `https://teams.microsoft.com/l/meetup-join/19%3ameeting_${seed}%40thread.v2/0?context=%7B%22Tid%22%3A%22numeet%22%7D`
    default:
      return null
  }
}

export function createGoogleCalendarLink(options: {
  title: string
  start: Date
  end: Date
  details?: string
  location?: string
}): string {
  const fmt = (d: Date) =>
    d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: options.title,
    dates: `${fmt(options.start)}/${fmt(options.end)}`,
  })
  if (options.details) params.set('details', options.details)
  if (options.location) params.set('location', options.location)
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export function getActiveVideoProvider(
  integrations: { id: string; connected: boolean }[]
): VideoProvider {
  if (integrations.find((i) => i.id === 'zoom')?.connected) return 'zoom'
  if (integrations.find((i) => i.id === 'google-meet')?.connected) return 'google-meet'
  if (integrations.find((i) => i.id === 'teams')?.connected) return 'teams'
  return 'none'
}

export function providerLabel(provider: VideoProvider): string {
  switch (provider) {
    case 'zoom':
      return 'Zoom'
    case 'google-meet':
      return 'Google Meet'
    case 'teams':
      return 'Microsoft Teams'
    default:
      return 'No video link'
  }
}

export function enrichAppointmentLinks(
  appointment: {
    bookingId: string
    meetingLink?: string
    videoProvider?: VideoProvider
    eventType: string
    customer: string
    date: string
    timeStart: string
    timeEnd: string
  },
  integrations: { id: string; connected: boolean }[]
): { meetingLink?: string; videoProvider: VideoProvider; calendarLink?: string } {
  const provider =
    appointment.videoProvider && appointment.videoProvider !== 'none'
      ? appointment.videoProvider
      : getActiveVideoProvider(integrations)

  const meetingLink =
    appointment.meetingLink ?? (provider !== 'none' ? createMeetingLink(provider, appointment.bookingId) : null)

  const googleConnected = integrations.find((i) => i.id === 'google')?.connected
  let calendarLink: string | undefined
  if (googleConnected) {
    const start = parseAppointmentDateTime(appointment.date, appointment.timeStart)
    const end = parseAppointmentDateTime(appointment.date, appointment.timeEnd)
    if (start && end) {
      calendarLink = createGoogleCalendarLink({
        title: `${appointment.eventType} with ${appointment.customer}`,
        start,
        end,
        details: meetingLink ? `Join: ${meetingLink}` : undefined,
        location: meetingLink ?? undefined,
      })
    }
  }

  return {
    meetingLink: meetingLink ?? undefined,
    videoProvider: provider,
    calendarLink,
  }
}

function parseAppointmentDateTime(dateLabel: string, timeLabel: string): Date | null {
  try {
    const months: Record<string, number> = {
      Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
      Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
    }
    const [day, mon, year] = dateLabel.split('-')
    const base = new Date(Number(year), months[mon] ?? 0, Number(day))
    const match = timeLabel.match(/(\d+):(\d+)\s*(am|pm)?/i)
    if (!match) return base
    let hour = Number(match[1])
    const min = Number(match[2])
    const period = match[3]?.toLowerCase()
    if (period === 'pm' && hour < 12) hour += 12
    if (period === 'am' && hour === 12) hour = 0
    base.setHours(hour, min, 0, 0)
    return base
  } catch {
    return null
  }
}
