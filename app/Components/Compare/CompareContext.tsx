"use client"

import React, { createContext, useContext, useEffect, useState } from 'react'

export interface CompareItem {
  brand: string
  model: string
}

interface CompareContextValue {
  items: CompareItem[]
  toggle: (brand: string, model: string) => void
  remove: (brand: string, model: string) => void
  clear: () => void
  isSelected: (brand: string, model: string) => boolean
  isFull: boolean
}

const STORAGE_KEY = 'kt-compare-list'
const MAX_ITEMS = 4

const CompareContext = createContext<CompareContextValue | null>(null)

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CompareItem[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) setItems(JSON.parse(raw))
    } catch {}
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items, hydrated])

  function isSelected(brand: string, model: string) {
    return items.some((i) => i.brand === brand && i.model === model)
  }

  function toggle(brand: string, model: string) {
    setItems((prev) => {
      if (prev.some((i) => i.brand === brand && i.model === model)) {
        return prev.filter((i) => !(i.brand === brand && i.model === model))
      }
      if (prev.length >= MAX_ITEMS) return prev
      return [...prev, { brand, model }]
    })
  }

  function remove(brand: string, model: string) {
    setItems((prev) => prev.filter((i) => !(i.brand === brand && i.model === model)))
  }

  function clear() {
    setItems([])
  }

  return (
    <CompareContext.Provider value={{ items, toggle, remove, clear, isSelected, isFull: items.length >= MAX_ITEMS }}>
      {children}
    </CompareContext.Provider>
  )
}

export function useCompare() {
  const ctx = useContext(CompareContext)
  if (!ctx) throw new Error('useCompare must be used within CompareProvider')
  return ctx
}
