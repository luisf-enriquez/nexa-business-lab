import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Clock, Tag } from "lucide-react"
import { getPostBySlug, getAllPosts } from "@/lib/blog-data"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllPosts().map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: "Artículo no encontrado" }

  return {
    title: `${post.title} | Blog NEXA Business Lab`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const allPosts = getAllPosts()
  const currentIndex = allPosts.findIndex(p => p.slug === slug)
  const relatedPosts = allPosts.filter(p => p.slug !== slug).slice(0, 3)

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-deep-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-10 w-96 h-96 bg-royal-purple/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-magenta-glow/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-soft-champagne/60 hover:text-sunset-gold transition-colors text-sm mb-8"
            >
              <ArrowLeft size={16} />
              Volver al Blog
            </Link>

            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-sunset-gold/20 text-sunset-gold text-xs rounded-full flex items-center gap-1">
                <Tag size={12} />
                {post.category}
              </span>
              <span className="text-soft-champagne/50 text-sm flex items-center gap-1">
                <Clock size={14} />
                {post.readTime}
              </span>
              <span className="text-soft-champagne/50 text-sm">{post.date}</span>
            </div>

            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-soft-champagne leading-tight text-balance">
              {post.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <article
              className="prose prose-lg max-w-none text-justify
                prose-headings:font-serif prose-headings:text-deep-navy prose-headings:text-left
                prose-h2:text-2xl prose-h2:font-bold prose-h3:text-xl prose-h3:font-bold
                prose-p:text-deep-navy/80 prose-p:leading-relaxed
                prose-li:text-deep-navy/80 prose-strong:text-deep-navy
                prose-ul:list-disc prose-ul:pl-6 prose-ol:pl-6
                [&>p]:mb-8 [&>h2]:mt-16 [&>h2]:mb-8 [&>h3]:mt-10 [&>h3]:mb-4
                [&>ul]:my-8 [&>ol]:my-8 [&>ul>li]:my-4 [&>ol>li]:my-4
                [&_.lead]:text-xl [&_.lead]:text-deep-navy/90 [&_.lead]:leading-relaxed [&_.lead]:mb-10"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-deep-navy relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 section-divider" />
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-royal-purple/10 rounded-full blur-3xl -translate-y-1/2" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-3xl text-soft-champagne mb-4">
              ¿Lista para dar el siguiente paso?
            </h2>
            <p className="text-soft-champagne/70 mb-8">
              En NEXA te acompañamos en tu proceso de transformación profesional
              con estrategia, estructura y comunidad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-royal-purple hover:bg-royal-purple/90 text-white rounded-full px-8"
                asChild
              >
                <Link href="/contacto">
                  Aplicar a NEXA
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-sunset-gold text-sunset-gold hover:bg-sunset-gold hover:text-deep-navy rounded-full px-8"
                asChild
              >
                <a href="https://calendly.com/nexabussinesslab/30min" target="_blank" rel="noopener noreferrer">
                  Agenda tu Cita Estratégica
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-serif text-2xl text-deep-navy mb-8 text-center">
              Artículos relacionados
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedPosts.map((related, index) => (
                <Link
                  key={index}
                  href={`/blog/${related.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-deep-navy/5 card-hover"
                >
                  <div className="aspect-video bg-gradient-to-br from-royal-purple/10 to-magenta-glow/10 flex items-center justify-center">
                    <span className="font-serif text-3xl text-deep-navy/10">NEXA</span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Tag size={12} className="text-royal-purple" />
                      <span className="text-royal-purple text-xs">{related.category}</span>
                    </div>
                    <h3 className="font-serif text-lg text-deep-navy mb-3 group-hover:text-royal-purple transition-colors line-clamp-2">
                      {related.title}
                    </h3>
                    <p className="text-deep-navy/60 text-sm leading-relaxed line-clamp-2">
                      {related.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
