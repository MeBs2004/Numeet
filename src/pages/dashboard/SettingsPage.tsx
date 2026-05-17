import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Bell, Shield, Palette } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useTheme } from '@/context/ThemeContext'
import { useAppStore } from '@/context/AppStoreContext'
import type { NotificationPrefs, UserProfile } from '@/context/AppStoreContext'
import { staggerContainer, staggerItem } from '@/animations/variants'
import { toast } from 'sonner'

export function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const store = useAppStore()
  const [profile, setProfile] = useState<UserProfile>(store.profile)
  const [notifications, setNotifications] = useState<NotificationPrefs>(store.notifications)
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' })

  useEffect(() => {
    setProfile(store.profile)
    setNotifications(store.notifications)
  }, [store.profile, store.notifications])

  return (
    <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-8">
      <motion.div variants={staggerItem}>
        <h1 className="text-2xl font-bold sm:text-3xl">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </motion.div>

      <motion.div variants={staggerItem}>
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="scroll-tabs h-auto w-full min-w-0 flex-nowrap gap-1 sm:flex-wrap">
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="h-4 w-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Shield className="h-4 w-4" />
              Security
            </TabsTrigger>
            <TabsTrigger value="appearance" className="gap-2">
              <Palette className="h-4 w-4" />
              Appearance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>Profile</CardTitle>
                <CardDescription>Update your public profile information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="text-lg">{profile.avatarInitials}</AvatarFallback>
                  </Avatar>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toast.success('Photo updated (demo)')}
                  >
                    Change photo
                  </Button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First name</Label>
                    <Input
                      id="firstName"
                      value={profile.firstName}
                      onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input
                      id="lastName"
                      value={profile.lastName}
                      onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Input
                    id="timezone"
                    value={profile.timezone}
                    onChange={(e) => setProfile({ ...profile, timezone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">Booking URL slug</Label>
                  <Input
                    id="slug"
                    value={profile.slug}
                    onChange={(e) => setProfile({ ...profile, slug: e.target.value })}
                  />
                  <p className="text-xs text-muted-foreground">
                    Your link: {store.getBookingLink()}
                  </p>
                </div>
                <Button
                  variant="gradient"
                  onClick={() => {
                    store.saveProfile({
                      ...profile,
                      avatarInitials: `${profile.firstName[0] ?? ''}${profile.lastName[0] ?? ''}`.toUpperCase(),
                    })
                  }}
                >
                  Save profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
                <CardDescription>Choose what you want to be notified about</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { key: 'emailBookings' as const, label: 'Email for new bookings' },
                  { key: 'emailReminders' as const, label: 'Meeting reminders' },
                  { key: 'weekly' as const, label: 'Weekly summary report' },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between">
                    <Label>{item.label}</Label>
                    <Switch
                      checked={notifications[item.key]}
                      onCheckedChange={(checked) =>
                        setNotifications({ ...notifications, [item.key]: checked })
                      }
                    />
                  </div>
                ))}
                <Button variant="gradient" onClick={() => store.saveNotifications(notifications)}>
                  Save preferences
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>Password and authentication settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current password</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    value={passwords.current}
                    onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={passwords.newPass}
                    onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={passwords.confirm}
                    onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                  />
                </div>
                <Button
                  variant="gradient"
                  onClick={() => {
                    if (passwords.newPass && passwords.newPass !== passwords.confirm) {
                      toast.error('Passwords do not match')
                      return
                    }
                    if (passwords.newPass.length < 6) {
                      toast.error('Password must be at least 6 characters')
                      return
                    }
                    toast.success('Password updated')
                    setPasswords({ current: '', newPass: '', confirm: '' })
                  }}
                >
                  Update password
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appearance">
            <Card className="glass-card border-0">
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>Customize how NUMEET looks for you</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Theme</p>
                    <p className="text-sm text-muted-foreground">Switch between light and dark mode</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={theme === 'light' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setTheme('light')}
                    >
                      Light
                    </Button>
                    <Button
                      variant={theme === 'dark' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setTheme('dark')}
                    >
                      Dark
                    </Button>
                  </div>
                </div>
                <Button variant="gradient" onClick={() => toast.success('Appearance saved')}>
                  Save appearance
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
