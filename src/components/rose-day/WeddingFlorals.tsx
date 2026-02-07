import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

// Floral Arch SVG Component - Enhanced for visibility
const FloralArch = ({ width, height, opacity }: { width: number; height: number; opacity: number }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 600 400"
    className="wedding-arch"
    style={{ opacity }}
  >
    <defs>
      <radialGradient id="archGradient" cx="50%" cy="50%">
        <stop offset="0%" stopColor="#ffb3c6" stopOpacity="0.7" />
        <stop offset="50%" stopColor="#ff9eb5" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#ff6b9d" stopOpacity="0.3" />
      </radialGradient>
      <filter id="archBlur">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
    {/* Arch structure with flowers - More prominent */}
    <path
      d="M 50 350 Q 150 200 300 180 Q 450 200 550 350"
      stroke="url(#archGradient)"
      strokeWidth="80"
      fill="none"
      filter="url(#archBlur)"
      opacity={0.6}
    />
    {/* Decorative flowers along arch - More visible */}
    {Array.from({ length: 16 }).map((_, i) => {
      const t = i / 15;
      const x = 50 + (550 - 50) * t;
      const y = 350 - (350 - 180) * (1 - Math.pow(2 * t - 1, 2));
      return (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r={28 + Math.sin(i) * 10}
            fill="#ffb3c6"
            opacity={0.5}
            filter="url(#archBlur)"
          />
          <circle
            cx={x}
            cy={y}
            r={18 + Math.sin(i) * 6}
            fill="#ff9eb5"
            opacity={0.6}
          />
        </g>
      );
    })}
  </svg>
);

// Floral Garland SVG Component - Enhanced for visibility
const FloralGarland = ({ width, opacity, position }: { width: number; opacity: number; position: "top" | "bottom" | "left" | "right" }) => {
  const isVertical = position === "left" || position === "right";
  const viewBox = isVertical ? "0 0 100 600" : "0 0 600 100";
  
  return (
    <svg
      width={isVertical ? 120 : width}
      height={isVertical ? 600 : 120}
      viewBox={viewBox}
      className="wedding-garland"
      style={{ opacity }}
    >
      <defs>
        <linearGradient id={`garlandGrad-${position}`} x1="0%" y1="0%" x2={isVertical ? "0%" : "100%"} y2={isVertical ? "100%" : "0%"}>
          <stop offset="0%" stopColor="#ffb3c6" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#ff9eb5" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffb3d9" stopOpacity="0.55" />
        </linearGradient>
        <filter id={`garlandBlur-${position}`}>
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
      {isVertical ? (
        <>
          <path
            d="M 50 0 Q 60 100 50 200 Q 40 300 50 400 Q 60 500 50 600"
            stroke={`url(#garlandGrad-${position})`}
            strokeWidth="35"
            fill="none"
            filter={`url(#garlandBlur-${position})`}
            opacity={0.7}
          />
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i}>
              <circle
                cx={50 + Math.sin(i) * 12}
                cy={i * 50}
                r={20 + Math.cos(i) * 8}
                fill="#ffb3c6"
                opacity={0.5}
                filter={`url(#garlandBlur-${position})`}
              />
              <circle
                cx={50 + Math.sin(i) * 12}
                cy={i * 50}
                r={12 + Math.cos(i) * 4}
                fill="#ff9eb5"
                opacity={0.6}
              />
            </g>
          ))}
        </>
      ) : (
        <>
          <path
            d="M 0 50 Q 100 40 200 50 Q 300 60 400 50 Q 500 40 600 50"
            stroke={`url(#garlandGrad-${position})`}
            strokeWidth="35"
            fill="none"
            filter={`url(#garlandBlur-${position})`}
            opacity={0.7}
          />
          {Array.from({ length: 14 }).map((_, i) => (
            <g key={i}>
              <circle
                cx={i * 43}
                cy={50 + Math.cos(i) * 12}
                r={20 + Math.sin(i) * 8}
                fill="#ffb3c6"
                opacity={0.5}
                filter={`url(#garlandBlur-${position})`}
              />
              <circle
                cx={i * 43}
                cy={50 + Math.cos(i) * 12}
                r={12 + Math.sin(i) * 4}
                fill="#ff9eb5"
                opacity={0.6}
              />
            </g>
          ))}
        </>
      )}
    </svg>
  );
};

