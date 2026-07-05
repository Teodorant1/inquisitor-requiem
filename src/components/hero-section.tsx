"use client";

import { Button } from "~/components/ui/button";
import { Shield, Zap } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      {/* Binary rain background effect */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="text-primary animate-pulse font-mono text-xs leading-tight whitespace-pre">
          {Array(50)
            .fill(
              "01001001 01001110 01010001 01010101 01001001 01010011 01001001 01010100 01001111 01010010 ",
            )
            .join("\n")}
        </div>
      </div>

      {/* Radial glow */}
      <div className="bg-primary/5 absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        {/* Sacred symbol */}
        {/* <div className="relative mx-auto mb-8">
          <CogIcon
            className="text-primary mx-auto h-24 w-24 animate-spin sm:h-32 sm:w-32"
            // style={{ animationDuration: "12220s" }}
          />
        </div> */}

        {/* Badge */}
        <div className="border-primary/30 bg-primary/10 mb-8 inline-flex items-center gap-2 rounded-sm border px-4 py-2">
          <span className="text-primary font-mono text-xs tracking-widest uppercase">
            ++ Sanctified Defense Protocol ++
          </span>
        </div>

        {/* Main headline */}
        <h1 className="text-foreground mb-2 font-sans text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
          The INQUISITOR
          <Image
            className="mx-auto my-2"
            src="/605625815-686ee7c3-3ffa-4d1a-8370-41aa23556ee5.png"
            alt="alt"
            width={400}
            height={300}
          />
          <span className="text-primary">Guards the RIGHTEOUS</span>
        </h1>

        {/* Subheadline */}
        <p className="text-muted-foreground mx-auto mb-8 max-w-2xl font-mono text-lg leading-relaxed text-pretty sm:text-xl">
          Deploy sacred prompt injection rites to your examination documents.
          Defeat the abominable intelligence. Preserve academic sanctity.
        </p>

        {/* CTA Buttons */}
        <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 font-mono text-base tracking-wider uppercase"
          >
            <Shield className="mr-2 h-5 w-5" />
            Begin Sanctification
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border hover:bg-accent hover:text-accent-foreground px-8 py-6 font-mono text-base tracking-wider uppercase"
          >
            <Zap className="mr-2 h-5 w-5" />
            View Doctrine
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="text-muted-foreground flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            <span className="font-mono text-sm">Systems Operational</span>
          </div>
          <div className="font-mono text-sm">
            ++ 10,000+ Documents Sanctified ++
          </div>
          <div className="font-mono text-sm">++ 99.7% Detection Evasion ++</div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="from-background absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-t to-transparent" />
    </section>
  );
}
