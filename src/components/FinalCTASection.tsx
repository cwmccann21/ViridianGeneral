import { motion } from "framer-motion";
import TechGrid from "./TechGrid";

const FinalCTASection = () => {
  return (
    <section id="cta" className="py-24 sm:py-32 relative overflow-hidden">
      <TechGrid />
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at 50% 50%, hsl(158 64% 42% / 0.06) 0%, transparent 60%)',
      }} />

      <div className="container mx-auto px-6 max-w-3xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight mb-4">
            Stop Losing Revenue to{" "}
            <span className="text-gradient-viridian">Missed Calls.</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10">
            Install Modern Revenue Infrastructure.
          </p>
          <a
            href="#"
            data-cal-link="cameron-mccann-9prmcz/synapse-discovery-call"
            data-cal-namespace="synapse-discovery-call"
            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true","theme":"dark"}'
            className="inline-flex items-center px-10 py-4 rounded-md bg-primary text-primary-foreground font-medium hover:bg-viridian-glow transition-colors shadow-viridian text-sm"
          >
            Schedule Installation Call
          </a>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-6 mt-24">
        <div className="glow-line mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="font-display">Viridian Systems</span>
          </div>
          <p>© {new Date().getFullYear()} Viridian Systems. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