// Cascading Bouquet SVG Component - Enhanced for visibility
const CascadingBouquet = ({ width, height, opacity }: { width: number; height: number; opacity: number }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 400 500"
    className="wedding-bouquet"
    style={{ opacity }}
  >
    <defs>
      <radialGradient id="bouquetGradient" cx="50%" cy="30%">
        <stop offset="0%" stopColor="#ffb3c6" stopOpacity="0.7" />
        <stop offset="50%" stopColor="#ff9eb5" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#ffb3d9" stopOpacity="0.35" />
      </radialGradient>
      <filter id="bouquetBlur">
        <feGaussianBlur stdDeviation="3" />
      </filter>
    </defs>
    {/* Main bouquet cluster - More prominent */}
    <circle cx="200" cy="150" r="100" fill="url(#bouquetGradient)" filter="url(#bouquetBlur)" opacity={0.8} />
    <circle cx="200" cy="150" r="75" fill="#ffb3c6" opacity={0.5} filter="url(#bouquetBlur)" />
    <circle cx="200" cy="150" r="50" fill="#ff9eb5" opacity={0.6} filter="url(#bouquetBlur)" />
    <circle cx="200" cy="150" r="30" fill="#ff6b9d" opacity={0.7} />
    
    {/* Cascading flowers - More visible */}
    {Array.from({ length: 8 }).map((_, i) => {
      const angle = (i / 8) * Math.PI * 2;
      const radius = 120;
      const x = 200 + Math.cos(angle) * radius;
      const y = 200 + Math.sin(angle) * radius;
      return (
        <g key={i}>
          <circle
            cx={x}
            cy={y}
            r={32 + Math.sin(i) * 10}
            fill="#ffb3c6"
            opacity={0.5}
            filter="url(#bouquetBlur)"
          />
          <circle
            cx={x}
            cy={y}
            r={20 + Math.sin(i) * 6}
            fill="#ff9eb5"
            opacity={0.6}
          />
          {/* Cascading trail - More visible */}
          <path
            d={`M ${x} ${y} Q ${x + 25} ${y + 120} ${x + 35} ${y + 220}`}
            stroke="#ffb3c6"
            strokeWidth="20"
            fill="none"
            opacity={0.4}
            filter="url(#bouquetBlur)"
          />
        </g>
      );
    })}
  </svg>
);

// Corner Floral Arrangement - Enhanced for visibility
const CornerFloral = ({ size, opacity, corner }: { size: number; opacity: number; corner: "tl" | "tr" | "bl" | "br" }) => {
  const transform = {
    tl: "rotate(0)",
    tr: "rotate(90)",
    bl: "rotate(-90)",
    br: "rotate(180)",
  };
  
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className="wedding-corner"
      style={{ opacity, transform: transform[corner] }}
    >
      <defs>
        <radialGradient id={`cornerGrad-${corner}`} cx="0%" cy="0%">
          <stop offset="0%" stopColor="#ffb3c6" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#ff9eb5" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ff6b9d" stopOpacity="0.3" />
        </radialGradient>
        <filter id={`cornerBlur-${corner}`}>
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
      {/* Corner floral cluster - More prominent */}
      <path
        d="M 0 0 Q 50 30 100 0 Q 150 30 200 0 Q 200 50 200 100"
        stroke={`url(#cornerGrad-${corner})`}
        strokeWidth="30"
        fill="none"
        filter={`url(#cornerBlur-${corner})`}
        opacity={0.7}
      />
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i}>
          <circle
            cx={i * 25}
            cy={Math.sin(i) * 25}
            r={18 + Math.cos(i) * 6}
            fill="#ffb3c6"
            opacity={0.5}
            filter={`url(#cornerBlur-${corner})`}
          />
          <circle
            cx={i * 25}
            cy={Math.sin(i) * 25}
            r={10 + Math.cos(i) * 3}
            fill="#ff9eb5"
            opacity={0.6}
          />
        </g>
      ))}
    </svg>
  );
};

