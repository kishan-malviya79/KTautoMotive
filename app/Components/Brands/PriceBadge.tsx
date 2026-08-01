"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'

interface PriceBadgeProps {
  priceRange: string
  accent: string
}

export function PriceBadge({ priceRange, accent }: PriceBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="text-xs uppercase tracking-widest text-white/40">Ex-showroom Price</p>
        <p className="mt-1 font-serif text-3xl" style={{ color: accent }}>
          {priceRange}
        </p>
      </div>
      <a
        href="tel:+911234567890"
        className="flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
        style={{ backgroundColor: accent }}
      >
        <Phone className="h-4 w-4" /> Enquire Now
      </a>
    </motion.div>
  )
}
