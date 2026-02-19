import type { Movie, Photo, FeaturedItem } from '../types'

const BASE = '/api'

export async function fetchMovies(tag?: string, search?: string): Promise<Movie[]> {
  const params = new URLSearchParams()
  if (tag) params.set('tag', tag)
  if (search) params.set('search', search)
  const res = await fetch(`${BASE}/movies?${params}`)
  const json = await res.json()
  return json.data ?? []
}

export async function fetchPhotos(tag?: string, search?: string): Promise<Photo[]> {
  const params = new URLSearchParams()
  if (tag) params.set('tag', tag)
  if (search) params.set('search', search)
  const res = await fetch(`${BASE}/photos?${params}`)
  const json = await res.json()
  return json.data ?? []
}

export async function fetchFeatured(): Promise<FeaturedItem | null> {
  const res = await fetch(`${BASE}/featured`)
  const json = await res.json()
  return json.data ?? null
}

export async function fetchStats(): Promise<{ movies: number; photos: number; total: number }> {
  const res = await fetch(`${BASE}/stats`)
  return res.json()
}