interface WeddingFloralsProps {
  type: "arch" | "garland" | "bouquet" | "corner";
  position?: "top" | "bottom" | "left" | "right" | "tl" | "tr" | "bl" | "br";
  section: "hero" | "story" | "footer";
  opacity?: number;
}

const WeddingFloralArrangement = ({ type, position = "top", section, opacity = 0.4 }: WeddingFloralsProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-5%" });
  const [isHovered, setIsHovered] = useState(false);

  // Section-specific sizing - Made larger and more prominent
  const sizeMap = {
    hero: { arch: { w: 1000, h: 600 }, garland: 1400, bouquet: { w: 600, h: 700 }, corner: 400 },
    story: { arch: { w: 800, h: 500 }, garland: 1200, bouquet: { w: 500, h: 600 }, corner: 350 },
    footer: { arch: { w: 900, h: 550 }, garland: 1300, bouquet: { w: 550, h: 650 }, corner: 380 },
  };

  const sizes = sizeMap[section];

  // Position styles
  const positionStyles = {
    top: { top: 0, left: "50%", transform: "translateX(-50%)" },
    bottom: { bottom: 0, left: "50%", transform: "translateX(-50%)" },
    left: { left: 0, top: "50%", transform: "translateY(-50%)" },
    right: { right: 0, top: "50%", transform: "translateY(-50%)" },
    tl: { top: 0, left: 0 },
    tr: { top: 0, right: 0 },
    bl: { bottom: 0, left: 0 },
    br: { bottom: 0, right: 0 },
  };

  return (
    <motion.div
      ref={ref}
      className="absolute pointer-events-none wedding-floral-arrangement"
      style={{
        ...positionStyles[position as keyof typeof positionStyles],
        zIndex: section === "hero" ? 3 : 1,
        mixBlendMode: 'normal',
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{
        opacity: isInView ? (isHovered ? Math.min(opacity * 1.3, 0.6) : opacity) : 0,
        scale: isInView ? (isHovered ? 1.08 : 1) : 0.9,
        y: [0, -15, 0],
      }}
      transition={{
        opacity: { duration: 2, ease: [0.22, 1, 0.36, 1] },
        scale: { duration: 0.8, ease: "easeOut" },
        y: {
          duration: 10,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        },
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {type === "arch" && <FloralArch width={sizes.arch.w} height={sizes.arch.h} opacity={1} />}
      {type === "garland" && <FloralGarland width={sizes.garland} opacity={1} position={position as "top" | "bottom" | "left" | "right"} />}
      {type === "bouquet" && <CascadingBouquet width={sizes.bouquet.w} height={sizes.bouquet.h} opacity={1} />}
      {type === "corner" && <CornerFloral size={sizes.corner} opacity={1} corner={position as "tl" | "tr" | "bl" | "br"} />}
    </motion.div>
  );
};

interface WeddingFloralsContainerProps {
  section: "hero" | "story" | "footer";
  arrangements: Array<{ type: "arch" | "garland" | "bouquet" | "corner"; position: string; opacity?: number }>;
}

export const WeddingFloralsContainer = ({ section, arrangements }: WeddingFloralsContainerProps) => {
  return (
    <div 
      className="absolute inset-0 overflow-hidden" 
      style={{ 
        zIndex: section === "hero" ? 3 : 1,
        pointerEvents: 'none',
      }}
    >
      {arrangements.map((arrangement, index) => (
        <WeddingFloralArrangement
          key={`${arrangement.type}-${arrangement.position}-${index}`}
          type={arrangement.type}
          position={arrangement.position as any}
          section={section}
          opacity={arrangement.opacity || 0.2}
        />
      ))}
    </div>
  );
};

export default WeddingFloralArrangement;
