import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import Navbar from '@/app/Components/Navbar/Navbar'
import { CarCard } from '@/app/Components/Brands/CarCard'
import { brands, getBrandBySlug, PRICE_DISCLAIMER } from '@/app/Constant/brands'

export function generateStaticParams() {
  return brands.map((brand) => ({ brand: brand.slug }))
}

export function generateMetadata({ params }: { params: { brand: string } }) {
  const brand = getBrandBySlug(params.brand)
  if (!brand) return {}
  return {
    title: `${brand.name} Cars & Prices | K&T AutoMotive`,
    description: brand.description,
  }
}

export default function BrandPage({ params }: { params: { brand: string } }) {
  const brand = getBrandBySlug(params.brand)
  if (!brand) return notFound()

  return (
    <main className="min-h-screen bg-black">
      <section className="relative flex flex-col items-center justify-center gap-8 overflow-hidden px-6 py-32 text-center sm:py-40">
        <Navbar />
        <div
          className="absolute inset-0 -z-10"
          style={{ background: `radial-gradient(circle at 50% 0%, ${brand.accent}33, transparent 60%), #000` }}
        />
        <div
          className="flex h-28 w-28 items-center justify-center rounded-full border border-white/15 bg-white p-4 shadow-2xl"
          style={{ boxShadow: `0 0 60px -10px ${brand.accent}aa` }}
        >
          <Image src={brand.logo} alt={`${brand.name} logo`} width={90} height={90} className="h-full w-full object-contain" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">{brand.tagline}</p>
          <h1 className="mt-3 font-serif text-4xl text-white sm:text-6xl">{brand.name}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm text-white/60 sm:text-base">{brand.description}</p>
        </div>
        <Link
          href="/"
          className="text-xs uppercase tracking-widest text-white/50 underline underline-offset-4 hover:text-white"
        >
          ← Back to all brands
        </Link>
      </section>

      <section className="px-6 pb-28 sm:px-12 lg:px-24">
        <h2 className="mb-10 text-center font-serif text-2xl text-white sm:text-3xl">
          {brand.name} Model Line-up
        </h2>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {brand.models.map((model, index) => (
            <CarCard key={model.slug} brand={brand} model={model} index={index} />
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-3xl text-center text-xs text-white/30">{PRICE_DISCLAIMER}</p>
      </section>
    </main>
  )
}
