import { useTheme } from '@/context/ThemeContext'

export function useChartTooltipStyle() {
  const { theme } = useTheme()
  return {
    borderRadius: 12,
    border: theme === 'dark' ? '1px solid hsl(240 4% 18%)' : '1px solid hsl(240 6% 90%)',
    background: theme === 'dark' ? 'hsl(240 5% 10%)' : 'hsl(0 0% 100%)',
    color: theme === 'dark' ? 'hsl(0 0% 98%)' : 'hsl(240 6% 10%)',
  }
}
