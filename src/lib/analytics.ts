import type { EventType, StoredAppointment } from '@/context/AppStoreContext'

export type AnalyticsRangePreset = '7d' | '30d' | '90d' | '12m' | 'ytd' | 'all'

export type AnalyticsRange = {
  preset: AnalyticsRangePreset
}

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const MONTH_MAP: Record<string, number> = {
  Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
  Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
}

/** Parse DD-Mon-YYYY labels used in appointments */
export function parseDateLabel(label: string): Date | null {
  if (!label) return null
  try {
    if (/^\d{4}-\d{2}-\d{2}/.test(label)) {
      const d = new Date(label)
      return Number.isNaN(d.getTime()) ? null : d
    }
    const [day, mon, year] = label.split('-')
    if (!day || !mon || !year) return null
    const d = new Date(Number(year), MONTH_MAP[mon] ?? 0, Number(day))
    d.setHours(12, 0, 0, 0)
    return Number.isNaN(d.getTime()) ? null : d
  } catch {
    return null
  }
}

export function getAppointmentDate(appointment: StoredAppointment): Date | null {
  return parseDateLabel(appointment.date)
}

function startOfDay(d: Date): Date {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}

function endOfDay(d: Date): Date {
  const x = new Date(d)
  x.setHours(23, 59, 59, 999)
  return x
}

function addDays(d: Date, n: number): Date {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}

function addMonths(d: Date, n: number): Date {
  const x = new Date(d)
  x.setMonth(x.getMonth() + n)
  return x
}

function formatDayLabel(d: Date): string {
  return `${DAY_SHORT[d.getDay()]} ${d.getDate()}`
}

function formatMonthLabel(d: Date): string {
  return `${MONTH_SHORT[d.getMonth()]} ${String(d.getFullYear()).slice(-2)}`
}

function formatWeekLabel(d: Date): string {
  return `Wk ${d.getDate()} ${MONTH_SHORT[d.getMonth()]}`
}

export function getRangeBounds(
  range: AnalyticsRange,
  appointments: StoredAppointment[],
  now = new Date()
): { start: Date; end: Date; label: string } {
  const end = endOfDay(now)
  const dates = appointments
    .map(getAppointmentDate)
    .filter((d): d is Date => d !== null)
    .sort((a, b) => a.getTime() - b.getTime())

  const earliest = dates[0] ?? addMonths(now, -11)
  const latest = dates[dates.length - 1] ?? now

  switch (range.preset) {
    case '7d':
      return { start: startOfDay(addDays(now, -6)), end, label: 'Last 7 days' }
    case '30d':
      return { start: startOfDay(addDays(now, -29)), end, label: 'Last 30 days' }
    case '90d':
      return { start: startOfDay(addDays(now, -89)), end, label: 'Last 90 days' }
    case '12m':
      return { start: startOfDay(addMonths(now, -11)), end, label: 'Last 12 months' }
    case 'ytd':
      return {
        start: new Date(now.getFullYear(), 0, 1),
        end,
        label: `Year to date ${now.getFullYear()}`,
      }
    case 'all':
    default:
      return {
        start: startOfDay(earliest),
        end: endOfDay(latest > now ? latest : now),
        label: 'All time',
      }
  }
}

export function filterAppointmentsByRange(
  appointments: StoredAppointment[],
  range: AnalyticsRange,
  now = new Date()
): StoredAppointment[] {
  const { start, end } = getRangeBounds(range, appointments, now)
  return appointments.filter((a) => {
    const d = getAppointmentDate(a)
    if (!d) return range.preset === 'all'
    return d >= start && d <= end
  })
}

export function filterAppointmentsPreviousPeriod(
  appointments: StoredAppointment[],
  range: AnalyticsRange,
  now = new Date()
): StoredAppointment[] {
  const { start, end } = getRangeBounds(range, appointments, now)
  const spanMs = end.getTime() - start.getTime()
  const prevEnd = new Date(start.getTime() - 1)
  const prevStart = new Date(prevEnd.getTime() - spanMs)
  return appointments.filter((a) => {
    const d = getAppointmentDate(a)
    if (!d) return false
    return d >= prevStart && d <= prevEnd
  })
}

export function chartYAxisMax(values: number[], minHeadroom = 1): number {
  const max = Math.max(...values, 0)
  if (max === 0) return minHeadroom
  return Math.ceil(max * 1.15) || minHeadroom
}

export type TimeSeriesPoint = {
  label: string
  bookings: number
  completed: number
  upcoming: number
  cancelled: number
}

