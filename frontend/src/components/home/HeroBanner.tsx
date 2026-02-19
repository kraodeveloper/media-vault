import { motion } from 'framer-motion'
import { Play, Info } from 'lucide-react'
import type { FeaturedItem } from '../../types'

interface Props {
  featured: FeaturedItem
  onInfo: () => void
}

export default function HeroBanner({ featured, onInfo }: Props) {
  return (
    <div className="relative overflow-hidden" style={{ height: '500px' }}>
      <motion.img
        key={featured.id}
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        src={featured.backdrop}
        alt={featured.title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient layers */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(105deg, rgba(10,10,10,0.96) 0%, rgba(10,10,10,0.55) 55%, transparent 100%)' }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to top, rgba(10,10,10,1) 0%, transparent 38%)' }}
      />

      {/* Content */}
      <div
        className="absolute inset-0 flex flex-col justify-center px-12"
        style={{ maxWidth: '540px' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {featured.tags.slice(0, 3).map(tag => (
              <span
                key={tag}
                className="text-xs px-2.5 py-1 rounded-full font-medium"
                style={{
                  background: 'rgba(232,213,183,0.1)',
                  color: 'var(--accent)',
                  border: '1px solid rgba(232,213,183,0.18)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1
            className="font-bold mb-2"
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.8rem)',
              color: '#fff',
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              textShadow: '0 2px 24px rgba(0,0,0,0.6)',
            }}
          >
            {featured.title}
          </h1>

          <p className="text-sm mb-4" style={{ color: 'rgba(255,255,255,0.5)' }}>
            {featured.subtitle}
          </p>

          <p
            className="text-sm leading-relaxed mb-8"
            style={{
              color: 'rgba(255,255,255,0.72)',
              lineHeight: '1.75',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {featured.description}
          </p>

          <div className="flex items-center gap-3">
            <button
              className="flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold"
              style={{ background: 'var(--accent)', color: '#0a0a0a' }}
            >
              <Play size={14} fill="#0a0a0a" />
              立即播放
            </button>
            <button
              onClick={onInfo}
              className="flex items-center gap-2 px-7 py-3 rounded-full text-sm font-medium"
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: '#fff',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.14)',
              }}
            >
              <Info size={14} />
              详情
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
