import { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, Clock, Tag } from "lucide-react"
import { featuredPost, blogPosts } from "@/lib/blog-data"

export const metadata: Metadata = {
  title: "Blog | NEXA Business Lab - Recursos para Mujeres Profesionales",
  description: "Artículos sobre reinvención profesional femenina, marca personal, negocios con propósito e independencia financiera para mujeres.",
  keywords: "blog reinvención profesional, marca personal femenina, negocios con propósito, independencia financiera femenina, emprendimiento mujeres",
}

const categories = [
  "Todos",
  "Reinvención Profesional",
  "Marca Personal",
  "Estrategia de Negocio",
  "Mindset",
  "Ventas",
  "Liderazgo",
  "Finanzas"
]

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-deep-navy relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-10 w-96 h-96 bg-royal-purple/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-magenta-glow/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sunset-gold text-sm uppercase tracking-widest mb-4">
              Blog NEXA
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-soft-champagne leading-tight mb-6">
              <span className="text-balance">Recursos para tu</span>
              <span className="block mt-2 text-gradient-gold">transformación profesional</span>
            </h1>
            <p className="text-soft-champagne/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Artículos, guías y reflexiones para mujeres que buscan reinventarse 
              y construir negocios con propósito.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-white border-b border-deep-navy/10 sticky top-16 z-40">
        <div className="container mx-auto px-6">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                  index === 0 
                    ? 'bg-deep-navy text-soft-champagne' 
                    : 'bg-white text-deep-navy/70 hover:bg-deep-navy/5 border border-deep-navy/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <Link 
              href={`/blog/${featuredPost.slug}`}
              className="group block bg-deep-navy rounded-3xl overflow-hidden card-hover"
            >
              <div className="grid md:grid-cols-2">
                {/* Image */}
                <div className="aspect-video md:aspect-auto bg-gradient-to-br from-royal-purple/30 to-magenta-glow/30 flex items-center justify-center">
                  <span className="font-serif text-6xl text-soft-champagne/20">NEXA</span>
                </div>
                
                {/* Content */}
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-royal-purple/20 text-royal-purple text-xs rounded-full">
                      Destacado
                    </span>
                    <span className="px-3 py-1 bg-sunset-gold/20 text-sunset-gold text-xs rounded-full">
                      {featuredPost.category}
                    </span>
                  </div>
                  
                  <h2 className="font-serif text-2xl md:text-3xl text-soft-champagne mb-4 group-hover:text-sunset-gold transition-colors">
                    {featuredPost.title}
                  </h2>
                  
                  <p className="text-soft-champagne/70 leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-soft-champagne/50 text-sm">
                      <span>{featuredPost.date}</span>
                      <span className="flex items-center gap-1">
                        <Clock size={14} />
                        {featuredPost.readTime}
                      </span>
                    </div>
                    <span className="text-royal-purple group-hover:text-sunset-gold transition-colors flex items-center gap-1">
                      Leer más <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <Link
                  key={index}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-deep-navy/5 card-hover"
                >
                  {/* Image Placeholder */}
                  <div className="aspect-video bg-gradient-to-br from-royal-purple/10 to-magenta-glow/10 flex items-center justify-center">
                    <span className="font-serif text-3xl text-deep-navy/10">NEXA</span>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Tag size={12} className="text-royal-purple" />
                      <span className="text-royal-purple text-xs">{post.category}</span>
                    </div>
                    
                    <h3 className="font-serif text-lg text-deep-navy mb-3 group-hover:text-royal-purple transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-deep-navy/60 text-sm leading-relaxed mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-deep-navy/40 text-xs">
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <button className="px-8 py-3 rounded-full border border-deep-navy/20 text-deep-navy hover:bg-deep-navy/5 transition-colors">
                Cargar más artículos
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-24 bg-deep-navy relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 section-divider" />
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-royal-purple/10 rounded-full blur-3xl -translate-y-1/2" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl text-soft-champagne mb-6">
              Recibe contenido exclusivo en tu email
            </h2>
            <p className="text-soft-champagne/70 mb-8">
              Suscríbete a nuestra newsletter semanal con estrategias, reflexiones 
              y recursos para tu reinvención profesional.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Tu email"
                className="flex-1 px-6 py-4 rounded-full bg-soft-champagne/10 border border-soft-champagne/20 text-soft-champagne placeholder:text-soft-champagne/40 focus:outline-none focus:border-royal-purple"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-royal-purple hover:bg-royal-purple/90 text-white rounded-full font-medium transition-colors"
              >
                Suscribirme
              </button>
            </form>
            
            <p className="text-soft-champagne/40 text-xs mt-4">
              Sin spam. Puedes darte de baja cuando quieras.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
