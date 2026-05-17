import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bell, Check, Clock, Users, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
import { toast } from 'sonner'

const chatMessages = [
  { text: 'Hi! We need to discuss the marketing plan ASAP', align: 'left' as const },
  { text: 'Sure, how about 10 am tomorrow?', align: 'right' as const },
  { text: 'Perfect! Check your calendar', align: 'left' as const },
]

const scheduleRows = [
  { name: 'John Smith', color: 'bg-pink-300', start: '10%', width: '28%' },
  { name: 'Faith Welsh', color: 'bg-sky-300', start: '35%', width: '22%' },
  { name: 'Jonah Dean', color: 'bg-violet-300', start: '58%', width: '30%' },
]

const marchDays = Array.from({ length: 31 }, (_, i) => i + 1)

function FloatingCard({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={cn('absolute rounded-xl border border-border bg-card p-3 shadow-card', className)}
    >
      {children}
    </motion.div>
  )
}

export function HeroPersonVisual() {
  const navigate = useNavigate()
  const [imgError, setImgError] = useState(false)

  return (
    <div className="relative mx-auto mt-12 flex min-h-[420px] max-w-4xl items-end justify-center sm:min-h-[480px] lg:min-h-[520px]">
      {/* Soft circle backdrop */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-8 h-[min(420px,85vw)] w-[min(420px,85vw)] -translate-x-1/2 rounded-full bg-gradient-to-br from-sky-100 via-primary/10 to-violet-100"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
      />

      {/* Chat bubbles — left */}
      <FloatingCard className="left-0 top-8 z-20 hidden max-w-[200px] space-y-2 sm:block lg:left-4" delay={0.2}>
        {chatMessages.map((msg, i) => (
          <div
            key={i}
            className={cn(
              'rounded-lg px-3 py-2 text-[11px] leading-snug text-white',
              msg.align === 'right' ? 'ml-6 bg-zinc-600' : 'bg-zinc-700'
            )}
          >
            {msg.text}
          </div>
        ))}
      </FloatingCard>

      {/* Calendar — top left */}
      <FloatingCard className="left-4 top-0 z-20 w-[130px] p-2 sm:left-12 lg:left-20" delay={0.35}>
        <p className="text-center text-[10px] font-semibold text-muted-foreground">March</p>
        <div className="mt-1 grid grid-cols-7 gap-0.5 text-center text-[8px] text-muted-foreground">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <span key={`${d}-${i}`}>{d}</span>
          ))}
          {marchDays.map((day) => (
            <span
              key={day}
              className={cn(
                'rounded-full py-0.5',
                day === 9 ? 'bg-primary font-semibold text-primary-foreground' : ''
              )}
            >
              {day}
            </span>
          ))}
        </div>
      </FloatingCard>

      {/* Schedule timeline — top right */}
      <FloatingCard className="right-0 top-4 z-20 hidden w-[200px] sm:block lg:right-4" delay={0.45}>
        <p className="text-[10px] font-medium text-muted-foreground">Monday, 14 March</p>
        <div className="mt-2 space-y-2">
          {scheduleRows.map((row) => (
            <div key={row.name} className="space-y-0.5">
              <p className="text-[9px] text-muted-foreground">{row.name}</p>
              <div className="relative h-2 rounded-full bg-muted">
                <span
                  className={cn('absolute top-0 h-2 rounded-full', row.color)}
                  style={{ left: row.start, width: row.width }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[8px] text-muted-foreground">
          <span>9 am</span>
          <span>5 pm</span>
        </div>
      </FloatingCard>

      {/* Person photo — center */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="relative z-10 w-[min(280px,70vw)] sm:w-[320px] lg:w-[360px]"
      >
        {imgError ? (
          <div className="flex aspect-[3/4] w-full items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-violet-200/40 dark:from-primary/25 dark:to-violet-900/30">
            <Users className="h-20 w-20 text-primary/50" />
          </div>
        ) : (
          <img
            src="/images/hero-person.jpg"
            alt="Professional using NUMEET on his phone to manage appointments"
            className="h-auto w-full rounded-2xl object-cover object-top"
            loading="eager"
            fetchPriority="high"
            onError={() => setImgError(true)}
          />
        )}
      </motion.div>

      {/* Meeting invite — bottom right */}
      <FloatingCard className="bottom-4 right-0 z-20 w-[min(220px,75vw)] sm:right-4 lg:w-[240px]" delay={0.55}>
        <p className="text-xs font-semibold">Daily planning meeting</p>
        <p className="mt-0.5 text-[10px] text-muted-foreground">Calendar · You</p>
        <p className="mt-2 flex items-center gap-1 text-[10px] text-muted-foreground">
          <Clock className="h-3 w-3" />
          10:00 am – 10:30 am
        </p>
        <div className="mt-2 flex items-center gap-1">
          <Users className="h-3 w-3 text-muted-foreground" />
          <div className="flex -space-x-1">
            {['A', 'B', 'C'].map((l) => (
              <span
                key={l}
                className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15 text-[8px] font-medium text-primary"
              >
                {l}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-2 flex items-center gap-1 text-[10px] text-muted-foreground">
          <Bell className="h-3 w-3" />
          Reminder · 15 min before
        </p>
        <div className="mt-3 flex gap-2">
          <Button size="sm" className="h-7 flex-1 text-[10px]" onClick={() => navigate('/book')}>
            <Check className="mr-1 h-3 w-3" />
            Open
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-7 flex-1 text-[10px]"
            onClick={() => toast.info('Meeting declined')}
          >
            <X className="mr-1 h-3 w-3" />
            Decline
          </Button>
        </div>
      </FloatingCard>

    </div>
  )
}
