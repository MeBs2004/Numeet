import { useEffect, useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { Appointment, AppointmentEventIcon } from '@/data/mockData'
import type { AppointmentInput } from '@/context/AppStoreContext'
import type { StoredAppointment } from '@/context/AppStoreContext'
import { formatDateLabel } from '@/lib/appointments'

const eventIconOptions: { value: AppointmentEventIcon; label: string }[] = [
  { value: 'search', label: 'Discovery' },
  { value: 'users', label: 'Demo' },
  { value: 'phone', label: 'Call' },
  { value: 'presentation', label: 'Review' },
  { value: 'user-plus', label: 'Onboarding' },
  { value: 'puzzle', label: 'Proposal' },
  { value: 'calendar', label: 'General' },
]

interface AppointmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  appointment?: StoredAppointment | null
  onSave: (input: AppointmentInput) => void
  onUpdate?: (id: string, input: AppointmentInput) => void
}

export function AppointmentDialog({
  open,
  onOpenChange,
  appointment,
  onSave,
  onUpdate,
}: AppointmentDialogProps) {
  const isEdit = !!appointment
  const [date, setDate] = useState(formatDateLabel(new Date()))
  const [timeStart, setTimeStart] = useState('10:00 am')
  const [timeEnd, setTimeEnd] = useState('10:30 am')
  const [eventType, setEventType] = useState('Discovery call')
  const [eventIcon, setEventIcon] = useState<AppointmentEventIcon>('search')
  const [customer, setCustomer] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [paymentStatus, setPaymentStatus] = useState<Appointment['paymentStatus']>('Free')

  useEffect(() => {
    if (appointment) {
      setDate(appointment.date)
      setTimeStart(appointment.timeStart)
      setTimeEnd(appointment.timeEnd)
      setEventType(appointment.eventType)
      setEventIcon(appointment.eventIcon)
      setCustomer(appointment.customer)
      setCustomerEmail(appointment.customerEmail ?? '')
      setPaymentStatus(appointment.paymentStatus)
    } else {
      setDate(formatDateLabel(new Date()))
      setTimeStart('10:00 am')
      setTimeEnd('10:30 am')
      setEventType('Discovery call')
      setEventIcon('search')
      setCustomer('')
      setCustomerEmail('')
      setPaymentStatus('Free')
    }
  }, [appointment, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const input: AppointmentInput = {
      date,
      timeStart,
      timeEnd,
      eventType,
      eventIcon,
      customer,
      customerEmail,
      paymentStatus,
    }
    if (isEdit && appointment && onUpdate) {
      onUpdate(appointment.id, input)
    } else {
      onSave(input)
    }
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] max-w-[calc(100vw-1.5rem)] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Edit appointment' : 'New appointment'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="appt-date">Date (DD-Mon-YYYY)</Label>
            <Input id="appt-date" value={date} onChange={(e) => setDate(e.target.value)} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="time-start">Start</Label>
              <Input id="time-start" value={timeStart} onChange={(e) => setTimeStart(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time-end">End</Label>
              <Input id="time-end" value={timeEnd} onChange={(e) => setTimeEnd(e.target.value)} required />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="event-type">Event type</Label>
            <Input id="event-type" value={eventType} onChange={(e) => setEventType(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="event-icon">Icon</Label>
            <select
              id="event-icon"
              value={eventIcon}
              onChange={(e) => setEventIcon(e.target.value as AppointmentEventIcon)}
              className="flex h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
            >
              {eventIconOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="customer">Customer</Label>
            <Input id="customer" value={customer} onChange={(e) => setCustomer(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="customer-email">Customer email</Label>
            <Input
              id="customer-email"
              type="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="payment">Payment</Label>
            <select
              id="payment"
              value={paymentStatus}
              onChange={(e) => setPaymentStatus(e.target.value as Appointment['paymentStatus'])}
              className="flex h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
            >
              <option value="Free">Free</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
          <Button type="submit" variant="gradient" className="w-full">
            {isEdit ? 'Save changes' : 'Create appointment'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
