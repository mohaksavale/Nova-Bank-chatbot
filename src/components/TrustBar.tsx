import { ShieldCheck, Lock, FileCheck2, Award } from "lucide-react";

const items = [
  { icon: ShieldCheck, label: "RBI Compliant" },
  { icon: Lock, label: "256-bit Encryption" },
  { icon: FileCheck2, label: "ISO 27001 Certified" },
  { icon: Award, label: "PCI-DSS Verified" },
];

const TrustBar = () => {
  return (
    <section className="py-12 border-y border-border/50 relative">
      <div className="container mx-auto">
        <div className="reveal">
          <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-6">
            Trusted, audited, and compliant
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {items.map((it) => (
              <div
                key={it.label}
                className="flex items-center gap-2.5 text-muted-foreground hover:text-foreground transition-smooth"
              >
                <it.icon className="h-5 w-5 text-cyan" />
                <span className="text-sm font-medium">{it.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
