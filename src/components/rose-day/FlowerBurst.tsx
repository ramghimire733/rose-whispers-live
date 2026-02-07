import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Premium Rose for Burst
const BurstRose = ({ size, rotation, variant = "pink" }: { 
  size: number; 
  rotation: number; 
  variant?: "pink" | "red" | "white";
}) => {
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
      viewBox="0 0 150 150"
      className="burst-flower burst-rose"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <defs>
        <radialGradient id={`burstRoseGrad-${size}-${rotation}`} cx="50%" cy="50%">
          <stop offset="0%" stopColor={c.center} stopOpacity="1" />
          <stop offset="50%" stopColor={c.inner} stopOpacity="0.9" />
          <stop offset="100%" stopColor={c.outer} stopOpacity="0.7" />
        </radialGradient>
        <filter id={`burstRoseGlow-${size}`}>
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Outer petals - 12 petals */}
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse
          key={i}
          cx="75"
          cy="30"
          rx="18"
          ry="25"
          fill={c.outer}
          opacity={0.8}
          transform={`rotate(${i * 30} 75 75)`}
          filter={`url(#burstRoseGlow-${size})`}
        />
      ))}
      {/* Middle layer - 8 petals */}
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse
          key={`mid-${i}`}
          cx="75"
          cy="40"
          rx="15"
          ry="20"
          fill={c.mid}
          opacity={0.9}
          transform={`rotate(${i * 45} 75 75)`}
        />
      ))}
      {/* Inner core */}
      <circle cx="75" cy="75" r="22" fill={`url(#burstRoseGrad-${size}-${rotation})`} opacity={1} />
      <circle cx="75" cy="75" r="15" fill={c.inner} opacity={1} />
      <circle cx="75" cy="75" r="8" fill={c.center} opacity={1} />
    </svg>
  );
};

