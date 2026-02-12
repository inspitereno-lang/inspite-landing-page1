import { motion } from "framer-motion";

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "15+", label: "Years Experience" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">WHO WE ARE</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Pioneering Digital <span className="gradient-text">Innovation</span>
            </h2>
            <p className="text-muted-foreground mb-4">
              Infynix Solutions is a next-generation digital transformation company dedicated to
              reimagining how businesses connect with their customers. With a focus on human-centered
              design and cutting-edge technology, we deliver solutions that drive real results.
            </p>
            <p className="text-muted-foreground">
              Our team of experienced engineers, designers, and strategists work collaboratively to
              understand your unique challenges and craft tailored solutions that empower your
              organization to thrive in the digital age.
            </p>

            <div className="grid grid-cols-3 gap-6 mt-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=1000&fit=crop"
              alt="Professional Team Collaboration"
              className="rounded-2xl w-full object-cover aspect-[4/5]"
              loading="lazy"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-background/60 to-transparent" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
