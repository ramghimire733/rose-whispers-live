import { motion, AnimatePresence } from "framer-motion";
import singleRose from "@/assets/single-rose.jpg";
import FlowerBurst from "./FlowerBurst";
import LayeredFlowers from "./PremiumFlowers";

interface RoseRevealProps {
  isOpen: boolean;
  onClose: () => void;
}

// Cinematic easing
const cinematicEase = [0.22, 1, 0.36, 1] as const;

const RoseReveal = ({ isOpen, onClose }: RoseRevealProps) => {
  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ 
            duration: 0.6, 
            ease: [0.16, 1, 0.3, 1],
            exit: { 
              duration: 0.5, 
              ease: [0.22, 1, 0.36, 1] 
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-background via-background/95 to-background/98 backdrop-blur-sm"
          onClick={onClose}
        >
          {/* Full Flower Burst Effect - Maximum Flourish Explosion */}
          <FlowerBurst isOpen={isOpen} />

          {/* Background Layered Flowers - Rich Intensity */}
          <LayeredFlowers section="hero" intensity="rich" />

          {/* Enhanced Falling Petals */}
          <FallingPetals />

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(20px)", y: 20 }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
            exit={{ 
              opacity: 0, 
              scale: 0.9, 
              filter: "blur(20px)",
              y: 20
            }}
            transition={{ 
              duration: 1, 
              delay: 0.2, 
              ease: [0.16, 1, 0.3, 1],
              exit: { 
                duration: 0.4, 
                ease: [0.22, 1, 0.36, 1]
              }
            }}
            className="relative z-20 text-center px-8 max-w-3xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Rose Image - Maximum Flourish Effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.3, rotate: -360 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 2, delay: 0.5, ease: cinematicEase }}
              className="mb-16 relative mx-auto w-52 h-52 md:w-72 md:h-72"
            >
              {/* Multiple expanding glow rings for maximum flourish */}
              <motion.div
                className="absolute inset-[-40%] rounded-full bg-primary/15"
                animate={{
                  scale: [1, 1.4, 1.2, 1],
                  opacity: [0.4, 0.7, 0.5, 0.4],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute inset-[-30%] rounded-full bg-primary/12 animate-breathe"
              />
              <motion.div
                className="absolute inset-[-20%] rounded-full bg-primary/10"
                animate={{
                  scale: [1, 1.3, 1.1, 1],
                  opacity: [0.3, 0.6, 0.4, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.3,
                }}
              />
              <motion.div
                className="absolute inset-[-15%] rounded-full bg-primary/8"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.25, 0.5, 0.25],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
              />
              <motion.div
                className="absolute inset-[-10%] rounded-full bg-primary/6"
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.9,
                }}
              />
              <img
                src={singleRose}
                alt="A rose for you"
                className="relative z-10 w-full h-full object-cover rounded-full glow-soft shadow-[0_30px_80px_-20px_rgba(255,107,157,0.6)]"
              />
              {/* Enhanced Sparkle effect - More sparkles */}
              {Array.from({ length: 16 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-white"
                  style={{
                    width: `${3 + Math.random() * 3}px`,
                    height: `${3 + Math.random() * 3}px`,
                    left: "50%",
                    top: "50%",
                    x: Math.cos((i / 16) * Math.PI * 2) * (90 + Math.random() * 30) - 3,
                    y: Math.sin((i / 16) * Math.PI * 2) * (90 + Math.random() * 30) - 3,
                    boxShadow: "0 0 8px rgba(255, 255, 255, 0.8)",
                  }}
                  animate={{
                    opacity: [0, 1, 0.8, 0],
                    scale: [0, 2, 1.5, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    delay: 0.8 + i * 0.15,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
              {/* Additional rotating sparkle ring */}
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={`ring-${i}`}
                  className="absolute rounded-full"
                  style={{
                    width: "6px",
                    height: "6px",
                    left: "50%",
                    top: "50%",
                    background: "radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(255, 155, 192, 0.5) 100%)",
                    boxShadow: "0 0 12px rgba(255, 255, 255, 0.9)",
                  }}
                  animate={{
                    x: Math.cos((i / 12) * Math.PI * 2 + Date.now() / 2000) * 100 - 3,
                    y: Math.sin((i / 12) * Math.PI * 2 + Date.now() / 2000) * 100 - 3,
                    opacity: [0.3, 1, 0.3],
                    scale: [0.8, 1.2, 0.8],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.1,
                  }}
                />
              ))}
            </motion.div>

            {/* Message - Enhanced */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ 
                duration: 0.8, 
                delay: 0.7, 
                ease: [0.16, 1, 0.3, 1],
                exit: { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
              }}
              className="text-whisper mb-10"
            >
              A rose, just for you
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ 
                duration: 0.9, 
                delay: 0.9, 
                ease: [0.16, 1, 0.3, 1],
                exit: { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
              }}
              className="heading-section mb-12"
            >
              You caught my attention,
              <br />
              <span className="italic">in the most beautiful way</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ 
                duration: 0.85, 
                delay: 1.1, 
                ease: [0.16, 1, 0.3, 1],
                exit: { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
              }}
              className="font-display text-xl md:text-2xl lg:text-3xl font-normal italic text-[#2b2d42] leading-relaxed mb-8"
            >
              In a world full of people,
              <br />
              you stand out in the most wonderful way.
            </motion.p>

            {/* Additional elegant message */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: 1.3, 
                ease: [0.16, 1, 0.3, 1],
                exit: { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
              }}
              className="font-body text-base md:text-lg text-[#3a3a3a]/80 leading-relaxed max-w-xl mx-auto"
            >
              I hope this small gesture shows how much I'd like to get to know you better.
            </motion.p>

            {/* Close hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 2.5, duration: 1 }}
              className="mt-20 text-whisper"
            >
              tap anywhere to close
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Enhanced Falling Petals - Maximum Flourish
const FallingPetals = () => {
  const petals = Array.from({ length: 60 });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 3 }}>
      {petals.map((_, i) => (
        <motion.div
          key={i}
          initial={{
            x: `${5 + Math.random() * 90}vw`,
            y: -30,
            rotate: 0,
            opacity: 0,
            scale: 0.8 + Math.random() * 0.6,
          }}
          animate={{
            y: "120vh",
            rotate: 180 + Math.random() * 360,
            opacity: [0, 0.6, 0.7, 0.5, 0.3, 0],
            x: `${5 + Math.random() * 90}vw`,
          }}
          transition={{
            duration: 10 + Math.random() * 6,
            delay: Math.random() * 3,
            repeat: Infinity,
            ease: [0.37, 0, 0.63, 1],
          }}
          className="absolute"
          style={{
            width: `${8 + Math.random() * 12}px`,
            height: `${10 + Math.random() * 15}px`,
            background: `linear-gradient(135deg, 
              hsl(350 ${60 + Math.random() * 20}% ${80 + Math.random() * 15}%) 0%, 
              hsl(350 ${50 + Math.random() * 20}% ${75 + Math.random() * 15}%) 100%)`,
            borderRadius: "50% 0 50% 50%",
            filter: "blur(0.5px)",
            boxShadow: `0 2px 8px rgba(255, 155, 192, 0.4)`,
          }}
        />
      ))}
    </div>
  );
};

export default RoseReveal;
