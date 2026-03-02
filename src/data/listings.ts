import { Listing } from '@/types/listing'

// Listings — representative samples with live Zillow search links.
// Replace with real IDX feed (Phase 3) or update zillowUrl to specific MLS listings.
export const listings: Listing[] = [
  {
    id: '1',
    address: '1234 Maple Lane',
    city: 'Novi',
    state: 'MI',
    zip: '48374',
    price: 485000,
    beds: 4,
    baths: 2.5,
    sqft: 2800,
    description:
      'Stunning 4-bedroom colonial in highly sought-after Novi neighborhood. Open floor plan, updated kitchen, and a spacious backyard. Minutes from Twelve Oaks Mall and top-rated Novi schools.',
    status: 'active',
    type: 'single-family',
    yearBuilt: 2005,
    garage: 2,
    zillowUrl: 'https://www.zillow.com/novi-mi/',
    featured: true,
  },
  {
    id: '2',
    address: '567 Oak Drive',
    city: 'Troy',
    state: 'MI',
    zip: '48098',
    price: 625000,
    beds: 5,
    baths: 3.5,
    sqft: 3600,
    description:
      'Elegant 5-bedroom home in prestigious Troy location. Gourmet kitchen, finished basement, and 3-car garage. Award-winning Troy school district.',
    status: 'active',
    type: 'single-family',
    yearBuilt: 2010,
    garage: 3,
    zillowUrl: 'https://www.zillow.com/troy-mi/',
    featured: true,
  },
  {
    id: '3',
    address: '890 Birchwood Court',
    city: 'Northville',
    state: 'MI',
    zip: '48167',
    price: 395000,
    beds: 3,
    baths: 2,
    sqft: 1950,
    description:
      'Charming ranch in the heart of Northville. Updated bathrooms, hardwood floors throughout, and a beautifully landscaped yard. Close to historic downtown Northville.',
    status: 'active',
    type: 'single-family',
    yearBuilt: 1998,
    garage: 2,
    zillowUrl: 'https://www.zillow.com/northville-mi/',
    featured: true,
  },
]
