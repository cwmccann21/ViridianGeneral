import { motion } from "framer-motion";

const metrics = [
  { value: "<5s",    label: "Response Time",  sub: "Every lead, every time" },
  { value: "100%",   label: "Lead Capture",   sub: "No more missed opportunities" },
  { value: "20–40%", label: "More Bookings",  sub: "Consistent pipeline growth" },
  { value: "10+ hrs",label: "Saved Weekly",   sub: "Eliminate manual work" },
];

const ResultsSection = () => {
  return (
    <section id="results" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent pointer-events-none" />
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Outcomes</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mb-4">
            Measurable Results
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
            Performance metrics our systems consistently deliver.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {metrics.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 sm:p-8 rounded-xl border border-border bg-card hover:border-gold/40 transition-all duration-300"
            >
              <p className="text-3xl sm:text-4xl font-display font-bold text-gradient-gold mb-3">
                {m.value}
              </p>
              <p className="font-display font-semibold text-foreground text-sm mb-1">{m.label}</p>
              <p className="text-muted-foreground text-xs leading-relaxed">{m.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
