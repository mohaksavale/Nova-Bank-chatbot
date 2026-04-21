import { Clock, ShieldCheck, TrendingDown, Globe2 } from "lucide-react";

const benefits = [
  { icon: Clock, label: "Faster query resolution", value: "10×" },
  { icon: TrendingDown, label: "Reduction in call-center load", value: "65%" },
  { icon: ShieldCheck, label: "Bank-grade encryption", value: "256-bit" },
  { icon: Globe2, label: "Languages supported", value: "40+" },
];

const Benefits = () => {
  return (
    <section id="benefits" className="py-24 md:py-32 relative">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="reveal space-y-6">
            <p className="text-sm font-medium text-cyan uppercase tracking-widest">Why customers love it</p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-balance">
              No queues.
              <br />
              <span className="text-gradient">No hold music.</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Skip the IVR maze and the branch visit. Whether you're checking
              a transaction at 2 AM or applying for a loan on your commute,
              your AI banker is ready — secure, accurate, and personal.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {["Save time", "Stay secure", "Self-serve", "Always available"].map((tag) => (
                <span key={tag} className="glass px-4 py-2 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {benefits.map((b, i) => (
              <div
                key={b.label}
                className="reveal glass rounded-2xl p-6 hover:bg-secondary/50 transition-smooth group"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="inline-flex p-2.5 rounded-xl bg-gradient-primary/20 border border-violet/30 mb-4 group-hover:shadow-glow transition-smooth">
                  <b.icon className="h-5 w-5 text-cyan" />
                </div>
                <p className="font-display text-3xl md:text-4xl font-bold text-gradient mb-1">{b.value}</p>
                <p className="text-sm text-muted-foreground">{b.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
