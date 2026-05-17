import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Mail, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Logo } from '@/components/Logo'
import { fadeInUp, scaleIn } from '@/animations/variants'
import { toast } from 'sonner'

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    toast.success('Reset link sent!')
  }

  return (
    <motion.div {...fadeInUp} initial="initial" animate="animate" className="w-full max-w-md">
      <motion.div className="mb-8 lg:hidden">
        <Logo />
      </motion.div>
      <Card className="glass-card border-0 shadow-2xl">
        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.div key="form" {...scaleIn} initial="initial" animate="animate" exit="exit">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Forgot password?</CardTitle>
                <CardDescription>
                  Enter your email and we&apos;ll send you a reset link
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        className="pl-10"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <Button type="submit" variant="gradient" className="w-full">
                    Send reset link
                  </Button>
                </form>
                <Link
                  to="/login"
                  className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to login
                </Link>
              </CardContent>
            </motion.div>
          ) : (
            <motion.div key="success" {...scaleIn} initial="initial" animate="animate" exit="exit">
              <CardContent className="py-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10"
                >
                  <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                </motion.div>
                <h2 className="text-xl font-semibold">Check your inbox</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  We sent a password reset link to <strong>{email}</strong>
                </p>
                <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
                  Try another email
                </Button>
                <Link
                  to="/login"
                  className="mt-4 flex items-center justify-center gap-2 text-sm text-primary hover:underline"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to login
                </Link>
              </CardContent>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  )
}
