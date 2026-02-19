import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import type { Photo } from '../../types'

interface Props {
  photo: Photo
  onClick: (photo: Photo) => void
}

export default function PhotoCard({ photo, onClick }: Props) {
  const [loaded, setLoaded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      className="cursor-pointer group relative overflow-hidden rounded-2xl"
      style={{ background: 'var(--bg-elevated)' }}
      onClick={() => onClick(photo)}
    >
      {!loaded && (
        <div
          className="absolute inset-0"
          style={{ background: '#181818', aspectRatio: String(photo.width / photo.height) }}
        />
      )}
      <img
        src={photo.thumb}
        alt={photo.title}
        className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        style={{ display: 'block', opacity: loaded ? 1 : 0, transition: 'opacity 0.4s' }}
        onLoad={() => setLoaded(true)}
      />

      {/* Hover overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, transparent 55%)' }}
      >
        <p className="text-sm font-medium truncate" style={{ color: '#fff' }}>{photo.title}</p>
        {photo.location && (
          <p className="flex items-center gap-1 text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.55)' }}>
            <MapPin size={9} />{photo.location}
          </p>
        )}
      </div>
    </motion.div>
  )
}
