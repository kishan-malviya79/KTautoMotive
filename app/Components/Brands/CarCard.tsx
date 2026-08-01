"use client"

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Fuel, Users } from 'lucide-react'
import { Brand, CarModel } from '@/app/Constant/brands'
import { TiltCard } from '@/app/Components/ui/TiltCard'
import { getBodyTypeImage } from '@/app/Constant/bodyImages'
import { CompareToggle } from '@/app/Components/Compare/CompareToggle'

interface CarCardProps {
  brand: Brand
  model: CarModel
  index: number
}

export function CarCard({ brand, model, index }: CarCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.07 }}
    >
      <TiltCard glowColor={brand.accent} className="h-full">
        <div className="flex h-full flex-col overflow-hidden rounded-2xl">
          <Link href={`/brands/${brand.slug}/${model.slug}`} className="relative block h-44 w-full overflow-hidden">
            <Image
              src={getBodyTypeImage(model.specs.bodyType)}
              alt={`${brand.name} ${model.name} — ${model.specs.bodyType}`}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(180deg, ${brand.accent}22 0%, rgba(0,0,0,0.75) 100%)` }}
            />
            <div className="absolute right-3 top-3" onClick={(e) => e.stopPropagation()}>
              <CompareToggle brand={brand.slug} model={model.slug} />
            </div>
          </Link>

          <div className="flex flex-1 flex-col p-5">
            <Link href={`/brands/${brand.slug}/${model.slug}`}>
              <p className="text-[11px] uppercase tracking-widest text-white/40">{brand.name}</p>
              <h3 className="font-serif text-xl text-white">{model.name}</h3>
              <p className="mt-1 text-sm text-white/50">{model.tagline}</p>

              <div className="mt-4 flex flex-wrap gap-3 text-xs text-white/60">
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" /> {model.specs.seating} Seats
                </span>
                <span className="flex items-center gap-1">
                  <Fuel className="h-3.5 w-3.5" /> {model.specs.fuelType}
                </span>
              </div>
            </Link>

            <Link
              href={`/brands/${brand.slug}/${model.slug}`}
              className="mt-5 flex items-center justify-between border-t border-white/10 pt-4"
            >
              <span className="font-medium text-white" style={{ color: brand.accent }}>
                {model.priceRange}
              </span>
              <span className="flex items-center gap-1 text-xs text-white/60 transition-colors group-hover:text-white">
                View Specs <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  )
}
