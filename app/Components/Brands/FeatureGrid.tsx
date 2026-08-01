"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

interface FeatureGridProps {
  features: string[]
  accent: string
}

export function FeatureGrid({ features, accent }: FeatureGridProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {features.map((feature, i) => (
        <motion.div
          key={feature}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
          className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
        >
          <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0" style={{ color: accent }} />
          <span className="text-sm text-white/80">{feature}</span>
        </motion.div>
      ))}
    </div>
  )
}
