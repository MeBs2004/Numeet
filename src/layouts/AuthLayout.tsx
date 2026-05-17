import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GradientBackground } from '@/components/GradientBackground'
import { Logo } from '@/components/Logo'
import { Sparkles } from 'lucide-react'
import { AuthPreviewCard } from '@/components/marketing/AuthPreviewCard'

export function AuthLayout() {
  return (
    <div className="relative flex min-h-screen">
      <GradientBackground />
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden w-1/2 flex-col justify-between bg-primary p-12 text-white lg:flex"
      >
        <Logo className="[&_span]:text-white [&_.gradient-text]:text-white/90" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <motion.h1 className="text-4xl font-bold leading-tight">
            Scheduling that feels as good as it works.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-lg text-white/80"
          >
            Join thousands of teams using NUMEET to book smarter meetings.
          </motion.p>
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-12 space-y-4"
          >
            {['Unlimited bookings', 'Team collaboration', 'Premium analytics'].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-accent-light" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <AuthPreviewCard />
        </motion.div>
      </motion.div>
      <div className="flex w-full items-center justify-center p-4 sm:p-6 lg:w-1/2">
        <Outlet />
      </div>
    </div>
  )
}
