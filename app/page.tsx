import { services, testimonials, caseStudies } from '@/lib/constants'
import { SectionWrapper } from '@/components/SectionWrapper'
import { CTASection } from '@/components/CTASection'
import Link from 'next/link'

export const metadata = {
  title: 'Get Alive Studio — Build Apps Without Language Barriers',
  description:
    'We build apps for businesses worldwide — even if you don’t speak English well. Simple communication. Fast delivery.',
}

export default function Home() {
  return (
    <>
      {/* ─── HERO ───────────────────────────────────────────── */}
      <SectionWrapper className="relative py-28 md:py-44 px-4 sm:px-6 lg:px-8 hero-glow overflow-hidden">

        <div className="mx-auto max-w-4xl text-center relative z-10">

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/8 text-accent text-sm font-medium mb-8">
            🌍 Built for global users
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            We build apps for businesses
            <br />
            <span className="gradient-text">
              that don’t speak perfect English
            </span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/60 mb-10 max-w-2xl mx-auto">
            Simple communication. Fast delivery. Global-ready products.
            <br />
            Just send your idea — we’ll build it.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

            <a
              href="https://wa.me/YOURNUMBER"
              className="px-8 py-4 btn-accent rounded-xl font-semibold text-lg w-full sm:w-auto"
            >
              💬 WhatsApp
            </a>

            <a
              href="https://t.me/YOURUSERNAME"
              className="px-8 py-4 bg-card border border-border rounded-xl font-semibold text-lg w-full sm:w-auto"
            >
              ✈️ Telegram
            </a>

          </div>

          {/* ✅ TRUST NUMBERS */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
            <div>
              <p className="text-2xl font-bold text-accent">10+</p>
              <p className="text-sm text-foreground/50">Projects</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent">5+</p>
              <p className="text-sm text-foreground/50">Clients</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-accent">3+</p>
              <p className="text-sm text-foreground/50">Countries</p>
            </div>
          </div>

        </div>
      </SectionWrapper>

      {/* ─── SERVICES ───────────────────────────────────────── */}
      <SectionWrapper className="py-24 md:py-36 px-4 sm:px-6 lg:px-8 bg-muted/40">

        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <p className="text-accent text-sm font-semibold uppercase mb-3">
              What We Do
            </p>

            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              We Build <span className="gradient-text">What You Need</span>
            </h2>

            <p className="text-lg text-foreground/55 max-w-2xl mx-auto">
              Simple. Fast. Reliable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div key={service.id} className="p-6 rounded-2xl border bg-card">
                <div className="text-2xl mb-4">{service.icon}</div>
                <h3 className="font-semibold mb-2">{service.title}</h3>
                <p className="text-sm text-foreground/60">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ─── WHY NON-ENGLISH ───────────────────────────────── */}
      <SectionWrapper className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/40">

        <div className="mx-auto max-w-6xl text-center">

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Why <span className="gradient-text">Non-English Markets</span>
          </h2>

          <p className="text-foreground/60 mb-12">
            Most people online don’t speak English well.
          </p>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="p-6 border rounded-2xl bg-card">
              🌍 Huge Market
            </div>

            <div className="p-6 border rounded-2xl bg-card">
              💬 Communication Gap
            </div>

            <div className="p-6 border rounded-2xl bg-card">
              🚀 Growth Opportunity
            </div>

          </div>
        </div>
      </SectionWrapper>

      {/* ─── HOW IT WORKS ─────────────────────────────────── */}
      <SectionWrapper className="py-24 px-4 sm:px-6 lg:px-8">

        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-10">

            <div className="p-6 border rounded-2xl bg-card">
              1. Send Idea
            </div>

            <div className="p-6 border rounded-2xl bg-card">
              2. We Discuss
            </div>

            <div className="p-6 border rounded-2xl bg-card">
              3. We Build
            </div>

          </div>

        </div>
      </SectionWrapper>

      {/* ─── CASE STUDIES ─────────────────────────────────── */}
      <SectionWrapper className="py-24 px-4 sm:px-6 lg:px-8">

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {caseStudies.slice(0, 3).map((study) => (
            <div key={study.id} className="border rounded-2xl bg-card">
              <img src={study.image} className="rounded-t-2xl" />
              <div className="p-4">
                <h3 className="font-bold">{study.title}</h3>
                <p className="text-sm text-foreground/60">{study.description}</p>
              </div>
            </div>
          ))}
        </div>

      </SectionWrapper>

      {/* ─── TESTIMONIALS ─────────────────────────────────── */}
      <SectionWrapper className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/40">

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="p-6 border rounded-2xl bg-card">
              <p className="text-sm italic">"{t.content}"</p>
              <p className="mt-4 font-semibold">{t.name}</p>
            </div>
          ))}
        </div>

      </SectionWrapper>

      {/* ─── FINAL CTA ───────────────────────────────────── */}
      <CTASection
        title="Have an idea? Let’s build it."
        description="No need for perfect English."
        primaryCTA={{ label: '💬 WhatsApp', href: 'https://wa.me/YOURNUMBER' }}
        secondaryCTA={{ label: '✈️ Telegram', href: 'https://t.me/YOURUSERNAME' }}
      />
    </>
  )
}