import { useAnimatedCounter } from '@/hooks/useAnimatedCounter'

interface AnimatedCounterProps {
  value: number
  suffix?: string
}

export function AnimatedCounter({ value, suffix = '' }: AnimatedCounterProps) {
  const count = useAnimatedCounter(value)
  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}
