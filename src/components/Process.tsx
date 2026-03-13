import { useEffect, useRef, useState } from "react";
import { Search, Layers, Rocket } from "lucide-react";
const processCards = [
  {
    number: "01",
    title: "Laying the foundation",
    icon: Search,
    description:
      "Every great product starts with understanding. I conduct stakeholder interviews, user research, and competitive audits to uncover insights. Together, we define success metrics and align on a shared vision before a single pixel is designed.",
  },
  {
    number: "02",
    title: "Design meets development",
    icon: Layers,
    description:
      "I work within design systems to ensure consistency and scalability. Through rapid prototyping and close collaboration with engineers, I ensure every design is technically feasible, performant, and ready for real-world implementation.",
  },
  {
    number: "03",
    title: "Launch and growth",
    icon: Rocket,
    description:
      "Launch is just the beginning. I support releases with design QA, track user behavior through analytics, and iterate based on real feedback. Continuous optimization ensures the product evolves with user needs.",
  },
];

const Process = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setScrollY(rect.top);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} id="process" className="py-32 relative overflow-hidden">
      {/* Background elements with parallax */}
      <div 
        className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-primary/3 to-transparent"
        style={{ transform: `translateY(${scrollY * 0.08}px)` }}
      />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header with parallax */}
        <div 
          className="max-w-2xl mb-16 space-y-4"
          style={{ transform: `translateY(${Math.min(0, scrollY * 0.06)}px)` }}
        >
          <p className="text-primary font-medium text-sm tracking-wider uppercase">
            How I work
          </p>
          <h2 className="text-4xl md:text-5xl font-heading font-bold">
            What goes into my process
          </h2>
          <p className="text-muted-foreground text-lg">
            A systematic approach to crafting digital experiences that balance user needs, 
            business goals, and technical constraints.
          </p>
        </div>

        {/* Process Cards with staggered parallax */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {processCards.map((card, index) => (
            <div
              key={index}
              className="group relative bg-card border border-border/50 rounded-2xl p-8 card-hover overflow-hidden"
              style={{ 
                animationDelay: `${index * 0.2}s`,
                transform: `translateY(${Math.min(0, scrollY * 0.04 * (index + 1))}px)`,
              }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative space-y-6">
                {/* Number and Icon */}
                <div className="flex items-start justify-between">
                  <span className="text-5xl font-heading font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                    {card.number}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <card.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-heading font-bold group-hover:text-primary transition-colors">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">
                  {card.description}
                </p>

                {/* Bottom accent line */}
                <div className="h-px w-0 bg-primary group-hover:w-full transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Process;
