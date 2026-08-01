"use client"

import React from 'react'
import { motion } from 'framer-motion'
import { brands } from '@/app/Constant/brands'
import { BrandCard } from '@/app/Components/Brands/BrandCard'

function CarLogos() {
  return (
    <div
      id="brands"
      className="relative w-full bg-black px-6 py-24 sm:px-12 lg:px-24"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.92), rgba(0,0,0,0.96)), url(/bg-overview.jpeg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-14 text-center"
      >
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">Our Brands</p>
        <h2 className="mt-3 font-serif text-3xl text-white sm:text-5xl">Explore Every Brand We Deal In</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/50 sm:text-base">
          Tap a brand to see its full model line-up, specifications, features and pricing.
        </p>
      </motion.div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-5">
        {brands.map((brand, index) => (
          <BrandCard key={brand.slug} brand={brand} index={index} />
        ))}
      </div>
    </div>
  )
}

export default CarLogos
