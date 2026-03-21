import { motion } from "framer-motion";
import { PhoneMissed, Clock, MessageSquareOff, Star, UserX, ClipboardList } from "lucide-react";

const problems = [
  { icon: PhoneMissed, text: "Missed calls with no follow-up system" },
  { icon: Clock, text: "Slow or inconsistent response to new inquiries" },
  { icon: UserX, text: "Clients not returning — no retention process" },
  { icon: Star, text: "No structured system for generating reviews" },
  { icon: MessageSquareOff, text: "Dead client databases generating zero revenue" },
  { icon: ClipboardList, text: "Manual administrative work consuming staff time" },
];

const ProblemSection = () => {
  return (
    <section id="problem" className="py-24 sm:py-32 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mb-4">
            Most Service Businesses <span className="text-gradient-viridian">Leak Revenue</span> Every Day.
          </h2>
        </motion.div>

        <div className="grid gap-4 mb-12">
          {problems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center gap-4 p-4 rounded-lg border border-border bg-secondary/30 hover:border-viridian-dim transition-colors"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-md bg-secondary flex items-center justify-center">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-foreground text-sm sm:text-base">{item.text}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="p-6 rounded-lg border border-viridian-dim bg-secondary/20 text-center"
        >
          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            These aren't marketing problems. They're{" "}
            <span className="text-foreground font-semibold">infrastructure gaps</span> — and every one of them has a{" "}
            <span className="text-gradient-viridian font-bold">direct cost</span> to your bottom line.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;
