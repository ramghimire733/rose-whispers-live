import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Premium Rose Bloom for Shower
const ShowerRose = ({ size, rotation, variant = "pink" }: { size: number; rotation: number; variant?: "pink" | "red" | "white" }) => {
  const colors = {
    pink: { outer: "#ffb3c6", mid: "#ff9eb5", inner: "#ff6b9d", center: "#ff4d7a" },
    red: { outer: "#ff6b6b", mid: "#ff5252", inner: "#ff1744", center: "#d32f2f" },
    white: { outer: "#fff5f5", mid: "#ffe0e0", inner: "#ffcccc", center: "#ffb3b3" },
  };
  const c = colors[variant];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className="shower-flower shower-rose"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <defs>
        <radialGradient id={`showerRoseGrad-${size}-${rotation}`} cx="50%" cy="50%">
          <stop offset="0%" stopColor={c.center} stopOpacity="0.9" />
          <stop offset="50%" stopColor={c.inner} stopOpacity="0.8" />
          <stop offset="100%" stopColor={c.outer} stopOpacity="0.6" />
        </radialGradient>
        <filter id={`showerRoseGlow-${size}`}>
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Outer petals */}
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={i}
          cx="60"
          cy="25"
          rx="15"
          ry="20"
          fill={c.outer}
          opacity={0.7}
          transform={`rotate(${i * 45} 60 60)`}
          filter={`url(#showerRoseGlow-${size})`}
        />
      ))}
      {/* Middle layer */}
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse
          key={`mid-${i}`}
          cx="60"
          cy="35"
          rx="12"
          ry="16"
          fill={c.mid}
          opacity={0.8}
          transform={`rotate(${i * 60} 60 60)`}
        />
      ))}
      {/* Inner core */}
      <circle cx="60" cy="60" r="18" fill={`url(#showerRoseGrad-${size}-${rotation})`} opacity={0.9} />
      <circle cx="60" cy="60" r="12" fill={c.inner} opacity={1} />
      <circle cx="60" cy="60" r="6" fill={c.center} opacity={1} />
    </svg>
  );
};

// Premium Lily for Shower
const ShowerLily = ({ size, rotation }: { size: number; rotation: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 120"
    className="shower-flower shower-lily"
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <defs>
      <linearGradient id={`showerLilyGrad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fff5f5" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#ffe0e0" stopOpacity="0.7" />
      </linearGradient>
      <filter id={`showerLilyGlow-${size}`}>
        <feGaussianBlur stdDeviation="1.5" />
      </filter>
    </defs>
    {/* 6 elegant petals */}
    {Array.from({ length: 6 }).map((_, i) => (
      <ellipse
        key={i}
        cx="50"
        cy="20"
        rx="10"
        ry="28"
        fill="#fff5f5"
        opacity={0.8}
        transform={`rotate(${i * 60} 50 60)`}
        filter={`url(#showerLilyGlow-${size})`}
      />
    ))}
    <circle cx="50" cy="60" r="8" fill="#ffe0e0" opacity={0.9} />
    <circle cx="50" cy="60" r="4" fill="#ffcccc" opacity={1} />
  </svg>
);

