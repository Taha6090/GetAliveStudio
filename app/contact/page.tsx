import { Metadata } from 'next'
import { SectionWrapper } from '@/components/SectionWrapper'
import { ContactForm } from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact - Get Alive Studio',
  description: 'Get in touch with us to discuss your digital project and how we can help.',
}

export default function Contact() {
  return (
    <>
      {/* Header */}
      <SectionWrapper
        className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-card"
        fadeUp={false}
      >
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Get in Touch
          </h1>
          <p className="text-xl text-foreground/70 text-pretty">
            Let&apos;s discuss your project and how we can help bring your vision to life.
          </p>
        </div>
      </SectionWrapper>

      {/* Contact Form & Info */}
      <SectionWrapper
        className="py-20 md:py-32 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <ContactForm />
        </div>
      </SectionWrapper>

      {/* FAQ Section */}
      <SectionWrapper
        className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-card"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center text-balance">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                question: 'What is your typical project timeline?',
                answer:
                  'Project timelines vary depending on scope and complexity. Most projects take between 4-12 weeks from discovery to launch. We&apos;ll provide a detailed timeline during our initial consultation.',
              },
              {
                question: 'Do you offer ongoing support after launch?',
                answer:
                  'Yes! We offer various support packages including maintenance, updates, and continuous optimization. We&apos;re committed to your long-term success.',
              },
              {
                question: 'How do you handle project communication?',
                answer:
                  'We maintain regular communication through meetings, updates, and collaborative tools. We assign a project manager to ensure smooth collaboration throughout the project.',
              },
              {
                question: 'What if I need to make changes during development?',
                answer:
                  'We accommodate reasonable changes during development. Significant changes may affect timeline and budget. We&apos;ll discuss any impacts with you upfront.',
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg border border-border/40 bg-background hover:border-accent/50 transition-all duration-300"
              >
                <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                <p className="text-foreground/70 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  )
}
