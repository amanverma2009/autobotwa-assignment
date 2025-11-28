import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO at TechStart",
    content: "Velocity transformed how we build. We shipped our product 3 months faster than we expected.",
    rating: 5,
    avatar: "🌟",
  },
  {
    name: "Marcus Johnson",
    role: "Lead Engineer at InnovateCo",
    content: "The developer experience is phenomenal. Our team loves the API documentation and support.",
    rating: 5,
    avatar: "⚡",
  },
  {
    name: "Elena Rodriguez",
    role: "Founder at BuildHub",
    content: "Best investment we made for infrastructure. The ROI was immediate and substantial.",
    rating: 5,
    avatar: "🚀",
  },
]

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Trusted by innovative teams</h2>
          <p className="text-lg text-muted-foreground">
            See what our customers are saying about their Velocity experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-border/50 bg-background hover:border-accent/30 transition-colors"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground mb-6 leading-relaxed">{testimonial.content}</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials