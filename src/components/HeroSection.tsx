import { motion } from "framer-motion";
import TechGrid from "./TechGrid";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <TechGrid />
      {/* Gradient orb */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.07]"
        style={{ background: 'radial-gradient(circle, hsl(158 64% 42%), transparent 70%)' }}
      />

      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.05] mb-6">
            We Install{" "}
            <span className="text-gradient-viridian">Revenue Infrastructure</span>
            {" "}for Service Businesses.
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed ">
            Viridian Systems builds automation infrastructure that captures missed demand, retains existing clients, and maximizes revenue — without increasing ad spend.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              data-cal-link="cameron-mccann-9prmcz/synapse-discovery-call"
              data-cal-namespace="synapse-discovery-call"
              data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true","theme":"dark"}'
              className="inline-flex items-center gap-2 px-8 py-4 rounded-md bg-primary text-primary-foreground font-medium text-sm hover:bg-viridian-glow transition-colors shadow-viridian"
            >
              Book a Demo <span className="text-base">→</span>
            </a>
            <a
              href="#solution"
              className="px-8 py-4 rounded-md border border-border text-foreground font-medium text-sm hover:bg-secondary transition-colors"
            >
              View Systems
            </a>
          </div>

          <div className="mt-8 flex justify-center">
            <a
              href="tel:6562614059"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-gold/30 bg-gold/5 text-xs text-gold hover:bg-gold/10 transition-colors"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse flex-shrink-0" />
              Call Our AI Receptionist — (656) 261-4059
            </a>
          </div>

          <div className="mt-12 flex flex-col items-center gap-2 text-muted-foreground/50">
            <span className="text-xs uppercase tracking-[0.2em]">Explore</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="animate-bounce">
              <path d="M8 3v10M3 8l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </motion.div>

        {/* Animated line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="glow-line mt-8 mx-auto max-w-md"
        />
      </div>
    </section>
  );
};

export default HeroSection;
