import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface PetalProps {
  x: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  index: number;
  variant: "rose" | "cherry" | "peony";
}

// Premium Rose Petal SVG
const RosePetal = ({ size, opacity, rotation }: { size: number; opacity: number; rotation: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 32"
    className="premium-petal"
    style={{ opacity, filter: 'drop-shadow(0 2px 4px rgba(255, 155, 192, 0.3))' }}
  >
    <defs>
      <linearGradient id={`rosePetalGrad-${rotation}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffb3c6" stopOpacity="0.8" />
        <stop offset="50%" stopColor="#ff9eb5" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#ff6b9d" stopOpacity="0.4" />
      </linearGradient>
    </defs>
    <path
      d="M 12 2 Q 18 8 20 16 Q 18 24 12 30 Q 6 24 4 16 Q 6 8 12 2 Z"
      fill={`url(#rosePetalGrad-${rotation})`}
      transform={`rotate(${rotation} 12 16)`}
    />
    <path
      d="M 12 2 L 12 30"
      stroke="#ff9eb5"
      strokeWidth="0.5"
      strokeOpacity="0.3"
      transform={`rotate(${rotation} 12 16)`}
    />
  </svg>
);

// Premium Cherry Blossom Petal SVG
const CherryPetal = ({ size, opacity, rotation }: { size: number; opacity: number; rotation: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 24"
    className="premium-petal"
    style={{ opacity, filter: 'drop-shadow(0 2px 4px rgba(255, 179, 217, 0.3))' }}
  >
    <defs>
      <radialGradient id={`cherryPetalGrad-${rotation}`} cx="50%" cy="30%">
        <stop offset="0%" stopColor="#ffb3d9" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#ff99cc" stopOpacity="0.4" />
      </radialGradient>
    </defs>
    <ellipse
      cx="10"
      cy="8"
      rx="8"
      ry="12"
      fill={`url(#cherryPetalGrad-${rotation})`}
      transform={`rotate(${rotation} 10 12)`}
    />
    <circle cx="10" cy="12" r="2" fill="#ff99cc" opacity="0.6" transform={`rotate(${rotation} 10 12)`} />
  </svg>
);

// Premium Peony Petal SVG
const PeonyPetal = ({ size, opacity, rotation }: { size: number; opacity: number; rotation: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 36"
    className="premium-petal"
    style={{ opacity, filter: 'drop-shadow(0 2px 4px rgba(255, 179, 217, 0.25))' }}
  >
    <defs>
      <linearGradient id={`peonyPetalGrad-${rotation}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffb3d9" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#ff99cc" stopOpacity="0.4" />
      </linearGradient>
    </defs>
    <path
      d="M 14 2 Q 20 6 24 14 Q 22 22 18 28 Q 14 32 10 34 Q 6 30 4 22 Q 6 14 10 8 Q 12 4 14 2 Z"
      fill={`url(#peonyPetalGrad-${rotation})`}
      transform={`rotate(${rotation} 14 18)`}
    />
  </svg>
);

const Petal = ({ x, delay, duration, size, rotation, index, variant }: PetalProps) => {
  const [opacity, setOpacity] = useState(0.5);

  // Create smooth opacity variation for organic feel
  useEffect(() => {
    const interval = setInterval(() => {
      setOpacity(0.4 + Math.random() * 0.3);
    }, 2000 + Math.random() * 3000);
    return () => clearInterval(interval);
  }, []);

  // Create organic drift path - more elegant and natural
  const driftVariation = index % 3;
  const driftPath = driftVariation === 0 
    ? [0, 18, -10, 12, -6, 4]
    : driftVariation === 1
    ? [0, -15, 8, -12, 6, -3]
    : [0, 12, -8, 15, -5, 2];

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: `${x}%`,
        top: "-30px",
        zIndex: 0,
      }}
      initial={{ y: -30, opacity: 0, rotate: rotation, x: 0 }}
      animate={{
        y: "130vh",
        opacity: [0, opacity * 0.9, opacity, opacity * 0.8, opacity * 0.6, 0],
        rotate: rotation + [0, 180, 360, 540, 720],
        x: driftPath,
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: [0.37, 0, 0.63, 1], // Smooth, elegant easing
        times: [0, 0.15, 0.35, 0.55, 0.75, 1],
      }}
    >
      {variant === "rose" && <RosePetal size={size} opacity={1} rotation={0} />}
      {variant === "cherry" && <CherryPetal size={size} opacity={1} rotation={0} />}
      {variant === "peony" && <PeonyPetal size={size} opacity={1} rotation={0} />}
    </motion.div>
  );
};

interface FloatingPetalsProps {
  count?: number;
  speed?: "slow" | "medium" | "fast";
  intensity?: "subtle" | "medium" | "rich";
}

const FloatingPetals = ({ count = 30, speed = "slow", intensity = "medium" }: FloatingPetalsProps) => {
  const [petals, setPetals] = useState<Array<{
    x: number;
    delay: number;
    duration: number;
    size: number;
    rotation: number;
    variant: "rose" | "cherry" | "peony";
  }>>([]);

  useEffect(() => {
    const speedMap = {
      slow: { min: 20, max: 35 },
      medium: { min: 15, max: 25 },
      fast: { min: 10, max: 18 },
    };

    const sizeMap = {
      subtle: { min: 14, max: 20 },
      medium: { min: 16, max: 24 },
      rich: { min: 18, max: 32 },
    };

    const variants: Array<"rose" | "cherry" | "peony"> = ["rose", "cherry", "peony"];

    const newPetals = Array.from({ length: count }, (_, i) => {
      const variant = variants[Math.floor(Math.random() * variants.length)];
      const baseDelay = (i / count) * 10; // Stagger petals elegantly over time
      
      return {
        x: 8 + Math.random() * 84, // Keep within safe bounds (8-92%)
        delay: baseDelay + Math.random() * 4,
        duration: speedMap[speed].min + Math.random() * (speedMap[speed].max - speedMap[speed].min),
        size: sizeMap[intensity].min + Math.random() * (sizeMap[intensity].max - sizeMap[intensity].min),
        rotation: Math.random() * 360,
        variant,
      };
    });

    setPetals(newPetals);
  }, [count, speed, intensity]);

  return (
    <div 
      className="fixed inset-0 pointer-events-none overflow-hidden" 
      style={{ 
        zIndex: 0,
        willChange: 'contents'
      }}
    >
      {petals.map((petal, index) => (
        <Petal key={`petal-${index}-${petal.x}-${petal.delay}-${petal.variant}`} {...petal} index={index} />
      ))}
    </div>
  );
};

export default FloatingPetals;
