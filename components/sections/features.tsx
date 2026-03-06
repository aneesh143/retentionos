"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const features = [
  {
    title: "AI Receptionist",
    description:
      "Handles inbound and outbound calls 24/7. Books appointments, reschedules visits, and leaves voicemails — all without human intervention.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ai-receptionist.png-y7zlo9aZ2R0cCWYhDD5NdeWw0TUyGj.jpeg",
  },
  {
    title: "At-Risk Patients",
    description:
      "Flags patients mid-treatment before they ghost. Automatically triggers personalized re-engagement campaigns to bring them back.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/at-risk.png-j5O1boMNuHNAsmQQh1EKiEWXv9oaLs.jpeg",
  },
  {
    title: "Smart Appointments",
    description:
      "AI-confirmed bookings with automatic room allocation. Full schedule visibility for your entire team, eliminating double-bookings.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/appointments.png-MUlLrrYiHaaI1iKr2DBDZIzX6oUNPw.jpeg",
  },
  {
    title: "All Patients CRM",
    description:
      "Lifetime value, visit history, treatment status — all searchable in one unified view. Know your patients better than ever.",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/all-patients.png-QAozDRRV9Muwb6ftZbkfCpNmJg8pYi.jpeg",
  },
]

export function Features() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section ref={sectionRef} className="relative py-32 bg-navy overflow-hidden">
      {/* Dramatic backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial gradient spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-[radial-gradient(ellipse_at_center,_rgba(14,165,160,0.15)_0%,_transparent_70%)]" />
        
        {/* Animated grid lines */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(14,165,160,1) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,160,1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
        
        {/* Floating orbs */}
        <motion.div 
          className="absolute top-20 left-[10%] w-72 h-72 rounded-full bg-teal/10 blur-[100px]"
          animate={{ 
            y: [0, 50, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-20 right-[10%] w-96 h-96 rounded-full bg-teal/10 blur-[120px]"
          animate={{ 
            y: [0, -40, 0],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div 
          className="absolute top-1/2 left-[5%] w-48 h-48 rounded-full bg-gold/5 blur-[80px]"
          animate={{ 
            x: [0, 30, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-teal font-medium mb-4 tracking-wide uppercase">Features</p>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
            Everything you need to{" "}
            <span className="text-teal">stop the bleed</span>
          </h2>
        </motion.div>

        <div className="space-y-32">
          {features.map((feature, index) => (
            <FeatureRow key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FeatureRow({
  feature,
  index,
}: {
  feature: (typeof features)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col ${
        isEven ? "lg:flex-row" : "lg:flex-row-reverse"
      } gap-12 lg:gap-16 items-center`}
      initial={{ opacity: 0, x: isEven ? -60 : 60 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -60 : 60 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Text Content */}
      <div className="flex-1 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {feature.title}
          </h3>
          <p className="text-lg text-muted-foreground leading-relaxed">
            {feature.description}
          </p>
        </motion.div>
        <motion.div 
          className="pt-4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <button className="group inline-flex items-center gap-2 text-teal font-medium hover:gap-3 transition-all">
            <span>Learn more</span>
            <svg
              className="w-5 h-5 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </motion.div>
      </div>

      {/* Image with dramatic frame */}
      <div className="flex-1 w-full">
        <motion.div
          className="relative group"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.8,
          }}
        >
          {/* Glow effect behind */}
          <div className="absolute -inset-4 bg-teal/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Main image container */}
          <div className="relative rounded-xl overflow-hidden border border-border/50 shadow-2xl shadow-black/50 bg-navy-lighter">
            {/* Cropped screenshot - removes browser chrome and taskbar */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={feature.image}
                alt={feature.title}
                className="w-full h-[125%] object-cover"
                style={{ 
                  marginTop: '-10%',
                  objectPosition: 'center top'
                }}
              />
            </div>
          </div>

          {/* Decorative corner accents */}
          <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-teal/50 rounded-tl-lg" />
          <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-teal/50 rounded-br-lg" />
        </motion.div>
      </div>
    </motion.div>
  )
}
