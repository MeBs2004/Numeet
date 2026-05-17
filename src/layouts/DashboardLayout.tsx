
import { useState } from 'react'
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, Calendar, CalendarDays, Clock, Plug, BarChart3, Settings, Menu, Search, Bell, Plus, ChevronDown, Link2, X } from 'lucide-react'
import { Logo } from '@/components/Logo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { GradientBackground } from '@/components/GradientBackground'
import { useAppStore } from '@/context/AppStoreContext'
import { cn } from '@/utils/cn'
import { toast } from 'sonner'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Home' },
  { to: '/dashboard/appointments', icon: CalendarDays, label: 'Appointments' },
  { to: '/dashboard/events', icon: Calendar, label: 'Event Types' },
  { to: '/dashboard/availability', icon: Clock, label: 'Availability' },
  { to: '/dashboard/integrations', icon: Plug, label: 'Integrations' },
  { to: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
]

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const store = useAppStore()

  const copyLink = () => {
    const link = store.getBookingLink()
    navigator.clipboard.writeText(link)
    toast.success('Booking link copied!')
  }

  const goNewAppointment = () => {
    setMobileOpen(false)
    navigate('/dashboard/appointments', { state: { openCreate: true } })
  }

  const Sidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <aside
      className={cn(
        'flex h-full flex-col border-r bg-card transition-all duration-300',
        mobile ? 'w-[min(280px,85vw)]' : collapsed ? 'w-[72px]' : 'w-64'
      )}
    >
      <div className="flex h-14 min-h-[56px] items-center justify-between border-b px-4 sm:h-16">
        {(!collapsed || mobile) && <Logo size="sm" />}
        {!mobile && (
          <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)} className="hidden lg:flex">
            <Menu className="h-4 w-4" />
          </Button>
        )}
        {mobile && (
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)} aria-label="Close menu">
            <X className="h-5 w-5" />
          </Button>
        )}
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/dashboard'}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                isActive ? 'bg-primary-light text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )
            }
          >
            <Icon className="h-5 w-5 shrink-0" />
            {(!collapsed || mobile) && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  )

  const upcomingCount = store.getUpcomingGroups().reduce((n, g) => n + g.appointments.length, 0)

  return (
    <div className="flex min-h-screen min-w-0">
      <GradientBackground />
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed left-0 top-0 z-50 h-full lg:hidden"
            >
              <Sidebar mobile />
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur-md">
          <div className="flex h-14 min-h-[56px] items-center gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6">
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="relative hidden min-w-0 flex-1 sm:block sm:max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search bookings, events..."
                className="pl-10"
                value={store.searchQuery}
                onChange={(e) => store.setSearchQuery(e.target.value)}
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0 sm:hidden"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Button>
            <div className="relative ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
              <Button variant="gradient" size="icon" className="sm:hidden" onClick={goNewAppointment} aria-label="New appointment">
                <Plus className="h-5 w-5" />
              </Button>
              <Button variant="gradient" size="sm" className="hidden sm:flex" onClick={goNewAppointment}>
                <Plus className="h-4 w-4" />
                <span className="hidden md:inline">New Appointment</span>
                <span className="md:hidden">New</span>
              </Button>
              <Button variant="outline" size="icon" onClick={copyLink} title="Copy booking link" aria-label="Copy booking link">
                <Link2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => store.setNotificationsOpen(!store.notificationsOpen)}
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                {upcomingCount > 0 && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                    {upcomingCount > 9 ? '9+' : upcomingCount}
                  </span>
                )}
              </Button>
              <ThemeToggle />
              <Button variant="ghost" size="icon" className="sm:hidden" onClick={() => navigate('/dashboard/settings')} aria-label="Settings">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="text-xs">{store.profile.avatarInitials}</AvatarFallback>
                </Avatar>
              </Button>
              <Button variant="ghost" className="hidden gap-2 sm:flex" onClick={() => navigate('/dashboard/settings')}>
                <Avatar className="h-8 w-8">
                  <AvatarFallback>{store.profile.avatarInitials}</AvatarFallback>
                </Avatar>
                <ChevronDown className="hidden h-4 w-4 md:block" />
              </Button>
            </div>
          </div>
          {mobileSearchOpen && (
            <div className="border-t px-3 py-2 sm:hidden">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search bookings..."
                  className="pl-10"
                  value={store.searchQuery}
                  onChange={(e) => store.setSearchQuery(e.target.value)}
                  autoFocus
                />
              </div>
            </div>
          )}
          <AnimatePresence>
            {store.notificationsOpen && (
              <>
                <motion.div
                  key="notifications-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-40"
                  onClick={() => store.setNotificationsOpen(false)}
                />
                <motion.div
                  key="notifications-panel"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="fixed left-3 right-3 top-[3.75rem] z-50 max-h-[70vh] overflow-hidden rounded-xl border bg-card p-4 shadow-card sm:absolute sm:left-auto sm:right-4 sm:top-full sm:mt-2 sm:w-80"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">Notifications</p>
                    <Button variant="ghost" size="icon" className="h-9 w-9" onClick={() => store.setNotificationsOpen(false)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{upcomingCount} upcoming appointments</p>
                  <ul className="mt-3 max-h-48 space-y-2 overflow-y-auto">
                    {store.getUpcomingGroups().flatMap((g) =>
                      g.appointments.slice(0, 5).map((a) => (
                        <li key={a.id} className="rounded-lg border p-2 text-sm">
                          <p className="font-medium">{a.eventType}</p>
                          <p className="text-xs text-muted-foreground">{g.date} · {a.timeStart}</p>
                        </li>
                      ))
                    )}
                  </ul>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full"
                    onClick={() => {
                      store.setNotificationsOpen(false)
                      navigate('/dashboard/appointments')
                    }}
                  >
                    View all
                  </Button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </header>
        <main className="min-w-0 flex-1 overflow-x-hidden p-3 pb-20 sm:p-6 sm:pb-6 lg:p-8">
          <Outlet key={location.pathname} />
        </main>
      </div>
    </div>
  )
}

