import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

interface FlowerProps {
  type: "rose" | "cherry" | "leaf";
  x: number;
  y: number;
  size: number;
  rotation: number;
  delay: number;
  duration: number;
  onHover?: () => void;
}

// Rose SVG Component
const RoseFlower = ({ size, opacity, id }: { size: number; opacity: number; id: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className="flower-rose"
    style={{ opacity }}
  >
    <defs>
      <radialGradient id={`roseGradient-${id}`} cx="50%" cy="50%">
        <stop offset="0%" stopColor="#ff9eb5" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#ff6b9d" stopOpacity="0.4" />
      </radialGradient>
    </defs>
    {/* Outer petals */}
    <circle cx="50" cy="30" r="15" fill={`url(#roseGradient-${id})`} opacity={0.6} />
    <circle cx="30" cy="50" r="15" fill={`url(#roseGradient-${id})`} opacity={0.6} />
    <circle cx="70" cy="50" r="15" fill={`url(#roseGradient-${id})`} opacity={0.6} />
    <circle cx="50" cy="70" r="15" fill={`url(#roseGradient-${id})`} opacity={0.6} />
    {/* Inner petals */}
    <circle cx="50" cy="50" r="12" fill="#ffb3c6" opacity={0.7} />
    <circle cx="50" cy="50" r="8" fill="#ff9eb5" opacity={0.8} />
    {/* Center */}
    <circle cx="50" cy="50" r="5" fill="#ff6b9d" opacity={0.9} />
  </svg>
);

// Cherry Blossom SVG Component
const CherryBlossom = ({ size, opacity, id }: { size: number; opacity: number; id: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className="flower-cherry"
    style={{ opacity }}
  >
    <defs>
      <radialGradient id={`cherryGradient-${id}`} cx="50%" cy="50%">
        <stop offset="0%" stopColor="#ffb3d9" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#ff99cc" stopOpacity="0.3" />
      </radialGradient>
    </defs>
    {/* Petals */}
    <ellipse cx="50" cy="20" rx="12" ry="18" fill="#ffb3d9" opacity={0.6} transform="rotate(0 50 50)" />
    <ellipse cx="50" cy="20" rx="12" ry="18" fill="#ffb3d9" opacity={0.6} transform="rotate(72 50 50)" />
    <ellipse cx="50" cy="20" rx="12" ry="18" fill="#ffb3d9" opacity={0.6} transform="rotate(144 50 50)" />
    <ellipse cx="50" cy="20" rx="12" ry="18" fill="#ffb3d9" opacity={0.6} transform="rotate(216 50 50)" />
    <ellipse cx="50" cy="20" rx="12" ry="18" fill="#ffb3d9" opacity={0.6} transform="rotate(288 50 50)" />
    {/* Center */}
    <circle cx="50" cy="50" r="6" fill="#ff99cc" opacity={0.8} />
  </svg>
);

// Leaf SVG Component
const Leaf = ({ size, opacity, id }: { size: number; opacity: number; id: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className="flower-leaf"
    style={{ opacity }}
  >
    <defs>
      <linearGradient id={`leafGradient-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a8d5ba" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#7fb3a3" stopOpacity="0.4" />
      </linearGradient>
    </defs>
    <path
      d="M 50 20 Q 70 30 75 50 Q 70 70 50 80 Q 30 70 25 50 Q 30 30 50 20 Z"
      fill={`url(#leafGradient-${id})`}
      stroke="#7fb3a3"
      strokeWidth="1"
      strokeOpacity="0.3"
    />
    <path
      d="M 50 20 L 50 80"
      stroke="#7fb3a3"
      strokeWidth="1"
      strokeOpacity="0.4"
    />
  </svg>
);

const Flower = ({ type, x, y, size, rotation, delay, duration, onHover }: FlowerProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const flowerId = `${type}-${x}-${y}-${size}`;

  return (
    <motion.div
      className="absolute pointer-events-auto cursor-pointer"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        zIndex: 1,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.6, 0.4, 0.6],
        scale: isHovered || isClicked ? 1.3 : 1,
        rotate: rotation + (isHovered ? 15 : 0),
        y: [0, -20, 0],
      }}
      transition={{
        opacity: {
          duration: 2,
          delay,
          repeat: Infinity,
          repeatType: "reverse",
        },
        scale: {
          duration: 0.5,
          ease: "easeOut",
        },
        rotate: {
          duration: duration,
          delay,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        },
        y: {
          duration: duration,
          delay,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        },
      }}
      onHoverStart={() => {
        setIsHovered(true);
        onHover?.();
      }}
      onHoverEnd={() => setIsHovered(false)}
      onClick={() => {
        setIsClicked(true);
        setTimeout(() => setIsClicked(false), 1000);
      }}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
    >
      {type === "rose" && <RoseFlower size={size} opacity={isHovered ? 0.9 : 0.5} id={flowerId} />}
      {type === "cherry" && <CherryBlossom size={size} opacity={isHovered ? 0.8 : 0.4} id={flowerId} />}
      {type === "leaf" && <Leaf size={size} opacity={isHovered ? 0.7 : 0.3} id={flowerId} />}
      
      {/* Glow effect on hover */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: type === "rose" 
              ? "radial-gradient(circle, rgba(255, 155, 192, 0.3) 0%, transparent 70%)"
              : type === "cherry"
              ? "radial-gradient(circle, rgba(255, 179, 217, 0.3) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(168, 213, 186, 0.2) 0%, transparent 70%)",
            filter: "blur(8px)",
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1.5, opacity: [0, 0.6, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
};

interface FloatingFlowersProps {
  count?: number;
  intensity?: "subtle" | "medium" | "rich";
  types?: ("rose" | "cherry" | "leaf")[];
  section?: "hero" | "story" | "footer";
}

const FloatingFlowers = ({
  count = 8,
  intensity = "medium",
  types = ["rose", "cherry", "leaf"],
  section = "story",
}: FloatingFlowersProps) => {
  const [flowers, setFlowers] = useState<Array<{
    type: "rose" | "cherry" | "leaf";
    x: number;
    y: number;
    size: number;
    rotation: number;
    delay: number;
    duration: number;
  }>>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const opacityMap = {
      subtle: { rose: 0.3, cherry: 0.25, leaf: 0.2 },
      medium: { rose: 0.5, cherry: 0.4, leaf: 0.3 },
      rich: { rose: 0.7, cherry: 0.6, leaf: 0.5 },
    };

    const newFlowers = Array.from({ length: count }, (_, i) => {
      const type = types[Math.floor(Math.random() * types.length)] as "rose" | "cherry" | "leaf";
      const size = section === "hero" 
        ? 20 + Math.random() * 15
        : section === "footer"
        ? 15 + Math.random() * 10
        : 25 + Math.random() * 20;
      
      // Position flowers to avoid center content areas
      let x, y;
      if (section === "hero") {
        // Hero: spread across but avoid center
        x = Math.random() < 0.5 
          ? 10 + Math.random() * 25  // Left side
          : 65 + Math.random() * 25;  // Right side
        y = 20 + Math.random() * 60;
      } else if (section === "footer") {
        // Footer: smaller, scattered
        x = 15 + Math.random() * 70;
        y = 10 + Math.random() * 80;
      } else {
        // Story: corners and edges
        const corner = Math.floor(Math.random() * 4);
        if (corner === 0) { // Top left
          x = 5 + Math.random() * 20;
          y = 5 + Math.random() * 25;
        } else if (corner === 1) { // Top right
          x = 75 + Math.random() * 20;
          y = 5 + Math.random() * 25;
        } else if (corner === 2) { // Bottom left
          x = 5 + Math.random() * 20;
          y = 70 + Math.random() * 25;
        } else { // Bottom right
          x = 75 + Math.random() * 20;
          y = 70 + Math.random() * 25;
        }
      }

      return {
        type,
        x,
        y,
        size,
        rotation: Math.random() * 360,
        delay: Math.random() * 2,
        duration: 8 + Math.random() * 4, // 8-12 seconds
      };
    });

    setFlowers(newFlowers);
  }, [count, intensity, types, section]);

  const handleFlowerHover = () => {
    // Optional: Add sound or additional effects
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: section === "hero" ? 5 : 1 }}
    >
      {flowers.map((flower, index) => (
        <Flower
          key={index}
          {...flower}
          onHover={handleFlowerHover}
        />
      ))}
    </div>
  );
};

export default FloatingFlowers;
