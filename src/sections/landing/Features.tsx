import { motion } from 'framer-motion'
import { features } from '@/data/mockData'
import { FeatureIcon } from '@/components/FeatureIcon'
import { fadeInUp, staggerContainer, staggerItem } from '@/animations/variants'

export function Features() {
  return (
    <section id="features" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }} className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Features</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">Everything you need to schedule smarter</h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">Powerful tools designed for modern teams who value their time.</p>
        </motion.div>
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={staggerItem}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl border bg-card p-6 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <div className="absolute inset-0 bg-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-md">
                <FeatureIcon name={f.icon} className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
