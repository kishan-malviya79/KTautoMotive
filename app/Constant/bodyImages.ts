const UNSPLASH_PARAMS = 'auto=format&fit=crop&w=1200&q=80'

const bodyTypeImages: Record<string, string> = {
  'Hatchback': `https://images.unsplash.com/photo-1471444928139-48c5bf5173f8?${UNSPLASH_PARAMS}`,
  'Premium Hatchback': `https://images.unsplash.com/photo-1471444928139-48c5bf5173f8?${UNSPLASH_PARAMS}`,
  'Electric Hatchback': `https://images.unsplash.com/photo-1704340142770-b52988e5b6eb?${UNSPLASH_PARAMS}`,

  'Sedan': `https://images.unsplash.com/photo-1712815780855-5cce5961f8ba?${UNSPLASH_PARAMS}`,
  'Sub-compact Sedan': `https://images.unsplash.com/photo-1646960700481-c7be5224a7fc?${UNSPLASH_PARAMS}`,
  'Executive Sedan': `https://images.unsplash.com/photo-1712815780855-5cce5961f8ba?${UNSPLASH_PARAMS}`,

  'Micro SUV': `https://images.unsplash.com/photo-1628573042918-a91e94c2c906?${UNSPLASH_PARAMS}`,
  'Compact SUV': `https://images.unsplash.com/photo-1628573042918-a91e94c2c906?${UNSPLASH_PARAMS}`,
  'Crossover SUV': `https://images.unsplash.com/photo-1628573042918-a91e94c2c906?${UNSPLASH_PARAMS}`,
  'Coupe SUV': `https://images.unsplash.com/photo-1628573042918-a91e94c2c906?${UNSPLASH_PARAMS}`,
  'Electric SUV': `https://images.unsplash.com/photo-1704340142770-b52988e5b6eb?${UNSPLASH_PARAMS}`,
  'Electric Crossover': `https://images.unsplash.com/photo-1704340142770-b52988e5b6eb?${UNSPLASH_PARAMS}`,
  'Electric Micro Car': `https://plus.unsplash.com/premium_photo-1715639312136-56a01f236440?${UNSPLASH_PARAMS}`,

  'Midsize SUV': `https://images.unsplash.com/photo-1760713170685-b67abc3be5ad?${UNSPLASH_PARAMS}`,
  'Full-size SUV': `https://images.unsplash.com/photo-1512566393827-78dc4c8d8292?${UNSPLASH_PARAMS}`,
  '7-Seater SUV': `https://images.unsplash.com/photo-1512566393827-78dc4c8d8292?${UNSPLASH_PARAMS}`,
  'Premium SUV': `https://images.unsplash.com/photo-1700884520248-92092bd21e63?${UNSPLASH_PARAMS}`,
  'Luxury SUV': `https://images.unsplash.com/photo-1700884520248-92092bd21e63?${UNSPLASH_PARAMS}`,
  'Premium 7-Seater SUV': `https://images.unsplash.com/photo-1700884520248-92092bd21e63?${UNSPLASH_PARAMS}`,

  'Off-road SUV': `https://images.unsplash.com/photo-1638373106719-504c488cfc0e?${UNSPLASH_PARAMS}`,
  'Rugged SUV': `https://images.unsplash.com/photo-1574447942165-b594a1be0194?${UNSPLASH_PARAMS}`,
  'Body-on-frame SUV': `https://images.unsplash.com/photo-1574447942165-b594a1be0194?${UNSPLASH_PARAMS}`,

  'MPV': `https://images.unsplash.com/photo-1771248647341-9d8f567b051d?${UNSPLASH_PARAMS}`,
  'Modular MPV': `https://images.unsplash.com/photo-1771248647341-9d8f567b051d?${UNSPLASH_PARAMS}`,
  'Luxury MPV': `https://images.unsplash.com/photo-1771248647341-9d8f567b051d?${UNSPLASH_PARAMS}`,

  'Van / Minibus': `https://images.unsplash.com/photo-1779819804927-1bbb336da3f6?${UNSPLASH_PARAMS}`,
  'Van / MPV': `https://plus.unsplash.com/premium_photo-1677419807254-53e91d4e3ee4?${UNSPLASH_PARAMS}`,
  'Premium Van': `https://plus.unsplash.com/premium_photo-1677419807254-53e91d4e3ee4?${UNSPLASH_PARAMS}`,
}

const FALLBACK_IMAGE = `https://images.unsplash.com/photo-1628573042918-a91e94c2c906?${UNSPLASH_PARAMS}`

export function getBodyTypeImage(bodyType: string): string {
  return bodyTypeImages[bodyType] ?? FALLBACK_IMAGE
}
