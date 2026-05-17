import { Calendar, Clock } from 'lucide-react'
import { useAppStore } from '@/context/AppStoreContext'

export function AuthPreviewCard() {
  const store = useAppStore()
  const upcoming = store.getUpcomingMeetingsTable().slice(0, 3)

  return (
    <div className="rounded-xl border border-white/20 bg-card p-5 text-card-foreground shadow-lg dark:border-white/10">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Upcoming meetings</p>
        <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
          {upcoming.length} shown
        </span>
      </div>
      {upcoming.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No upcoming meetings in your account yet.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {upcoming.map((meeting) => (
            <li
              key={meeting.id}
              className="flex items-start gap-3 rounded-lg border border-border bg-muted/30 p-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Calendar className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{meeting.title}</p>
                <p className="text-xs text-muted-foreground">{meeting.guest}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {meeting.time}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                {meeting.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
