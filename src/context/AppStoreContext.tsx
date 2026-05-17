import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { toast } from 'sonner'
import {
  appointmentGroups,
  pastAppointmentGroups,
  eventTypes as defaultEventTypes,
  integrations as defaultIntegrations,
  type Appointment,
  type AppointmentEventIcon,
  type AppointmentStatus,
  type AppointmentDateGroup,
} from '@/data/mockData'
import { flattenGroups, formatDateLabel, groupByDate, nextBookingId } from '@/lib/appointments'
import {
  createMeetingLink,
  enrichAppointmentLinks,
  getActiveVideoProvider,
  providerLabel,
  type VideoProvider,
} from '@/lib/meetingLinks'
import { downloadIcsFile } from '@/lib/ics'
import { INTEGRATION_CONFIG, INTEGRATION_IDS, openIntegrationUrl } from '@/lib/integrations'
import {
  computeConversionFunnel,
  computeDashboardStats,
  computeEventTypeChart,
  computeMonthlyBookings,
  computeRecentBookings,
  computeWeeklyByDay,
  getUpcomingMeetingsTable,
  syncEventTypeBookings,
} from '@/lib/analytics'

const STORAGE_KEY = 'numeet-app-state-v1'

export type StoredAppointment = Appointment & { date: string }

export type EventType = {
  id: number
  name: string
  duration: number
  color: string
  active: boolean
  bookings: number
}

export type Integration = {
  id: string
  name: string
  description: string
  connected: boolean
  icon: string
}

export type DaySchedule = {
  enabled: boolean
  slots: { start: string; end: string }[]
}

export type UserProfile = {
  firstName: string
  lastName: string
  email: string
  timezone: string
  slug: string
  avatarInitials: string
}

export type NotificationPrefs = {
  emailBookings: boolean
  emailReminders: boolean
  slack: boolean
  weekly: boolean
}

export type LastBooking = {
  title: string
  guestName: string
  guestEmail: string
  dateLabel: string
  time: string
  meetingLink: string | null
  videoProvider: VideoProvider
  start: string
  end: string
}

type PersistedState = {
  appointments: StoredAppointment[]
  eventTypes: EventType[]
  integrations: Integration[]
  availability: Record<string, DaySchedule>
  profile: UserProfile
  notifications: NotificationPrefs
}

const defaultAvailability: Record<string, DaySchedule> = {
  Monday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
  Tuesday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
  Wednesday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
  Thursday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
  Friday: { enabled: true, slots: [{ start: '09:00', end: '17:00' }] },
  Saturday: { enabled: false, slots: [{ start: '10:00', end: '14:00' }] },
  Sunday: { enabled: false, slots: [{ start: '10:00', end: '14:00' }] },
}

const defaultProfile: UserProfile = {
  firstName: 'Bharat',
  lastName: 'Sharma',
  email: 'bharat@numeet.io',
  timezone: 'America/New_York (EST)',
  slug: 'bharat',
  avatarInitials: 'BS',
}

const defaultNotifications: NotificationPrefs = {
  emailBookings: true,
  emailReminders: true,
  slack: false,
  weekly: true,
}

function normalizeIntegrations(stored: Integration[]): Integration[] {
  return INTEGRATION_IDS.map((id) => {
    const config = INTEGRATION_CONFIG[id]
    const existing = stored.find((i) => i.id === id)
    return {
      id,
      name: config.name,
      description: config.description,
      icon: config.icon,
      connected: existing?.connected ?? false,
    }
  })
}

function enrichAppointments(
  appointments: StoredAppointment[],
  integrations: Integration[]
): StoredAppointment[] {
  return appointments.map((a) => {
    const enriched = enrichAppointmentLinks(a, integrations)
    return {
      ...a,
      meetingLink: enriched.meetingLink,
      videoProvider: enriched.videoProvider,
    }
  })
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState
      const integrations = normalizeIntegrations(parsed.integrations)
      return {
        ...parsed,
        integrations,
        appointments: enrichAppointments(parsed.appointments, integrations),
      }
    }
  } catch {
    /* use defaults */
  }
  const integrations = defaultIntegrations
  const appointments = enrichAppointments(
    flattenGroups([...appointmentGroups, ...pastAppointmentGroups]),
    integrations
  )

  return {
    appointments,
    eventTypes: defaultEventTypes,
    integrations,
    availability: defaultAvailability,
    profile: defaultProfile,
    notifications: defaultNotifications,
  }
}

