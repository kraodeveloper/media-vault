import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import MovieCard from '../media/MovieCard'
import type { Movie } from '../../types'

interface Props {
  title: string
  movies: Movie[]
  onMovieClick: (movie: Movie) => void
}

export default function MovieRow({ title, movies, onMovieClick }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  const scroll = (dir: 'left' | 'right') => {
    ref.current?.scrollBy({ left: dir === 'right' ? 620 : -620, behavior: 'smooth' })
  }

  return (
    <div className="group/row relative">
      <div className="flex items-center justify-between mb-4 px-0.5">
        <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>{title}</h2>
        <div className="flex items-center gap-1 opacity-0 group-hover/row:opacity-100 transition-opacity">
          {(['left', 'right'] as const).map(dir => (
            <button
              key={dir}
              onClick={() => scroll(dir)}
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
            >
              {dir === 'left' ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
            </button>
          ))}
        </div>
      </div>

      <div ref={ref} className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
        {movies.map(m => (
          <MovieCard key={m.id} movie={m} onClick={onMovieClick} />
        ))}
      </div>
    </div>
  )
}