// Premium Peony for Burst
const BurstPeony = ({ size, rotation }: { size: number; rotation: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 140 140"
    className="burst-flower burst-peony"
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <defs>
      <radialGradient id={`burstPeonyGrad-${size}`} cx="50%" cy="50%">
        <stop offset="0%" stopColor="#ffb3d9" stopOpacity="1" />
        <stop offset="100%" stopColor="#ff99cc" stopOpacity="0.7" />
      </radialGradient>
      <filter id={`burstPeonyGlow-${size}`}>
        <feGaussianBlur stdDeviation="2.5" />
      </filter>
    </defs>
    {Array.from({ length: 12 }).map((_, i) => (
      <ellipse
        key={i}
        cx="70"
        cy="30"
        rx={14 + i * 1.5}
        ry={18 + i * 2}
        fill="#ffb3d9"
        opacity={0.7 - i * 0.04}
        transform={`rotate(${i * 30} 70 70)`}
        filter={`url(#burstPeonyGlow-${size})`}
      />
    ))}
    <circle cx="70" cy="70" r="25" fill={`url(#burstPeonyGrad-${size})`} opacity={0.9} />
    <circle cx="70" cy="70" r="18" fill="#ff99cc" opacity={1} />
    <circle cx="70" cy="70" r="10" fill="#ff80b3" opacity={1} />
  </svg>
);

// Premium Lily for Burst
const BurstLily = ({ size, rotation }: { size: number; rotation: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 140"
    className="burst-flower burst-lily"
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <defs>
      <linearGradient id={`burstLilyGrad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fff5f5" stopOpacity="1" />
        <stop offset="100%" stopColor="#ffe0e0" stopOpacity="0.8" />
      </linearGradient>
      <filter id={`burstLilyGlow-${size}`}>
        <feGaussianBlur stdDeviation="2" />
      </filter>
    </defs>
    {Array.from({ length: 6 }).map((_, i) => (
      <ellipse
        key={i}
        cx="60"
        cy="25"
        rx="12"
        ry="32"
        fill="#fff5f5"
        opacity={0.9}
        transform={`rotate(${i * 60} 60 70)`}
        filter={`url(#burstLilyGlow-${size})`}
      />
    ))}
    <circle cx="60" cy="70" r="10" fill="#ffe0e0" opacity={1} />
    <circle cx="60" cy="70" r="5" fill="#ffcccc" opacity={1} />
  </svg>
);

// Premium Orchid for Burst
const BurstOrchid = ({ size, rotation }: { size: number; rotation: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 110 110"
    className="burst-flower burst-orchid"
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <defs>
      <radialGradient id={`burstOrchidGrad-${size}`} cx="50%" cy="50%">
        <stop offset="0%" stopColor="#e1bee7" stopOpacity="1" />
        <stop offset="100%" stopColor="#ce93d8" stopOpacity="0.7" />
      </radialGradient>
      <filter id={`burstOrchidGlow-${size}`}>
        <feGaussianBlur stdDeviation="2" />
      </filter>
    </defs>
    <path
      d="M 55 20 Q 65 30 70 40 Q 65 50 55 50 Q 45 50 40 40 Q 45 30 55 20 Z"
      fill="#e1bee7"
      opacity={0.9}
      filter={`url(#burstOrchidGlow-${size})`}
    />
    <ellipse cx="55" cy="35" rx="22" ry="14" fill="#ce93d8" opacity={0.9} />
    <ellipse cx="55" cy="45" rx="18" ry="12" fill="#ba68c8" opacity={1} />
    <circle cx="55" cy="55" r="7" fill="#ab47bc" opacity={1} />
  </svg>
);

interface BurstFlowerProps {
  type: "rose" | "lily" | "peony" | "orchid";
  angle: number;
  distance: number;
  size: number;
  delay: number;
  variant?: "pink" | "red" | "white";
}

const BurstFlower = ({ type, angle, distance, size, delay, variant = "pink" }: BurstFlowerProps) => {
  const x = Math.cos(angle) * distance;
  const y = Math.sin(angle) * distance;
  // More natural rotation based on flower type and position
  const baseRotation = angle * (180 / Math.PI);
  const rotation = baseRotation + (type === "rose" ? 0 : type === "lily" ? 45 : type === "peony" ? 90 : 135);

  return (
    <motion.div
      className="absolute burst-flower-item"
      style={{
        left: "50%",
        top: "50%",
        x: x,
        y: y,
        zIndex: 2,
      }}
      initial={{ 
        scale: 0, 
        opacity: 0, 
        rotate: 0,
        x: 0,
        y: 0,
      }}
      animate={{
        scale: [0, 0.4, 0.9, 1.15, 1.05, 1], // More elegant blooming - smoother growth
        opacity: [0, 0.6, 0.95, 1, 0.98, 0.92],
        rotate: rotation + [0, 180, 360, 540],
        x: x,
        y: y,
      }}
      transition={{
        duration: 2.5, // Slightly longer for luxury feel
        delay: delay,
        ease: [0.19, 1, 0.22, 1], // More refined easing curve
        times: [0, 0.15, 0.35, 0.65, 0.85, 1], // Perfect blooming timing
      }}
    >
      {type === "rose" && <BurstRose size={size} rotation={0} variant={variant} />}
      {type === "lily" && <BurstLily size={size} rotation={0} />}
      {type === "peony" && <BurstPeony size={size} rotation={0} />}
      {type === "orchid" && <BurstOrchid size={size} rotation={0} />}
    </motion.div>
  );
};

interface FlowerBurstProps {
  isOpen: boolean;
}

const FlowerBurst = ({ isOpen }: FlowerBurstProps) => {
  const [flowers, setFlowers] = useState<Array<{
    type: "rose" | "lily" | "peony" | "orchid";
    angle: number;
    distance: number;
    size: number;
    delay: number;
    variant: "pink" | "red" | "white";
  }>>([]);

  useEffect(() => {
    if (isOpen) {
      const flowerTypes: Array<"rose" | "lily" | "peony" | "orchid"> = ["rose", "lily", "peony", "orchid"];
      const variants: Array<"pink" | "red" | "white"> = ["pink", "red", "white"];

      // Create multiple waves with diverse flower types - professional, elegant, luxury
      const wave1 = Array.from({ length: 60 }, (_, i) => {
        // Distribute flower types evenly for variety (rose, lily, peony, orchid)
        const typeIndex = i % 4;
        const type = flowerTypes[typeIndex];
        const angle = (i / 60) * Math.PI * 2;
        const distance = 200 + Math.random() * 300; // Further spread - more elegant
        const size = 55 + Math.random() * 60; // Slightly larger for luxury feel
        const delay = Math.random() * 0.25; // Tighter timing for smoother effect

        return {
          type,
          angle,
          distance,
          size,
          delay,
          variant: type === "rose" ? variants[Math.floor(Math.random() * variants.length)] : "pink",
        };
      });

      const wave2 = Array.from({ length: 50 }, (_, i) => {
        // Rotate flower types for diversity (lily, peony, orchid, rose)
        const typeIndex = (i + 1) % 4;
        const type = flowerTypes[typeIndex];
        const angle = (i / 50) * Math.PI * 2 + Math.PI / 6; // Better offset for elegant layering
        const distance = 450 + Math.random() * 500; // Much further - luxury spread
        const size = 50 + Math.random() * 55;
        const delay: number = 0.15 + Math.random() * 0.3; // Smoother timing

        return {
          type,
          angle,
          distance,
          size,
          delay,
          variant: type === "rose" ? variants[Math.floor(Math.random() * variants.length)] : "pink",
        };
      });

      const wave3 = Array.from({ length: 40 }, (_, i) => {
        // More variety in outer wave (peony, orchid, rose, lily)
        const typeIndex = (i + 2) % 4;
        const type = flowerTypes[typeIndex];
        const angle = (i / 40) * Math.PI * 2 + Math.PI / 3; // Elegant offset
        const distance = 700 + Math.random() * 600; // Maximum spread - luxury effect
        const size = 45 + Math.random() * 50;
        const delay: number = 0.3 + Math.random() * 0.4; // Perfect timing

        return {
          type,
          angle,
          distance,
          size,
          delay,
          variant: type === "rose" ? variants[Math.floor(Math.random() * variants.length)] : "pink",
        };
      });

      setFlowers([...wave1, ...wave2, ...wave3]);
    } else {
      setFlowers([]);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
      {flowers.map((flower, index) => (
        <BurstFlower
          key={`burst-${index}-${flower.type}-${flower.angle}`}
          {...flower}
        />
      ))}
    </div>
  );
};

export default FlowerBurst;