function saveState(state: PersistedState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export type AppointmentInput = {
  date: string
  timeStart: string
  timeEnd: string
  eventType: string
  eventIcon: AppointmentEventIcon
  customer: string
  customerEmail?: string
  paymentStatus: Appointment['paymentStatus']
  status?: AppointmentStatus
}

type AppStoreContextValue = {
  profile: UserProfile
  notifications: NotificationPrefs
  appointments: StoredAppointment[]
  eventTypes: EventType[]
  integrations: Integration[]
  availability: Record<string, DaySchedule>
  lastBooking: LastBooking | null
  searchQuery: string
  setSearchQuery: (q: string) => void
  viewMode: 'list' | 'grid'
  setViewMode: (m: 'list' | 'grid') => void
  customFilterDate: string
  setCustomFilterDate: (d: string) => void
  getUpcomingGroups: () => AppointmentDateGroup[]
  getPastGroups: () => AppointmentDateGroup[]
  getCustomGroups: () => AppointmentDateGroup[]
  getBookingLink: (eventId?: number) => string
  createAppointment: (input: AppointmentInput) => StoredAppointment
  updateAppointment: (id: string, input: Partial<AppointmentInput & { status: AppointmentStatus }>) => void
  deleteAppointment: (id: string) => void
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void
  copyMeetingLink: (appointment: Appointment) => void
  openMeetingLink: (appointment: Appointment) => void
  createEventType: (data: Omit<EventType, 'id' | 'bookings'>) => void
  updateEventType: (id: number, data: Partial<EventType>) => void
  deleteEventType: (id: number) => void
  toggleEventType: (id: number) => void
  toggleIntegration: (id: string) => void
  saveAvailability: (schedule: Record<string, DaySchedule>) => void
  saveProfile: (profile: UserProfile) => void
  saveNotifications: (prefs: NotificationPrefs) => void
  createBookingFromPublicPage: (data: {
    name: string
    email: string
    date: Date
    time: string
    eventName: string
    duration: number
  }) => LastBooking
  downloadBookingIcs: (booking?: LastBooking) => void
  getActiveProvider: () => VideoProvider
  notificationsOpen: boolean
  setNotificationsOpen: (open: boolean) => void
  getDashboardStats: () => ReturnType<typeof computeDashboardStats>
  getMonthlyBookings: () => ReturnType<typeof computeMonthlyBookings>
  getWeeklyByDay: () => ReturnType<typeof computeWeeklyByDay>
  getEventTypeChart: () => ReturnType<typeof computeEventTypeChart>
  getRecentBookings: () => ReturnType<typeof computeRecentBookings>
  getConversionFunnel: () => ReturnType<typeof computeConversionFunnel>
  getUpcomingMeetingsTable: () => ReturnType<typeof getUpcomingMeetingsTable>
  eventTypesWithCounts: EventType[]
  openIntegrationPortal: (id: string) => void
  connectIntegration: (id: string) => void
}

const AppStoreContext = createContext<AppStoreContextValue | null>(null)

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [persisted, setPersisted] = useState<PersistedState>(loadState)
  const [lastBooking, setLastBooking] = useState<LastBooking | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list')
  const [customFilterDate, setCustomFilterDate] = useState('02-Nov-2026')
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  const persist = useCallback((updater: (prev: PersistedState) => PersistedState) => {
    setPersisted((prev) => {
      const next = updater(prev)
      saveState(next)
      return next
    })
  }, [])

  const getActiveProvider = useCallback(
    () => getActiveVideoProvider(persisted.integrations),
    [persisted.integrations]
  )

  const getUpcomingGroups = useCallback(
    () => groupByDate(persisted.appointments, { type: 'upcoming', search: searchQuery }),
    [persisted.appointments, searchQuery]
  )

  const getPastGroups = useCallback(
    () => groupByDate(persisted.appointments, { type: 'past', search: searchQuery }),
    [persisted.appointments, searchQuery]
  )

  const getCustomGroups = useCallback(
    () =>
      groupByDate(persisted.appointments, {
        type: 'custom',
        customDate: customFilterDate,
        search: searchQuery,
      }),
    [persisted.appointments, customFilterDate, searchQuery]
  )

  const getBookingLink = useCallback(
    (eventId?: number) => {
      const base = `https://numeet.io/${persisted.profile.slug}`
      return eventId ? `${base}/${eventId}` : `${base}/30min`
    },
    [persisted.profile.slug]
  )

  const createAppointment = useCallback(
    (input: AppointmentInput): StoredAppointment => {
      const provider = getActiveVideoProvider(persisted.integrations)
      const bookingId = nextBookingId(persisted.appointments.map((a) => a.bookingId))
      const meetingLink = createMeetingLink(provider, bookingId)
      const appt: StoredAppointment = {
        id: `appt-${Date.now()}`,
        bookingId,
        timeStart: input.timeStart,
        timeEnd: input.timeEnd,
        eventType: input.eventType,
        eventIcon: input.eventIcon,
        hosts: [
          {
            name: `${persisted.profile.firstName} ${persisted.profile.lastName}`,
            initials: persisted.profile.avatarInitials,
            color: '#5B4FCF',
          },
        ],
        customer: input.customer,
        customerEmail: input.customerEmail,
        paymentStatus: input.paymentStatus,
        status: input.status ?? 'Upcoming',
        meetingLink: meetingLink ?? undefined,
        videoProvider: provider,
        date: input.date,
      }
      persist((prev) => ({
        ...prev,
        appointments: [...prev.appointments, appt],
      }))
      if (meetingLink) {
        toast.success(`${providerLabel(provider)} link created`, {
          description: meetingLink,
          action: {
            label: 'Copy',
            onClick: () => navigator.clipboard.writeText(meetingLink),
          },
        })
      } else {
        toast.success('Appointment created')
      }
      return appt
    },
    [persist, persisted.appointments, persisted.integrations, persisted.profile]
  )

  const updateAppointment = useCallback(
    (id: string, input: Partial<AppointmentInput & { status: AppointmentStatus }>) => {
      persist((prev) => {
        const appointments = enrichAppointments(
          prev.appointments.map((a) =>
            a.id === id
              ? {
                  ...a,
                  ...input,
                  date: input.date ?? a.date,
                }
              : a
          ),
          prev.integrations
        )
        return { ...prev, appointments }
      })
      toast.success('Appointment updated')
    },
    [persist]
  )

  const deleteAppointment = useCallback(
    (id: string) => {
      persist((prev) => ({
        ...prev,
        appointments: prev.appointments.filter((a) => a.id !== id),
      }))
      toast.success('Appointment deleted')
    },
    [persist]
  )

  const updateAppointmentStatus = useCallback(
    (id: string, status: AppointmentStatus) => {
      persist((prev) => ({
        ...prev,
        appointments: prev.appointments.map((a) => (a.id === id ? { ...a, status } : a)),
      }))
      toast.success(`Status set to ${status}`)
    },
    [persist]
  )

  const copyMeetingLink = useCallback((appointment: Appointment) => {
    if (!appointment.meetingLink) {
      toast.error('No meeting link. Connect Zoom, Google Meet, or Teams in Integrations.')
      return
    }
    navigator.clipboard.writeText(appointment.meetingLink)
    toast.success('Meeting link copied')
  }, [])

  const openMeetingLink = useCallback((appointment: Appointment) => {
    if (!appointment.meetingLink) {
      toast.error('No meeting link on this appointment')
      return
    }
    window.open(appointment.meetingLink, '_blank', 'noopener,noreferrer')
  }, [])

  const createEventType = useCallback(
    (data: Omit<EventType, 'id' | 'bookings'>) => {
      persist((prev) => ({
        ...prev,
        eventTypes: [...prev.eventTypes, { ...data, id: Date.now(), bookings: 0 }],
      }))
      toast.success('Event type created')
    },
    [persist]
  )

  const updateEventType = useCallback(
    (id: number, data: Partial<EventType>) => {
      persist((prev) => ({
        ...prev,
        eventTypes: prev.eventTypes.map((e) => (e.id === id ? { ...e, ...data } : e)),
      }))
      toast.success('Event type updated')
    },
    [persist]
  )

  const deleteEventType = useCallback(
    (id: number) => {
      persist((prev) => ({
        ...prev,
        eventTypes: prev.eventTypes.filter((e) => e.id !== id),
      }))
      toast.success('Event type deleted')
    },
    [persist]
  )

  const toggleEventType = useCallback(
    (id: number) => {
      persist((prev) => ({
        ...prev,
        eventTypes: prev.eventTypes.map((e) =>
          e.id === id ? { ...e, active: !e.active } : e
        ),
      }))
      toast.success('Event type updated')
    },
    [persist]
  )

  const connectIntegration = useCallback(
    (id: string) => {
      const config = INTEGRATION_CONFIG[id as keyof typeof INTEGRATION_CONFIG]
      if (!config) return

      persist((prev) => {
        const integrations = prev.integrations.map((i) =>
          i.id === id ? { ...i, connected: true } : i
        )
        return {
          ...prev,
          integrations,
          appointments: enrichAppointments(prev.appointments, integrations),
        }
      })

      openIntegrationUrl(config.connectUrl)
      toast.success(`${config.name} connected`, {
        description: 'Opened in a new tab. New bookings will use this integration.',
      })
    },
    [persist]
  )

  const openIntegrationPortal = useCallback((id: string) => {
    const config = INTEGRATION_CONFIG[id as keyof typeof INTEGRATION_CONFIG]
    if (!config) return
    openIntegrationUrl(config.manageUrl)
  }, [])

  const toggleIntegration = useCallback(
    (id: string) => {
      const item = persisted.integrations.find((i) => i.id === id)
      if (!item?.connected) {
        connectIntegration(id)
        return
      }

      persist((prev) => {
        const integrations = prev.integrations.map((i) =>
          i.id === id ? { ...i, connected: false } : i
        )
        return {
          ...prev,
          integrations,
          appointments: enrichAppointments(prev.appointments, integrations),
        }
      })
      toast.success('Disconnected')
    },
    [persist, persisted.integrations, connectIntegration]
  )

  const eventTypesWithCounts = useMemo(
    () => syncEventTypeBookings(persisted.eventTypes, persisted.appointments),
    [persisted.eventTypes, persisted.appointments]
  )

  const getDashboardStats = useCallback(
    () => computeDashboardStats(persisted.appointments),
    [persisted.appointments]
  )

  const getMonthlyBookings = useCallback(
    () => computeMonthlyBookings(persisted.appointments),
    [persisted.appointments]
  )

  const getWeeklyByDay = useCallback(
    () => computeWeeklyByDay(persisted.appointments, { preset: '90d' }),
    [persisted.appointments]
  )

  const getEventTypeChart = useCallback(
    () => computeEventTypeChart(persisted.appointments, persisted.eventTypes),
    [persisted.appointments, persisted.eventTypes]
  )

  const getRecentBookings = useCallback(
    () => computeRecentBookings(persisted.appointments),
    [persisted.appointments]
  )

  const getConversionFunnel = useCallback(
    () => computeConversionFunnel(persisted.appointments),
    [persisted.appointments]
  )

  const getUpcomingMeetingsTableFn = useCallback(
    () => getUpcomingMeetingsTable(persisted.appointments),
    [persisted.appointments]
  )

  const saveAvailability = useCallback(
    (schedule: Record<string, DaySchedule>) => {
      persist((prev) => ({ ...prev, availability: schedule }))
      toast.success('Availability saved')
    },
    [persist]
  )

  const saveProfile = useCallback(
    (profile: UserProfile) => {
      persist((prev) => ({ ...prev, profile }))
      toast.success('Profile saved')
    },
    [persist]
  )

  const saveNotifications = useCallback(
    (prefs: NotificationPrefs) => {
      persist((prev) => ({ ...prev, notifications: prefs }))
      toast.success('Notification preferences saved')
    },
    [persist]
  )

  const createBookingFromPublicPage = useCallback(
    (data: {
      name: string
      email: string
      date: Date
      time: string
      eventName: string
      duration: number
    }): LastBooking => {
      const provider = getActiveVideoProvider(persisted.integrations)
      const bookingId = nextBookingId(persisted.appointments.map((a) => a.bookingId))
      const meetingLink = createMeetingLink(provider, bookingId)
      const dateLabel = formatDateLabel(data.date)
      const [time, period] = data.time.split(' ')
      const [h, m] = time.split(':').map(Number)
      let hour = h
      if (period === 'PM' && hour < 12) hour += 12
      if (period === 'AM' && hour === 12) hour = 0
      const start = new Date(data.date)
      start.setHours(hour, m || 0, 0, 0)
      const end = new Date(start.getTime() + data.duration * 60_000)
      const endLabel = end.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      })

      const appt: StoredAppointment = {
        id: `appt-${Date.now()}`,
        bookingId,
        timeStart: data.time.toLowerCase(),
        timeEnd: endLabel.toLowerCase(),
        eventType: data.eventName,
        eventIcon: 'calendar',
        hosts: [
          {
            name: `${persisted.profile.firstName} ${persisted.profile.lastName}`,
            initials: persisted.profile.avatarInitials,
            color: '#5B4FCF',
          },
        ],
        customer: data.name,
        customerEmail: data.email,
        paymentStatus: 'Free',
        status: 'Upcoming',
        meetingLink: meetingLink ?? undefined,
        videoProvider: provider,
        date: dateLabel,
      }

      persist((prev) => ({
        ...prev,
        appointments: [...prev.appointments, appt],
        eventTypes: prev.eventTypes.map((e) =>
          e.name === data.eventName ? { ...e, bookings: e.bookings + 1 } : e
        ),
      }))

      const booking: LastBooking = {
        title: data.eventName,
        guestName: data.name,
        guestEmail: data.email,
        dateLabel,
        time: data.time,
        meetingLink,
        videoProvider: provider,
        start: start.toISOString(),
        end: end.toISOString(),
      }
      setLastBooking(booking)
      return booking
    },
    [persist, persisted.appointments, persisted.integrations, persisted.profile, persisted.eventTypes]
  )

  const downloadBookingIcs = useCallback(
    (booking?: LastBooking) => {
      const b = booking ?? lastBooking
      if (!b) {
        toast.error('No booking to export')
        return
      }
      downloadIcsFile({
        title: `${b.title} with ${persisted.profile.firstName}`,
        start: new Date(b.start),
        end: new Date(b.end),
        description: b.meetingLink ? `Join: ${b.meetingLink}` : undefined,
        location: b.meetingLink ?? undefined,
      })
      toast.success('Calendar file downloaded')
    },
    [lastBooking, persisted.profile.firstName]
  )

  const value = useMemo<AppStoreContextValue>(
    () => ({
      profile: persisted.profile,
      notifications: persisted.notifications,
      appointments: persisted.appointments,
      eventTypes: eventTypesWithCounts,
      integrations: persisted.integrations,
      availability: persisted.availability,
      lastBooking,
      searchQuery,
      setSearchQuery,
      viewMode,
      setViewMode,
      customFilterDate,
      setCustomFilterDate,
      getUpcomingGroups,
      getPastGroups,
      getCustomGroups,
      getBookingLink,
      createAppointment,
      updateAppointment,
      deleteAppointment,
      updateAppointmentStatus,
      copyMeetingLink,
      openMeetingLink,
      createEventType,
      updateEventType,
      deleteEventType,
      toggleEventType,
      toggleIntegration,
      saveAvailability,
      saveProfile,
      saveNotifications,
      createBookingFromPublicPage,
      downloadBookingIcs,
      getActiveProvider,
      notificationsOpen,
      setNotificationsOpen,
      getDashboardStats,
      getMonthlyBookings,
      getWeeklyByDay,
      getEventTypeChart,
      getRecentBookings,
      getConversionFunnel,
      getUpcomingMeetingsTable: getUpcomingMeetingsTableFn,
      eventTypesWithCounts,
      openIntegrationPortal,
      connectIntegration,
    }),
    [
      persisted,
      lastBooking,
      searchQuery,
      viewMode,
      customFilterDate,
      notificationsOpen,
      eventTypesWithCounts,
      getUpcomingGroups,
      getPastGroups,
      getCustomGroups,
      getBookingLink,
      createAppointment,
      updateAppointment,
      deleteAppointment,
      updateAppointmentStatus,
      copyMeetingLink,
      openMeetingLink,
      createEventType,
      updateEventType,
      deleteEventType,
      toggleEventType,
      toggleIntegration,
      connectIntegration,
      openIntegrationPortal,
      saveAvailability,
      saveProfile,
      saveNotifications,
      createBookingFromPublicPage,
      downloadBookingIcs,
      getActiveProvider,
      getDashboardStats,
      getMonthlyBookings,
      getWeeklyByDay,
      getEventTypeChart,
      getRecentBookings,
      getConversionFunnel,
      getUpcomingMeetingsTableFn,
    ]
  )

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext)
  if (!ctx) throw new Error('useAppStore must be used within AppStoreProvider')
  return ctx
}
