import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

// Premium Rose SVG - Full Bloom
const PremiumRose = ({ size, opacity, id, variant = "pink" }: { 
  size: number; 
  opacity: number; 
  id: string;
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
      viewBox="0 0 200 200"
      className="premium-flower premium-rose"
      style={{ opacity }}
    >
      <defs>
        <radialGradient id={`roseGrad-${id}`} cx="50%" cy="50%">
          <stop offset="0%" stopColor={c.center} stopOpacity="0.9" />
          <stop offset="50%" stopColor={c.inner} stopOpacity="0.7" />
          <stop offset="100%" stopColor={c.outer} stopOpacity="0.4" />
        </radialGradient>
        <filter id={`roseGlow-${id}`}>
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Outer layer - 8 petals */}
      <ellipse cx="100" cy="40" rx="25" ry="35" fill={c.outer} opacity={0.6} transform="rotate(0 100 100)" />
      <ellipse cx="100" cy="40" rx="25" ry="35" fill={c.outer} opacity={0.6} transform="rotate(45 100 100)" />
      <ellipse cx="100" cy="40" rx="25" ry="35" fill={c.outer} opacity={0.6} transform="rotate(90 100 100)" />
      <ellipse cx="100" cy="40" rx="25" ry="35" fill={c.outer} opacity={0.6} transform="rotate(135 100 100)" />
      <ellipse cx="100" cy="40" rx="25" ry="35" fill={c.outer} opacity={0.6} transform="rotate(180 100 100)" />
      <ellipse cx="100" cy="40" rx="25" ry="35" fill={c.outer} opacity={0.6} transform="rotate(225 100 100)" />
      <ellipse cx="100" cy="40" rx="25" ry="35" fill={c.outer} opacity={0.6} transform="rotate(270 100 100)" />
      <ellipse cx="100" cy="40" rx="25" ry="35" fill={c.outer} opacity={0.6} transform="rotate(315 100 100)" />
      {/* Middle layer - 6 petals */}
      <ellipse cx="100" cy="60" rx="20" ry="28" fill={c.mid} opacity={0.7} transform="rotate(30 100 100)" />
      <ellipse cx="100" cy="60" rx="20" ry="28" fill={c.mid} opacity={0.7} transform="rotate(90 100 100)" />
      <ellipse cx="100" cy="60" rx="20" ry="28" fill={c.mid} opacity={0.7} transform="rotate(150 100 100)" />
      <ellipse cx="100" cy="60" rx="20" ry="28" fill={c.mid} opacity={0.7} transform="rotate(210 100 100)" />
      <ellipse cx="100" cy="60" rx="20" ry="28" fill={c.mid} opacity={0.7} transform="rotate(270 100 100)" />
      <ellipse cx="100" cy="60" rx="20" ry="28" fill={c.mid} opacity={0.7} transform="rotate(330 100 100)" />
      {/* Inner layer */}
      <circle cx="100" cy="100" r="30" fill={`url(#roseGrad-${id})`} opacity={0.8} />
      <circle cx="100" cy="100" r="20" fill={c.inner} opacity={0.9} />
      <circle cx="100" cy="100" r="12" fill={c.center} opacity={1} />
    </svg>
  );
};

