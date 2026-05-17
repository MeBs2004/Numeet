import {
  Calendar,
  Clock,
  ExternalLink,
  LayoutGrid,
  Link2,
  List,
  Pencil,
  Phone,
  Presentation,
  Puzzle,
  Search,
  SlidersHorizontal,
  Trash2,
  User,
  UserPlus,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  type Appointment,
  type AppointmentDateGroup,
  type AppointmentEventIcon,
  type AppointmentStatus,
} from '@/data/mockData'
import { STATUS_OPTIONS } from '@/lib/appointments'
import { cn } from '@/utils/cn'

const eventIcons: Record<AppointmentEventIcon, typeof Search> = {
  search: Search,
  users: Users,
  puzzle: Puzzle,
  phone: Phone,
  'user-plus': UserPlus,
  presentation: Presentation,
  calendar: Calendar,
}

const statusStyles: Record<AppointmentStatus, string> = {
  Upcoming: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300',
  Completed: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300',
  Cancelled: 'border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300',
  'No-show': 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
}

const gridCols =
  'grid grid-cols-[minmax(150px,1.2fr)_minmax(90px,0.8fr)_minmax(170px,1.3fr)_minmax(140px,1.1fr)_minmax(100px,0.9fr)_minmax(110px,0.9fr)_minmax(120px,0.9fr)_minmax(80px,0.5fr)]'

function HostAvatars({ hosts }: { hosts: Appointment['hosts'] }) {
  if (hosts.length === 1) {
    const host = hosts[0]
    return (
      <div className="flex items-center gap-2">
        <Avatar className="h-7 w-7">
          <AvatarFallback className="text-[10px]" style={{ background: host.color }}>
            {host.initials}
          </AvatarFallback>
        </Avatar>
        <span className="truncate text-sm">{host.name}</span>
      </div>
    )
  }
  return (
    <div className="flex items-center gap-2">
      <div className="flex -space-x-2">
        {hosts.map((host) => (
          <Avatar key={host.name} className="h-7 w-7 border-2 border-card">
            <AvatarFallback className="text-[10px]" style={{ background: host.color }}>
              {host.initials}
            </AvatarFallback>
          </Avatar>
        ))}
      </div>
      <span className="truncate text-sm text-muted-foreground">{hosts.length} hosts</span>
    </div>
  )
}

interface AppointmentRowProps {
  appointment: Appointment
  interactive?: boolean
  onStatusChange?: (id: string, status: AppointmentStatus) => void
  onEdit?: (appointment: Appointment) => void
  onDelete?: (id: string) => void
  onCopyLink?: (appointment: Appointment) => void
  onOpenLink?: (appointment: Appointment) => void
}

function AppointmentMobileCard({
  appointment,
  interactive,
  onStatusChange,
  onEdit,
  onDelete,
  onCopyLink,
  onOpenLink,
}: AppointmentRowProps) {
  const EventIcon = eventIcons[appointment.eventIcon]

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <EventIcon className="h-4 w-4" />
            </span>
            <p className="truncate font-medium">{appointment.eventType}</p>
          </div>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            {appointment.timeStart} – {appointment.timeEnd}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{appointment.bookingId}</p>
        </div>
        {interactive && onStatusChange ? (
          <select
            value={appointment.status}
            onChange={(e) => onStatusChange(appointment.id, e.target.value as AppointmentStatus)}
            className={cn(
              'max-w-[7rem] shrink-0 cursor-pointer rounded-md border px-2 py-1.5 text-xs font-medium outline-none ring-primary focus:ring-2',
              statusStyles[appointment.status]
            )}
          >
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        ) : (
          <span
            className={cn(
              'shrink-0 rounded-md border px-2 py-1 text-xs font-medium',
              statusStyles[appointment.status]
            )}
          >
            {appointment.status}
          </span>
        )}
      </div>
      <div className="mt-3 space-y-2 border-t border-border/60 pt-3 text-sm">
        <div className="flex items-center gap-2">
          <User className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <span className="truncate font-medium">{appointment.customer}</span>
        </div>
        <HostAvatars hosts={appointment.hosts} />
        <p className="text-xs text-muted-foreground">Payment: {appointment.paymentStatus}</p>
      </div>
      {interactive && (
        <div className="mt-3 flex flex-wrap gap-2">
          {appointment.meetingLink && (
            <>
              <Button type="button" variant="outline" size="sm" className="h-9 flex-1 min-w-[7rem]" onClick={() => onOpenLink?.(appointment)}>
                <ExternalLink className="h-3.5 w-3.5" />
                Join
              </Button>
              <Button type="button" variant="outline" size="sm" className="h-9 flex-1 min-w-[7rem]" onClick={() => onCopyLink?.(appointment)}>
                <Link2 className="h-3.5 w-3.5" />
                Copy link
              </Button>
            </>
          )}
          <Button type="button" variant="outline" size="sm" className="h-9" onClick={() => onEdit?.(appointment)}>
            <Pencil className="h-3.5 w-3.5" />
            Edit
          </Button>
          <Button type="button" variant="ghost" size="sm" className="h-9 text-destructive" onClick={() => onDelete?.(appointment.id)}>
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </Button>
        </div>
      )}
    </div>
  )
}

