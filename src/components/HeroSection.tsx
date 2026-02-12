import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/75" />

      <div className="container relative z-10 pt-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="section-label inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10">
            EXPERIENCES, THOUGHTFULLY REIMAGINED
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight mb-6 text-foreground">
            Transforming Digital{" "}
            <span className="gradient-text">Experiences</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl">
            At Infynix Solutions, we put people first guiding your digital
            journey with innovative engineering, intelligent products, and
            experience driven design.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={() => scrollTo("services")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              Explore Our Services
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("contact")}
              className="border-foreground/30 text-foreground hover:bg-foreground/10"
            >
              Schedule a Consultation
            </Button>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo("about")}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary"
      >
        <ChevronDown size={32} />
      </motion.button>
    </section>
  );
};

export default HeroSection;
