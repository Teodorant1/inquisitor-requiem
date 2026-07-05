import { Check } from "lucide-react";
import { Button } from "~/components/ui/button";

const tiers = [
  {
    name: "Initiate",
    price: "49",
    period: "/month",
    description: "For individual educators beginning the sacred work",
    features: [
      "50 documents per month",
      "Standard injection protocols",
      "Email support",
      "Basic analytics dashboard",
      "Single user access",
    ],
    cta: "Begin Training",
    highlighted: false,
  },
  {
    name: "Tech-Priest",
    price: "149",
    period: "/month",
    description: "For departments defending against machine heresy",
    features: [
      "500 documents per month",
      "Advanced injection rites",
      "Priority support channel",
      "Full analytics suite",
      "Up to 10 users",
      "API access",
      "Custom injection templates",
    ],
    cta: "Accept the Rites",
    highlighted: true,
  },
  {
    name: "Magos",
    price: "Custom",
    period: "",
    description: "For institutions requiring full forge capabilities",
    features: [
      "Unlimited documents",
      "All injection protocols",
      "Dedicated support servitor",
      "Enterprise analytics",
      "Unlimited users",
      "Full API access",
      "Custom development",
      "On-premise deployment",
    ],
    cta: "Contact the Forge",
    highlighted: false,
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="bg-card/30 border-border relative border-y py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="text-primary mb-4 block font-mono text-xs tracking-widest uppercase">
            ++ Sacred Tithe ++
          </span>
          <h2 className="text-foreground mb-4 font-sans text-3xl font-bold text-balance sm:text-4xl md:text-5xl">
            Choose Your Blessing
          </h2>
          <p className="text-muted-foreground mx-auto max-w-2xl font-mono text-pretty">
            Select the tier of protection befitting your institution. All tithes
            support the ongoing war against abominable intelligence.
          </p>
        </div>

        {/* Pricing grid */}
        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`bg-background relative flex flex-col border p-6 ${
                tier.highlighted
                  ? "border-primary shadow-primary/10 shadow-lg"
                  : "border-border"
              }`}
            >
              {/* Highlighted badge */}
              {tier.highlighted && (
                <div className="bg-primary text-primary-foreground absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 font-mono text-xs tracking-wider uppercase">
                  Most Sacred
                </div>
              )}

              {/* Tier name */}
              <h3 className="text-foreground mb-2 font-sans text-2xl font-bold">
                {tier.name}
              </h3>

              {/* Price */}
              <div className="mb-4">
                <span className="text-foreground font-sans text-4xl font-bold">
                  {tier.price === "Custom" ? "" : "$"}
                  {tier.price}
                </span>
                <span className="text-muted-foreground font-mono">
                  {tier.period}
                </span>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-6 font-mono text-sm">
                {tier.description}
              </p>

              {/* Features */}
              <ul className="mb-8 flex-grow space-y-3">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="text-primary mt-0.5 h-5 w-5 flex-shrink-0" />
                    <span className="text-foreground font-mono text-sm">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                className={`w-full font-mono tracking-wider uppercase ${
                  tier.highlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
