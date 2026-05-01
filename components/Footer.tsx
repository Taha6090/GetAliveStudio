import Link from 'next/link'
import { navigation, siteConfig, socialLinks } from '@/lib/constants'

/*
 * Footer — 30% surface (card) on top of 60% background.
 * The only 10% accent appears in the logo chip and link hover states.
 */
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/40 bg-card relative overflow-hidden">
      {/* Faint top accent line — 10% touch */}
      <div className="absolute top-0 left-0 right-0 h-px bg-accent/30" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              {/* 10% accent logo chip */}
              <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center shadow-sm shadow-accent/20">
                <span className="text-xs font-bold text-accent-foreground">GA</span>
              </div>
              <h3 className="text-lg font-bold text-foreground">{siteConfig.name}</h3>
            </div>
            <p className="text-foreground/45 text-sm leading-relaxed">{siteConfig.description}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-foreground/45 hover:text-accent transition-colors duration-200 group flex items-center gap-2"
                  >
                    {/* 10% accent: tiny grow dash on hover */}
                    <span className="block w-0 h-px bg-accent transition-all duration-200 group-hover:w-3" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Web Design', anchor: 'web-design' },
                { label: 'Development', anchor: 'development' },
                { label: 'Mobile Apps', anchor: 'mobile' },
                { label: 'Strategy', anchor: 'strategy' },
              ].map((s) => (
                <li key={s.anchor}>
                  <Link
                    href={`/services#${s.anchor}`}
                    className="text-sm text-foreground/45 hover:text-accent transition-colors duration-200 group flex items-center gap-2"
                  >
                    <span className="block w-0 h-px bg-accent transition-all duration-200 group-hover:w-3" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wider">Get in Touch</h4>
            <div className="space-y-2.5">
              {[
                { label: 'WhatsApp', href: socialLinks.whatsapp, external: true },
                { label: 'Telegram', href: socialLinks.telegram, external: true },
                { label: 'Email', href: `mailto:${socialLinks.email}`, external: false },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="text-sm text-foreground/45 hover:text-accent transition-colors duration-200 group flex items-center gap-2"
                >
                  <span className="block w-0 h-px bg-accent transition-all duration-200 group-hover:w-3" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border/30 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground/35">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {[
              { label: 'Instagram', href: socialLinks.instagram },
              { label: 'Twitter', href: socialLinks.twitter },
              { label: 'LinkedIn', href: socialLinks.linkedin },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground/40 hover:text-accent transition-colors font-medium"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
