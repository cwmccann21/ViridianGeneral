import { motion } from "framer-motion";

const ROISection = () => {
  return (
    <section id="roi" className="py-24 sm:py-32">
      <div className="container mx-auto px-6 max-w-4xl space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mb-4">
            This Isn't Marketing. It's <span className="text-gradient-viridian">Infrastructure.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-xl border border-border bg-card p-8 sm:p-12 text-center relative overflow-hidden"
        >
          {/* Subtle glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full opacity-[0.06]"
            style={{ background: 'radial-gradient(circle, hsl(158 64% 42%), transparent 70%)' }}
          />

          <div className="relative z-10 space-y-6">
            <div className="space-y-3">
              <p className="text-muted-foreground text-sm">If your average booking value is</p>
              <p className="text-5xl sm:text-6xl font-display font-bold text-gradient-viridian">$175</p>
            </div>

            <div className="glow-line mx-auto max-w-[200px]" />

            <div className="space-y-3">
              <p className="text-muted-foreground text-sm">And we recover just 10 missed bookings per month</p>
              <p className="text-muted-foreground text-sm">That's</p>
              <p className="text-5xl sm:text-6xl font-display font-bold text-gradient-gold">$1,750</p>
              <p className="text-muted-foreground text-sm">in additional monthly revenue — from demand that already existed.</p>
            </div>
          </div>
        </motion.div>

        {/* We Don't Run Ads section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="rounded-xl border border-viridian-dim bg-secondary/20 p-8 sm:p-12"
        >
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-tight">
              We Don't Run Ads.
              <br />
              <span className="text-gradient-viridian">We Install Systems.</span>
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Viridian Systems builds automation infrastructure that captures, retains, and maximizes revenue from existing demand. Every system we deploy works on the clients and leads you already have — before you spend another dollar acquiring new ones.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ROISection;
