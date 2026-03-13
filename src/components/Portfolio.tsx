import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";

// Portfolio project images
import projectLuxestate from "@/assets/project-luxestate.png";
import projectFitness from "@/assets/project-fitness.png";
import projectBuble from "@/assets/project-buble.png";
import projectDolmetsche from "@/assets/project-dolmetsche.png";

const projects = [
  {
    title: "LuxEstate",
    year: "2024",
    category: "Luxury Real Estate • Premium Design",
    description: "A premium real estate platform designed for selling high-end homes and properties with an extremely luxurious visual experience.",
    link: "https://www.behance.net/gallery/234574511/Luxury-Real-Estate-Landing-Page",
    image: projectLuxestate,
  },
  {
    title: "Fitness App",
    year: "2024",
    category: "Health & Fitness • Mobile",
    description: "A dynamic fitness application that tracks user progress with an energetic neon green color scheme and intuitive interface.",
    link: "https://www.behance.net/gallery/236706581/Fitness-App",
    image: projectFitness,
  },
  {
    title: "Buble App",
    year: "2023",
    category: "Social Media • Mobile App",
    description: "A vibrant social platform designed for authentic connections, featuring short-form video content and interactive community experiences.",
    link: "http://behance.net/gallery/181251733/Buble-App",
    image: projectBuble,
  },
  {
    title: "Dolmetsche",
    year: "2023",
    category: "Translation Services • Platform",
    description: "A multilingual translation platform connecting users with professional translators for seamless language services.",
    link: "https://www.behance.net/gallery/206055335/Dolmetsche",
    image: projectDolmetsche,
  },
];

const Portfolio = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={sectionRef} id="portfolio" className="py-32 relative overflow-hidden">
      {/* Background with parallax */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background"
        style={{ y }}
      />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header with parallax */}
        <motion.div 
          className="max-w-2xl mb-16 space-y-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-primary font-medium text-sm tracking-wider uppercase">
            Selected work
          </p>
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            Featured portfolio
          </h2>
          <p className="text-muted-foreground text-lg">
            A curated selection of product design work showcasing end-to-end case studies, 
            UI systems, and measurable outcomes that drove real business value.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.link}
              className="group relative block bg-card border border-border/50 rounded-2xl overflow-hidden"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              {/* Project Image - Use Visual Edit to change this */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <motion.img 
                  src={project.image}
                  alt={`${project.title} project thumbnail`}
                  className="absolute inset-0 w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7 }}
                />
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="text-xl font-heading font-bold group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {project.category} • {project.year}
                    </p>
                  </div>
                  <motion.div 
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all"
                    whileHover={{ scale: 1.1, rotate: 45 }}
                  >
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </motion.div>
                </div>
                
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Bottom accent */}
                <div className="pt-4">
                  <Button
                    variant="ghost"
                    className="p-0 h-auto text-sm font-medium text-primary hover:text-primary-foreground hover:bg-primary px-3 py-1.5 rounded-full transition-all duration-300"
                  >
                    View Experience
                  </Button>
                </div>
              </div>

              {/* Corner glow on hover */}
              <motion.div 
                className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                whileHover={{ scale: 1.2 }}
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
