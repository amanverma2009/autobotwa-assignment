import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/5 mb-6">
          <span className="text-xs font-medium text-accent">
            ✨ Welcome to Innovation
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance">
          Build faster,
          <span className="text-accent"> ship smarter</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Velocity is your complete platform for shipping products at scale.
          Streamline your workflow, collaborate seamlessly, and launch with
          confidence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button size="lg" className="group gap-2">
            Get Started Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="outline" className="gap-2 bg-transparent">
            <Play className="w-4 h-4" />
            Watch Demo
          </Button>
        </div>

        {/* Social Proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8 border-t border-border/10">
          <div className="text-center">
            <div className="text-2xl font-bold">10K+</div>
            <div className="text-sm text-muted-foreground">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">99.9%</div>
            <div className="text-sm text-muted-foreground">Uptime SLA</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">$5M+</div>
            <div className="text-sm text-muted-foreground">Value Shipped</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
