import { motion } from "framer-motion";

const CenterpieceBloom = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 1 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.12, scale: 1 }}
        transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Large Rose Centerpiece */}
        <svg
          width="400"
          height="400"
          viewBox="0 0 400 400"
          className="centerpiece-rose"
        >
          <defs>
            <radialGradient id="centerpieceGrad" cx="50%" cy="50%">
              <stop offset="0%" stopColor="#ff6b9d" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#ff9eb5" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#ffb3c6" stopOpacity="0.1" />
            </radialGradient>
            <filter id="centerpieceBlur">
              <feGaussianBlur stdDeviation="8" />
            </filter>
          </defs>
          {/* Large outer petals */}
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="200"
              cy="80"
              rx="50"
              ry="70"
              fill="url(#centerpieceGrad)"
              opacity={0.4}
              transform={`rotate(${i * 30} 200 200)`}
              filter="url(#centerpieceBlur)"
            />
          ))}
          {/* Middle layer */}
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse
              key={`mid-${i}`}
              cx="200"
              cy="120"
              rx="40"
              ry="55"
              fill="url(#centerpieceGrad)"
              opacity={0.5}
              transform={`rotate(${i * 45} 200 200)`}
              filter="url(#centerpieceBlur)"
            />
          ))}
          {/* Inner core */}
          <circle cx="200" cy="200" r="80" fill="url(#centerpieceGrad)" opacity={0.6} filter="url(#centerpieceBlur)" />
          <circle cx="200" cy="200" r="50" fill="url(#centerpieceGrad)" opacity={0.7} filter="url(#centerpieceBlur)" />
          <circle cx="200" cy="200" r="30" fill="url(#centerpieceGrad)" opacity={0.8} filter="url(#centerpieceBlur)" />
        </svg>

        {/* Subtle floating animation - more flowing */}
        <motion.div
          animate={{
            y: [0, -25, -10, -30, -5, 0],
            rotate: [0, 8, -6, 5, -4, 0],
            scale: [1, 1.08, 0.98, 1.05, 0.99, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0"
        />
      </motion.div>
    </div>
  );
};

export default CenterpieceBloom;
