import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { weekDays } from '@/data/mockData'
import { useAppStore } from '@/context/AppStoreContext'
import type { DaySchedule } from '@/context/AppStoreContext'
import { staggerContainer, staggerItem } from '@/animations/variants'

export function AvailabilityPage() {
  const store = useAppStore()
  const [schedule, setSchedule] = useState<Record<string, DaySchedule>>(store.availability)

  useEffect(() => {
    setSchedule(store.availability)
  }, [store.availability])

  const toggleDay = (day: string) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: { ...prev[day], enabled: !prev[day].enabled },
    }))
  }

  const addSlot = (day: string) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        slots: [...prev[day].slots, { start: '13:00', end: '17:00' }],
      },
    }))
  }

  const removeSlot = (day: string, index: number) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        slots: prev[day].slots.filter((_, i) => i !== index),
      },
    }))
  }

  const handleSave = () => {
    store.saveAvailability(schedule)
  }

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-8">
      <motion.div variants={staggerItem} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Availability</h1>
          <p className="text-muted-foreground">Set your weekly hours for bookings</p>
        </div>
        <Button variant="gradient" onClick={handleSave}>
          Save changes
        </Button>
      </motion.div>

      <motion.div variants={staggerItem} className="space-y-4">
        {weekDays.map((day, i) => (
          <motion.div
            key={day}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="glass-card border-0">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">{day}</CardTitle>
                    <CardDescription>
                      {schedule[day]?.enabled
                        ? `${schedule[day].slots.length} time block(s)`
                        : 'Unavailable'}
                    </CardDescription>
                  </div>
                  <Switch checked={schedule[day]?.enabled ?? false} onCheckedChange={() => toggleDay(day)} />
                </div>
              </CardHeader>
              {schedule[day]?.enabled && (
                <CardContent className="space-y-3 border-t pt-4">
                  {schedule[day].slots.map((slot, slotIndex) => (
                    <div key={slotIndex} className="flex items-center gap-3">
                      <div className="flex flex-1 items-center gap-2">
                        <Label className="sr-only">Start</Label>
                        <input
                          type="time"
                          value={slot.start}
                          onChange={(e) => {
                            const val = e.target.value
                            setSchedule((prev) => {
                              const slots = [...prev[day].slots]
                              slots[slotIndex] = { ...slots[slotIndex], start: val }
                              return { ...prev, [day]: { ...prev[day], slots } }
                            })
                          }}
                          className="flex h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                        />
                        <span className="text-muted-foreground">to</span>
                        <input
                          type="time"
                          value={slot.end}
                          onChange={(e) => {
                            const val = e.target.value
                            setSchedule((prev) => {
                              const slots = [...prev[day].slots]
                              slots[slotIndex] = { ...slots[slotIndex], end: val }
                              return { ...prev, [day]: { ...prev[day], slots } }
                            })
                          }}
                          className="flex h-10 w-full rounded-xl border border-input bg-background px-3 text-sm"
                        />
                      </div>
                      {schedule[day].slots.length > 1 && (
                        <Button variant="ghost" size="icon" onClick={() => removeSlot(day, slotIndex)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button variant="outline" size="sm" onClick={() => addSlot(day)}>
                    <Plus className="h-4 w-4" />
                    Add time block
                  </Button>
                </CardContent>
              )}
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}
