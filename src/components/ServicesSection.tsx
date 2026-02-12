import { motion } from "framer-motion";
import { Code, Brain, Cloud, Database, Megaphone, Layers } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Application Services",
    desc: "Custom application development with intuitive user interfaces and seamless user experiences across all platforms.",
    items: ["Web & Mobile Apps", "UI/UX Design", "Progressive Web Apps"],
  },
  {
    icon: Brain,
    title: "AI & Automation",
    desc: "Leverage artificial intelligence and machine learning to automate processes and gain intelligent insights.",
    items: ["Machine Learning", "Process Automation", "Predictive Analytics"],
  },
  {
    icon: Cloud,
    title: "Cloud & Security",
    desc: "Secure, scalable cloud infrastructure solutions that protect your data and ensure business continuity.",
    items: ["Cloud Migration", "Security Solutions", "Infrastructure Management"],
  },
  {
    icon: Database,
    title: "Data Engineering",
    desc: "Transform raw data into actionable insights with our comprehensive data engineering solutions.",
    items: ["Data Warehousing", "ETL Pipelines", "Big Data Solutions"],
  },
  {
    icon: Megaphone,
    title: "Marketing & Engagement",
    desc: "Strategic marketing solutions that engage your audience and drive measurable business growth.",
    items: ["Digital Marketing", "Content Strategy", "Social Media Management"],
  },
  {
    icon: Layers,
    title: "Product & Platforms",
    desc: "End-to-end product development and platform engineering for scalable digital solutions.",
    items: ["SaaS Development", "Platform Engineering", "Product Strategy"],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24">
      <div className="container">
        <div className="text-center mb-16">
          <span className="section-label">WHAT WE DO</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
            Comprehensive digital solutions tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 border border-transparent hover:border-primary/40 transition-colors group cursor-default"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <s.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2 text-foreground">{s.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
              <ul className="space-y-1.5">
                {s.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
