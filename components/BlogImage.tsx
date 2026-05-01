'use client'

import Image from 'next/image'
import { useState } from 'react'

const CATEGORY_GRADIENTS: Record<string, string> = {
  Design:      'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
  Development: 'linear-gradient(135deg, #0ea5e9 0%, #4f46e5 100%)',
  Strategy:    'linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)',
  UX:          'linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)',
  Branding:    'linear-gradient(135deg, #f97316 0%, #ec4899 100%)',
  Default:     'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
}

interface BlogImageProps {
  src: string
  alt: string
  category: string
  priority?: boolean
  className?: string
}

export function BlogImage({ src, alt, category, priority = false, className = '' }: BlogImageProps) {
  const [imgError, setImgError] = useState(false)
  const gradient = CATEGORY_GRADIENTS[category] ?? CATEGORY_GRADIENTS.Default

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`} style={{ background: gradient }}>
      {!imgError && (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setImgError(true)}
        />
      )}
      {/* Overlay for depth */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />
    </div>
  )
}
