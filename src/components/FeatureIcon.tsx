import {
  Calendar,
  Users,
  Zap,
  BarChart3,
  Clock,
  Globe,
  Video,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Calendar,
  Users,
  Zap,
  BarChart3,
  Clock,
  Globe,
  Video,
  LayoutGrid,
}

export function FeatureIcon({ name, className }: { name: string; className?: string }) {
  const Icon = iconMap[name] || Calendar
  return <Icon className={className} />
}
