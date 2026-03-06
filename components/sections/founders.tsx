"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const founders = [
  {
    name: "Founder Name",
    title: "Co-Founder & CEO",
    bio: "Former healthcare tech lead with 10+ years building patient management systems. Passionate about bringing AI to Indian clinics.",
    image: "/founders/founder1.jpg",
  },
  {
    name: "Founder Name",
    title: "Co-Founder & CTO",
    bio: "ML engineer who built voice AI at scale. Believes every clinic deserves enterprise-grade retention tools.",
    image: "/founders/founder2.jpg",
  },
]

export function Founders() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 bg-navy-light">
      <div className="max-w-4xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-foreground text-center mb-16 text-balance"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          Built in Bangalore.{" "}
          <span className="text-teal">For Clinics That Don't Compromise.</span>
        </motion.h2>

        <motion.div
          className="bg-navy rounded-2xl border border-border p-8 md:p-12"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid md:grid-cols-2 gap-12">
            {founders.map((founder, index) => (
              <motion.div
                key={founder.name + index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                {/* Profile Photo */}
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full bg-teal/20 animate-pulse" />
                  <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-teal/30 bg-navy-lighter">
                    <Image
                      src={founder.image}
                      alt={founder.name}
                      fill
                      className="object-cover"
                    />
                    {/* Placeholder */}
                    <div className="absolute inset-0 flex items-center justify-center bg-navy-lighter">
                      <svg
                        className="w-12 h-12 text-muted-foreground"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-xl font-bold text-foreground">
                  {founder.name}
                </h3>
                <p className="text-teal font-medium mt-1">{founder.title}</p>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  {founder.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
