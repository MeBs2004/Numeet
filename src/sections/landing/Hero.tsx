import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { HeroPersonVisual } from '@/components/marketing/HeroPersonVisual'
import { staggerContainer, staggerItem } from '@/animations/variants'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="initial" animate="animate" className="text-center">
          <motion.h1
            variants={staggerItem}
            className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Schedule meetings <span className="gradient-text">without the chaos</span>
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl"
          >
            NUMEET helps teams book, manage, and run meetings — with a premium experience your guests will love.
          </motion.p>
          <motion.div variants={staggerItem} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button variant="gradient" size="lg" asChild>
              <Link to="/signup">
                Start Scheduling <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/book">Book a meeting</Link>
            </Button>
          </motion.div>
        </motion.div>

        <HeroPersonVisual />
      </div>
    </section>
  )
}
