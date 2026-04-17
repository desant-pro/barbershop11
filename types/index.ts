export interface Service {
  id: string
  category: string
  name: string
  duration: string
  price: number
  icon: string
  isPopular?: boolean
}

export interface Master {
  id: string
  name: string
  role: string
  photo: string
  photoFallback: string
  bio: string
  quote: string
  quoteAuthor: string
  order: number
}

export interface Review {
  id: number
  author: string
  date: string
  rating: number
  text: string
  source: string
}

export interface GalleryItem {
  id: number
  src: string
  alt: string
  category: string
}

export interface Booking {
  id: string
  name: string
  phone: string
  service: string
  master: string
  date: string
  time: string
  comment?: string
  status: 'new' | 'confirmed' | 'completed' | 'cancelled'
  createdAt: string
}
