import type { Appointment, AppointmentDateGroup, AppointmentStatus } from '@/data/mockData'

export function flattenGroups(groups: AppointmentDateGroup[]): (Appointment & { date: string })[] {
  return groups.flatMap((g) => g.appointments.map((a) => ({ ...a, date: g.date })))
}

export function groupByDate(
  items: (Appointment & { date: string })[],
  filter?: { type: 'upcoming' | 'past' | 'custom'; customDate?: string; search?: string }
): AppointmentDateGroup[] {
  const search = filter?.search?.toLowerCase().trim()
  let filtered = items

  if (search) {
    filtered = filtered.filter(
      (a) =>
        a.customer.toLowerCase().includes(search) ||
        a.eventType.toLowerCase().includes(search) ||
        a.bookingId.toLowerCase().includes(search) ||
        a.hosts.some((h) => h.name.toLowerCase().includes(search))
    )
  }

  if (filter?.type === 'past') {
    filtered = filtered.filter((a) => a.status === 'Completed' || a.status === 'Cancelled' || a.status === 'No-show')
  } else if (filter?.type === 'upcoming') {
    filtered = filtered.filter((a) => a.status === 'Upcoming')
  } else if (filter?.type === 'custom' && filter.customDate) {
    filtered = filtered.filter((a) => a.date === filter.customDate)
  }

  const map = new Map<string, Appointment[]>()
  for (const item of filtered) {
    const { date, ...appt } = item
    if (!map.has(date)) map.set(date, [])
    map.get(date)!.push(appt)
  }

  return Array.from(map.entries())
    .sort(([a], [b]) => parseDateLabel(a).getTime() - parseDateLabel(b).getTime())
    .map(([date, appointments]) => ({ date, appointments }))
}

function parseDateLabel(label: string): Date {
  const [day, month, year] = label.split('-')
  const months: Record<string, number> = {
    Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5,
    Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11,
  }
  return new Date(Number(year), months[month] ?? 0, Number(day))
}

export function formatDateLabel(d: Date): string {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${String(d.getDate()).padStart(2, '0')}-${months[d.getMonth()]}-${d.getFullYear()}`
}

export function nextBookingId(existing: string[]): string {
  const nums = existing
    .map((id) => parseInt(id.replace(/\D/g, ''), 10))
    .filter((n) => !Number.isNaN(n))
  const next = (nums.length ? Math.max(...nums) : 0) + 1
  return `ZY-${String(next).padStart(5, '0')}`
}

export const STATUS_OPTIONS: AppointmentStatus[] = ['Upcoming', 'Completed', 'Cancelled', 'No-show']
