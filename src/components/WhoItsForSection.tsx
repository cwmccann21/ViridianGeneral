import { motion } from "framer-motion";
import { Phone as PhoneIcon, Users, TrendingUp, Building2 } from "lucide-react";

const qualifiers = [
  { icon: Building2, text: "Service businesses with inbound call or booking volume" },
  { icon: Users, text: "2–50 employees" },
  { icon: PhoneIcon, text: "Phone-based or appointment-driven operations" },
  { icon: TrendingUp, text: "Businesses doing $500k–$10M annually" },
];

const WhoItsForSection = () => {
  return (
    <section className="py-24 sm:py-32">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Built For</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
            Who It's For
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {qualifiers.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-4 p-5 rounded-lg border border-border bg-card"
            >
              <q.icon className="w-5 h-5 text-primary flex-shrink-0" />
              <span className="text-foreground text-sm font-medium">{q.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoItsForSection;
