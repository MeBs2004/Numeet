import { Link } from 'react-router-dom'
import { Calendar } from 'lucide-react'
import { cn } from '@/utils/cn'

interface LogoProps {
  className?: string
  showText?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export function Logo({ className, showText = true, size = 'md' }: LogoProps) {
  const sizes = { sm: 'h-7 w-7', md: 'h-9 w-9', lg: 'h-11 w-11' }
  const textSizes = { sm: 'text-lg', md: 'text-xl', lg: 'text-2xl' }

  return (
    <Link to="/" className={cn('group flex items-center gap-2.5', className)}>
      <div
        className={cn(
          'relative flex items-center justify-center rounded-lg bg-primary shadow-md transition-transform duration-300 group-hover:scale-105',
          sizes[size]
        )}
      >
        <Calendar className="h-[55%] w-[55%] text-white" strokeWidth={2.5} />
        <div className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-background" />
      </div>
      {showText && (
        <span className={cn('font-bold tracking-tight', textSizes[size])}>
          <span className="gradient-text">NUM</span>
          <span className="text-foreground">EET</span>
        </span>
      )}
    </Link>
  )
}
