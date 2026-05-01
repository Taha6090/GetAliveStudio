'use client'

import { ReactNode, useEffect, useRef, useState } from 'react'

interface SectionWrapperProps {
  children: ReactNode
  className?: string
  id?: string
  fadeUp?: boolean
}

export function SectionWrapper({
  children,
  className = '',
  id,
  fadeUp = true,
}: SectionWrapperProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: 0.1,
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  return (
    <section
      ref={ref}
      id={id}
      className={`transition-all duration-700 ${
        fadeUp
          ? isVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-10'
          : ''
      } ${className}`}
    >
      {children}
    </section>
  )
}
