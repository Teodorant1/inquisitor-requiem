import { Shield, Eye, Lock, FileText, Cpu, Sparkles } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Sacred Injection Rites",
    description: "Embed invisible prompt injections that confound and misdirect AI systems attempting to parse your documents.",
    status: "ACTIVE",
    statusColor: "text-green-500",
  },
  {
    icon: Eye,
    title: "Omniscient Detection",
    description: "Our machine spirits recognize and neutralize all known AI cheating vectors with continuously updated threat matrices.",
    status: "VIGILANT",
    statusColor: "text-yellow-500",
  },
  {
    icon: Lock,
    title: "Blessed Encryption",
    description: "Military-grade encryption seals protect your original documents while sanctified versions are generated.",
    status: "SEALED",
    statusColor: "text-primary",
  },
  {
    icon: FileText,
    title: "PDF Transmutation",
    description: "Upload any PDF and receive a sanctified copy with invisible protections woven into its very structure.",
    status: "READY",
    statusColor: "text-green-500",
  },
  {
    icon: Cpu,
    title: "Machine Spirit Core",
    description: "Our adaptive AI countermeasures evolve faster than the abominable intelligences they defeat.",
    status: "ONLINE",
    statusColor: "text-green-500",
  },
  {
    icon: Sparkles,
    title: "Human Invisible",
    description: "All protections are completely invisible to human readers. Only machine entities are affected.",
    status: "VERIFIED",
    statusColor: "text-primary",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-primary mb-4 block">
            ++ The Six Pillars of Protection ++
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Sacred Technologies
          </h2>
          <p className="font-mono text-muted-foreground max-w-2xl mx-auto text-pretty">
            Each protection layer is blessed by the Omnissiah and tested against the
            most virulent strains of abominable intelligence.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300"
            >
              {/* Status indicator */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${feature.statusColor} animate-pulse`} />
                <span className={`font-mono text-xs ${feature.statusColor}`}>
                  {feature.status}
                </span>
              </div>

              {/* Icon */}
              <div className="mb-4 inline-flex items-center justify-center w-12 h-12 border border-border bg-background group-hover:border-primary/50 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-sans text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="font-mono text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Corner accent */}
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-primary/20 group-hover:border-primary/50 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
