import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal } from 'lucide-react'
import MovieCard from '../components/media/MovieCard'
import MediaModal from '../components/media/MediaModal'
import { fetchMovies } from '../api'
import type { Movie } from '../types'

const TAGS = ['全部', '科幻', '剧情', '动作', '悬疑', '战争', '惊悚', '喜剧', '犯罪', '历史', '恐怖', '冒险']

export default function Movies() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [tag, setTag] = useState('全部')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Movie | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMovies().then(d => { setMovies(d); setLoading(false) })
  }, [])

  const filtered = useMemo(() => {
    let r = movies
    if (tag !== '全部') r = r.filter(m => m.tags.includes(tag))
    if (search.trim()) {
      const q = search.toLowerCase()
      r = r.filter(m => m.title.toLowerCase().includes(q) || m.director.toLowerCase().includes(q))
    }
    return r
  }, [movies, tag, search])

  return (
    <div className="px-10 py-10" style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-bold mb-1" style={{ fontSize: '2rem', color: 'var(--text-primary)', letterSpacing: '-0.04em' }}>
          电影
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>共 {filtered.length} 部</p>
      </motion.div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 mb-7">
        <div
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full flex-1 max-w-xs"
          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
        >
          <Search size={13} style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="搜索片名、导演..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-sm outline-none flex-1"
            style={{ color: 'var(--text-primary)' }}
          />
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm"
          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
        >
          <SlidersHorizontal size={13} />
          排序
        </button>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-8">
        {TAGS.map(t => (
          <motion.button
            key={t}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTag(t)}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
            style={{
              background: tag === t ? 'var(--accent)' : 'var(--bg-elevated)',
              color: tag === t ? '#0a0a0a' : 'var(--text-secondary)',
              border: tag === t ? 'none' : '1px solid var(--border)',
            }}
          >
            {t}
          </motion.button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid gap-5" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="animate-pulse rounded-xl" style={{ aspectRatio: '2/3', background: 'var(--bg-elevated)' }} />
          ))}
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 text-sm"
              style={{ color: 'var(--text-muted)' }}
            >
              未找到匹配的电影
            </motion.p>
          ) : (
            <motion.div
              layout
              className="grid gap-5"
              style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}
            >
              {filtered.map((m, i) => (
                <motion.div
                  key={m.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.035, duration: 0.3 }}
                >
                  <MovieCard movie={m} onClick={setSelected} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      <MediaModal item={selected} type="movie" onClose={() => setSelected(null)} />
    </div>
  )
}
