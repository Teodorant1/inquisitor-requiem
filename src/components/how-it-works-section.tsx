import { Upload, Cpu, Download, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "I",
    icon: Upload,
    title: "Offer the Document",
    description:
      "Upload your examination PDF to the sacred forge. PDF file type accepted.",
    code: `$ inquisitor upload exam.pdf\n> Analyzing document structure...\n> Identifying injection vectors...`,
  },
  {
    number: "II",
    icon: Cpu,
    title: "The Rite of Sanctification",
    description:
      "Our machine spirits weave prompt injections throughout the document at semantic weak points.",
    code: `> Embedding sacred wards...\n> Injection layer: ALPHA-7\n> Applying obfuscation matrix...`,
  },
  {
    number: "III",
    icon: Download,
    title: "Receive the Blessed Copy",
    description:
      "Download your sanctified document, indistinguishable to human eyes but lethal to AI.",
    code: `> Sanctification complete\n> Output: exam_protected.pdf\n> Threat neutralization: 99.7%`,
  },
  {
    number: "IV",
    icon: CheckCircle,
    title: "Deploy with Confidence",
    description:
      "Distribute to students knowing that any AI attempting to parse it will be confounded.",
    code: `> Protection status: ACTIVE\n> Monitoring enabled\n> The Machine Spirit guards...`,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-card/30 border-border relative border-y py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="text-primary mb-4 block font-mono text-xs tracking-widest uppercase">
            ++ The Sacred Process ++
          </span>
          <h2 className="text-foreground mb-4 font-sans text-3xl font-bold text-balance sm:text-4xl md:text-5xl">
            The Rite of Protection
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl font-mono text-pretty">
            Four steps stand between your documents and the abominable
            intelligence. Each one a ward against machine heresy.
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-2">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step card */}
              <div className="border-border bg-background hover:border-primary/30 border p-6 transition-colors">
                {/* Step number */}
                <div className="mb-4 flex items-start gap-4">
                  <div className="border-primary bg-primary/10 text-primary flex h-12 w-12 flex-shrink-0 items-center justify-center border font-sans text-xl font-bold">
                    {step.number}
                  </div>
                  <div>
                    <h3 className="text-foreground mb-1 font-sans text-xl font-semibold">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground font-mono text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Terminal preview */}
                <div className="bg-background border-border border p-4 font-mono text-xs">
                  <div className="border-border mb-2 flex items-center gap-2 border-b pb-2">
                    <div className="bg-primary/50 h-2 w-2 rounded-full" />
                    <div className="bg-accent/50 h-2 w-2 rounded-full" />
                    <div className="bg-muted-foreground/50 h-2 w-2 rounded-full" />
                    <span className="text-muted-foreground ml-2">terminal</span>
                  </div>
                  <pre className="whitespace-pre-wrap text-green-500/80">
                    {step.code}
                  </pre>
                </div>
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && index % 2 === 0 && (
                <div className="bg-border absolute top-1/2 -right-4 hidden h-px w-8 md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
