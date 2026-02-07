import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import LayeredFlowers from "./PremiumFlowers";

interface PoeticSectionProps {
  lines: string[];
  alignment?: "center" | "left" | "right";
  image?: string;
  imagePosition?: "left" | "right";
  paragraph?: string;
}

// Cinematic easing
const cinematicEase = [0.22, 1, 0.36, 1] as const;

const PoeticSection = ({ 
  lines, 
  alignment = "center",
  image,
  imagePosition = "left",
  paragraph
}: PoeticSectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  // Determine layout based on image presence
  const hasImage = !!image;
  const isImageLeft = imagePosition === "left";

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 lg:py-32 px-4 md:px-8 lg:px-16 relative overflow-hidden"
    >
      {/* Layered Premium Flowers - Story Section */}
      <LayeredFlowers section="story" intensity="rich" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {hasImage ? (
          // Image + Text Layout (Alternating)
          <div className={`flex flex-col ${isImageLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-12 lg:gap-16`}>
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: isImageLeft ? -30 : 30 }}
              animate={isInView ? { opacity: 1, scale: 1, x: 0 } : { opacity: 0, scale: 0.95, x: isImageLeft ? -30 : 30 }}
              transition={{ duration: 1, delay: 0.2, ease: cinematicEase }}
              className="w-full md:w-1/2 flex-shrink-0"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)]">
                <img
                  src={image}
                  alt=""
                  className="w-full h-[300px] md:h-[400px] lg:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/10 to-transparent pointer-events-none" />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.9, delay: 0.4, ease: cinematicEase }}
              className="w-full md:w-1/2 space-y-6"
            >
              {/* Poetic Lines */}
              <div className={`${alignment === 'center' ? 'text-center' : alignment === 'left' ? 'text-left' : 'text-right'} max-w-[700px] ${alignment === 'center' ? 'mx-auto' : ''}`}>
                {lines.map((line, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.5 + index * 0.15,
                      ease: cinematicEase,
                    }}
                    className="font-display text-2xl md:text-3xl lg:text-4xl font-normal italic leading-[1.6] tracking-[-0.01em] text-[#2b2d42] mb-3 last:mb-0"
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              {/* Optional Paragraph */}
              {paragraph && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.8, delay: 0.7, ease: cinematicEase }}
                  className={`font-body text-lg md:text-xl leading-[1.7] text-[#3a3a3a] ${alignment === 'center' ? 'text-center mx-auto' : alignment === 'left' ? 'text-left' : 'text-right'} max-w-[700px] ${alignment === 'center' ? 'mx-auto' : ''}`}
                >
                  {paragraph}
                </motion.p>
              )}
            </motion.div>
          </div>
        ) : (
          // Text Only Layout (Centered)
          <div className="max-w-[800px] mx-auto">
            <div className={`${alignment === 'center' ? 'text-center' : alignment === 'left' ? 'text-left' : 'text-right'}`}>
              {lines.map((line, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                  animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 30, filter: "blur(8px)" }}
                  transition={{
                    duration: 1,
                    delay: index * 0.2,
                    ease: cinematicEase,
                  }}
                  className="font-display text-2xl md:text-3xl lg:text-4xl font-normal italic leading-[1.7] tracking-[-0.01em] text-[#2b2d42] mb-4 last:mb-0"
                >
                  {line}
                </motion.p>
              ))}
              
              {/* Optional Paragraph */}
              {paragraph && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.9, delay: lines.length * 0.2 + 0.3, ease: cinematicEase }}
                  className="font-body text-lg md:text-xl leading-[1.8] text-[#3a3a3a] mt-6"
                >
                  {paragraph}
                </motion.p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PoeticSection;