function AppointmentRow({
  appointment,
  interactive,
  onStatusChange,
  onEdit,
  onDelete,
  onCopyLink,
  onOpenLink,
}: AppointmentRowProps) {
  const EventIcon = eventIcons[appointment.eventIcon]

  return (
    <div
      className={cn(
        gridCols,
        'group items-center border-b border-border/60 px-4 py-3.5 transition-colors hover:bg-muted/30 sm:px-5'
      )}
    >
      <span className="flex items-center gap-2 text-sm text-muted-foreground">
        <Clock className="h-3.5 w-3.5 shrink-0" />
        {appointment.timeStart} – {appointment.timeEnd}
      </span>
      <span className="text-sm font-medium">{appointment.bookingId}</span>
      <span className="flex items-center gap-2 text-sm">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <EventIcon className="h-3.5 w-3.5" />
        </span>
        <span className="truncate">{appointment.eventType}</span>
      </span>
      <HostAvatars hosts={appointment.hosts} />
      <span className="flex items-center gap-2 text-sm">
        <User className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        {appointment.customer}
      </span>
      <span className="text-sm text-muted-foreground">{appointment.paymentStatus}</span>
      {interactive && onStatusChange ? (
        <select
          value={appointment.status}
          onChange={(e) => onStatusChange(appointment.id, e.target.value as AppointmentStatus)}
          className={cn(
            'w-fit cursor-pointer rounded-md border px-2 py-1 text-xs font-medium outline-none ring-primary focus:ring-2',
            statusStyles[appointment.status]
          )}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      ) : (
        <span
          className={cn(
            'inline-flex w-fit items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium',
            statusStyles[appointment.status]
          )}
        >
          {appointment.status}
        </span>
      )}
      {interactive ? (
        <div className="flex items-center gap-0.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
          {appointment.meetingLink && (
            <>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                title="Open meeting"
                onClick={() => onOpenLink?.(appointment)}
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                title="Copy meeting link"
                onClick={() => onCopyLink?.(appointment)}
              >
                <Link2 className="h-3.5 w-3.5" />
              </Button>
            </>
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            title="Edit"
            onClick={() => onEdit?.(appointment)}
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-destructive"
            title="Delete"
            onClick={() => onDelete?.(appointment.id)}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      ) : (
        <span />
      )}
    </div>
  )
}

function DateGroupSection({
  group,
  interactive,
  viewMode,
  ...handlers
}: {
  group: AppointmentDateGroup
  interactive?: boolean
  viewMode?: 'list' | 'grid'
} & Omit<AppointmentRowProps, 'appointment'>) {
  const count = group.appointments.length
  const label = count === 1 ? '1 Appointment' : `${count} Appointments`

  if (viewMode === 'grid') {
    return (
      <div className="border-b border-border/60 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-medium">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            {group.date}
          </span>
          <span className="text-sm text-muted-foreground">{label}</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {group.appointments.map((appointment) => (
            <div
              key={appointment.id}
              className="rounded-xl border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-card"
            >
              <p className="font-medium">{appointment.eventType}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {appointment.timeStart} – {appointment.timeEnd}
              </p>
              <p className="mt-2 text-sm">{appointment.customer}</p>
              {interactive && (
                <div className="mt-3 flex gap-1">
                  <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => handlers.onEdit?.(appointment)}>
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs text-destructive"
                    onClick={() => handlers.onDelete?.(appointment.id)}
                  >
                    Delete
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between border-y border-border/80 bg-muted/20 px-4 py-2.5 sm:px-5">
        <span className="flex items-center gap-2 text-sm font-medium">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          {group.date}
        </span>
        <span className="text-sm text-muted-foreground">{label}</span>
      </div>
      <div className="space-y-3 p-3 lg:hidden">
        {group.appointments.map((appointment) => (
          <AppointmentMobileCard
            key={appointment.id}
            appointment={appointment}
            interactive={interactive}
            {...handlers}
          />
        ))}
      </div>
      <div className="hidden lg:block">
        {group.appointments.map((appointment) => (
          <AppointmentRow key={appointment.id} appointment={appointment} interactive={interactive} {...handlers} />
        ))}
      </div>
    </div>
  )
}

export interface AppointmentsListProps {
  groups?: AppointmentDateGroup[]
  pastGroups?: AppointmentDateGroup[]
  compact?: boolean
  showHeader?: boolean
  className?: string
  readOnly?: boolean
  interactive?: boolean
  activeTab?: string
  onTabChange?: (tab: string) => void
  customFilterDate?: string
  onCustomDateChange?: (date: string) => void
  viewMode?: 'list' | 'grid'
  onViewModeChange?: (mode: 'list' | 'grid') => void
  onNewAppointment?: () => void
  onStatusChange?: (id: string, status: AppointmentStatus) => void
  onEdit?: (appointment: Appointment) => void
  onDelete?: (id: string) => void
  onCopyLink?: (appointment: Appointment) => void
  onOpenLink?: (appointment: Appointment) => void
}

export function AppointmentsList({
  groups = [],
  pastGroups = [],
  compact = false,
  showHeader = true,
  className,
  readOnly = false,
  interactive = false,
  activeTab: controlledTab,
  onTabChange,
  customFilterDate,
  onCustomDateChange,
  viewMode = 'list',
  onViewModeChange,
  onNewAppointment,
  onStatusChange,
  onEdit,
  onDelete,
  onCopyLink,
  onOpenLink,
}: AppointmentsListProps) {
  const [internalTab, setInternalTab] = useState('upcoming')
  const [showFilterPanel, setShowFilterPanel] = useState(false)

  const activeTab = controlledTab ?? internalTab
  const setActiveTab = onTabChange ?? setInternalTab

  const visibleGroups =
    activeTab === 'past' && pastGroups.length > 0 ? pastGroups : groups

  const handlers = { onStatusChange, onEdit, onDelete, onCopyLink, onOpenLink }

  return (
    <div className={cn('rounded-xl border bg-card shadow-card', className)}>
      {showHeader && (
        <div className={cn('flex flex-col gap-4 border-b p-4 sm:p-5', compact && 'p-3')}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className={cn('font-semibold', compact ? 'text-base' : 'text-xl')}>Appointments</h2>
            {!readOnly && (
              <Button
                variant="gradient"
                size={compact ? 'sm' : 'default'}
                className="w-full sm:w-fit"
                onClick={onNewAppointment}
              >
                + New Appointment
              </Button>
            )}
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <div className="flex items-center justify-between gap-2">
              <div className="scroll-tabs min-w-0 flex-1">
              <TabsList className="inline-flex h-auto w-max gap-4 rounded-none bg-transparent p-0 sm:gap-6">
                <TabsTrigger
                  value="upcoming"
                  className="rounded-none border-b-2 border-transparent bg-transparent px-0 pb-2 shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
                >
                  Upcoming
                </TabsTrigger>
                <TabsTrigger
                  value="past"
                  className="rounded-none border-b-2 border-transparent bg-transparent px-0 pb-2 shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
                >
                  Past
                </TabsTrigger>
                <TabsTrigger
                  value="custom"
                  className="rounded-none border-b-2 border-transparent bg-transparent px-0 pb-2 shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
                >
                  Custom Date
                </TabsTrigger>
              </TabsList>
              </div>
              <div className="flex shrink-0 items-center gap-1">
              {!readOnly && onViewModeChange && (
                <>
                  <Button
                    variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                    size="icon"
                    className="h-9 w-9 lg:hidden"
                    onClick={() => onViewModeChange('list')}
                    title="List view"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                    size="icon"
                    className="h-9 w-9 lg:hidden"
                    onClick={() => onViewModeChange('grid')}
                    title="Grid view"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </Button>
                </>
              )}
              {!readOnly && (
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn('h-9 w-9 shrink-0 text-muted-foreground', showFilterPanel && 'bg-muted text-primary')}
                  onClick={() => setShowFilterPanel(!showFilterPanel)}
                  title="Filters"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              )}
              </div>
            </div>
          </Tabs>

          {showFilterPanel && activeTab === 'custom' && customFilterDate && (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label htmlFor="custom-date" className="text-sm text-muted-foreground">
                Filter date:
              </label>
              <input
                id="custom-date"
                type="text"
                value={customFilterDate}
                onChange={(e) => onCustomDateChange?.(e.target.value)}
                placeholder="02-Nov-2026"
                className="h-9 rounded-lg border border-input bg-background px-3 text-sm"
              />
            </div>
          )}
        </div>
      )}

      <div className={cn(viewMode === 'list' && 'lg:overflow-x-auto')}>
        <div
          className={cn(
            viewMode === 'grid' && 'min-w-0',
            viewMode === 'list' && 'lg:min-w-[900px]',
            compact && viewMode === 'list' && 'lg:min-w-[760px]'
          )}
        >
          {viewMode === 'list' && (
            <div
              className={cn(
                gridCols,
                'hidden items-center border-b px-4 py-2.5 text-[11px] font-medium tracking-wide text-muted-foreground sm:px-5 lg:grid'
              )}
            >
              <span>TIME</span>
              <span>BOOKING ID</span>
              <span>EVENT TYPE</span>
              <span>USER/RESOURCE</span>
              <span>CUSTOMER</span>
              <span>PAYMENT STATUS</span>
              <span>STATUS</span>
              <div className="flex items-center justify-end gap-1">
                {!readOnly && onViewModeChange && (
                  <>
                    <Button
                      variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => onViewModeChange('list')}
                      title="List view"
                    >
                      <List className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => onViewModeChange('grid')}
                      title="Grid view"
                    >
                      <LayoutGrid className="h-3.5 w-3.5" />
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}

          {visibleGroups.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted-foreground">No appointments found.</p>
          ) : (
            visibleGroups.map((group) => (
              <DateGroupSection
                key={group.date}
                group={group}
                interactive={interactive}
                viewMode={viewMode}
                {...handlers}
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}
