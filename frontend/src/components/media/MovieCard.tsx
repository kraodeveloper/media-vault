import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import type { Movie } from '../../types'

interface Props {
  movie: Movie
  onClick: (movie: Movie) => void
}

export default function MovieCard({ movie, onClick }: Props) {
  const [loaded, setLoaded] = useState(false)

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="cursor-pointer group flex-shrink-0"
      style={{ width: '180px' }}
      onClick={() => onClick(movie)}
    >
      <div
        className="relative overflow-hidden rounded-xl"
        style={{ aspectRatio: '2/3', background: 'var(--bg-elevated)' }}
      >
        {!loaded && (
          <div className="absolute inset-0" style={{ background: '#1a1a1a' }} />
        )}
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onLoad={() => setLoaded(true)}
          style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.35s' }}
        />

        {/* Hover gradient */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, transparent 55%)' }}
        >
          <div />
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: '#f5c518' }}>
              <Star size={10} fill="#f5c518" color="#f5c518" />{movie.rating}
            </span>
            <span className="text-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>{movie.duration}</span>
          </div>
        </div>
      </div>

      <div className="mt-2.5 px-0.5">
        <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
          {movie.title}
        </p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
          {movie.year} · {movie.tags[0]}
        </p>
      </div>
    </motion.div>
  )
}
