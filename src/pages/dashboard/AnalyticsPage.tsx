import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  FunnelChart,
  Funnel,
  LabelList,
  Legend,
  LineChart,
  Line,
} from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AnimatedCounter } from '@/components/AnimatedCounter'
import { AnalyticsRangePicker } from '@/components/analytics/AnalyticsRangePicker'
import { useAnalytics } from '@/hooks/useAnalytics'
import { useChartTooltipStyle } from '@/hooks/useChartTheme'
import { useTheme } from '@/context/ThemeContext'
import { staggerContainer, staggerItem } from '@/animations/variants'
import { cn } from '@/utils/cn'
import { colors } from '@/theme/colors'
import type { AnalyticsRange } from '@/lib/analytics'
import { chartYAxisMax } from '@/lib/analytics'

const PIE_COLORS = [...colors.chart]

const STATUS_COLORS: Record<string, string> = {
  Upcoming: colors.primary,
  Completed: '#0B9B8F',
  Cancelled: '#E11D48',
  'No-show': '#F59E0B',
}

export function AnalyticsPage() {
  const [range, setRange] = useState<AnalyticsRange>({ preset: '30d' })
  const analytics = useAnalytics(range)
  const { theme } = useTheme()
  const tooltipStyle = useChartTooltipStyle()
  const funnelLabelFill = theme === 'dark' ? 'hsl(0 0% 98%)' : 'hsl(240 6% 10%)'
  const yMax = chartYAxisMax([
    analytics.timeSeriesMax,
    ...analytics.weekly.map((w) => w.count),
    ...analytics.statusBreakdown.map((s) => s.count),
  ])

  const timeSeriesHasValues = analytics.timeSeries.some((p) => p.bookings > 0)

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-8">
      <motion.div variants={staggerItem} className="flex flex-col gap-4">
        <motion.div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">Analytics</h1>
            <p className="text-muted-foreground">
              {analytics.bounds.label}
              {analytics.hasData
                ? ` · ${analytics.totalInRange} booking${analytics.totalInRange === 1 ? '' : 's'}`
                : ' · No bookings in this range yet'}
            </p>
          </div>
          <Button variant="outline" asChild className="shrink-0">
            <Link to="/dashboard/appointments">Manage appointments</Link>
          </Button>
        </motion.div>
        <AnalyticsRangePicker value={range} onChange={setRange} />
      </motion.div>

      <motion.div variants={staggerItem} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {analytics.stats.map((stat) => (
          <Card key={stat.label} className="glass-card border-0">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-2 text-3xl font-bold">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <motion.div variants={staggerItem} className="grid gap-6 xl:grid-cols-3">
        <Card className="glass-card border-0 xl:col-span-2">
          <CardHeader>
            <CardTitle>Booking trend</CardTitle>
            <CardDescription>
              Updates automatically as you add appointments ·{' '}
              {range.preset === '7d' || range.preset === '30d'
                ? 'by day'
                : range.preset === '90d'
                  ? 'by week'
                  : 'by month'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[min(320px,50vh)] min-h-[240px] w-full">
              {!timeSeriesHasValues ? (
                <p className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  No bookings in this period. Try a wider range or add appointments.
                </p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analytics.timeSeries} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis
                      dataKey="label"
                      className="fill-muted-foreground text-[10px] sm:text-xs"
                      interval="preserveStartEnd"
                      tick={{ fontSize: 11 }}
                    />
                    <YAxis
                      allowDecimals={false}
                      domain={[0, yMax]}
                      className="fill-muted-foreground text-xs"
                      width={36}
                    />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Line
                      type="monotone"
                      dataKey="bookings"
                      name="Total"
                      stroke={colors.primary}
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      activeDot={{ r: 5 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="completed"
                      name="Completed"
                      stroke="#0B9B8F"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="upcoming"
                      name="Upcoming"
                      stroke={colors.secondary}
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle>By status</CardTitle>
            <CardDescription>In selected period</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[min(320px,50vh)] min-h-[240px]">
              {!analytics.hasData ? (
                <p className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  No data
                </p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.statusBreakdown} layout="vertical" margin={{ left: 8, right: 16 }}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" horizontal={false} />
                    <XAxis type="number" allowDecimals={false} domain={[0, yMax]} />
                    <YAxis type="category" dataKey="status" width={72} className="text-xs" />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                      {analytics.statusBreakdown.map((entry) => (
                        <Cell key={entry.status} fill={STATUS_COLORS[entry.status] ?? colors.primary} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={staggerItem} className="grid gap-6 lg:grid-cols-2">
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle>By event type</CardTitle>
            <CardDescription>Distribution in selected period</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[min(300px,45vh)] min-h-[220px]">
              {analytics.eventTypeChart.length === 0 ? (
                <p className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  No event types with bookings in this range
                </p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.eventTypeChart}
                      cx="50%"
                      cy="50%"
                      innerRadius="45%"
                      outerRadius="70%"
                      paddingAngle={3}
                      dataKey="value"
                      labelLine={false}
                      label={({ percent }) =>
                        percent >= 0.08 ? `${(percent * 100).toFixed(0)}%` : ''
                      }
                    >
                      {analytics.eventTypeChart.map((_, index) => (
                        <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={tooltipStyle}
                      formatter={(value: number, _name, item) => [
                        `${value} bookings`,
                        item.payload.name,
                      ]}
                    />
                    <Legend
                      layout="horizontal"
                      verticalAlign="bottom"
                      wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle>Busiest days</CardTitle>
            <CardDescription>Day-of-week pattern in selected period</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[min(300px,45vh)] min-h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.weekly}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="day" className="fill-muted-foreground text-xs" />
                  <YAxis allowDecimals={false} domain={[0, yMax]} className="fill-muted-foreground text-xs" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="count" name="Bookings" fill={colors.primary} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={staggerItem}>
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle>Pipeline</CardTitle>
            <CardDescription>Status funnel for selected period</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[min(280px,40vh)] min-h-[200px]">
              {!analytics.hasData ? (
                <p className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  No pipeline data in this range
                </p>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <FunnelChart>
                    <Tooltip contentStyle={tooltipStyle} />
                    <Funnel dataKey="value" data={analytics.funnel} isAnimationActive>
                      <LabelList position="right" fill={funnelLabelFill} stroke="none" dataKey="stage" />
                    </Funnel>
                  </FunnelChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={staggerItem}>
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle>Recent bookings</CardTitle>
            <CardDescription>
              Latest in {analytics.bounds.label.toLowerCase()} ({analytics.recent.length} shown)
            </CardDescription>
          </CardHeader>
          <CardContent>
            {analytics.recent.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No bookings in this period. Widen the range or{' '}
                <Link to="/dashboard/appointments" className="text-primary underline">
                  add an appointment
                </Link>
                .
              </p>
            ) : (
              <div className="-mx-2 overflow-x-auto">
                <table className="w-full min-w-[480px] text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="px-2 pb-3 font-medium">Guest</th>
                      <th className="px-2 pb-3 font-medium">Event</th>
                      <th className="px-2 pb-3 font-medium">Date</th>
                      <th className="px-2 pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.recent.map((booking) => (
                      <tr key={booking.id} className="border-b last:border-0 hover:bg-muted/30">
                        <td className="px-2 py-3 font-medium">{booking.guest}</td>
                        <td className="px-2 py-3">{booking.event}</td>
                        <td className="px-2 py-3 text-muted-foreground">{booking.date}</td>
                        <td className="px-2 py-3">
                          <span
                            className={cn(
                              'rounded-full px-2.5 py-1 text-xs font-medium',
                              booking.status === 'Confirmed' && 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
                              booking.status === 'Completed' && 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
                              booking.status === 'Cancelled' && 'bg-red-500/10 text-red-700 dark:text-red-300',
                              booking.status === 'No-show' && 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
                            )}
                          >
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
