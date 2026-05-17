
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { testimonials } from '@/data/mockData'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants'

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }} className="text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Loved by teams worldwide</h2>
        </motion.div>
        <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{ once: true }} className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <motion.div key={t.name} variants={staggerItem} whileHover={{ y: -4 }} className="rounded-2xl border bg-card p-6 shadow-card">
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-4 text-muted-foreground">&ldquo;{t.review}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <Avatar><AvatarFallback>{t.avatar}</AvatarFallback></Avatar>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role} · {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
