import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Before INQUISITOR, we caught maybe 20% of AI-assisted cheating. Now the machine heresy has been purged from our institution entirely.",
    author: "Dr. Helena Voss",
    role: "Dean of Academic Integrity",
    institution: "Castellan University",
  },
  {
    quote: "The sanctification process is seamless. Upload, wait thirty seconds, receive blessed documents. Our faculty adoption rate is 94%.",
    author: "Marcus Chen",
    role: "Director of IT Security",
    institution: "Forge Technical Institute",
  },
  {
    quote: "Students who attempted to use AI on our protected exams found their tools completely confounded. The Machine Spirit truly guards the faithful.",
    author: "Prof. Adriana Steele",
    role: "Department Chair, Engineering",
    institution: "Imperium State University",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-primary mb-4 block">
            ++ Voices of the Faithful ++
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Testimonium
          </h2>
          <p className="font-mono text-muted-foreground max-w-2xl mx-auto text-pretty">
            Hear from those who have witnessed the Machine Spirit in action
            against the forces of academic heresy.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-6 border border-border bg-card/50 hover:border-primary/30 transition-colors"
            >
              {/* Quote icon */}
              <Quote className="h-8 w-8 text-primary/30 mb-4" />

              {/* Quote text */}
              <blockquote className="font-mono text-sm text-foreground leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author info */}
              <div className="border-t border-border pt-4">
                <div className="font-sans font-semibold text-foreground">
                  {testimonial.author}
                </div>
                <div className="font-mono text-xs text-muted-foreground">
                  {testimonial.role}
                </div>
                <div className="font-mono text-xs text-primary">
                  {testimonial.institution}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
