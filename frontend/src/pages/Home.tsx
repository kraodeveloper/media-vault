import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Film, Image, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import HeroBanner from '../components/home/HeroBanner'
import MovieRow from '../components/home/MovieRow'
import PhotoCard from '../components/media/PhotoCard'
import MediaModal from '../components/media/MediaModal'
import { fetchFeatured, fetchMovies, fetchPhotos, fetchStats } from '../api'
import type { Movie, Photo, FeaturedItem } from '../types'

export default function Home() {
  const [featured, setFeatured] = useState<FeaturedItem | null>(null)
  const [movies, setMovies] = useState<Movie[]>([])
  const [photos, setPhotos] = useState<Photo[]>([])
  const [stats, setStats] = useState({ movies: 0, photos: 0, total: 0 })
  const [selMovie, setSelMovie] = useState<Movie | null>(null)
  const [selPhoto, setSelPhoto] = useState<Photo | null>(null)

  useEffect(() => {
    fetchFeatured().then(d => d && setFeatured(d))
    fetchMovies().then(setMovies)
    fetchPhotos().then(d => setPhotos(d.slice(0, 6)))
    fetchStats().then(setStats)
  }, [])

  const closeAll = () => { setSelMovie(null); setSelPhoto(null) }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>

      {featured
        ? <HeroBanner featured={featured} onInfo={() => {
            const m = movies.find(m => m.id === featured.id)
            if (m) setSelMovie(m)
          }} />
        : <div className="h-[500px] animate-pulse" style={{ background: 'var(--bg-elevated)' }} />
      }

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex items-center gap-7 px-12 py-5"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        {[
          { icon: Film, label: '电影', val: stats.movies },
          { icon: Image, label: '图片', val: stats.photos },
          { icon: Layers, label: '总计', val: stats.total },
        ].map(({ icon: Icon, label, val }) => (
          <div key={label} className="flex items-center gap-2">
            <Icon size={13} style={{ color: 'var(--text-muted)' }} />
            <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{val}</span>
            <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{label}</span>
          </div>
        ))}
      </motion.div>

      {/* Sections */}
      <div className="px-12 py-10 space-y-12">
        {movies.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <MovieRow title="最近添加的电影" movies={movies} onMovieClick={setSelMovie} />
          </motion.div>
        )}

        {photos.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>精选图片</h2>
              <Link
                to="/photos"
                className="text-xs font-medium"
                style={{ color: 'var(--accent)' }}
              >
                查看全部 →
              </Link>
            </div>
            <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              {photos.map(p => <PhotoCard key={p.id} photo={p} onClick={setSelPhoto} />)}
            </div>
          </motion.div>
        )}
      </div>

      <MediaModal item={selMovie} type="movie" onClose={closeAll} />
      <MediaModal item={selPhoto} type="photo" onClose={closeAll} />
    </div>
  )
}
