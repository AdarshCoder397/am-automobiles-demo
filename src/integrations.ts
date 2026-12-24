import { business, products, workshopServices, type Product, type WorkshopService } from './data'

export interface ContentSource {
  business: typeof business
  catalogue: readonly Product[]
  workshopServices: readonly WorkshopService[]
  gallery: readonly string[]
}

export const content: ContentSource = {
  business,
  catalogue: products,
  workshopServices,
  gallery: products.flatMap((p) => (p.image ? [p.image] : [])),
}

export const localEnquiry = {
  submit: (complete: () => void) => window.setTimeout(complete, 450),
}
