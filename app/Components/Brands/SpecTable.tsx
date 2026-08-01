"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { Cog, Fuel, Gauge, Layers, Users, Zap } from 'lucide-react'
import { CarSpecs } from '@/app/Constant/brands'

interface SpecTableProps {
  specs: CarSpecs
  accent: string
}

export function SpecTable({ specs, accent }: SpecTableProps) {
  const rows = [
    { label: 'Engine', value: specs.engine, icon: Cog },
    { label: 'Power', value: specs.power, icon: Zap },
    { label: 'Transmission', value: specs.transmission, icon: Cog },
    { label: 'Fuel Type', value: specs.fuelType, icon: Fuel },
    { label: 'Mileage', value: specs.mileage, icon: Gauge },
    { label: 'Seating', value: `${specs.seating} Persons`, icon: Users },
    { label: 'Body Type', value: specs.bodyType, icon: Layers },
  ]

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {rows.map((row, i) => (
        <motion.div
          key={row.label}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
        >
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
            style={{ backgroundColor: `${accent}22`, color: accent }}
          >
            <row.icon className="h-4.5 w-4.5" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-white/40">{row.label}</p>
            <p className="text-sm font-medium text-white">{row.value}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
