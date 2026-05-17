import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, Calendar, Download, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { GradientBackground } from '@/components/GradientBackground'
import { useAppStore } from '@/context/AppStoreContext'
import type { LastBooking } from '@/context/AppStoreContext'
import { providerLabel } from '@/lib/meetingLinks'
import { scaleIn } from '@/animations/variants'

export function BookingSuccessPage() {
  const location = useLocation()
  const store = useAppStore()
  const booking = (location.state as { booking?: LastBooking } | null)?.booking ?? store.lastBooking

  if (!booking) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <Card className="p-8 text-center">
          <p>No booking found.</p>
          <Button asChild className="mt-4">
            <Link to="/book">Book again</Link>
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="relative min-h-screen">
      <GradientBackground />
      <div className="flex min-h-screen items-center justify-center p-4">
        <motion.div {...scaleIn} initial="initial" animate="animate" className="w-full max-w-md">
          <Card className="glass-card border-0 text-center shadow-2xl">
            <CardContent className="py-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10"
              >
                <CheckCircle2 className="h-10 w-10 text-emerald-500" />
              </motion.div>
              <h1 className="text-2xl font-bold">You&apos;re booked!</h1>
              <p className="mt-2 text-muted-foreground">Confirmation sent to {booking.guestEmail}</p>
              <div className="mt-8 space-y-3 rounded-xl bg-muted/50 p-4 text-left text-sm">
                <p className="font-medium">
                  {booking.title} with {store.profile.firstName} {store.profile.lastName}
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {booking.dateLabel} · {booking.time}
                </p>
                {booking.meetingLink && (
                  <div className="flex items-center gap-2 rounded-lg border bg-card p-2">
                    <p className="min-w-0 flex-1 truncate text-xs text-primary">{booking.meetingLink}</p>
                    <Button
                      size="sm"
                      variant="outline"
                      className="shrink-0 h-8"
                      onClick={() => window.open(booking.meetingLink!, '_blank')}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Join
                    </Button>
                  </div>
                )}
                {booking.videoProvider !== 'none' && (
                  <p className="text-xs text-muted-foreground">
                    {providerLabel(booking.videoProvider)} meeting link included
                  </p>
                )}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button variant="outline" className="flex-1" onClick={() => store.downloadBookingIcs(booking)}>
                  <Download className="h-4 w-4" />
                  Add to calendar
                </Button>
                <Button variant="gradient" className="flex-1" asChild>
                  <Link to="/">Done</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
