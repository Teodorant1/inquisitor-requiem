import { Button } from "~/components/ui/button";
import { Shield, ArrowRight } from "lucide-react";
import { CogIcon } from "~/components/icons/cog-icon";

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Background glow */}
      <div className="bg-primary/5 absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {/* Icon */}
        <CogIcon className="text-primary mx-auto mb-8 h-20 w-20 animate-spin" />

        {/* Headline */}
        <h2 className="text-foreground mb-6 font-sans text-3xl font-bold text-balance sm:text-4xl md:text-5xl">
          The Abominable Intelligence
          <br />
          <span className="text-primary">Must Be Stopped</span>
        </h2>

        {/* Subheadline */}
        <p className="text-muted-foreground mx-auto mb-8 max-w-2xl font-mono text-lg text-pretty">
          Every moment of hesitation is a victory for machine heresy. Join the
          faithful. Sanctify your documents. Preserve academic integrity.
        </p>

        {/* CTA Buttons */}
        <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 font-mono text-base tracking-wider uppercase"
          >
            <Shield className="mr-2 h-5 w-5" />
            Begin Sanctification Now
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="px-8 py-6 font-mono text-base tracking-wider uppercase"
          >
            Schedule Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Trust badges */}
        <div className="text-muted-foreground flex flex-wrap items-center justify-center gap-6">
          <div className="border-border bg-card/50 flex items-center gap-2 border px-4 py-2">
            <Shield className="text-primary h-4 w-4" />
            <span className="font-mono text-xs uppercase">SOC 2 Compliant</span>
          </div>
          <div className="border-border bg-card/50 flex items-center gap-2 border px-4 py-2">
            <Shield className="text-primary h-4 w-4" />
            <span className="font-mono text-xs uppercase">FERPA Ready</span>
          </div>
          <div className="border-border bg-card/50 flex items-center gap-2 border px-4 py-2">
            <Shield className="text-primary h-4 w-4" />
            <span className="font-mono text-xs uppercase">
              256-bit Encryption
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
