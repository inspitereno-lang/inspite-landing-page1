import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = ["Home", "About", "Services", "Industries", "Contact"];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border"
    >
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white rounded-full p-1 shadow-sm flex items-center justify-center w-12 h-12 cursor-pointer"
          >
            <img src="/logo.png" alt="Infynix Solutions Logo" className="w-full h-full object-contain" />
          </motion.div>
          <span className="font-display font-bold text-lg text-foreground">
            Infynix <span className="text-primary">Solutions</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.toUpperCase()}
            </button>
          ))}
        </nav>

        <Button
          onClick={() => scrollTo("contact")}
          className="hidden md:inline-flex bg-primary text-primary-foreground hover:bg-primary/90"
        >
          GET STARTED
        </Button>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-b border-border py-4">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link.toLowerCase())}
              className="block w-full text-left px-6 py-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              {link}
            </button>
          ))}
          <div className="px-6 pt-2">
            <Button
              onClick={() => scrollTo("contact")}
              className="w-full bg-primary text-primary-foreground"
            >
              GET STARTED
            </Button>
          </div>
        </div>
      )}
    </motion.header>
  );
};

export default Navbar;
