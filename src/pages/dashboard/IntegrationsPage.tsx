import { motion } from 'framer-motion'
import { Calendar, Video, Users, ExternalLink, Link2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAppStore } from '@/context/AppStoreContext'
import { INTEGRATION_CONFIG, type IntegrationId } from '@/lib/integrations'
import { providerLabel } from '@/lib/meetingLinks'
import { staggerContainer, staggerItem } from '@/animations/variants'
import { cn } from '@/utils/cn'
const iconMap = {
  Calendar,
  Video,
  Users,
}

export function IntegrationsPage() {
  const store = useAppStore()
  const activeProvider = store.getActiveProvider()

  const getSampleLink = (integrationId: IntegrationId) => {
    const upcoming = store.getUpcomingGroups().flatMap((g) => g.appointments)
    const withProvider = upcoming.find(
      (a) => a.videoProvider === integrationId || (integrationId === 'google-meet' && a.meetingLink?.includes('meet.google'))
    )
    return withProvider?.meetingLink
  }

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-8">
      <motion.div variants={staggerItem}>
        <h1 className="text-2xl font-bold sm:text-3xl">Integrations</h1>
        <p className="text-muted-foreground">Connect Google Calendar, Zoom, Google Meet, and Microsoft Teams</p>
        {activeProvider !== 'none' && (
          <p className="mt-2 text-sm text-primary">
            Active video for new bookings: {providerLabel(activeProvider)}
          </p>
        )}
      </motion.div>

      <motion.div variants={staggerItem} className="grid gap-4 sm:grid-cols-2">
        {store.integrations.map((integration, i) => {
          const config = INTEGRATION_CONFIG[integration.id as IntegrationId]
          const Icon = iconMap[config.icon]
          const isVideo = integration.id === 'zoom' || integration.id === 'google-meet' || integration.id === 'teams'
          const sampleLink = isVideo ? getSampleLink(integration.id as IntegrationId) : undefined

          return (
            <motion.div
              key={integration.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <Card
                className={cn(
                  'glass-card border-0 transition-shadow hover:shadow-card-hover',
                  integration.connected && 'ring-2 ring-primary/20'
                )}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-xs font-medium',
                        integration.connected
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : 'bg-muted text-muted-foreground'
                      )}
                    >
                      {integration.connected ? 'Connected' : 'Available'}
                    </span>
                  </div>
                  <CardTitle className="mt-4">{config.name}</CardTitle>
                  <CardDescription>{config.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  {integration.connected && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                        onClick={() => store.openIntegrationPortal(integration.id)}
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Open {config.name}
                      </Button>
                      {isVideo && sampleLink && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => window.open(sampleLink, '_blank', 'noopener,noreferrer')}
                        >
                          <Link2 className="h-3.5 w-3.5" />
                          Test meeting link
                        </Button>
                      )}
                    </>
                  )}
                  <Button
                    variant={integration.connected ? 'outline' : 'gradient'}
                    className="w-full"
                    onClick={() => store.toggleIntegration(integration.id)}
                  >
                    {integration.connected ? 'Disconnect' : 'Connect'}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-xs text-muted-foreground"
                    onClick={() => window.open(config.helpUrl, '_blank', 'noopener,noreferrer')}
                  >
                    Help & documentation
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>
    </motion.div>
  )
}
