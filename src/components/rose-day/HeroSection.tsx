import { motion } from "framer-motion";
import heroRoses from "@/assets/hero-roses.jpg";
import LayeredFlowers from "./PremiumFlowers";
import CenterpieceBloom from "./CenterpieceBloom";

interface HeroSectionProps {
  onOpenRose: () => void;
}

// Cinematic easing curve
const cinematicEase = [0.22, 1, 0.36, 1] as const;

const HeroSection = ({ onOpenRose }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: cinematicEase }}
        className="absolute inset-0 z-0"
      >
        <img
          src={heroRoses}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background" />
      </motion.div>

      {/* Layered Premium Flowers - Hero */}
      <LayeredFlowers section="hero" intensity="medium" />

      {/* Centerpiece Bloom Behind Text */}
      <CenterpieceBloom />

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8, ease: cinematicEase }}
          className="font-body text-base md:text-lg font-light tracking-[0.2em] uppercase mb-10"
          style={{
            color: 'rgba(255, 255, 255, 0.95)',
            textShadow: '0 2px 12px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0, 0, 0, 0.2)',
          }}
        >
          A moment,{' '}
          <span 
            className="font-medium"
            style={{ 
              color: '#ffb3c6',
              textShadow: '0 2px 16px rgba(255, 179, 198, 0.6), 0 0 40px rgba(255, 179, 198, 0.4), 0 4px 20px rgba(0, 0, 0, 0.3)',
            }}
          >
            just for Madam ji
            <span 
              className="inline-block ml-1 align-middle"
              style={{ 
                color: '#ff1744',
                fontSize: '1.6em',
                lineHeight: '1',
                textShadow: '0 2px 12px rgba(255, 23, 68, 0.7), 0 0 35px rgba(255, 23, 68, 0.5)',
                transform: 'translateY(-2px)',
                fontWeight: 'normal',
              }}
            >
              ❤️
            </span>
          </span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.2, ease: cinematicEase }}
          className="heading-hero mb-10"
        >
          Some feelings
          <br />
          <span className="italic">are meant to be felt</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.8, ease: cinematicEase }}
          className="font-display text-xl md:text-2xl font-normal italic text-muted-foreground/80 mb-16 max-w-xl mx-auto leading-relaxed"
        >
          Not all roses are meant to be seen.
          <br />
          Some bloom only for you.
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.4, ease: cinematicEase }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onOpenRose}
          className="btn-rose"
        >
          Open My Rose
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;
