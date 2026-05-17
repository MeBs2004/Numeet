import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AppointmentsList } from '@/components/appointments/AppointmentsList'
import { AppointmentDialog } from '@/components/appointments/AppointmentDialog'
import { useAppStore } from '@/context/AppStoreContext'
import type { StoredAppointment } from '@/context/AppStoreContext'
import type { Appointment } from '@/data/mockData'
import { staggerContainer, staggerItem } from '@/animations/variants'

export function AppointmentsPage() {
  const store = useAppStore()
  const location = useLocation()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<StoredAppointment | null>(null)
  const [activeTab, setActiveTab] = useState('upcoming')

  const groups =
    activeTab === 'past'
      ? store.getPastGroups()
      : activeTab === 'custom'
        ? store.getCustomGroups()
        : store.getUpcomingGroups()

  const openCreate = () => {
    setEditing(null)
    setDialogOpen(true)
  }

  useEffect(() => {
    const state = location.state as { openCreate?: boolean } | null
    if (state?.openCreate) {
      openCreate()
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  const openEdit = (appointment: Appointment) => {
    const allGroups = [...store.getUpcomingGroups(), ...store.getPastGroups()]
    for (const g of allGroups) {
      const found = g.appointments.find((a) => a.id === appointment.id)
      if (found) {
        setEditing({ ...found, date: g.date })
        setDialogOpen(true)
        return
      }
    }
  }

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate">
      <motion.div variants={staggerItem}>
        <AppointmentsList
          groups={groups}
          interactive
          activeTab={activeTab}
          onTabChange={setActiveTab}
          customFilterDate={store.customFilterDate}
          onCustomDateChange={store.setCustomFilterDate}
          viewMode={store.viewMode}
          onViewModeChange={store.setViewMode}
          onNewAppointment={openCreate}
          onStatusChange={store.updateAppointmentStatus}
          onEdit={openEdit}
          onDelete={store.deleteAppointment}
          onCopyLink={store.copyMeetingLink}
          onOpenLink={store.openMeetingLink}
        />
        <AppointmentDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          appointment={editing}
          onSave={store.createAppointment}
          onUpdate={store.updateAppointment}
        />
      </motion.div>
    </motion.div>
  )
}
