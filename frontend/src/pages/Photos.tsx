import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import Masonry from 'react-masonry-css'
import PhotoCard from '../components/media/PhotoCard'
import MediaModal from '../components/media/MediaModal'
import { fetchPhotos } from '../api'
import type { Photo } from '../types'

const TAGS = ['全部', '风景', '城市', '自然', '人文', '夜景', '海洋', '星空', '建筑', '花卉', '水下']

const breakpoints = { default: 4, 1400: 3, 1100: 2, 640: 1 }

export default function Photos() {
  const [photos, setPhotos] = useState<Photo[]>([])
  const [tag, setTag] = useState('全部')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Photo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPhotos().then(d => { setPhotos(d); setLoading(false) })
  }, [])

  const filtered = useMemo(() => {
    let r = photos
    if (tag !== '全部') r = r.filter(p => p.tags.includes(tag))
    if (search.trim()) {
      const q = search.toLowerCase()
      r = r.filter(p => p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q))
    }
    return r
  }, [photos, tag, search])

  return (
    <div className="px-10 py-10" style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-bold mb-1" style={{ fontSize: '2rem', color: 'var(--text-primary)', letterSpacing: '-0.04em' }}>
          图片
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>共 {filtered.length} 张</p>
      </motion.div>

      {/* Search */}
      <div className="mb-6">
        <div
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full max-w-xs"
          style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)' }}
        >
          <Search size={13} style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="搜索标题、地点..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-sm outline-none flex-1"
            style={{ color: 'var(--text-primary)' }}
          />
        </div>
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

      {loading ? (
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse rounded-2xl"
              style={{ height: `${180 + (i % 3) * 80}px`, background: 'var(--bg-elevated)' }}
            />
          ))}
        </div>
      ) : (
        <Masonry
          breakpointCols={breakpoints}
          className="masonry-grid"
          columnClassName="masonry-grid-col"
        >
          {filtered.map(p => (
            <PhotoCard key={p.id} photo={p} onClick={setSelected} />
          ))}
        </Masonry>
      )}

      <MediaModal item={selected} type="photo" onClose={() => setSelected(null)} />
    </div>
  )
}
