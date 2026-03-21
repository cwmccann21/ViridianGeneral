import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 backdrop-blur-xl bg-background/80"
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <a href="#" className="flex items-center">
          <span className="font-logo font-bold text-xl tracking-tight text-foreground">
            Viridian
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <button onClick={() => scrollTo("problem")} className="hover:text-foreground transition-colors">Problem</button>
          <button onClick={() => scrollTo("solution")} className="hover:text-foreground transition-colors">Solution</button>
          <button onClick={() => scrollTo("roi")} className="hover:text-foreground transition-colors">ROI</button>
          <button onClick={() => scrollTo("how-it-works")} className="hover:text-foreground transition-colors">Process</button>
          <button onClick={() => scrollTo("demo")} className="hover:text-foreground transition-colors">Demo</button>
        </div>

        <a
          href="#"
          data-cal-link="cameron-mccann-9prmcz/synapse-discovery-call"
          data-cal-namespace="synapse-discovery-call"
          data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true","theme":"dark"}'
          className="hidden md:inline-flex items-center px-5 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-viridian-glow transition-colors"
        >
          Schedule Call
        </a>

        <button onClick={() => setOpen(!open)} className="md:hidden text-foreground">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden border-t border-border bg-background px-6 pb-4"
        >
          <div className="flex flex-col gap-3 pt-3 text-sm text-muted-foreground">
            <button onClick={() => scrollTo("problem")} className="hover:text-foreground text-left">Problem</button>
            <button onClick={() => scrollTo("solution")} className="hover:text-foreground text-left">Solution</button>
            <button onClick={() => scrollTo("roi")} className="hover:text-foreground text-left">ROI</button>
            <button onClick={() => scrollTo("how-it-works")} className="hover:text-foreground text-left">Process</button>
            <button onClick={() => scrollTo("demo")} className="hover:text-foreground text-left">Demo</button>
            <a href="#"
            data-cal-link="cameron-mccann-9prmcz/synapse-discovery-call"
            data-cal-namespace="synapse-discovery-call"
            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true","theme":"dark"}'
            onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center px-5 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium">Schedule Call</a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
