import { motion } from 'framer-motion'
import { AppointmentsList } from '@/components/appointments/AppointmentsList'
import { BrowserFrame } from '@/components/marketing/BrowserFrame'
import { useAppStore } from '@/context/AppStoreContext'
import { appointmentGroups } from '@/data/mockData'
import { fadeInUp } from '@/animations/variants'

export function DemoPreview() {
  const store = useAppStore()
  const liveGroups = store.getUpcomingGroups()
  const groups = liveGroups.length > 0 ? liveGroups.slice(0, 3) : appointmentGroups.slice(0, 2)

  return (
    <section id="demo" className="py-24 lg:py-32">
      <motion.div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }} className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">See NUMEET in action</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A live view of your appointments hub — updates as you add bookings in the dashboard.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <BrowserFrame url="app.numeet.io/appointments">
            <AppointmentsList
              groups={groups}
              compact
              readOnly
              className="rounded-none border-0 shadow-none"
            />
          </BrowserFrame>
        </motion.div>
      </motion.div>
    </section>
  )
}
