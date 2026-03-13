import { useEffect, useRef, useState } from "react";
import processArtifacts from "@/assets/process-artifacts.jpg";

const chartData = [
  { label: "Strategy", percentage: 25, color: "from-primary/60 to-primary/30" },
  { label: "Design", percentage: 60, color: "from-primary/80 to-primary/50" },
  { label: "Launch", percentage: 100, color: "from-primary to-primary/70" },
];

const ProcessChart = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (chartRef.current) {
      observer.observe(chartRef.current);
    }

    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setScrollY(rect.top);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-16 relative">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Chart Section with parallax */}
        <div 
          ref={chartRef} 
          className="max-w-3xl mx-auto mb-20"
          style={{ transform: `translateY(${Math.min(0, scrollY * 0.08)}px)` }}
        >
          <div className="space-y-3 mb-8">
            <p className="text-primary font-medium text-sm tracking-wider uppercase">
              Focus Distribution
            </p>
            <h3 className="text-2xl font-heading font-bold">
              Where my energy goes
            </h3>
          </div>

          <div className="space-y-6">
            {chartData.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                  <span className="text-sm text-muted-foreground">{item.percentage}%</span>
                </div>
                <div className="h-3 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000 ease-out`}
                    style={{
                      width: isVisible ? `${item.percentage}%` : "0%",
                      transitionDelay: `${index * 200}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Artifacts Image with parallax */}
        <div 
          className="relative max-w-5xl mx-auto"
          style={{ transform: `translateY(${Math.min(0, scrollY * 0.12)}px)` }}
        >
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-border/50 relative group">
            {/* Process Artifacts Image */}
            <img 
              src={processArtifacts} 
              alt="Design process artifacts and UI mockups"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          {/* Floating labels with parallax */}
          <div 
            className="absolute -left-4 top-1/4 hidden lg:block"
            style={{ transform: `translateY(${scrollY * 0.02}px)` }}
          >
            <div className="bg-card border border-border/50 rounded-lg px-4 py-2 text-sm text-muted-foreground animate-float">
              User flows
            </div>
          </div>
          <div 
            className="absolute -right-4 top-1/3 hidden lg:block"
            style={{ transform: `translateY(${scrollY * -0.02}px)` }}
          >
            <div className="bg-card border border-border/50 rounded-lg px-4 py-2 text-sm text-muted-foreground animate-float" style={{ animationDelay: "1s" }}>
              Wireframes
            </div>
          </div>
          <div 
            className="absolute -bottom-4 left-1/4 hidden lg:block"
            style={{ transform: `translateY(${scrollY * 0.03}px)` }}
          >
            <div className="bg-card border border-border/50 rounded-lg px-4 py-2 text-sm text-muted-foreground animate-float" style={{ animationDelay: "2s" }}>
              Prototypes
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessChart;