export function computeTimeSeries(
  appointments: StoredAppointment[],
  range: AnalyticsRange,
  now = new Date()
): TimeSeriesPoint[] {
  const filtered = filterAppointmentsByRange(appointments, range, now)
  const { start, end } = getRangeBounds(range, appointments, now)

  const addToRow = (row: TimeSeriesPoint, status: StoredAppointment['status']) => {
    row.bookings += 1
    if (status === 'Completed') row.completed += 1
    else if (status === 'Upcoming') row.upcoming += 1
    else row.cancelled += 1
  }

  const map = new Map<string, TimeSeriesPoint>()

  if (range.preset === '7d' || range.preset === '30d') {
    const days = range.preset === '7d' ? 7 : 30
    for (let i = 0; i < days; i++) {
      const d = addDays(start, i)
      const key = d.toISOString().slice(0, 10)
      map.set(key, {
        label: formatDayLabel(d),
        bookings: 0,
        completed: 0,
        upcoming: 0,
        cancelled: 0,
      })
    }
    for (const a of filtered) {
      const d = getAppointmentDate(a)
      if (!d) continue
      const key = startOfDay(d).toISOString().slice(0, 10)
      const row = map.get(key)
      if (row) addToRow(row, a.status)
    }
    return Array.from(map.values())
  }

  if (range.preset === '90d') {
    let weekStart = startOfDay(start)
    while (weekStart <= end) {
      const key = weekStart.toISOString().slice(0, 10)
      map.set(key, {
        label: formatWeekLabel(weekStart),
        bookings: 0,
        completed: 0,
        upcoming: 0,
        cancelled: 0,
      })
      weekStart = addDays(weekStart, 7)
    }
    for (const a of filtered) {
      const d = getAppointmentDate(a)
      if (!d) continue
      const aligned = startOfDay(d)
      aligned.setDate(aligned.getDate() - aligned.getDay())
      const key = aligned.toISOString().slice(0, 10)
      const row = map.get(key)
      if (row) addToRow(row, a.status)
    }
    return Array.from(map.values())
  }

  // Monthly buckets: 12m, ytd, all
  let cursor = new Date(start.getFullYear(), start.getMonth(), 1)
  const endMonth = new Date(end.getFullYear(), end.getMonth(), 1)
  while (cursor <= endMonth) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth()).padStart(2, '0')}`
    map.set(key, {
      label: formatMonthLabel(cursor),
      bookings: 0,
      completed: 0,
      upcoming: 0,
      cancelled: 0,
    })
    cursor = addMonths(cursor, 1)
  }

  for (const a of filtered) {
    const d = getAppointmentDate(a)
    if (!d) continue
    const key = `${d.getFullYear()}-${String(d.getMonth()).padStart(2, '0')}`
    const row = map.get(key)
    if (row) addToRow(row, a.status)
  }

  return Array.from(map.values())
}

export function computeDashboardStats(
  appointments: StoredAppointment[],
  range?: AnalyticsRange,
  now = new Date()
) {
  const scoped = range ? filterAppointmentsByRange(appointments, range, now) : appointments
  const previous = range
    ? filterAppointmentsPreviousPeriod(appointments, range, now)
    : []

  const total = scoped.length
  const upcoming = scoped.filter((a) => a.status === 'Upcoming')
  const completed = scoped.filter((a) => a.status === 'Completed')
  const cancelled = scoped.filter((a) => a.status === 'Cancelled' || a.status === 'No-show')

  const completionRate = total > 0 ? Math.round((completed.length / total) * 100) : 0
  const prevTotal = previous.length
  const growthPct =
    prevTotal > 0
      ? Math.round(((total - prevTotal) / prevTotal) * 100)
      : total > 0
        ? 100
        : 0
  const growthLabel =
    prevTotal > 0
      ? `${growthPct >= 0 ? '+' : ''}${growthPct}% vs prior period`
      : total > 0
        ? 'New in this period'
        : '—'

  return [
    {
      label: 'Bookings',
      value: total,
      change: growthLabel,
      trend: (growthPct >= 0 ? 'up' : 'down') as 'up' | 'down',
    },
    {
      label: 'Upcoming',
      value: upcoming.length,
      change: `${upcoming.length} scheduled`,
      trend: 'up' as const,
    },
    {
      label: 'Completion rate',
      value: completionRate,
      suffix: '%',
      change: `${completed.length} completed`,
      trend: completionRate >= 50 ? ('up' as const) : ('down' as const),
    },
    {
      label: 'Cancelled / no-show',
      value: cancelled.length,
      change: total > 0 ? `${Math.round((cancelled.length / total) * 100)}% of period` : '—',
      trend: cancelled.length > 0 ? ('down' as const) : ('up' as const),
    },
  ]
}

/** @deprecated Use computeTimeSeries — kept for dashboard compatibility */
export function computeMonthlyBookings(
  appointments: StoredAppointment[],
  range: AnalyticsRange = { preset: '12m' },
  now = new Date()
) {
  return computeTimeSeries(appointments, range, now).map((row) => ({
    month: row.label,
    bookings: row.bookings,
    meetings: row.completed + row.upcoming,
  }))
}

export function computeWeeklyByDay(
  appointments: StoredAppointment[],
  range?: AnalyticsRange,
  now = new Date()
) {
  const scoped = range ? filterAppointmentsByRange(appointments, range, now) : appointments
  const counts = [0, 0, 0, 0, 0, 0, 0]
  for (const a of scoped) {
    const d = getAppointmentDate(a)
    if (!d) continue
    counts[d.getDay()] += 1
  }
  return DAY_SHORT.map((day, i) => ({ day, count: counts[i] }))
}

export function computeStatusBreakdown(appointments: StoredAppointment[]) {
  const statuses: StoredAppointment['status'][] = ['Upcoming', 'Completed', 'Cancelled', 'No-show']
  return statuses.map((status) => ({
    status,
    count: appointments.filter((a) => a.status === status).length,
  }))
}

export function computeEventTypeChart(appointments: StoredAppointment[], eventTypes: EventType[]) {
  const counts = new Map<string, number>()
  for (const a of appointments) {
    counts.set(a.eventType, (counts.get(a.eventType) ?? 0) + 1)
  }

  const fromEvents = eventTypes
    .map((e) => ({
      name: e.name,
      value: counts.get(e.name) ?? 0,
    }))
    .filter((row) => row.value > 0)
    .sort((a, b) => b.value - a.value)

  if (fromEvents.length > 0) return fromEvents

  return Array.from(counts.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
}

export function computeRecentBookings(appointments: StoredAppointment[], limit = 10) {
  return [...appointments]
    .sort((a, b) => {
      const da = getAppointmentDate(a)?.getTime() ?? 0
      const db = getAppointmentDate(b)?.getTime() ?? 0
      return db - da
    })
    .slice(0, limit)
    .map((a) => ({
      id: a.id,
      guest: a.customer,
      event: a.eventType,
      date: a.date.replace(/-/g, ' '),
      status: a.status === 'Upcoming' ? 'Confirmed' : a.status,
    }))
}

export function computeConversionFunnel(appointments: StoredAppointment[]) {
  const total = appointments.length
  const upcoming = appointments.filter((a) => a.status === 'Upcoming').length
  const completed = appointments.filter((a) => a.status === 'Completed').length
  const cancelled = appointments.filter(
    (a) => a.status === 'Cancelled' || a.status === 'No-show'
  ).length
  if (total === 0) {
    return [
      { stage: 'Created', value: 0 },
      { stage: 'Upcoming', value: 0 },
      { stage: 'Completed', value: 0 },
      { stage: 'Cancelled', value: 0 },
    ]
  }

  return [
    { stage: 'All bookings', value: total },
    { stage: 'Upcoming', value: upcoming },
    { stage: 'Completed', value: completed },
    { stage: 'Cancelled', value: cancelled },
  ]
}

export function getUpcomingMeetingsTable(appointments: StoredAppointment[]) {
  return appointments
    .filter((a) => a.status === 'Upcoming')
    .sort((a, b) => {
      const da = getAppointmentDate(a)?.getTime() ?? 0
      const db = getAppointmentDate(b)?.getTime() ?? 0
      return da - db
    })
    .slice(0, 8)
    .map((a) => ({
      id: a.id,
      title: a.eventType,
      guest: a.customer,
      time: `${a.date} · ${a.timeStart}`,
      type: a.bookingId,
      status: 'confirmed',
    }))
}

export function syncEventTypeBookings(
  eventTypes: EventType[],
  appointments: StoredAppointment[]
): EventType[] {
  const counts = new Map<string, number>()
  for (const a of appointments) {
    counts.set(a.eventType, (counts.get(a.eventType) ?? 0) + 1)
  }
  return eventTypes.map((e) => ({
    ...e,
    bookings: counts.get(e.name) ?? 0,
  }))
}

export const ANALYTICS_RANGE_OPTIONS: { preset: AnalyticsRangePreset; label: string }[] = [
  { preset: '7d', label: '7 days' },
  { preset: '30d', label: '30 days' },
  { preset: '90d', label: '90 days' },
  { preset: '12m', label: '12 months' },
  { preset: 'ytd', label: 'YTD' },
  { preset: 'all', label: 'All time' },
]
