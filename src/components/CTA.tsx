import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section id="cta" className="py-24 md:py-32">
      <div className="container mx-auto">
        <div className="reveal relative overflow-hidden glass-strong rounded-3xl p-10 md:p-20 text-center">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet/20 rounded-full blur-[120px] animate-pulse-glow" />
          <div className="absolute -bottom-32 right-0 w-[400px] h-[400px] bg-cyan/15 rounded-full blur-[100px]" />

          <div className="relative space-y-8 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs">
              <span className="h-2 w-2 rounded-full bg-cyan animate-pulse" />
              <span className="text-muted-foreground">Free for all account holders</span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-balance">
              Banking, <span className="text-gradient-aurora">reimagined</span>
              <br />
              for the way you talk.
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Join thousands of customers managing their money through
              effortless conversation. Setup takes under a minute.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a
                href="#"
                className="group inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-8 py-4 rounded-xl text-base font-medium hover:shadow-glow transition-smooth"
              >
                Try the AI Banker
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 glass px-8 py-4 rounded-xl text-base font-medium hover:bg-secondary transition-smooth"
              >
                Talk to sales
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
