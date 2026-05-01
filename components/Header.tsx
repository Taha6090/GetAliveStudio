'use client'

import Link from 'next/link'
import { navigation, siteConfig, socialLinks } from '@/lib/constants'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    /*
     * 30% surface — header is a secondary surface,
     * not the dominant background nor an accent splash.
     */
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border/40 bg-card/85 backdrop-blur-xl shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">

          {/* Logo — 10% accent on a 30% card chip */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 rounded-xl bg-accent flex items-center justify-center shadow-md shadow-accent/25 group-hover:scale-105 transition-transform duration-200 animate-pulse-ring">
              <span className="text-sm font-bold text-accent-foreground">GA</span>
            </div>
            <span className="text-xl font-bold text-foreground hidden sm:inline">
              {siteConfig.name}
            </span>
          </Link>

          {/* Desktop Nav — 60% foreground text, hover accent */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium text-foreground/60 hover:text-foreground transition-colors group"
              >
                {item.label}
                {/* 10% accent: animated underline only */}
                <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-accent rounded-full transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* 10% accent CTA button */}
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex px-6 py-2 btn-accent rounded-xl font-medium text-sm"
            >
              Get Started
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-xl transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav — 30% card surface */}
        {isOpen && (
          <nav className="md:hidden pb-4 border-t border-border/40 pt-3 space-y-1 animate-fade-up-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-2.5 text-sm font-medium text-foreground/65 hover:text-foreground hover:bg-muted/60 rounded-xl transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-2.5 btn-accent rounded-xl font-medium text-sm text-center mt-2"
            >
              Get Started
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
