import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import LayeredFlowers from "./PremiumFlowers";

// Cinematic easing
const cinematicEase = [0.22, 1, 0.36, 1] as const;

const ClosingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center px-8 py-32 relative overflow-hidden"
    >
      {/* Layered Premium Flowers - Footer */}
      <LayeredFlowers section="footer" intensity="rich" />
      
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Closing Message */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1.4, ease: cinematicEase }}
          className="heading-section mb-10"
        >
          Until every petal
          <br />
          <span className="italic">falls away</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1.2, delay: 0.4, ease: cinematicEase }}
          className="font-display text-xl md:text-2xl font-normal italic text-muted-foreground/70 mb-24 leading-relaxed"
        >
          I hope this finds you well,
          <br />
          and that maybe, we can talk again.
        </motion.p>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.5, delay: 0.8, ease: cinematicEase }}
          className="space-y-6"
        >
          <p className="text-whisper opacity-60">With hope and admiration,</p>
          <div className="space-y-4">
            <p className="font-display text-3xl md:text-4xl italic text-foreground tracking-[-0.02em]">
              Someone who wants to know you
            </p>
            {/* Elegant separator line */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={isInView ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
              transition={{ duration: 0.8, delay: 0.95, ease: cinematicEase }}
              className="w-24 h-px mx-auto bg-foreground/20"
            />
            {/* Signature name */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 1.2, delay: 1.0, ease: cinematicEase }}
              className="font-display text-2xl md:text-3xl font-normal text-foreground tracking-[0.1em] mt-2"
              style={{
                color: 'hsl(var(--foreground))',
                letterSpacing: '0.12em',
                fontWeight: 400,
              }}
            >
              Ram Ghimire
            </motion.p>
          </div>
        </motion.div>

        {/* Subtle date */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.3 } : { opacity: 0 }}
          transition={{ duration: 1.5, delay: 1.2, ease: cinematicEase }}
          className="mt-32 text-whisper"
        >
          Rose Day · 2026
        </motion.p>
      </div>
    </section>
  );
};

export default ClosingSection;
