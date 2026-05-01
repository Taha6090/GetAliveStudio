import { blogPosts } from '@/lib/constants'
import { SectionWrapper } from '@/components/SectionWrapper'
import { CTASection } from '@/components/CTASection'
import { BlogImage } from '@/components/BlogImage'
import Link from 'next/link'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog - Get Alive Studio',
  description: 'Insights and tips on design, development, and digital strategy to help your business grow.',
}

export default function Blog() {
  const categories = ['All', ...Array.from(new Set(blogPosts.map((post) => post.category)))]
  const [featured, ...rest] = blogPosts

  return (
    <>
      {/* ─── HEADER ────────────────────────────────────────── */}
      <SectionWrapper
        className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 hero-glow overflow-hidden"
        fadeUp={false}
      >
        <div className="mx-auto max-w-4xl text-center relative z-10">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4 animate-fade-up-1">Insights</p>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance animate-fade-up-2">
            Our <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-xl text-foreground/55 text-pretty animate-fade-up-3 max-w-2xl mx-auto">
            Insights, tips, and trends in design, development, and digital strategy.
          </p>
        </div>
      </SectionWrapper>

      {/* ─── CATEGORY FILTER ───────────────────────────────── */}
      <SectionWrapper className="py-6 px-4 sm:px-6 lg:px-8 border-b border-border/40 bg-card">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap gap-2.5 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className={`px-4 py-1.5 rounded-full border text-sm font-medium transition-all duration-200 ${
                  category === 'All'
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border text-foreground/60 hover:border-accent/50 hover:text-accent hover:bg-accent/5'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ─── BLOG POSTS ────────────────────────────────────── */}
      <SectionWrapper className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          {/* Featured post */}
          <div className="mb-14">
            <article className="group overflow-hidden rounded-2xl border border-border/50 bg-card card-hover">
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Image */}
                <div className="aspect-video md:aspect-auto md:min-h-[300px] relative">
                  <BlogImage
                    src={featured.image}
                    alt={featured.title}
                    category={featured.category}
                    priority
                    className="absolute inset-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Content */}
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-bold text-accent bg-accent/10 border border-accent/20 px-3 py-1 rounded-full">
                      {featured.category}
                    </span>
                    <span className="text-xs text-foreground/40 font-medium uppercase tracking-wide">Featured</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">{featured.title}</h2>
                  <p className="text-foreground/55 mb-5 leading-relaxed">{featured.excerpt}</p>
                  <div className="flex items-center gap-3 text-sm text-foreground/45 mb-6">
                    <div className="w-7 h-7 rounded-full bg-accent/15 border border-accent/20 flex items-center justify-center text-accent text-xs font-bold flex-shrink-0">
                      {featured.author[0]}
                    </div>
                    <span>{featured.author}</span>
                    <span>·</span>
                    <span>
                      {new Date(featured.date).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'long', day: 'numeric',
                      })}
                    </span>
                  </div>
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="inline-flex px-6 py-2.5 btn-accent rounded-xl font-semibold w-fit"
                  >
                    Read Article →
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Grid posts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rest.map((post) => (
              <article
                key={post.id}
                className="group overflow-hidden rounded-2xl border border-border/50 bg-card card-hover flex flex-col"
              >
                {/* Image */}
                <div className="aspect-video relative flex-shrink-0">
                  <BlogImage
                    src={post.image}
                    alt={post.title}
                    category={post.category}
                    className="absolute inset-0"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3">
                    <span className="text-xs font-bold text-white bg-black/35 backdrop-blur-sm border border-white/15 px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2 leading-snug">{post.title}</h3>
                  <p className="text-foreground/55 text-sm mb-4 flex-1 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-foreground/40 mb-4">
                    <div className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center text-accent font-bold flex-shrink-0">
                      {post.author[0]}
                    </div>
                    <span>{post.author}</span>
                    <span>·</span>
                    <span>
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'short', day: 'numeric',
                      })}
                    </span>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-accent font-semibold text-sm hover:underline underline-offset-2"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ─── CTA ───────────────────────────────────────────── */}
      <CTASection
        title="Subscribe to Our Newsletter"
        description="Get the latest insights on design, development, and digital strategy delivered to your inbox."
        primaryCTA={{ label: 'Subscribe Now', href: '#' }}
      />
    </>
  )
}
