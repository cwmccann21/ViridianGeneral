import { motion } from "framer-motion";
import { Phone, RotateCcw, Star, MessageSquare, BarChart3, Globe } from "lucide-react";

const components = [
  {
    icon: Phone,
    title: "AI Receptionist",
    description: "Captures every inbound call and missed-call event. Responds instantly via voice and SMS — 24/7, without staff intervention.",
  },
  {
    icon: RotateCcw,
    title: "Rebooking & Retention Engine",
    description: "Automated follow-up sequences that bring clients back before they go elsewhere. Runs on schedule without manual effort.",
  },
  {
    icon: Star,
    title: "Review & Reputation System",
    description: "A structured pipeline that requests, routes, and consolidates reviews at the right moment in the client journey.",
  },
  {
    icon: MessageSquare,
    title: "Client Reactivation Campaigns",
    description: "Targets dormant contacts in your existing database with precision outreach — converting cold records into booked revenue.",
  },
  {
    icon: BarChart3,
    title: "Operations & Performance Dashboard",
    description: "A unified view of every system, metric, and automation. Track revenue recovered, response rates, and retention performance in one place.",
  },
  {
    icon: Globe,
    title: "Free Website Design & Google Business Optimization",
    description: "Every client gets a professionally designed website and a fully optimized Google Business Profile — built to convert and rank from day one.",
  },
];

const SolutionSection = () => {
  return (
    <section id="solution" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent pointer-events-none" />
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">The System</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            Viridian Revenue Infrastructure™
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {components.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-xl border border-border bg-card hover:border-viridian-dim hover:shadow-viridian transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2 text-foreground">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
