import Link from 'next/link'
import { socialLinks } from '@/lib/constants'

interface CTASectionProps {
  title: string
  description: string
  primaryCTA?: { label: string; href: string }
  secondaryCTA?: { label: string; href: string }
}

/*
 * CTA Section — this is the ONE place where the 10% accent
 * is allowed to dominate the entire block. It's the visual
 * exclamation mark at the end of a page's narrative.
 * Use it sparingly — once per page, at most.
 */
export function CTASection({
  title,
  description,
  primaryCTA = { label: 'Get Started', href: socialLinks.whatsapp },
  secondaryCTA = { label: 'Learn More', href: '#' },
}: CTASectionProps) {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* 10% accent fills this entire section — intentional punch */}
      <div className="absolute inset-0 bg-accent" />

      {/* Subtle texture — keeps it from feeling flat */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      {/* Soft light vignette */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10 pointer-events-none" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 text-balance">
          {title}
        </h2>
        <p className="text-lg text-white/70 mb-10 text-pretty max-w-xl mx-auto">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Primary: white on accent (inverted) */}
          <a
            href={primaryCTA.href}
            target={primaryCTA.href.startsWith('http') ? '_blank' : undefined}
            rel={primaryCTA.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="px-8 py-3.5 bg-white text-accent rounded-xl font-bold hover:bg-white/92 transition-all duration-200 shadow-lg shadow-black/15 hover:-translate-y-0.5 w-full sm:w-auto"
          >
            {primaryCTA.label}
          </a>
          {/* Secondary: outlined on accent */}
          {secondaryCTA.label && (
            <Link
              href={secondaryCTA.href}
              className="px-8 py-3.5 border-2 border-white/40 text-white rounded-xl font-semibold hover:bg-white/12 hover:border-white/65 transition-all duration-200 w-full sm:w-auto"
            >
              {secondaryCTA.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
