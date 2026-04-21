import { UserCheck, MessageSquare, Banknote } from "lucide-react";

const steps = [
  {
    icon: UserCheck,
    no: "01",
    title: "Authenticate",
    desc: "Verify securely with biometrics or OTP. Your session is encrypted end-to-end.",
  },
  {
    icon: MessageSquare,
    no: "02",
    title: "Ask Anything",
    desc: "Type or speak naturally — from balance checks to loan eligibility, in any language.",
  },
  {
    icon: Banknote,
    no: "03",
    title: "Transact Instantly",
    desc: "Confirm with a tap. Transfers, bill payments, and disputes — done in seconds.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none" />
      <div className="container mx-auto relative">
        <div className="max-w-2xl mx-auto text-center mb-20 reveal">
          <p className="text-sm font-medium text-cyan uppercase tracking-widest mb-4">How it works</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-balance">
            Bank in <span className="text-gradient-aurora">three simple steps</span>.
          </h2>
        </div>

        <div className="relative grid md:grid-cols-3 gap-8">
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-violet/40 to-transparent" />

          {steps.map((s, i) => (
            <div
              key={s.no}
              className="reveal relative text-center"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="relative inline-flex mb-6">
                <div className="absolute inset-0 bg-gradient-primary rounded-2xl blur-xl opacity-50" />
                <div className="relative glass-strong rounded-2xl p-5">
                  <s.icon className="h-7 w-7 text-cyan" />
                </div>
              </div>
              <p className="font-display text-sm text-violet-glow mb-2 tracking-widest">{s.no}</p>
              <h3 className="font-display text-2xl font-semibold mb-3">{s.title}</h3>
              <p className="text-muted-foreground max-w-xs mx-auto leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
