import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for small projects",
    features: [
      "Up to 10K requests/month",
      "2GB storage",
      "Basic analytics",
      "Community support",
      "Standard uptime SLA",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$99",
    period: "/month",
    description: "For growing teams",
    features: [
      "Unlimited requests",
      "100GB storage",
      "Advanced analytics",
      "Priority support",
      "99.9% uptime SLA",
      "Team collaboration",
      "API access",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    description: "For large scale operations",
    features: [
      "Unlimited everything",
      "Unlimited storage",
      "Custom analytics",
      "24/7 dedicated support",
      "99.99% uptime SLA",
      "Advanced security",
      "Custom integrations",
    ],
    highlighted: false,
  },
]

function Pricing() {
  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Simple, transparent pricing</h2>
          <p className="text-lg text-muted-foreground">Choose the plan that fits your needs. Always room to scale.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-xl border transition-all duration-300 ${
                plan.highlighted
                  ? "border-accent bg-accent/5 ring-1 ring-accent scale-105 md:scale-100 lg:scale-105"
                  : "border-border/50 bg-card/50 hover:border-border"
              } p-8`}
            >
              {plan.highlighted && (
                <div className="inline-block mb-4 px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>

              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground ml-2">{plan.period}</span>
              </div>

              <Button className="w-full mb-8" variant={plan.highlighted ? "default" : "outline"}>
                Get Started
              </Button>

              <div className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex gap-3 items-start">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing