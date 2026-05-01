import { services } from '@/lib/constants'
import { SectionWrapper } from '@/components/SectionWrapper'
import { CTASection } from '@/components/CTASection'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services - Get Alive Studio',
  description: 'Explore our comprehensive digital services including web design, development, mobile apps, and more.',
}

export default function Services() {
  return (
    <>
      {/* Header */}
      <SectionWrapper
        className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-card"
        fadeUp={false}
      >
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Services
          </h1>
          <p className="text-xl text-foreground/70 text-pretty">
            Comprehensive digital solutions tailored to your business needs and goals.
          </p>
        </div>
      </SectionWrapper>

      {/* Services Grid */}
      <SectionWrapper
        className="py-20 md:py-32 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div
                key={service.id}
                className="p-8 rounded-xl border border-border/40 hover:border-accent/50 bg-card transition-all duration-300"
                style={{
                  animationDelay: `${idx * 100}ms`,
                }}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h2 className="text-2xl font-bold text-foreground mb-3">
                  {service.title}
                </h2>
                <p className="text-foreground/70 mb-6">{service.description}</p>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground text-sm">Key Features:</h3>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="text-foreground/60 text-sm flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-accent"></span>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Why Choose Us */}
      <SectionWrapper
        className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-card"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center text-balance">
            Why Choose Get Alive Studio?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Expert Team',
                description: 'Experienced designers, developers, and strategists dedicated to your success.',
              },
              {
                title: 'Custom Solutions',
                description: 'Tailored approaches that match your unique business goals and requirements.',
              },
              {
                title: 'Results Focused',
                description: 'We measure success through measurable business outcomes and growth.',
              },
              {
                title: 'Global Reach',
                description: 'Experience working with brands and businesses across multiple countries.',
              },
              {
                title: 'Latest Technology',
                description: 'Using cutting-edge tools and frameworks to build modern, scalable products.',
              },
              {
                title: 'Ongoing Support',
                description: 'Partnership extends beyond launch with continuous optimization and support.',
              },
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-lg border border-border/40 bg-background">
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-foreground/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Process */}
      <SectionWrapper
        className="py-20 md:py-32 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center text-balance">
            Our Process
          </h2>

          <div className="space-y-8">
            {[
              {
                step: '01',
                title: 'Discovery',
                description: 'We understand your business, goals, and target audience through in-depth research and consultation.',
              },
              {
                step: '02',
                title: 'Strategy',
                description: 'Develop a comprehensive strategy and roadmap aligned with your business objectives.',
              },
              {
                step: '03',
                title: 'Design',
                description: 'Create beautiful, user-centered designs that align with your brand and engage your audience.',
              },
              {
                step: '04',
                title: 'Development',
                description: 'Build high-quality, performant solutions using modern technology and best practices.',
              },
              {
                step: '05',
                title: 'Launch',
                description: 'Deploy your project with thorough testing, optimization, and launch planning.',
              },
              {
                step: '06',
                title: 'Support',
                description: 'Provide ongoing support, maintenance, and optimization to ensure continued success.',
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent text-accent-foreground font-bold">
                    {item.step}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <CTASection
        title="Ready to Get Started?"
        description="Let&apos;s discuss how we can help transform your business through digital innovation."
        primaryCTA={{ label: 'Schedule Consultation', href: '#' }}
        secondaryCTA={{ label: 'View Case Studies', href: '/case-studies' }}
      />
    </>
  )
}
