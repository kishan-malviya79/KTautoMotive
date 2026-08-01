import React from 'react'

interface CarSilhouetteProps {
  color?: string
  className?: string
}

export function CarSilhouette({ color = '#38bdf8', className }: CarSilhouetteProps) {
  return (
    <svg
      viewBox="0 0 512 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <ellipse cx="256" cy="196" rx="220" ry="14" fill="black" opacity="0.35" />
      <path
        d="M40 150c-10 0-18-8-18-18 0-9 6-16 14-18l24-6 20-38c8-15 24-26 42-30l52-12c22-5 45-5 67 0l58 13c20 5 38 16 50 32l18 24 30 4c9 1 17 9 17 18 0 10-8 18-18 18H40z"
        fill={color}
        fillOpacity="0.9"
      />
      <path
        d="M154 78l20-30c6-9 16-15 27-16l40-4c14-1 28 1 41 6l36 14c8 3 15 9 19 17l10 19-193-6z"
        fill="black"
        fillOpacity="0.25"
      />
      <circle cx="140" cy="150" r="34" fill="#0b0f14" />
      <circle cx="140" cy="150" r="16" fill={color} fillOpacity="0.6" />
      <circle cx="372" cy="150" r="34" fill="#0b0f14" />
      <circle cx="372" cy="150" r="16" fill={color} fillOpacity="0.6" />
    </svg>
  )
}
