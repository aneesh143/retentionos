"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

const tabs = [
  {
    id: "overview",
    label: "Overview Dashboard",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/overview.png-wOZ0vnL9N04vWK2GkbaBdtH5hMGGzc.jpeg",
    description:
      "Complete visibility into your clinic's performance. Track revenue, patient retention, and staff efficiency in real-time.",
  },
  {
    id: "ai-receptionist",
    label: "AI Receptionist",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ai-receptionist.png-y7zlo9aZ2R0cCWYhDD5NdeWw0TUyGj.jpeg",
    description:
      "24/7 intelligent call handling. Books appointments, answers queries, and never misses a lead.",
  },
  {
    id: "at-risk",
    label: "At-Risk Patients",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/at-risk.png-j5O1boMNuHNAsmQQh1EKiEWXv9oaLs.jpeg",
    description:
      "Predictive alerts for patients likely to drop off. Automated re-engagement before they ghost.",
  },
  {
    id: "appointments",
    label: "Appointments",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/appointments.png-MUlLrrYiHaaI1iKr2DBDZIzX6oUNPw.jpeg",
    description:
      "Smart scheduling with AI confirmations. Room allocation and full calendar visibility.",
  },
]

export function Product() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeTab, setActiveTab] = useState("overview")

  const activeTabData = tabs.find((tab) => tab.id === activeTab)

  return (
    <section ref={ref} className="py-24 bg-navy-light">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground text-balance">
            One Command Center.{" "}
            <span className="text-teal">Four Modules.</span>
          </h2>
        </motion.div>

        {/* Tabs */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-teal text-foreground"
                  : "bg-navy-lighter text-muted-foreground hover:text-foreground hover:bg-navy"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Screenshot Display */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="relative mx-auto max-w-4xl">
            {/* Browser Frame */}
            <div className="bg-navy-lighter rounded-xl border border-border overflow-hidden shadow-2xl">
              {/* Browser Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-navy border-b border-border">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red/80" />
                  <div className="w-3 h-3 rounded-full bg-gold/80" />
                  <div className="w-3 h-3 rounded-full bg-teal/80" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-navy-lighter rounded-md px-4 py-1.5 text-sm text-muted-foreground max-w-md mx-auto">
                    app.retentionos.in/dashboard
                  </div>
                </div>
              </div>

              {/* Screenshot - cropped to show only UI */}
              <div className="relative aspect-[16/10] bg-navy overflow-hidden">
                {tabs.map((tab) => (
                  <motion.div
                    key={tab.id}
                    initial={false}
                    animate={{ 
                      opacity: activeTab === tab.id ? 1 : 0,
                      zIndex: activeTab === tab.id ? 10 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0"
                  >
                    {/* Container to crop out browser chrome (top ~9%) and taskbar (bottom ~5%) */}
                    <div className="absolute inset-0 overflow-hidden">
                      <img
                        src={tab.image}
                        alt={tab.label}
                        className="w-full h-[115%] object-cover object-top"
                        style={{ 
                          marginTop: '-9%',
                          objectPosition: 'center top'
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Floating animation effect */}
            <motion.div
              className="absolute -inset-4 bg-teal/5 rounded-2xl -z-10 blur-xl"
              animate={{
                scale: [1, 1.02, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          {/* Description */}
          <motion.p
            key={activeTab + "-desc"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mt-8 text-center text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            {activeTabData?.description}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
