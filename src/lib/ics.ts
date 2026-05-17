export function downloadIcsFile(options: {
  title: string
  start: Date
  end: Date
  description?: string
  location?: string
}) {
  const format = (d: Date) =>
    d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//NUMEET//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@numeet.io`,
    `DTSTAMP:${format(new Date())}`,
    `DTSTART:${format(options.start)}`,
    `DTEND:${format(options.end)}`,
    `SUMMARY:${options.title}`,
    options.description ? `DESCRIPTION:${options.description}` : '',
    options.location ? `LOCATION:${options.location}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
    .filter(Boolean)
    .join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'numeet-booking.ics'
  a.click()
  URL.revokeObjectURL(url)
}
