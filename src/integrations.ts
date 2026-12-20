import { products, type Product } from './data'
export interface Business {
  name: string
  region: string
  address?: string
  telephone?: string
  email?: string
  hours?: string
}
export interface ContentSource {
  business: Business
  catalogue: readonly Product[]
  gallery: readonly string[]
  specifications: Record<string, Record<string, string>>
}
export const content: ContentSource = {
  business: { name: 'A. M. Automobiles', region: 'Kolkata area' },
  catalogue: products,
  gallery: products.flatMap((p) => (p.image ? [p.image] : [])),
  specifications: {},
}

// Local-only adapter. Deliberately accepts no contact details or form fields.
interface DemoAdapter {
  map: (business: Business) => string
  simulate: (fail: boolean, complete: (success: boolean) => void) => number
  track: (event: 'catalogue' | 'gallery') => void
}
export const demo: DemoAdapter = {
  map: () => 'Map pending address verification',
  simulate: (fail, complete) => window.setTimeout(() => complete(!fail), 650),
  track: () => {},
}
