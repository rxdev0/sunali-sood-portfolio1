import { useEffect, useRef, useState } from "react";
import GetInTouchToggle from "./GetInTouchToggle";

const About = () => {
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
    <section ref={sectionRef} id="about" className="py-32 relative overflow-hidden">
      {/* Background accent with parallax */}
      <div 
        className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-96 bg-gradient-to-l from-primary/5 to-transparent blur-3xl"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      />
      
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Content with parallax */}
          <div 
            className="space-y-8"
            style={{ transform: `translateY(${Math.min(0, scrollY * 0.05)}px)` }}
          >
            <div className="space-y-4">
              <p className="text-primary font-medium text-sm tracking-wider uppercase">
                Get to know me
              </p>
              <h2 className="text-4xl md:text-5xl font-heading font-bold">
                About me
              </h2>
            </div>

            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                As a Senior UI/UX Designer at <span className="text-foreground font-medium">Vitec</span>, 
                I lead the design of complex product ecosystems that serve thousands of users daily. 
                My approach combines deep user research with strategic business thinking to create 
                solutions that truly resonate.
              </p>
              <p>
                I believe in building <span className="text-foreground">experiences</span>, not just screens. 
                Every pixel serves a purpose, every interaction tells a story. I work at the intersection 
                of strategy, design, and development—collaborating closely with engineers, product managers, 
                and stakeholders to bring visions to life.
              </p>
              <p>
                My portfolio spans SaaS dashboards, consumer mobile apps, e-commerce platforms, and 
                enterprise tools. Whether it's a complex data visualization or a simple onboarding flow, 
                I approach each challenge with the same dedication to craft and user empathy.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-4">
              {[
                { number: "3+", label: "Years Experience" },
                { number: "7+", label: "Projects Delivered" },
                { number: "100K+", label: "Users Impacted" },
              ].map((stat, index) => (
                <div key={index} className="space-y-1">
                  <div className="text-3xl md:text-4xl font-heading font-bold text-gradient">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Get in Touch Toggle */}
            <div className="pt-4">
              <GetInTouchToggle />
            </div>
          </div>

          {/* Right - Visual with parallax */}
          <div 
            className="relative"
            style={{ transform: `translateY(${Math.min(0, scrollY * -0.08)}px)` }}
          >
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0 lg:ml-auto">
              {/* Background shape */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-secondary to-muted transform rotate-3 scale-95" />
              
              {/* Main card */}
              <div className="relative h-full rounded-3xl bg-card border border-border/50 p-8 flex flex-col justify-between overflow-hidden">
                {/* Quote */}
                <div className="space-y-4">
                  <div className="text-6xl text-primary/30 font-heading">"</div>
                  <p className="text-xl font-heading font-medium leading-relaxed">
                    Design is not just what it looks like and feels like. Design is how it works.
                  </p>
                  <p className="text-muted-foreground text-sm">— Steve Jobs</p>
                </div>

                {/* Decorative elements */}
                <div className="flex items-end justify-between pt-8">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    <div className="w-3 h-3 rounded-full bg-primary/50" />
                    <div className="w-3 h-3 rounded-full bg-primary/20" />
                  </div>
                  <div className="text-sm text-muted-foreground">Philosophy</div>
                </div>

                {/* Corner accent */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full bg-primary/10 blur-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
