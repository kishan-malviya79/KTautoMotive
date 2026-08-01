import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import Navbar from '@/app/Components/Navbar/Navbar'
import { TiltCard } from '@/app/Components/ui/TiltCard'
import { SpecTable } from '@/app/Components/Brands/SpecTable'
import { FeatureGrid } from '@/app/Components/Brands/FeatureGrid'
import { PriceBadge } from '@/app/Components/Brands/PriceBadge'
import { CompareToggle } from '@/app/Components/Compare/CompareToggle'
import { brands, getModelBySlug, PRICE_DISCLAIMER } from '@/app/Constant/brands'
import { getBodyTypeImage } from '@/app/Constant/bodyImages'

export function generateStaticParams() {
  return brands.flatMap((brand) => brand.models.map((model) => ({ brand: brand.slug, model: model.slug })))
}

export function generateMetadata({ params }: { params: { brand: string; model: string } }) {
  const found = getModelBySlug(params.brand, params.model)
  if (!found) return {}
  return {
    title: `${found.brand.name} ${found.model.name} — Specifications & Price | K&T AutoMotive`,
    description: found.model.tagline,
  }
}

export default function CarModelPage({ params }: { params: { brand: string; model: string } }) {
  const found = getModelBySlug(params.brand, params.model)
  if (!found) return notFound()
  const { brand, model } = found

  return (
    <main className="min-h-screen bg-black">
      <section className="relative overflow-hidden px-6 pb-16 pt-32 sm:px-12 sm:pt-40 lg:px-24">
        <Navbar />
        <div
          className="absolute inset-0 -z-10"
          style={{ background: `radial-gradient(circle at 50% 0%, ${brand.accent}2e, transparent 60%), #000` }}
        />

        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-xs uppercase tracking-widest text-white/40">
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href={`/brands/${brand.slug}`} className="hover:text-white">{brand.name}</Link>
            <span>/</span>
            <span className="text-white/70">{model.name}</span>
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
          <TiltCard glowColor={brand.accent} className="h-[320px] sm:h-[380px]">
            <div className="relative h-full w-full overflow-hidden rounded-2xl">
              <Image
                src={getBodyTypeImage(model.specs.bodyType)}
                alt={`${brand.name} ${model.name} — ${model.specs.bodyType}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(135deg, ${brand.accent}33 0%, rgba(0,0,0,0.55) 100%)` }}
              />
            </div>
          </TiltCard>

          <div>
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs uppercase tracking-widest" style={{ color: brand.accent }}>{brand.name}</p>
              <CompareToggle brand={brand.slug} model={model.slug} />
            </div>
            <h1 className="mt-2 font-serif text-4xl text-white sm:text-6xl">{model.name}</h1>
            <p className="mt-3 text-base text-white/60">{model.tagline}</p>
            <p className="mt-1 text-sm text-white/40">{model.specs.bodyType}</p>

            <div className="mt-8">
              <PriceBadge priceRange={model.priceRange} accent={brand.accent} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-12 lg:px-0">
        <h2 className="mb-6 font-serif text-2xl text-white sm:text-3xl">Specifications</h2>
        <SpecTable specs={model.specs} accent={brand.accent} />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 sm:px-12 lg:px-0">
        <h2 className="mb-6 font-serif text-2xl text-white sm:text-3xl">Key Features</h2>
        <FeatureGrid features={model.features} accent={brand.accent} />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-28 sm:px-12 lg:px-0">
        <p className="text-xs text-white/30">{PRICE_DISCLAIMER}</p>
        <Link
          href={`/brands/${brand.slug}`}
          className="mt-6 inline-block text-xs uppercase tracking-widest text-white/50 underline underline-offset-4 hover:text-white"
        >
          ← Back to all {brand.name} models
        </Link>
      </section>
    </main>
  )
}
