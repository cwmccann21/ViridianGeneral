import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const DemoSection = () => {
  return (
    <section id="demo" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent pointer-events-none" />
      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary mb-3">Live Demo</p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mb-4">
            Call The System Yourself.
          </h2>
          <p className="text-muted-foreground mb-10 text-sm">
            Experience the Viridian AI Receptionist live.
          </p>

          <div className="inline-flex items-center gap-4 px-8 py-5 rounded-xl border border-border bg-card shadow-viridian">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <div className="text-left">
              <p className="text-xs text-muted-foreground mb-1">Demo Line</p>
              <p className="text-xl font-display font-semibold text-foreground tracking-wide">(656) 261-4059</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DemoSection;
