import { ArrowRight, ShieldCheck, Lock } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-violet/30 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan/20 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-muted-foreground animate-fade-up">
            <ShieldCheck className="h-3.5 w-3.5 text-cyan" />
            <span>Bank-grade AI assistant</span>
            <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
            <span className="text-foreground">256-bit encrypted</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight text-balance animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Your AI banker,
            <br />
            <span className="text-gradient-aurora animate-gradient">always on duty</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Check balances, transfer funds, raise disputes, and get instant
            answers to every banking query — securely, in plain language,
            anytime, from anywhere.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <a
              href="#cta"
              className="group inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-7 py-4 rounded-xl text-base font-medium hover:shadow-glow transition-smooth"
            >
              Start Banking Smarter
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 glass px-7 py-4 rounded-xl text-base font-medium hover:bg-secondary transition-smooth"
            >
              See Capabilities
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-muted-foreground animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <span className="inline-flex items-center gap-1.5"><Lock className="h-3 w-3 text-cyan" /> End-to-end encrypted</span>
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3 w-3 text-cyan" /> RBI compliant</span>
            <span>✓ Zero data sharing</span>
          </div>
        </div>

        {/* Mock banking assistant preview */}
        <div className="relative mt-16 max-w-5xl mx-auto animate-fade-up" style={{ animationDelay: '0.5s' }}>
          <div className="absolute -inset-4 bg-gradient-aurora opacity-20 blur-2xl rounded-3xl" />
          <div className="relative glass-strong rounded-2xl p-1 shadow-card">
            <div className="bg-card rounded-xl p-6 md:p-10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-destructive/80" />
                  <div className="h-3 w-3 rounded-full bg-pink/80" />
                  <div className="h-3 w-3 rounded-full bg-cyan/80" />
                </div>
                <span className="text-xs text-muted-foreground inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
                  Secure session
                </span>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-8 w-8 rounded-full bg-gradient-primary flex-shrink-0" />
                  <div className="glass rounded-2xl rounded-tl-sm px-4 py-3 max-w-md">
                    <p className="text-sm text-muted-foreground">What's my current account balance, and did my salary credit?</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 flex-row-reverse">
                  <div className="h-8 w-8 rounded-full bg-gradient-aurora flex-shrink-0 animate-pulse-glow" />
                  <div className="bg-gradient-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-3 max-w-md">
                    <p className="text-sm">Your balance is ₹84,250.20. Yes — salary of ₹62,000 credited at 9:42 AM today from ACME Pvt Ltd. Want me to transfer to savings? 🔒</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
