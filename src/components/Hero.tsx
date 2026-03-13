import { useEffect, useRef, useState } from "react";
import { ArrowDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import sunaliPortrait from "@/assets/sunali-portrait.png";

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const y2 = useTransform(scrollY, [0, 500], [0, 50]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.95]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToWork = () => {
    const element = document.getElementById("portfolio");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden noise-overlay"
    >
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs with parallax */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(16 100% 62% / 0.4) 0%, transparent 70%)",
            left: `${20 + mousePosition.x * 10}%`,
            top: `${10 + mousePosition.y * 10}%`,
            y: y1,
          }}
          transition={{ type: "spring", stiffness: 50 }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full opacity-10 blur-3xl"
          style={{
            background: "radial-gradient(circle, hsl(30 100% 55% / 0.5) 0%, transparent 70%)",
            right: `${10 + mousePosition.x * 5}%`,
            bottom: `${20 + mousePosition.y * 5}%`,
            y: y2,
          }}
        />
        
        {/* Grid lines with parallax */}
        <motion.div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
                             linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: "100px 100px",
            y: y2,
          }} 
        />
      </div>

      {/* Main Content - Z Pattern */}
      <div className="container relative z-10 mx-auto px-6 lg:px-12 pt-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[80vh]">
          {/* Left Column - Top of Z */}
          <motion.div 
            className="space-y-8"
            style={{ y: y1, opacity, scale }}
          >
            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-primary font-medium text-sm tracking-wider uppercase">
                Senior UI/UX Designer
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-[1.1]">
                Sunali
                <br />
                <span className="text-gradient">Sood</span>
              </h1>
            </motion.div>

            <motion.div 
              className="space-y-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="text-lg text-muted-foreground max-w-md">
                Expert UI/UX designer at <span className="text-foreground font-medium">Vitec</span>
              </p>
              <p className="text-2xl md:text-3xl font-heading font-medium text-foreground/90 leading-relaxed max-w-lg">
                Designing not just interfaces, but end-to-end product experiences.
              </p>
            </motion.div>

            <motion.p 
              className="text-muted-foreground leading-relaxed max-w-md"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              With years of experience crafting digital products, I focus on the intersection of 
              usability, emotion, and business outcomes—creating experiences that users love and 
              businesses thrive on.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              className="flex flex-wrap gap-4 pt-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Button
                onClick={scrollToWork}
                size="lg"
                className="group bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 transition-all duration-300 hover:shadow-[0_0_30px_hsl(16_100%_62%/0.4)]"
              >
                View featured work
                <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full px-8 border-border/50 hover:border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300 [&:hover_svg]:text-primary"
              >
                <Download className="mr-2 h-4 w-4 transition-colors" />
                Download resume
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Column - Portrait with head leaking out */}
          <motion.div 
            className="relative flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ y: y2 }}
          >
            <div className="relative">
              {/* Glow ring */}
              <motion.div 
                className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-2xl scale-110"
                animate={{ 
                  scale: [1.1, 1.2, 1.1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              
              {/* Portrait container - bigger circle, head leaks out at top */}
              <motion.div 
                className="relative w-80 h-80 md:w-[420px] md:h-[420px] lg:w-[480px] lg:h-[480px] rounded-full border-2 border-primary/30 glow-accent-subtle bg-card/30 z-10 shadow-2xl shadow-primary/10"
                style={{
                  transform: `translate(${mousePosition.x * 10 - 5}px, ${mousePosition.y * 10 - 5}px)`,
                }}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 100 }}
              >
                {/* Inner clipped content - torso stays inside */}
                <div className="absolute inset-0 rounded-full overflow-hidden">
                  <img 
                    src={sunaliPortrait}
                    alt="Sunali Sood - UI/UX Designer"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] h-auto object-contain object-bottom"
                  />
                </div>
                {/* Head leaking out - positioned above circle clipping */}
                <img 
                  src={sunaliPortrait}
                  alt=""
                  aria-hidden="true"
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[85%] h-auto object-contain object-bottom"
                  style={{ 
                    clipPath: "inset(0 0 60% 0)"
                  }}
                />
              </motion.div>

              {/* Floating elements */}
              <motion.div 
                className="absolute -top-4 -right-4 w-20 h-20 rounded-full border border-primary/30"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div 
                className="absolute -bottom-8 -left-8 w-16 h-16 rounded-full bg-primary/10"
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              />
              <motion.div 
                className="absolute top-1/2 -right-6 w-3 h-3 rounded-full bg-primary"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ opacity }}
      >
        <motion.div 
          className="flex flex-col items-center gap-2 text-muted-foreground"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs tracking-wider uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
