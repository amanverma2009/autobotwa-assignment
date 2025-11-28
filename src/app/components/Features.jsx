import { Zap, Shield, Users, Gauge, Layers, Infinity } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Sub-millisecond response times with our optimized infrastructure.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-grade encryption and compliance with SOC 2, GDPR, and HIPAA.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Real-time collaboration features designed for distributed teams.",
  },
  {
    icon: Gauge,
    title: "Advanced Analytics",
    description:
      "Deep insights into your metrics with customizable dashboards.",
  },
  {
    icon: Layers,
    title: "API-First Design",
    description: "Flexible REST and GraphQL APIs for seamless integrations.",
  },
  {
    icon: Infinity,
    title: "Infinite Scalability",
    description: "Auto-scaling infrastructure that grows with your business.",
  },
];

function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Powerful features for ambitious teams
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build, ship, and scale your products with
            ease.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-6 rounded-xl border border-border/50 bg-card/50 hover:border-accent/50 hover:bg-accent/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export default Features;