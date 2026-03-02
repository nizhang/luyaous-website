export interface Listing {
  id: string
  address: string
  city: string
  state: string
  zip: string
  price: number
  beds: number
  baths: number
  sqft: number
  description: string
  status: 'active' | 'pending' | 'sold'
  type: 'single-family' | 'condo' | 'townhouse' | 'multi-family'
  yearBuilt: number
  garage: number
  zillowUrl?: string  // fallback link — used until IDX is integrated
  featured: boolean
}
