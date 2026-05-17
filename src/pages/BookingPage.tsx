import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, ChevronLeft, ChevronRight, Globe, Video } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { GradientBackground } from '@/components/GradientBackground'
import { timeSlots } from '@/data/mockData'
import { useAppStore } from '@/context/AppStoreContext'
import { providerLabel } from '@/lib/meetingLinks'
import { fadeIn, scaleIn } from '@/animations/variants'
import { cn } from '@/utils/cn'

const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate()
const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay()

type Step = 'date' | 'time' | 'details'

export function BookingPage() {
  const navigate = useNavigate()
  const store = useAppStore()
  const today = new Date()
  const [step, setStep] = useState<Step>('date')
  const [month, setMonth] = useState(today.getMonth())
  const [year, setYear] = useState(today.getFullYear())
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const event = store.eventTypes.find((e) => e.active) ?? store.eventTypes[0]
  const provider = store.getActiveProvider()
  const videoLabel = provider !== 'none' ? `${providerLabel(provider)} video call` : 'No video (connect Zoom or Meet in dashboard)'

  const monthName = new Date(year, month).toLocaleString('default', { month: 'long', year: 'numeric' })
  const totalDays = daysInMonth(year, month)
  const startOffset = firstDayOfMonth(year, month)

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDay || !selectedTime) return
    const date = new Date(year, month, selectedDay)
    const booking = store.createBookingFromPublicPage({
      name,
      email,
      date,
      time: selectedTime,
      eventName: event?.name ?? '30 Min Meeting',
      duration: event?.duration ?? 30,
    })
    navigate('/book/success', { state: { booking } })
  }

  return (
    <div className="relative min-h-screen">
      <GradientBackground />
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center p-4 sm:p-8">
        <motion.div {...fadeIn} initial="initial" animate="animate" className="w-full">
          <Card className="glass-card overflow-hidden border-0 shadow-2xl">
            <div className="grid lg:grid-cols-[320px_1fr]">
              <div className="border-b bg-primary p-4 text-white sm:p-6 lg:border-b-0 lg:border-r">
                <Avatar className="h-14 w-14 border-2 border-white/30">
                  <AvatarFallback className="bg-white/20 text-white">
                    {store.profile.avatarInitials}
                  </AvatarFallback>
                </Avatar>
                <p className="mt-4 text-sm text-white/80">
                  {store.profile.firstName} {store.profile.lastName}
                </p>
                <h1 className="mt-1 text-xl font-bold">{event?.name ?? '30 Min Meeting'}</h1>
                <div className="mt-6 space-y-3 text-sm text-white/90">
                  <p className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {event?.duration ?? 30} minutes
                  </p>
                  <p className="flex items-center gap-2">
                    <Video className="h-4 w-4" />
                    {videoLabel}
                  </p>
                  <p className="flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    {store.profile.timezone}
                  </p>
                </div>
                {selectedDay && selectedTime && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 rounded-xl bg-white/10 p-4"
                  >
                    <p className="flex items-center gap-2 text-sm font-medium">
                      <Calendar className="h-4 w-4" />
                      {monthName.split(' ')[0]} {selectedDay}, {year}
                    </p>
                    <p className="mt-1 text-sm text-white/80">{selectedTime}</p>
                  </motion.div>
                )}
              </div>

              <CardContent className="p-4 sm:p-6 lg:p-8">
                <AnimatePresence mode="wait">
                  {step === 'date' && (
                    <motion.div key="date" {...scaleIn} initial="initial" animate="animate" exit="exit">
                      <CardHeader className="px-0 pt-0">
                        <CardTitle>Select a date</CardTitle>
                      </CardHeader>
                      <div className="mb-4 flex items-center justify-between">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            if (month === 0) {
                              setYear((y) => y - 1)
                              setMonth(11)
                            } else setMonth((m) => m - 1)
                          }}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        <span className="font-medium">{monthName}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            if (month === 11) {
                              setYear((y) => y + 1)
                              setMonth(0)
                            } else setMonth((m) => m + 1)
                          }}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground">
                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                          <span key={d} className="py-2 font-medium">
                            {d}
                          </span>
                        ))}
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {Array.from({ length: startOffset }).map((_, i) => (
                          <span key={`empty-${i}`} />
                        ))}
                        {Array.from({ length: totalDays }).map((_, i) => {
                          const day = i + 1
                          const isPast =
                            year < today.getFullYear() ||
                            (year === today.getFullYear() && month < today.getMonth()) ||
                            (year === today.getFullYear() &&
                              month === today.getMonth() &&
                              day < today.getDate())
                          return (
                            <button
                              key={day}
                              type="button"
                              disabled={isPast}
                              onClick={() => {
                                setSelectedDay(day)
                                setStep('time')
                              }}
                              className={cn(
                                'aspect-square rounded-lg text-sm transition-colors',
                                selectedDay === day
                                  ? 'bg-primary text-primary-foreground'
                                  : 'hover:bg-muted',
                                isPast && 'cursor-not-allowed opacity-30'
                              )}
                            >
                              {day}
                            </button>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}

                  {step === 'time' && (
                    <motion.div key="time" {...scaleIn} initial="initial" animate="animate" exit="exit">
                      <CardHeader className="px-0 pt-0">
                        <CardTitle>Select a time</CardTitle>
                      </CardHeader>
                      <Button variant="ghost" size="sm" className="mb-4 -ml-2" onClick={() => setStep('date')}>
                        <ChevronLeft className="h-4 w-4" />
                        Back
                      </Button>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {timeSlots.map((slot) => (
                          <Button
                            key={slot}
                            variant={selectedTime === slot ? 'default' : 'outline'}
                            onClick={() => {
                              setSelectedTime(slot)
                              setStep('details')
                            }}
                          >
                            {slot}
                          </Button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {step === 'details' && (
                    <motion.div key="details" {...scaleIn} initial="initial" animate="animate" exit="exit">
                      <CardHeader className="px-0 pt-0">
                        <CardTitle>Enter your details</CardTitle>
                      </CardHeader>
                      <Button variant="ghost" size="sm" className="mb-4 -ml-2" onClick={() => setStep('time')}>
                        <ChevronLeft className="h-4 w-4" />
                        Back
                      </Button>
                      <form onSubmit={handleConfirm} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="guestName">Name</Label>
                          <Input
                            id="guestName"
                            placeholder="Your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="guestEmail">Email</Label>
                          <Input
                            id="guestEmail"
                            type="email"
                            placeholder="you@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                          />
                        </div>
                        {provider !== 'none' && (
                          <p className="text-xs text-muted-foreground">
                            A {providerLabel(provider)} link will be created when you confirm.
                          </p>
                        )}
                        <Button type="submit" variant="gradient" className="w-full">
                          Confirm booking
                        </Button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
