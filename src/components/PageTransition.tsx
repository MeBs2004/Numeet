import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { pageTransition } from '@/animations/variants'

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      {children}
    </motion.div>
  )
}
