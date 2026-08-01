"use client"

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Brand } from '@/app/Constant/brands'
import { TiltCard } from '@/app/Components/ui/TiltCard'

interface BrandCardProps {
  brand: Brand
  index: number
}

export function BrandCard({ brand, index }: BrandCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
    >
      <Link href={`/brands/${brand.slug}`} className="block h-full">
        <TiltCard glowColor={brand.accent} className="h-full">
          <div className="flex h-full flex-col items-center gap-4 px-6 py-8 text-center">
            <div
              className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white p-3 shadow-lg transition-transform duration-300 group-hover:scale-110"
              style={{ boxShadow: `0 0 30px -8px ${brand.accent}88` }}
            >
              <Image src={brand.logo} alt={`${brand.name} logo`} width={64} height={64} className="h-full w-full object-contain" />
            </div>
            <div>
              <h3 className="font-serif text-2xl text-white">{brand.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-widest text-white/50">{brand.tagline}</p>
            </div>
            <div
              className="mt-auto flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-medium text-white/90 transition-colors group-hover:text-white"
              style={{ backgroundColor: `${brand.accent}22`, border: `1px solid ${brand.accent}55` }}
            >
              {brand.models.length} Models
              <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </div>
          </div>
        </TiltCard>
      </Link>
    </motion.div>
  )
}
