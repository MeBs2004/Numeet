import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Clock, Link2, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { useAppStore } from '@/context/AppStoreContext'
import type { EventType } from '@/context/AppStoreContext'
import { staggerContainer, staggerItem } from '@/animations/variants'
import { cn } from '@/utils/cn'
import { toast } from 'sonner'
import { colors } from '@/theme/colors'

const colorOptions = [...colors.eventPalette]

export function EventTypesPage() {
  const store = useAppStore()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<EventType | null>(null)
  const [newName, setNewName] = useState('')
  const [newDuration, setNewDuration] = useState('30')
  const [newColor, setNewColor] = useState<string>(colorOptions[0])

  const openCreate = () => {
    setEditing(null)
    setNewName('')
    setNewDuration('30')
    setNewColor(colorOptions[0])
    setModalOpen(true)
  }

  const openEdit = (event: EventType) => {
    setEditing(event)
    setNewName(event.name)
    setNewDuration(String(event.duration))
    setNewColor(event.color)
    setModalOpen(true)
  }

  const handleSave = () => {
    if (!newName.trim()) return
    if (editing) {
      store.updateEventType(editing.id, {
        name: newName,
        duration: Number(newDuration),
        color: newColor,
      })
    } else {
      store.createEventType({
        name: newName,
        duration: Number(newDuration),
        color: newColor,
        active: true,
      })
    }
    setModalOpen(false)
  }

  const handleDelete = (id: number) => {
    if (window.confirm('Delete this event type?')) {
      store.deleteEventType(id)
    }
  }

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-8">
      <motion.div variants={staggerItem} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Event Types</h1>
          <p className="text-muted-foreground">Manage your booking links and durations</p>
        </div>
        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogTrigger asChild>
            <Button variant="gradient" onClick={openCreate}>
              <Plus className="h-4 w-4" />
              New Event Type
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? 'Edit event type' : 'Create event type'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input placeholder="30 Min Meeting" value={newName} onChange={(e) => setNewName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Duration (minutes)</Label>
                <Input type="number" value={newDuration} onChange={(e) => setNewDuration(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Color</Label>
                <div className="flex gap-2">
                  {colorOptions.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setNewColor(c)}
                      className={cn(
                        'h-8 w-8 rounded-full ring-2 ring-offset-2 transition-transform hover:scale-110',
                        newColor === c ? 'ring-primary' : 'ring-transparent'
                      )}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
              <Button variant="gradient" className="w-full" onClick={handleSave}>
                {editing ? 'Save changes' : 'Create'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      <motion.div variants={staggerItem} className="grid gap-4 sm:grid-cols-2">
        {store.eventTypes.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card className="glass-card overflow-hidden border-0">
              <div className="h-1.5" style={{ backgroundColor: event.color }} />
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div>
                  <CardTitle className="text-lg">{event.name}</CardTitle>
                  <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {event.duration} min
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{event.bookings.toLocaleString()} bookings</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Active</span>
                  <Switch checked={event.active} onCheckedChange={() => store.toggleEventType(event.id)} />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      navigator.clipboard.writeText(store.getBookingLink(event.id))
                      toast.success('Link copied!')
                    }}
                  >
                    <Link2 className="h-3.5 w-3.5" />
                    Copy link
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => openEdit(event)}>
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(event.id)}>
                    <Trash2 className="h-3.5 w-3.5 text-destructive" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
