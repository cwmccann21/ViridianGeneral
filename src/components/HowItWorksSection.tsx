import { motion } from "framer-motion";
import { Search, Settings, Zap } from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Audit",
    description: "We map your current revenue gaps — missed calls, follow-up failures, retention blind spots — and identify where automation delivers the fastest return.",
  },
  {
    icon: Settings,
    number: "02",
    title: "Installation",
    description: "We deploy your custom revenue infrastructure — configured to your business, integrated with your existing workflow.",
  },
  {
    icon: Zap,
    number: "03",
    title: "Automation",
    description: "Your systems run continuously, capturing and retaining revenue without manual input from your team.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent pointer-events-none" />
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Process</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            How It Works
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto rounded-xl border border-border bg-card flex items-center justify-center mb-5">
                <step.icon className="w-7 h-7 text-primary" />
              </div>
              <p className="text-xs font-mono mb-2 text-gold">{step.number}</p>
              <h3 className="font-display font-semibold text-xl mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
