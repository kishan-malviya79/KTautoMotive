import React from 'react'

export type SilhouetteVariant = 'hatchback' | 'sedan' | 'suv' | 'mpv'

interface Config {
  frontX: number
  rearX: number
  chassisHeight: number
  cabinX: number
  cabinWidth: number
  cabinTop: number
  cabinRadius: number
  wheelFrontX: number
  wheelRearX: number
  wheelRadius: number
}

const CONFIGS: Record<SilhouetteVariant, Config> = {
  hatchback: {
    frontX: 60, rearX: 280, chassisHeight: 38,
    cabinX: 105, cabinWidth: 130, cabinTop: 78, cabinRadius: 16,
    wheelFrontX: 100, wheelRearX: 240, wheelRadius: 24,
  },
  sedan: {
    frontX: 30, rearX: 350, chassisHeight: 36,
    cabinX: 105, cabinWidth: 175, cabinTop: 92, cabinRadius: 14,
    wheelFrontX: 85, wheelRearX: 295, wheelRadius: 24,
  },
  suv: {
    frontX: 30, rearX: 350, chassisHeight: 46,
    cabinX: 80, cabinWidth: 235, cabinTop: 58, cabinRadius: 14,
    wheelFrontX: 88, wheelRearX: 292, wheelRadius: 30,
  },
  mpv: {
    frontX: 40, rearX: 340, chassisHeight: 44,
    cabinX: 55, cabinWidth: 265, cabinTop: 42, cabinRadius: 10,
    wheelFrontX: 95, wheelRearX: 285, wheelRadius: 28,
  },
}

interface CarSilhouetteProps {
  color?: string
  variant?: SilhouetteVariant
  className?: string
}

export function CarSilhouette({ color = '#38bdf8', variant = 'suv', className }: CarSilhouetteProps) {
  const c = CONFIGS[variant]
  const groundY = 178
  const chassisY = groundY - c.chassisHeight
  const windowInset = 8
  const cabinMidX = c.cabinX + c.cabinWidth / 2

  return (
    <svg viewBox="0 0 440 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <ellipse cx="220" cy={groundY + 10} rx={(c.rearX - c.frontX) / 2 + 20} ry="9" fill="black" opacity="0.15" />

      <rect x={c.frontX} y={chassisY} width={c.rearX - c.frontX} height={c.chassisHeight} rx={c.chassisHeight / 2.2} fill={color} />

      <rect
        x={c.cabinX}
        y={c.cabinTop}
        width={c.cabinWidth}
        height={chassisY - c.cabinTop + 4}
        rx={c.cabinRadius}
        fill={color}
      />

      <rect
        x={c.cabinX + windowInset}
        y={c.cabinTop + windowInset}
        width={c.cabinWidth - windowInset * 2}
        height={chassisY - c.cabinTop - windowInset}
        rx={c.cabinRadius - 4}
        fill="#0b0f14"
        opacity="0.8"
      />
      <rect x={cabinMidX - 2} y={c.cabinTop + windowInset} width="4" height={chassisY - c.cabinTop - windowInset} fill={color} opacity="0.9" />

      <circle cx={c.wheelFrontX} cy={groundY} r={c.wheelRadius} fill="#0b0f14" />
      <circle cx={c.wheelFrontX} cy={groundY} r={c.wheelRadius - 11} fill={color} opacity="0.55" />
      <circle cx={c.wheelRearX} cy={groundY} r={c.wheelRadius} fill="#0b0f14" />
      <circle cx={c.wheelRearX} cy={groundY} r={c.wheelRadius - 11} fill={color} opacity="0.55" />
    </svg>
  )
}

export function getSilhouetteVariant(bodyType: string): SilhouetteVariant {
  const t = bodyType.toLowerCase()
  if (t.includes('hatchback') || t.includes('micro car')) return 'hatchback'
  if (t.includes('sedan')) return 'sedan'
  if (t.includes('mpv') || t.includes('van') || t.includes('minibus')) return 'mpv'
  return 'suv'
}