// Premium Peony SVG - Full Bloom
const PremiumPeony = ({ size, opacity, id }: { size: number; opacity: number; id: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    className="premium-flower premium-peony"
    style={{ opacity }}
  >
    <defs>
      <radialGradient id={`peonyGrad-${id}`} cx="50%" cy="50%">
        <stop offset="0%" stopColor="#ffb3d9" stopOpacity="0.9" />
        <stop offset="50%" stopColor="#ff99cc" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#ffb3e6" stopOpacity="0.4" />
      </radialGradient>
    </defs>
    {/* Multiple layers of ruffled petals */}
    {Array.from({ length: 12 }).map((_, i) => (
      <ellipse
        key={i}
        cx="100"
        cy="30"
        rx={20 + i * 2}
        ry={25 + i * 3}
        fill="#ffb3d9"
        opacity={0.5 - i * 0.03}
        transform={`rotate(${i * 30} 100 100)`}
      />
    ))}
    <circle cx="100" cy="100" r="35" fill={`url(#peonyGrad-${id})`} opacity={0.8} />
    <circle cx="100" cy="100" r="25" fill="#ff99cc" opacity={0.9} />
    <circle cx="100" cy="100" r="15" fill="#ff80b3" opacity={1} />
  </svg>
);

// Premium Lily SVG
const PremiumLily = ({ size, opacity, id }: { size: number; opacity: number; id: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    className="premium-flower premium-lily"
    style={{ opacity }}
  >
    <defs>
      <linearGradient id={`lilyGrad-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fff5f5" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#ffe0e0" stopOpacity="0.6" />
      </linearGradient>
    </defs>
    {/* 6 elegant petals */}
    <ellipse cx="100" cy="50" rx="18" ry="50" fill="#fff5f5" opacity={0.8} transform="rotate(0 100 100)" />
    <ellipse cx="100" cy="50" rx="18" ry="50" fill="#fff5f5" opacity={0.8} transform="rotate(60 100 100)" />
    <ellipse cx="100" cy="50" rx="18" ry="50" fill="#fff5f5" opacity={0.8} transform="rotate(120 100 100)" />
    <ellipse cx="100" cy="50" rx="18" ry="50" fill="#fff5f5" opacity={0.8} transform="rotate(180 100 100)" />
    <ellipse cx="100" cy="50" rx="18" ry="50" fill="#fff5f5" opacity={0.8} transform="rotate(240 100 100)" />
    <ellipse cx="100" cy="50" rx="18" ry="50" fill="#fff5f5" opacity={0.8} transform="rotate(300 100 100)" />
    {/* Center */}
    <circle cx="100" cy="100" r="12" fill="#ffe0e0" opacity={0.9} />
    <circle cx="100" cy="100" r="6" fill="#ffcccc" opacity={1} />
  </svg>
);

// Premium Orchid SVG
const PremiumOrchid = ({ size, opacity, id }: { size: number; opacity: number; id: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    className="premium-flower premium-orchid"
    style={{ opacity }}
  >
    <defs>
      <radialGradient id={`orchidGrad-${id}`} cx="50%" cy="50%">
        <stop offset="0%" stopColor="#e1bee7" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#ce93d8" stopOpacity="0.5" />
      </radialGradient>
    </defs>
    {/* Orchid petals - unique shape */}
    <path d="M 100 40 Q 120 60 130 80 Q 120 100 100 100 Q 80 100 70 80 Q 80 60 100 40 Z" fill="#e1bee7" opacity={0.7} />
    <ellipse cx="100" cy="70" rx="25" ry="15" fill="#ce93d8" opacity={0.8} />
    <ellipse cx="100" cy="90" rx="20" ry="12" fill="#ba68c8" opacity={0.9} />
    <circle cx="100" cy="100" r="8" fill="#ab47bc" opacity={1} />
  </svg>
);

// Premium Cherry Blossom SVG
const PremiumCherryBlossom = ({ size, opacity, id }: { size: number; opacity: number; id: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 200 200"
    className="premium-flower premium-cherry"
    style={{ opacity }}
  >
    <defs>
      <radialGradient id={`cherryGrad-${id}`} cx="50%" cy="50%">
        <stop offset="0%" stopColor="#ffb3d9" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#ff99cc" stopOpacity="0.4" />
      </radialGradient>
    </defs>
    {/* 5 delicate petals */}
    <ellipse cx="100" cy="40" rx="15" ry="25" fill="#ffb3d9" opacity={0.7} transform="rotate(0 100 100)" />
    <ellipse cx="100" cy="40" rx="15" ry="25" fill="#ffb3d9" opacity={0.7} transform="rotate(72 100 100)" />
    <ellipse cx="100" cy="40" rx="15" ry="25" fill="#ffb3d9" opacity={0.7} transform="rotate(144 100 100)" />
    <ellipse cx="100" cy="40" rx="15" ry="25" fill="#ffb3d9" opacity={0.7} transform="rotate(216 100 100)" />
    <ellipse cx="100" cy="40" rx="15" ry="25" fill="#ffb3d9" opacity={0.7} transform="rotate(288 100 100)" />
    {/* Center */}
    <circle cx="100" cy="100" r="20" fill={`url(#cherryGrad-${id})`} opacity={0.8} />
    <circle cx="100" cy="100" r="12" fill="#ff99cc" opacity={0.9} />
    <circle cx="100" cy="100" r="6" fill="#ff80b3" opacity={1} />
  </svg>
);

interface FlowerProps {
  type: "rose" | "peony" | "lily" | "orchid" | "cherry";
  x: number;
  y: number;
  size: number;
  rotation: number;
  delay: number;
  duration: number;
  layer: "background" | "mid" | "foreground";
  variant?: "pink" | "red" | "white";
}

const PremiumFlower = ({
  type,
  x,
  y,
  size,
  rotation,
  delay,
  duration,
  layer,
  variant = "pink",
}: FlowerProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const flowerId = `${type}-${x}-${y}-${size}-${layer}`;

  // Layer-specific opacity
  const baseOpacity = layer === "background" ? 0.15 : layer === "mid" ? 0.4 : 0.6;
  const hoverOpacity = layer === "background" ? 0.25 : layer === "mid" ? 0.6 : 0.9;
  
  // Create unique animation variations for each flower
  const animVariation = (x + y + size) % 3;
  const xMovement = animVariation === 0 ? [0, 12, -8, 6, -4, 0] : animVariation === 1 ? [0, -10, 8, -6, 4, 0] : [0, 8, -6, 10, -5, 0];
  const yMovement = animVariation === 0 ? [0, -25, -12, -30, -8, 0] : animVariation === 1 ? [0, -18, -25, -15, -22, 0] : [0, -22, -15, -28, -10, 0];
  const rotateMovement = animVariation === 0 ? [0, 6, -4, 5, -3, 0] : animVariation === 1 ? [0, -5, 4, -6, 3, 0] : [0, 4, -5, 6, -4, 0];

  return (
    <motion.div
      className={`absolute pointer-events-${layer === "foreground" ? "auto" : "none"} cursor-pointer premium-flower-container`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)', // Center the flower on its position point
        zIndex: layer === "background" ? 0 : layer === "mid" ? 1 : 2,
        width: `${size}px`,
        height: `${size}px`,
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{
        opacity: isHovered ? hoverOpacity : baseOpacity,
        scale: isHovered ? 1.15 : [1, 1.06, 0.97, 1.03, 0.99, 1],
        rotate: rotation + (isHovered ? 10 : rotateMovement),
        x: isHovered ? 0 : xMovement,
        y: isHovered ? 0 : yMovement,
      }}
      transition={{
        opacity: {
          duration: 1.5,
          delay: delay * 0.5,
          ease: [0.22, 1, 0.36, 1],
        },
        scale: {
          duration: 5 + (animVariation * 1.5),
          delay: delay,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        },
        rotate: {
          duration: 9 + (animVariation * 2),
          delay: delay,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        },
        x: {
          duration: 11 + (animVariation * 1.5),
          delay: delay,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        },
        y: {
          duration: duration,
          delay: delay,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        },
      }}
      onHoverStart={() => layer === "foreground" && setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={layer === "foreground" ? { scale: 1.2 } : {}}
      whileTap={layer === "foreground" ? { scale: 0.95 } : {}}
    >
      <div className="w-full h-full flex items-center justify-center" style={{ width: `${size}px`, height: `${size}px` }}>
        {type === "rose" && <PremiumRose size={size} opacity={1} id={flowerId} variant={variant} />}
        {type === "peony" && <PremiumPeony size={size} opacity={1} id={flowerId} />}
        {type === "lily" && <PremiumLily size={size} opacity={1} id={flowerId} />}
        {type === "orchid" && <PremiumOrchid size={size} opacity={1} id={flowerId} />}
        {type === "cherry" && <PremiumCherryBlossom size={size} opacity={1} id={flowerId} />}
      </div>

      {/* Glow effect on hover */}
      {isHovered && layer === "foreground" && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              type === "rose"
                ? "radial-gradient(circle, rgba(255, 155, 192, 0.4) 0%, transparent 70%)"
                : type === "peony"
                ? "radial-gradient(circle, rgba(255, 179, 217, 0.4) 0%, transparent 70%)"
                : type === "lily"
                ? "radial-gradient(circle, rgba(255, 245, 245, 0.3) 0%, transparent 70%)"
                : type === "orchid"
                ? "radial-gradient(circle, rgba(225, 190, 231, 0.4) 0%, transparent 70%)"
                : "radial-gradient(circle, rgba(255, 179, 217, 0.4) 0%, transparent 70%)",
            filter: "blur(12px)",
            pointerEvents: "none",
          }}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1.5, opacity: [0, 0.8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
};

interface LayeredFlowersProps {
  section: "hero" | "story" | "footer";
  intensity?: "subtle" | "medium" | "rich";
}

const LayeredFlowers = ({ section, intensity = "medium" }: LayeredFlowersProps) => {
  const [flowers, setFlowers] = useState<Array<FlowerProps>>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-10%" });

  useEffect(() => {
    // Always generate flowers
    const countMap = {
      subtle: { background: 4, mid: 5, foreground: 3 },
      medium: { background: 6, mid: 8, foreground: 4 },
      rich: { background: 10, mid: 14, foreground: 7 },
    };

    const counts = countMap[intensity];
    const flowerTypes: Array<"rose" | "peony" | "lily" | "orchid" | "cherry"> = [
      "rose",
      "peony",
      "lily",
      "orchid",
      "cherry",
    ];
    const variants: Array<"pink" | "red" | "white"> = ["pink", "red", "white"];

    const newFlowers: Array<FlowerProps> = [];

    // Background layer - large, low opacity
    for (let i = 0; i < counts.background; i++) {
      const type = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
      let x, y, size;
      
      if (section === "hero") {
        // Hero: spread across, avoid center, ensure full visibility
        size = 100 + Math.random() * 60;
        const safeMargin = (size / 2) / 10; // Convert pixel size to percentage margin
        x = Math.random() < 0.5 ? 8 + safeMargin + Math.random() * (28 - safeMargin * 2) : 64 + safeMargin + Math.random() * (28 - safeMargin * 2);
        y = 12 + safeMargin + Math.random() * (76 - safeMargin * 2);
        // Ensure flowers stay fully within bounds
        x = Math.max(5 + safeMargin, Math.min(95 - safeMargin, x));
        y = Math.max(5 + safeMargin, Math.min(95 - safeMargin, y));
      } else if (section === "footer") {
        size = 70 + Math.random() * 50;
        const safeMargin = (size / 2) / 10; // Convert pixel size to percentage margin
        x = 12 + safeMargin + Math.random() * (76 - safeMargin * 2);
        y = 12 + safeMargin + Math.random() * (76 - safeMargin * 2);
        // Ensure flowers stay fully within bounds
        x = Math.max(8 + safeMargin, Math.min(92 - safeMargin, x));
        y = Math.max(8 + safeMargin, Math.min(92 - safeMargin, y));
      } else {
        // Story: corners and edges, but ensure full visibility
        size = 80 + Math.random() * 60;
        const safeMargin = Math.max(8, (size / 2) / 10); // Convert pixel size to percentage margin, minimum 8%
        const corner = Math.floor(Math.random() * 4);
        if (corner === 0) {
          x = safeMargin;
          y = safeMargin;
        } else if (corner === 1) {
          x = 100 - safeMargin;
          y = safeMargin;
        } else if (corner === 2) {
          x = safeMargin;
          y = 100 - safeMargin;
        } else {
          x = 100 - safeMargin;
          y = 100 - safeMargin;
        }
        // Add small random offset but keep within safe bounds
        const offsetRange = Math.min(12, safeMargin * 0.5);
        x += (Math.random() - 0.5) * offsetRange;
        y += (Math.random() - 0.5) * offsetRange;
        // Ensure flowers stay fully within bounds
        x = Math.max(safeMargin, Math.min(100 - safeMargin, x));
        y = Math.max(safeMargin, Math.min(100 - safeMargin, y));
      }

      newFlowers.push({
        type,
        x,
        y,
        size,
        rotation: Math.random() * 360,
        delay: Math.random() * 2,
        duration: 12 + Math.random() * 6,
        layer: "background",
        variant: type === "rose" ? variants[Math.floor(Math.random() * variants.length)] : "pink",
      });
    }

    // Mid layer - medium size, medium opacity
    for (let i = 0; i < counts.mid; i++) {
      const type = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
      let x, y, size;
      
      if (section === "hero") {
        size = 60 + Math.random() * 40;
        const safeMargin = (size / 2) / 10; // Convert pixel size to percentage margin
        x = 15 + safeMargin + Math.random() * (70 - safeMargin * 2);
        y = 20 + safeMargin + Math.random() * (60 - safeMargin * 2);
        // Ensure flowers stay fully within bounds
        x = Math.max(8 + safeMargin, Math.min(92 - safeMargin, x));
        y = Math.max(8 + safeMargin, Math.min(92 - safeMargin, y));
      } else if (section === "footer") {
        size = 50 + Math.random() * 40;
        const safeMargin = (size / 2) / 10; // Convert pixel size to percentage margin
        x = 15 + safeMargin + Math.random() * (70 - safeMargin * 2);
        y = 15 + safeMargin + Math.random() * (70 - safeMargin * 2);
        // Ensure flowers stay fully within bounds
        x = Math.max(8 + safeMargin, Math.min(92 - safeMargin, x));
        y = Math.max(8 + safeMargin, Math.min(92 - safeMargin, y));
      } else {
        // Story: along edges but with safe margins
        size = 60 + Math.random() * 45;
        const safeMargin = Math.max(8, (size / 2) / 10); // Convert pixel size to percentage margin
        const edgeMargin = safeMargin;
        if (Math.random() < 0.5) {
          x = Math.random() < 0.5 ? edgeMargin : 100 - edgeMargin;
          y = 20 + safeMargin + Math.random() * (60 - safeMargin * 2);
        } else {
          x = 20 + safeMargin + Math.random() * (60 - safeMargin * 2);
          y = Math.random() < 0.5 ? edgeMargin : 100 - edgeMargin;
        }
        // Ensure flowers stay fully within bounds
        x = Math.max(safeMargin, Math.min(100 - safeMargin, x));
        y = Math.max(safeMargin, Math.min(100 - safeMargin, y));
      }

      newFlowers.push({
        type,
        x,
        y,
        size,
        rotation: Math.random() * 360,
        delay: Math.random() * 2 + 0.5,
        duration: 10 + Math.random() * 4,
        layer: "mid",
        variant: type === "rose" ? variants[Math.floor(Math.random() * variants.length)] : "pink",
      });
    }

    // Foreground layer - smaller, interactive
    for (let i = 0; i < counts.foreground; i++) {
      const type = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
      let x, y, size;
      
      if (section === "hero") {
        size = 45 + Math.random() * 35;
        const safeMargin = (size / 2) / 10; // Convert pixel size to percentage margin
        x = 20 + safeMargin + Math.random() * (60 - safeMargin * 2);
        y = 30 + safeMargin + Math.random() * (40 - safeMargin * 2);
        // Ensure flowers stay fully within bounds
        x = Math.max(10 + safeMargin, Math.min(90 - safeMargin, x));
        y = Math.max(10 + safeMargin, Math.min(90 - safeMargin, y));
      } else if (section === "footer") {
        size = 40 + Math.random() * 30;
        const safeMargin = (size / 2) / 10; // Convert pixel size to percentage margin
        x = 20 + safeMargin + Math.random() * (60 - safeMargin * 2);
        y = 20 + safeMargin + Math.random() * (60 - safeMargin * 2);
        // Ensure flowers stay fully within bounds
        x = Math.max(10 + safeMargin, Math.min(90 - safeMargin, x));
        y = Math.max(10 + safeMargin, Math.min(90 - safeMargin, y));
      } else {
        // Story: near content but not blocking, with safe margins
        size = 45 + Math.random() * 35;
        const safeMargin = (size / 2) / 10; // Convert pixel size to percentage margin
        x = 25 + safeMargin + Math.random() * (50 - safeMargin * 2);
        y = 30 + safeMargin + Math.random() * (40 - safeMargin * 2);
        // Ensure flowers stay fully within bounds
        x = Math.max(10 + safeMargin, Math.min(90 - safeMargin, x));
        y = Math.max(10 + safeMargin, Math.min(90 - safeMargin, y));
      }

      newFlowers.push({
        type,
        x,
        y,
        size,
        rotation: Math.random() * 360,
        delay: Math.random() * 2 + 1,
        duration: 8 + Math.random() * 4,
        layer: "foreground",
        variant: type === "rose" ? variants[Math.floor(Math.random() * variants.length)] : "pink",
      });
    }

    setFlowers(newFlowers);
  }, [section, intensity]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
      style={{ 
        zIndex: section === "hero" ? 5 : 1,
        pointerEvents: 'none', // Don't block interactions, but allow foreground flowers
      }}
    >
      {flowers.map((flower, index) => (
        <motion.div
          key={`${flower.type}-${flower.x}-${flower.y}-${flower.layer}-${index}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: section === "hero" || isInView ? 1 : 0 }}
          transition={{ duration: 1, delay: index * 0.1 }}
        >
          <PremiumFlower {...flower} />
        </motion.div>
      ))}
    </div>
  );
};

export default LayeredFlowers;
