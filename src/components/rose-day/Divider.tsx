import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart } from "lucide-react";

// Cinematic easing
const cinematicEase = [0.22, 1, 0.36, 1] as const;

const Divider = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="py-8 md:py-12 flex items-center justify-center px-4">
      <div className="flex items-center gap-4 w-full max-w-[200px]">
        {/* Left Line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.8, ease: cinematicEase }}
          className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-rose-400/40"
        />
        
        {/* Rose Icon */}
        <motion.div
          initial={{ scale: 0, opacity: 0, rotate: -180 }}
          animate={isInView ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 0, opacity: 0, rotate: -180 }}
          transition={{ duration: 0.9, delay: 0.2, ease: cinematicEase }}
          className="flex-shrink-0"
        >
          <Heart 
            className="w-4 h-4 text-rose-400/60 fill-rose-400/20" 
            strokeWidth={1.5}
          />
        </motion.div>
        
        {/* Right Line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.8, ease: cinematicEase }}
          className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-rose-400/40"
        />
      </div>
    </div>
  );
};

export default Divider;
