import { team } from '@/lib/constants'
import { SectionWrapper } from '@/components/SectionWrapper'
import { CTASection } from '@/components/CTASection'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Team - Get Alive Studio',
  description: 'Meet the talented team of designers, developers, and strategists at Get Alive Studio.',
}

export default function Team() {
  return (
    <>
      {/* Header */}
      <SectionWrapper
        className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-card"
        fadeUp={false}
      >
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Team
          </h1>
          <p className="text-xl text-foreground/70 text-pretty">
            Talented designers, developers, and strategists passionate about creating digital experiences.
          </p>
        </div>
      </SectionWrapper>

      {/* Team Grid */}
      <SectionWrapper
        className="py-20 md:py-32 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, idx) => (
              <div
                key={member.id}
                className="group overflow-hidden rounded-xl border border-border/40 hover:border-accent/50 bg-card transition-all duration-300"
              >
                <div className="aspect-square bg-muted/50 overflow-hidden flex items-center justify-center">
                  <div className="text-foreground/30 text-center">
                    <p className="text-sm">[Team Member Photo]</p>
                    <p className="text-xs text-foreground/20 mt-1">{member.name}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-accent font-semibold text-sm mb-3">{member.role}</p>
                  <p className="text-foreground/70 text-sm mb-4">{member.bio}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground text-xs mb-2">Specialties:</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((specialty, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-accent/10 text-accent rounded text-xs"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <a
                      href={member.social.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-8 h-8 rounded-full bg-foreground/10 text-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-sm"
                      aria-label="Twitter"
                    >
                      𝕏
                    </a>
                    <a
                      href={member.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-8 h-8 rounded-full bg-foreground/10 text-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-sm"
                      aria-label="LinkedIn"
                    >
                      in
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Values Section */}
      <SectionWrapper
        className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-card"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center text-balance">
            Our Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Excellence',
                description: 'We commit to excellence in every project, striving for high-quality results that exceed expectations.',
              },
              {
                title: 'Innovation',
                description: 'We embrace new technologies and creative approaches to solve complex digital challenges.',
              },
              {
                title: 'Collaboration',
                description: 'We work closely with our clients and team members to build amazing products together.',
              },
              {
                title: 'Integrity',
                description: 'We operate with transparency and honesty, building trust with everyone we work with.',
              },
              {
                title: 'Growth',
                description: 'We invest in continuous learning and improvement for ourselves and our clients.',
              },
              {
                title: 'Impact',
                description: 'We focus on creating meaningful digital experiences that drive real business results.',
              },
            ].map((value, idx) => (
              <div key={idx} className="p-6 rounded-xl border border-border/40 hover:border-accent/50 bg-background transition-all duration-300">
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-foreground/70 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Hiring Section */}
      <SectionWrapper
        className="py-20 md:py-32 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Interested in Joining?
          </h2>
          <p className="text-lg text-foreground/70 mb-8 text-pretty">
            We&apos;re always looking for talented individuals who are passionate about creating amazing digital experiences.
          </p>
          <button className="px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity">
            View Open Positions
          </button>
        </div>
      </SectionWrapper>

      {/* CTA */}
      <CTASection
        title="Ready to Work With Our Team?"
        description="Let&apos;s discuss how we can help bring your digital vision to life."
        primaryCTA={{ label: 'Get in Touch', href: '/contact' }}
        secondaryCTA={{ label: 'View Services', href: '/services' }}
      />
    </>
  )
}
