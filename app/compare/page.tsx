"use client"

import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { X } from 'lucide-react'
import Navbar from '@/app/Components/Navbar/Navbar'
import { useCompare } from '@/app/Components/Compare/CompareContext'
import { getModelBySlug, PRICE_DISCLAIMER } from '@/app/Constant/brands'
import { getBodyTypeImage } from '@/app/Constant/bodyImages'

const SPEC_ROWS: { label: string; key: 'engine' | 'power' | 'transmission' | 'fuelType' | 'mileage' | 'seating' | 'bodyType' }[] = [
  { label: 'Body Type', key: 'bodyType' },
  { label: 'Engine', key: 'engine' },
  { label: 'Power', key: 'power' },
  { label: 'Transmission', key: 'transmission' },
  { label: 'Fuel Type', key: 'fuelType' },
  { label: 'Mileage', key: 'mileage' },
  { label: 'Seating', key: 'seating' },
]

export default function ComparePage() {
  const { items, remove } = useCompare()

  const resolved = items
    .map((item) => getModelBySlug(item.brand, item.model))
    .filter((x): x is NonNullable<typeof x> => Boolean(x))

  const allFeatures = Array.from(new Set(resolved.flatMap((r) => r.model.features)))

  return (
    <main className="min-h-screen bg-black pb-32">
      <section className="relative overflow-hidden px-6 pb-10 pt-32 sm:px-12 sm:pt-40 lg:px-24">
        <Navbar />
        <div className="absolute inset-0 -z-10" style={{ background: 'radial-gradient(circle at 50% 0%, #ffffff14, transparent 60%), #000' }} />
        <p className="text-xs uppercase tracking-[0.3em] text-white/40">Side by Side</p>
        <h1 className="mt-3 font-serif text-4xl text-white sm:text-6xl">Compare Cars</h1>
        <p className="mt-4 max-w-xl text-sm text-white/50">
          Pick up to 4 cars from any brand and compare specifications, features and pricing side by side.
        </p>
      </section>

      {resolved.length === 0 ? (
        <div className="mx-auto max-w-xl px-6 py-20 text-center">
          <p className="text-white/60">You haven’t added any cars to compare yet.</p>
          <Link
            href="/#brands"
            className="mt-6 inline-block rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-widest text-white hover:bg-white hover:text-black transition-colors"
          >
            Browse Brands
          </Link>
        </div>
      ) : (
        <section className="px-4 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-7xl overflow-x-auto">
            <table className="w-full min-w-[640px] border-separate border-spacing-0">
              <thead>
                <tr>
                  <th className="w-40 p-3 text-left align-bottom text-xs uppercase tracking-widest text-white/40">
                    {resolved.length < 4 && (
                      <Link href="/#brands" className="text-white/50 underline underline-offset-4 hover:text-white">
                        + Add another car
                      </Link>
                    )}
                  </th>
                  {resolved.map(({ brand, model }) => (
                    <th key={`${brand.slug}-${model.slug}`} className="min-w-[220px] p-3 align-bottom">
                      <div className="relative overflow-hidden rounded-xl border border-white/10">
                        <button
                          onClick={() => remove(brand.slug, model.slug)}
                          className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
                          aria-label={`Remove ${model.name}`}
                        >
                          <X className="h-4 w-4" />
                        </button>
                        <div className="relative h-32 w-full">
                          <Image
                            src={getBodyTypeImage(model.specs.bodyType)}
                            alt={`${brand.name} ${model.name}`}
                            fill
                            sizes="220px"
                            className="object-cover"
                          />
                          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${brand.accent}22, rgba(0,0,0,0.8))` }} />
                        </div>
                        <div className="bg-white/5 p-3 text-left">
                          <p className="text-[10px] uppercase tracking-widest text-white/40">{brand.name}</p>
                          <p className="font-serif text-lg text-white">{model.name}</p>
                          <p className="mt-1 text-sm font-medium" style={{ color: brand.accent }}>{model.priceRange}</p>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SPEC_ROWS.map((row, i) => (
                  <tr key={row.key} className={i % 2 === 0 ? 'bg-white/[0.03]' : ''}>
                    <td className="p-3 text-xs uppercase tracking-wider text-white/40">{row.label}</td>
                    {resolved.map(({ brand, model }) => (
                      <td key={`${brand.slug}-${model.slug}-${row.key}`} className="p-3 text-sm text-white/80">
                        {row.key === 'seating' ? `${model.specs.seating} Persons` : model.specs[row.key]}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td colSpan={resolved.length + 1} className="pt-8 pb-2 text-xs uppercase tracking-widest text-white/40">
                    Features
                  </td>
                </tr>
                {allFeatures.map((feature, i) => (
                  <tr key={feature} className={i % 2 === 0 ? 'bg-white/[0.03]' : ''}>
                    <td className="p-3 text-sm text-white/70">{feature}</td>
                    {resolved.map(({ brand, model }) => (
                      <td key={`${brand.slug}-${model.slug}-${feature}`} className="p-3 text-center text-sm">
                        {model.features.includes(feature) ? (
                          <span style={{ color: brand.accent }}>&#10003;</span>
                        ) : (
                          <span className="text-white/20">&#8212;</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-xs text-white/30">{PRICE_DISCLAIMER}</p>
        </section>
      )}
    </main>
  )
}
