import { useMemo } from 'react'
import { useAppStore } from '@/context/AppStoreContext'
import {
  type AnalyticsRange,
  computeConversionFunnel,
  computeDashboardStats,
  computeEventTypeChart,
  computeRecentBookings,
  computeStatusBreakdown,
  computeTimeSeries,
  computeWeeklyByDay,
  filterAppointmentsByRange,
  getRangeBounds,
} from '@/lib/analytics'

export function useAnalytics(range: AnalyticsRange) {
  const store = useAppStore()
  const { appointments, eventTypes } = store

  return useMemo(() => {
    const filtered = filterAppointmentsByRange(appointments, range)
    const bounds = getRangeBounds(range, appointments)
    const timeSeries = computeTimeSeries(appointments, range)
    const stats = computeDashboardStats(appointments, range)
    const weekly = computeWeeklyByDay(appointments, range)
    const statusBreakdown = computeStatusBreakdown(filtered)
    const eventTypeChart = computeEventTypeChart(filtered, eventTypes)
    const recent = computeRecentBookings(filtered)
    const funnel = computeConversionFunnel(filtered)
    const hasData = filtered.length > 0
    const timeSeriesMax = Math.max(
      ...timeSeries.flatMap((p) => [p.bookings, p.completed, p.upcoming, p.cancelled]),
      0
    )

    return {
      filtered,
      bounds,
      timeSeries,
      stats,
      weekly,
      statusBreakdown,
      eventTypeChart,
      recent,
      funnel,
      hasData,
      totalInRange: filtered.length,
      timeSeriesMax,
    }
  }, [appointments, eventTypes, range])
}