// Premium Peony for Shower
const ShowerPeony = ({ size, rotation }: { size: number; rotation: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    className="shower-flower shower-peony"
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <defs>
      <radialGradient id={`showerPeonyGrad-${size}`} cx="50%" cy="50%">
        <stop offset="0%" stopColor="#ffb3d9" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#ff99cc" stopOpacity="0.6" />
      </radialGradient>
      <filter id={`showerPeonyGlow-${size}`}>
        <feGaussianBlur stdDeviation="2" />
      </filter>
    </defs>
    {/* Multiple layers of ruffled petals */}
    {Array.from({ length: 10 }).map((_, i) => (
      <ellipse
        key={i}
        cx="60"
        cy="25"
        rx={12 + i * 1.5}
        ry={15 + i * 2}
        fill="#ffb3d9"
        opacity={0.6 - i * 0.04}
        transform={`rotate(${i * 36} 60 60)`}
        filter={`url(#showerPeonyGrad-${size})`}
      />
    ))}
    <circle cx="60" cy="60" r="20" fill={`url(#showerPeonyGrad-${size})`} opacity={0.8} />
    <circle cx="60" cy="60" r="14" fill="#ff99cc" opacity={0.9} />
    <circle cx="60" cy="60" r="8" fill="#ff80b3" opacity={1} />
  </svg>
);

// Premium Orchid for Shower
const ShowerOrchid = ({ size, rotation }: { size: number; rotation: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className="shower-flower shower-orchid"
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <defs>
      <radialGradient id={`showerOrchidGrad-${size}`} cx="50%" cy="50%">
        <stop offset="0%" stopColor="#e1bee7" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#ce93d8" stopOpacity="0.6" />
      </radialGradient>
      <filter id={`showerOrchidGlow-${size}`}>
        <feGaussianBlur stdDeviation="1.5" />
      </filter>
    </defs>
    <path
      d="M 50 20 Q 60 30 65 40 Q 60 50 50 50 Q 40 50 35 40 Q 40 30 50 20 Z"
      fill="#e1bee7"
      opacity={0.8}
      filter={`url(#showerOrchidGlow-${size})`}
    />
    <ellipse cx="50" cy="35" rx="20" ry="12" fill="#ce93d8" opacity={0.8} />
    <ellipse cx="50" cy="45" rx="16" ry="10" fill="#ba68c8" opacity={0.9} />
    <circle cx="50" cy="50" r="6" fill="#ab47bc" opacity={1} />
  </svg>
);

interface FlowerShowerItemProps {
  type: "rose" | "lily" | "peony" | "orchid";
  x: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  horizontalSway: number;
  variant?: "pink" | "red" | "white";
}

const FlowerShowerItem = ({
  type,
  x,
  delay,
  duration,
  size,
  rotation,
  horizontalSway,
  variant = "pink",
}: FlowerShowerItemProps) => {
  const [isHovered, setIsHovered] = useState(false);

  // Create organic sway path
  const swayPath = [
    0,
    horizontalSway * 0.3,
    horizontalSway * 0.6,
    horizontalSway * 0.8,
    horizontalSway,
    horizontalSway * 0.7,
    horizontalSway * 0.4,
    horizontalSway * 0.2,
    0,
  ];

  return (
    <motion.div
      className="absolute pointer-events-auto cursor-pointer shower-flower-item"
      style={{
        left: `${x}%`,
        top: "-150px",
        zIndex: 1, // Below text content for readability
      }}
      initial={{ y: -150, opacity: 0, rotate: rotation, x: 0 }}
      animate={{
        y: "130vh",
        opacity: [0, 0.9, 1, 0.95, 0.8, 0.5, 0.2, 0],
        rotate: rotation + [0, 180, 360, 540, 720, 900],
        x: isHovered ? [0, horizontalSway * 1.5, -horizontalSway * 1.5, 0] : swayPath,
        scale: isHovered ? [1, 1.4, 1.3, 1] : [1, 1.08, 0.96, 1.04, 0.98, 1.02, 1],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: [0.37, 0, 0.63, 1],
        times: [0, 0.08, 0.2, 0.4, 0.6, 0.75, 0.9, 1],
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ 
        scale: 1.3, 
        rotate: rotation + 90,
        transition: { duration: 0.3 }
      }}
    >
      {type === "rose" && <ShowerRose size={size} rotation={0} variant={variant} />}
      {type === "lily" && <ShowerLily size={size} rotation={0} />}
      {type === "peony" && <ShowerPeony size={size} rotation={0} />}
      {type === "orchid" && <ShowerOrchid size={size} rotation={0} />}

      {/* Glow effect on hover */}
      {isHovered && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              type === "rose"
                ? "radial-gradient(circle, rgba(255, 155, 192, 0.5) 0%, transparent 70%)"
                : type === "lily"
                ? "radial-gradient(circle, rgba(255, 245, 245, 0.4) 0%, transparent 70%)"
                : type === "peony"
                ? "radial-gradient(circle, rgba(255, 179, 217, 0.5) 0%, transparent 70%)"
                : "radial-gradient(circle, rgba(225, 190, 231, 0.5) 0%, transparent 70%)",
            filter: "blur(10px)",
            pointerEvents: "none",
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1.5, opacity: [0, 0.8, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
};

interface FlowerShowerProps {
  intensity?: "subtle" | "medium" | "rich";
  speed?: "slow" | "medium" | "fast";
}

const FlowerShower = ({ intensity = "medium", speed = "slow" }: FlowerShowerProps) => {
  const [flowers, setFlowers] = useState<Array<FlowerShowerItemProps>>([]);
  const [scrollMultiplier, setScrollMultiplier] = useState(1);
  const { scrollYProgress } = useScroll();

  // Update density based on scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      // Increase flower density as user scrolls (1x to 1.8x)
      setScrollMultiplier(1 + latest * 0.8);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    const intensityMap = {
      subtle: { min: 15, max: 25 },
      medium: { min: 25, max: 45 },
      rich: { min: 45, max: 75 },
    };

    const speedMap = {
      slow: { min: 20, max: 35 },
      medium: { min: 15, max: 25 },
      fast: { min: 10, max: 18 },
    };

    const sizeMap = {
      subtle: { min: 35, max: 50 },
      medium: { min: 40, max: 60 },
      rich: { min: 45, max: 80 },
    };

    const flowerTypes: Array<"rose" | "lily" | "peony" | "orchid"> = ["rose", "lily", "peony", "orchid"];
    const variants: Array<"pink" | "red" | "white"> = ["pink", "red", "white"];

    const counts = intensityMap[intensity];
    const speeds = speedMap[speed];
    const sizes = sizeMap[intensity];

    // Apply scroll multiplier to count
    const adjustedCount = Math.floor(counts.max * scrollMultiplier);

    const newFlowers = Array.from({ length: adjustedCount }, (_, i) => {
      const type = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
      const baseDelay = (i / adjustedCount) * 12; // Stagger flowers over time

      return {
        type,
        x: 5 + Math.random() * 90, // Keep within safe bounds
        delay: baseDelay + Math.random() * 4,
        duration: speeds.min + Math.random() * (speeds.max - speeds.min),
        size: sizes.min + Math.random() * (sizes.max - sizes.min),
        rotation: Math.random() * 360,
        horizontalSway: (Math.random() - 0.5) * 100, // Random horizontal movement - more dramatic
        variant: type === "rose" ? variants[Math.floor(Math.random() * variants.length)] : "pink",
      };
    });

    setFlowers(newFlowers);
  }, [intensity, speed, scrollMultiplier]);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{
        zIndex: 1, // Below text content but above background
        willChange: "contents",
      }}
    >
      {flowers.map((flower, index) => (
        <FlowerShowerItem
          key={`shower-${flower.type}-${flower.x}-${flower.delay}-${index}`}
          {...flower}
        />
      ))}
    </div>
  );
};

export default FlowerShower;
