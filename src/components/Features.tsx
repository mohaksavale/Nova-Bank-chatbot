import { Wallet, ShieldAlert, Send, Headphones } from "lucide-react";

const features = [
  {
    icon: Wallet,
    title: "Account Insights",
    desc: "Check balances, recent transactions, and spending patterns — instantly, in plain language.",
    accent: "from-violet to-pink",
  },
  {
    icon: Send,
    title: "Instant Transfers",
    desc: "Send money, pay bills, and schedule payments through a simple conversation.",
    accent: "from-cyan to-violet",
  },
  {
    icon: ShieldAlert,
    title: "Fraud Protection",
    desc: "Real-time alerts on suspicious activity with one-tap card freeze and dispute filing.",
    accent: "from-pink to-cyan",
  },
  {
    icon: Headphones,
    title: "24/7 Banking Support",
    desc: "Loan queries, KYC help, statement requests — answered any hour of any day.",
    accent: "from-violet to-cyan",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 md:py-32 relative">
      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-16 reveal">
          <p className="text-sm font-medium text-cyan uppercase tracking-widest mb-4">Capabilities</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-balance">
            Banking that <span className="text-gradient">talks back</span>.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Every routine banking task — handled through a conversation, not a queue.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="reveal group relative glass rounded-2xl p-6 hover:-translate-y-1 transition-smooth overflow-hidden"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${f.accent} opacity-0 group-hover:opacity-10 transition-smooth`} />
              <div className={`relative inline-flex p-3 rounded-xl bg-gradient-to-br ${f.accent} mb-5 shadow-glow`}>
                <f.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="relative font-display text-xl font-semibold mb-2">{f.title}</h3>
              <p className="relative text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
