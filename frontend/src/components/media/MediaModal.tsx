import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Star, Clock, Calendar, MapPin, User } from 'lucide-react'
import type { Movie, Photo } from '../../types'

interface Props {
  item: Movie | Photo | null
  type: 'movie' | 'photo' | null
  onClose: () => void
}

function isMovie(item: Movie | Photo): item is Movie {
  return 'poster' in item
}

export default function MediaModal({ item, type, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(16px)' }}
          onClick={onClose}
        >
          <motion.div
            key="modal"
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex overflow-hidden"
            style={{
              width: 'min(880px, 94vw)',
              maxHeight: '88vh',
              borderRadius: '20px',
              background: 'var(--bg-card)',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 40px 80px rgba(0,0,0,0.9)',
            }}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(0,0,0,0.7)', color: '#aaa', backdropFilter: 'blur(4px)' }}
            >
              <X size={15} />
            </button>

            {type === 'movie' && item && isMovie(item)
              ? <MovieDetail movie={item} />
              : item && <PhotoDetail photo={item as Photo} />
            }
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Tag({ label }: { label: string }) {
  return (
    <span
      className="text-xs px-2.5 py-1 rounded-full"
      style={{
        background: 'var(--accent-dim)',
        color: 'var(--accent)',
        border: '1px solid rgba(232,213,183,0.18)',
      }}
    >
      {label}
    </span>
  )
}

function MovieDetail({ movie }: { movie: Movie }) {
  return (
    <div className="flex w-full" style={{ maxHeight: '88vh' }}>
      {/* Poster */}
      <div className="relative flex-shrink-0" style={{ width: '260px' }}>
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover"
          style={{ minHeight: '420px' }}
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, transparent 70%, var(--bg-card))' }}
        />
      </div>

      {/* Info */}
      <div className="flex-1 overflow-y-auto px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-5">
          {movie.tags.map(t => <Tag key={t} label={t} />)}
        </div>

        <h2
          className="font-bold mb-3"
          style={{ fontSize: '28px', color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1.1 }}
        >
          {movie.title}
        </h2>

        <div className="flex items-center gap-4 mb-6">
          <span className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: '#f5c518' }}>
            <Star size={13} fill="#f5c518" color="#f5c518" />{movie.rating}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>·</span>
          <span className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <Calendar size={13} style={{ color: 'var(--text-muted)' }} />{movie.year}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>·</span>
          <span className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            <Clock size={13} style={{ color: 'var(--text-muted)' }} />{movie.duration}
          </span>
        </div>

        <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
          {movie.description}
        </p>

        <div
          className="flex items-center gap-3 py-5 mb-6"
          style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
        >
          <User size={13} style={{ color: 'var(--text-muted)' }} />
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>导演</span>
          <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{movie.director}</span>
        </div>

        <div className="flex gap-3">
          <button
            className="px-6 py-2.5 rounded-full text-sm font-semibold"
            style={{ background: 'var(--accent)', color: '#0a0a0a' }}
          >
            ▶ 播放
          </button>
          <button
            className="px-6 py-2.5 rounded-full text-sm"
            style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
          >
            加入片单
          </button>
        </div>
      </div>
    </div>
  )
}

function PhotoDetail({ photo }: { photo: Photo }) {
  return (
    <div className="flex w-full" style={{ maxHeight: '88vh' }}>
      {/* Image */}
      <div
        className="relative flex-shrink-0 flex items-center justify-center"
        style={{ width: '520px', maxHeight: '88vh', background: '#000' }}
      >
        <img
          src={photo.url}
          alt={photo.title}
          className="object-contain"
          style={{ maxWidth: '100%', maxHeight: '88vh' }}
        />
      </div>

      {/* Info */}
      <div className="flex-1 overflow-y-auto px-7 py-8" style={{ minWidth: '240px' }}>
        <h2
          className="font-bold mb-3"
          style={{ fontSize: '20px', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}
        >
          {photo.title}
        </h2>

        <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>
          {photo.description}
        </p>

        <div className="space-y-3 py-5" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
          {[
            { icon: <MapPin size={12} />, label: '地点', val: photo.location },
            { icon: <Calendar size={12} />, label: '日期', val: photo.takenAt },
            { icon: <span style={{ fontSize: '12px' }}>⬜</span>, label: '尺寸', val: `${photo.width} × ${photo.height}` },
          ].map(row => (
            <div key={row.label} className="flex items-center gap-3">
              <span style={{ color: 'var(--text-muted)' }}>{row.icon}</span>
              <span className="text-xs w-12 flex-shrink-0" style={{ color: 'var(--text-muted)' }}>{row.label}</span>
              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{row.val}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          {photo.tags.map(t => <Tag key={t} label={t} />)}
        </div>

        <div className="flex gap-3 mt-7">
          <button
            className="px-5 py-2.5 rounded-full text-sm font-semibold"
            style={{ background: 'var(--accent)', color: '#0a0a0a' }}
          >
            下载原图
          </button>
          <button
            className="px-5 py-2.5 rounded-full text-sm"
            style={{ background: 'var(--bg-elevated)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
          >
            编辑
          </button>
        </div>
      </div>
    </div>
  )
}
