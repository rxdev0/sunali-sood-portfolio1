import { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface GetInTouchToggleProps {
  className?: string;
}

const GetInTouchToggle = ({ className = "" }: GetInTouchToggleProps) => {
  const [isComplete, setIsComplete] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  
  const trackWidth = 220;
  const knobSize = 48;
  const maxDrag = trackWidth - knobSize - 8;
  
  // Progress from 0 to 1
  const progress = useTransform(x, [0, maxDrag], [0, 1]);
  
  // Text stays visible at all times
  const textOpacity = 1;
  
  // Background fill
  const bgWidth = useTransform(x, [0, maxDrag], [knobSize + 8, trackWidth]);

  const handleDragEnd = () => {
    const currentX = x.get();
    if (currentX > maxDrag * 0.75) {
      animate(x, maxDrag, { type: "spring", stiffness: 400, damping: 30 });
      setIsComplete(true);
      setTimeout(() => {
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" });
        }
        setTimeout(() => {
          animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
          setIsComplete(false);
        }, 500);
      }, 300);
    } else {
      animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div
        ref={constraintsRef}
        className="relative h-14 rounded-full border border-border/40 bg-muted/30 backdrop-blur-sm overflow-hidden"
        style={{ width: trackWidth }}
      >
        {/* Background fill that follows the knob */}
        <motion.div
          className="absolute top-0 left-0 h-full bg-primary/10 rounded-full"
          style={{ width: bgWidth }}
        />
        
        {/* Static text label */}
        <motion.span
          className="absolute inset-0 flex items-center justify-center text-sm font-medium text-muted-foreground pointer-events-none pl-10"
          style={{ opacity: textOpacity }}
        >
          Get in touch
        </motion.span>
        
        {/* Draggable knob */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: maxDrag }}
          dragElastic={0}
          onDragEnd={handleDragEnd}
          style={{ x }}
          className="absolute top-1 left-1 w-12 h-12 rounded-full bg-primary flex items-center justify-center cursor-grab active:cursor-grabbing shadow-lg z-10"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <ArrowRight className="w-5 h-5 text-primary-foreground" />
        </motion.div>
      </div>
    </div>
  );
};

export default GetInTouchToggle;
