export interface Movie {
  id: string
  title: string
  year: number
  rating: number
  duration: string
  tags: string[]
  poster: string
  backdrop: string
  description: string
  director: string
}

export interface Photo {
  id: string
  title: string
  url: string
  thumb: string
  width: number
  height: number
  tags: string[]
  location: string
  takenAt: string
  description: string
}

export interface FeaturedItem {
  type: string
  id: string
  title: string
  subtitle: string
  backdrop: string
  tags: string[]
  description: string
}
