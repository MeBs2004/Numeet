import { ANALYTICS_RANGE_OPTIONS, type AnalyticsRange } from '@/lib/analytics'
import { cn } from '@/utils/cn'

type Props = {
  value: AnalyticsRange
  onChange: (range: AnalyticsRange) => void
  className?: string
}

export function AnalyticsRangePicker({ value, onChange, className }: Props) {
  return (
    <div
      role="group"
      aria-label="Analytics time range"
      className={cn(
        'scroll-tabs flex gap-2 rounded-xl border bg-muted/40 p-1.5 sm:flex-wrap',
        className
      )}
    >
      {ANALYTICS_RANGE_OPTIONS.map((opt) => (
        <button
          key={opt.preset}
          type="button"
          onClick={() => onChange({ preset: opt.preset })}
          className={cn(
            'shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition-all min-h-[40px]',
            value.preset === opt.preset
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:bg-muted hover:text-foreground'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
