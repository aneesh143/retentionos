"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const stats = [
  {
    value: "68%",
    color: "text-red",
    description: "of missed calls never call back",
  },
  {
    value: "₹18,500",
    color: "text-gold",
    description: "lost per missed Botox consult",
  },
  {
    value: "11 PM",
    color: "text-teal",
    description: "when patients search for clinics",
  },
]

export function Problem() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 bg-navy">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.value}
              className="bg-navy-light border border-border rounded-xl p-8 text-center"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: "easeOut",
              }}
            >
              <div className={`text-5xl md:text-6xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
              <p className="mt-4 text-muted-foreground text-lg">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 bg-navy-lighter border border-border rounded-xl p-6 md:p-8"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
        >
          <p className="text-center text-lg md:text-xl text-muted-foreground">
            Your front desk handles{" "}
            <span className="text-foreground font-semibold">40+ interactions daily</span>.
            Overflow falls through the cracks —{" "}
            <span className="text-teal font-semibold">silently</span>.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
