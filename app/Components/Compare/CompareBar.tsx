"use client"

import Link from 'next/link'
import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useCompare } from '@/app/Components/Compare/CompareContext'
import { getBrandBySlug } from '@/app/Constant/brands'

export function CompareBar() {
  const { items, remove, clear } = useCompare()

  return (
    <AnimatePresence>
      {items.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-black/90 px-4 py-3 backdrop-blur-md sm:px-8"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase tracking-widest text-white/40">Compare ({items.length}/4)</span>
              {items.map((item) => {
                const brand = getBrandBySlug(item.brand)
                const model = brand?.models.find((m) => m.slug === item.model)
                if (!brand || !model) return null
                return (
                  <span
                    key={`${item.brand}-${item.model}`}
                    className="flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-xs text-white"
                  >
                    {brand.name} {model.name}
                    <button onClick={() => remove(item.brand, item.model)} aria-label={`Remove ${model.name}`}>
                      <X className="h-3 w-3 text-white/50 hover:text-white" />
                    </button>
                  </span>
                )
              })}
            </div>
            <div className="flex items-center gap-3">
              <button onClick={clear} className="text-xs uppercase tracking-widest text-white/50 hover:text-white">
                Clear
              </button>
              <Link
                href="/compare"
                className="rounded-full bg-white px-5 py-2 text-xs font-medium uppercase tracking-widest text-black hover:bg-white/90"
              >
                Compare Now
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
