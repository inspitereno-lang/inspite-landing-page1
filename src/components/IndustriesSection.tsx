import { motion } from "framer-motion";

const industries = [
  { name: "Healthcare", tag: "HealthTech", desc: "Digital health solutions for better patient care, telemedicine, and operational efficiency.", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop" },
  { name: "Finance", tag: "FinTech", desc: "Secure fintech solutions, banking platforms, and fraud detection systems.", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop" },
  { name: "Retail", tag: "E-Commerce", desc: "Omnichannel retail experiences, inventory management, and e-commerce platforms.", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop" },
  { name: "Education", tag: "EdTech", desc: "Modern e-learning platforms, student management systems, and virtual classrooms.", img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop" },
  { name: "Manufacturing", tag: "Industry 4.0", desc: "Smart factory solutions, IoT integration, and industrial automation systems.", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop" },
  { name: "Transportation", tag: "Logistics", desc: "Fleet management, supply chain optimization, and logistics tracking.", img: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop" },
];

const IndustriesSection = () => {
  return (
    <section id="industries" className="py-24 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-16">
          <span className="section-label">WHO WE SERVE</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Empowering Every <span className="gradient-text">Sector</span>
          </h2>
          <p className="text-muted-foreground mt-3">Tailored digital solutions across multiple industries</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <motion.img
                src={ind.img}
                alt={ind.name}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6 }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-xs font-semibold text-primary tracking-wider">{ind.tag}</span>
                <h3 className="font-display text-xl font-bold text-foreground mt-1">{ind.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{ind.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
