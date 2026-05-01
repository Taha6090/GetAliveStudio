import { caseStudies } from '@/lib/constants'
import { SectionWrapper } from '@/components/SectionWrapper'
import { CTASection } from '@/components/CTASection'
import { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Case Studies - Get Alive Studio',
  description: 'See how we\'ve helped businesses transform through strategic digital solutions and innovative design.',
}

export default function CaseStudies() {
  return (
    <>
      {/* ─── PAGE HEADER (60% background) ───────────────────────── */}
      <SectionWrapper
        className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 hero-glow overflow-hidden"
        fadeUp={false}
      >
        <div className="mx-auto max-w-4xl text-center relative z-10">
          {/* 10% accent — eyebrow */}
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4 animate-fade-up-1">Portfolio</p>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance animate-fade-up-2">
            Our <span className="gradient-text">Work</span>
          </h1>
          <p className="text-xl text-foreground/55 text-pretty animate-fade-up-3 max-w-2xl mx-auto">
            Successful projects that transformed businesses and exceeded expectations.
          </p>
        </div>
      </SectionWrapper>

      {/* ─── CASE STUDIES GRID (30% cards on 60% background) ─────── */}
      <SectionWrapper className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8">
            {caseStudies.map((study, idx) => (
              <div
                key={study.id}
                className="group overflow-hidden rounded-2xl border border-border/50 bg-card card-hover"
              >
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Image panel — 30% muted surface with accent top bar */}
                  <div className={`relative min-h-[200px] bg-muted flex items-center justify-center overflow-hidden ${
                    idx % 2 === 0 ? 'md:order-1' : 'md:order-2'
                  }`}>
                    {/* 10% accent: thin top bar only */}
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-accent/50" />
                    
                    {/* Image instead of text letter */}
                    <Image
                      src={study.image}
                      alt={study.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    
                    {/* Fallback if image fails to load */}
                    <div className="absolute inset-0 bg-muted/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-foreground/70 text-sm font-medium px-4 py-2 bg-background/90 rounded-lg">
                        {study.title}
                      </span>
                    </div>
                    
                    {/* 10% accent: category pill */}
                    <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-accent/12 border border-accent/25 text-accent text-xs font-semibold backdrop-blur-sm">
                      {study.category}
                    </div>
                  </div>

                  {/* Content — 30% card bg */}
                  <div className={`p-8 flex flex-col justify-center ${
                    idx % 2 === 0 ? 'md:order-2' : 'md:order-1'
                  }`}>
                    {/* 10% accent: category eyebrow */}
                    <p className="text-xs font-bold text-accent mb-2 uppercase tracking-widest">
                      {study.category}
                    </p>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                      {study.title}
                    </h2>
                    <p className="text-foreground/55 font-medium mb-3">{study.client}</p>
                    <p className="text-foreground/45 mb-6 text-sm leading-relaxed text-pretty">{study.description}</p>

                    <div className="mb-6">
                      <h3 className="font-semibold text-foreground mb-3 text-sm">Results:</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {study.results.map((result, rIdx) => (
                          /* 10% accent: subtle tag pills */
                          <div key={rIdx} className="px-3 py-2 rounded-xl bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
                            {result}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 10% accent: CTA button */}
                    <button className="px-6 py-2.5 btn-accent rounded-xl font-semibold inline-flex w-fit">
                      View Case Study →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ─── STATS (30% surface on 60% muted bg) ─────────────────── */}
      <SectionWrapper className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/40">
        <div className="mx-auto max-w-7xl">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3 text-center">Impact</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-16 text-center text-balance">
            By The <span className="gradient-text">Numbers</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '50+', label: 'Projects Delivered' },
              { number: '30+', label: 'Happy Clients' },
              { number: '8+',  label: 'Years Experience' },
              { number: '5M+', label: 'Users Reached' },
            ].map((stat, idx) => (
              /* 30% card surface chip, 10% accent number */
              <div key={idx} className="p-8 rounded-2xl border border-border/50 bg-card text-center card-hover">
                <p className="text-4xl md:text-5xl font-bold text-accent mb-2 animate-float" style={{ animationDelay: `${idx * 0.3}s` }}>
                  {stat.number}
                </p>
                <p className="text-foreground/55 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ─── INDUSTRIES (60% background) ──────────────────────────── */}
      <SectionWrapper className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3 text-center">Expertise</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-16 text-center text-balance">
            Industries We <span className="gradient-text">Serve</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              'E-Commerce', 'SaaS', 'Fintech',
              'Healthcare', 'Education', 'Fitness',
              'Fashion', 'Technology', 'Startups',
            ].map((industry, idx) => (
              /* 30% surface cards, 10% accent on hover */
              <div
                key={idx}
                className="p-5 text-center rounded-xl border border-border/50 bg-card hover:border-accent/50 hover:text-accent transition-all duration-300 card-hover cursor-default"
              >
                <p className="font-semibold text-foreground/80 group-hover:text-accent">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ─── CTA (10% accent block — once, at end) ────────────────── */}
      <CTASection
        title="Let's Create Your Success Story"
        description="Join dozens of thriving businesses that trusted us with their digital transformation."
        primaryCTA={{ label: 'Start Your Project', href: '#' }}
        secondaryCTA={{ label: 'Schedule Call', href: '/contact' }}
      />
    </>
  )
}