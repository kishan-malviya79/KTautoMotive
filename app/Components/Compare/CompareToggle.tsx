"use client"

import React from 'react'
import { Check, Plus } from 'lucide-react'
import { useCompare } from '@/app/Components/Compare/CompareContext'

interface CompareToggleProps {
  brand: string
  model: string
}

export function CompareToggle({ brand, model }: CompareToggleProps) {
  const { toggle, isSelected, isFull } = useCompare()
  const selected = isSelected(brand, model)
  const disabled = !selected && isFull

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(brand, model)
      }}
      title={disabled ? 'Compare list is full (max 4)' : selected ? 'Remove from compare' : 'Add to compare'}
      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors ${
        selected
          ? 'border-white bg-white text-black'
          : disabled
            ? 'cursor-not-allowed border-white/20 bg-black/50 text-white/30'
            : 'border-white/30 bg-black/50 text-white hover:border-white'
      }`}
    >
      {selected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
      Compare
    </button>
  )
}
