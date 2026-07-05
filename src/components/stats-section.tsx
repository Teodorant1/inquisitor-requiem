"use client"

import { useEffect, useState } from "react"

const stats = [
  { value: 10847, suffix: "+", label: "Documents Protected", subtext: "and counting" },
  { value: 99.7, suffix: "%", label: "AI Detection Rate", subtext: "verified efficacy" },
  { value: 147, suffix: "", label: "Institutions Served", subtext: "across sectors" },
  { value: 0, suffix: "", label: "Data Breaches", subtext: "sacred protocols" },
]

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(current * 10) / 10)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value])

  return (
    <span>
      {value % 1 === 0 ? Math.floor(displayValue).toLocaleString() : displayValue.toFixed(1)}
      {suffix}
    </span>
  )
}

export function StatsSection() {
  return (
    <section className="relative py-20 border-y border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            ++ Operational Metrics ++
          </span>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-sans text-4xl sm:text-5xl font-bold text-foreground mb-2">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-mono text-sm uppercase tracking-wider text-muted-foreground mb-1">
                {stat.label}
              </div>
              <div className="font-mono text-xs text-primary/70">
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
