import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts'
import { TrendingUp, TrendingDown, Calendar, Users } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AnimatedCounter } from '@/components/AnimatedCounter'
import { useAppStore } from '@/context/AppStoreContext'
import { useChartTooltipStyle } from '@/hooks/useChartTheme'
import { staggerContainer, staggerItem, fadeIn } from '@/animations/variants'
import { colors } from '@/theme/colors'

export function DashboardPage() {
  const store = useAppStore()
  const tooltipStyle = useChartTooltipStyle()
  const stats = store.getDashboardStats()
  const monthly = store.getMonthlyBookings()
  const weekly = store.getWeeklyByDay()
  const upcoming = store.getUpcomingMeetingsTable()

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-8">
      <motion.div variants={staggerItem} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {store.profile.firstName}! Here&apos;s your live scheduling data.
          </p>
        </div>
        <Button variant="gradient" asChild>
          <Link to="/dashboard/appointments" state={{ openCreate: true }}>
            New appointment
          </Link>
        </Button>
      </motion.div>

      <motion.div variants={staggerItem} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="glass-card border-0">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-2 text-3xl font-bold">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <div className="mt-2 flex items-center gap-1 text-sm">
                {stat.trend === 'up' ? (
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-amber-500" />
                )}
                <span className="text-muted-foreground">{stat.change}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <motion.div variants={staggerItem} className="grid gap-6 lg:grid-cols-2">
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle>Booking activity</CardTitle>
            <CardDescription>From your appointments data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              {monthly.length === 0 ? (
                <p className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  No bookings yet. Create an appointment to see trends.
                </p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthly}>
                    <defs>
                      <linearGradient id="bookingsGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.primary} stopOpacity={0.3} />
                        <stop offset="95%" stopColor={colors.primary} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" className="text-xs fill-muted-foreground" />
                    <YAxis className="text-xs fill-muted-foreground" />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Area
                      type="monotone"
                      dataKey="bookings"
                      stroke={colors.primary}
                      fill="url(#bookingsGrad)"
                      strokeWidth={2}
                    />
                    <Area
                      type="monotone"
                      dataKey="meetings"
                      stroke={colors.secondary}
                      fill="transparent"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle>This week</CardTitle>
            <CardDescription>Appointments by day of week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weekly}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="day" className="text-xs fill-muted-foreground" />
                  <YAxis className="text-xs fill-muted-foreground" allowDecimals={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="count" fill={colors.primary} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={staggerItem}>
        <Card className="glass-card border-0">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Calendar className="h-5 w-5 text-primary" />
                Upcoming meetings
              </CardTitle>
              <CardDescription>From your appointments list</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="w-full sm:w-auto" asChild>
              <Link to="/dashboard/appointments">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {upcoming.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No upcoming meetings.{' '}
                <Link to="/dashboard/appointments" className="text-primary underline">
                  Schedule one
                </Link>
              </p>
            ) : (
              <>
              <ul className="space-y-3 lg:hidden">
                {upcoming.map((meeting) => (
                  <li key={meeting.id} className="rounded-xl border border-border bg-muted/20 p-4">
                    <p className="font-medium">{meeting.title}</p>
                    <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4 shrink-0" />
                      {meeting.guest}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">{meeting.time}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-muted-foreground">{meeting.type}</span>
                      <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium capitalize text-emerald-600 dark:text-emerald-400">
                        {meeting.status}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="pb-3 font-medium">Meeting</th>
                      <th className="pb-3 font-medium">Guest</th>
                      <th className="pb-3 font-medium">Time</th>
                      <th className="pb-3 font-medium">ID</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcoming.map((meeting, i) => (
                      <motion.tr
                        key={meeting.id}
                        {...fadeIn}
                        initial="initial"
                        animate="animate"
                        transition={{ delay: i * 0.05 }}
                        className="border-b last:border-0 hover:bg-muted/30"
                      >
                        <td className="py-4 font-medium">{meeting.title}</td>
                        <td className="py-4">
                          <span className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            {meeting.guest}
                          </span>
                        </td>
                        <td className="py-4 text-muted-foreground">{meeting.time}</td>
                        <td className="py-4 font-mono text-xs">{meeting.type}</td>
                        <td className="py-4">
                          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium capitalize text-emerald-600 dark:text-emerald-400">
                            {meeting.status}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
              </>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
