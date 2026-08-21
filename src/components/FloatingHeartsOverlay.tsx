import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface FloatingHeartItem {
  id: string;
  x: number; // percentage across screen 5 - 95
  size: number; // px size 18 - 48
  color: string;
  duration: number;
  delay: number;
  sway: number; // horizontal sway px
  rotation: number;
  type: 'heart' | 'sparkle' | 'rose';
}

interface FloatingHeartsOverlayProps {
  triggerKey: string | number | null; // changes when new song is played
  enabled?: boolean;
  reduceMotion?: boolean;
}

const HEART_COLORS = [
  '#FF2E63', // Rose Red
  '#FF4D6D', // Crimson Pink
  '#FFD85A', // Radiant Gold
  '#F5B72C', // Deep Gold
  '#FF758F', // Soft Rose
  '#FF9D35', // Warm Sunset Amber
  '#FF5E7E', // Coral Love
];

export const FloatingHeartsOverlay: React.FC<FloatingHeartsOverlayProps> = ({
  triggerKey,
  enabled = true,
  reduceMotion = false,
}) => {
  const [hearts, setHearts] = useState<FloatingHeartItem[]>([]);

  const spawnHeartWave = useCallback((count = 14) => {
    if (reduceMotion) count = 5;

    const newHearts: FloatingHeartItem[] = [];
    for (let i = 0; i < count; i++) {
      const typeRand = Math.random();
      const type = typeRand > 0.85 ? 'rose' : typeRand > 0.65 ? 'sparkle' : 'heart';
      
      newHearts.push({
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        x: Math.floor(Math.random() * 85) + 8, // between 8% and 93%
        size: Math.floor(Math.random() * 26) + 20, // 20px to 46px
        color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
        duration: Math.random() * 2.2 + 3.2, // 3.2s to 5.4s
        delay: Math.random() * 0.8, // 0 to 0.8s
        sway: (Math.random() - 0.5) * 70, // -35px to +35px
        rotation: (Math.random() - 0.5) * 45, // -22.5 to +22.5 deg
        type,
      });
    }

    setHearts((prev) => [...prev.slice(-30), ...newHearts]);
  }, [reduceMotion]);

  useEffect(() => {
    if (!triggerKey || !enabled) return;
    spawnHeartWave(16);

    // Secondary soft burst after 500ms
    const timer = setTimeout(() => {
      spawnHeartWave(10);
    }, 550);

    return () => clearTimeout(timer);
  }, [triggerKey, enabled, spawnHeartWave]);

  // Clean up finished hearts periodically
  useEffect(() => {
    if (hearts.length === 0) return;
    const cleanup = setTimeout(() => {
      setHearts((prev) => prev.slice(-15));
    }, 6000);
    return () => clearTimeout(cleanup);
  }, [hearts]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{
              opacity: 0,
              y: '105vh',
              x: `${h.x}vw`,
              scale: 0.3,
              rotate: h.rotation,
            }}
            animate={{
              opacity: [0, 0.95, 0.9, 0],
              y: ['105vh', '70vh', '30vh', '-10vh'],
              x: [
                `${h.x}vw`,
                `calc(${h.x}vw + ${h.sway}px)`,
                `calc(${h.x}vw - ${h.sway * 0.8}px)`,
                `calc(${h.x}vw + ${h.sway * 1.2}px)`,
              ],
              scale: [0.3, 1.2, 1, 0.7],
              rotate: [h.rotation, h.rotation + 15, h.rotation - 15, h.rotation + 25],
            }}
            transition={{
              duration: h.duration,
              delay: h.delay,
              ease: 'easeOut',
            }}
            className="absolute flex items-center justify-center filter drop-shadow-[0_0_12px_rgba(255,216,90,0.6)]"
            style={{
              width: h.size,
              height: h.size,
            }}
          >
            {h.type === 'heart' && (
              <svg
                viewBox="0 0 24 24"
                fill={h.color}
                className="w-full h-full"
                style={{
                  filter: `drop-shadow(0 0 8px ${h.color})`,
                }}
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            )}

            {h.type === 'sparkle' && (
              <svg
                viewBox="0 0 24 24"
                fill={h.color}
                className="w-full h-full"
                style={{
                  filter: `drop-shadow(0 0 10px ${h.color})`,
                }}
              >
                <path d="M12 2L14.39 8.26L21 9.27L16.27 14.14L17.5 21L12 17.77L6.5 21L7.73 14.14L3 9.27L9.61 8.26L12 2Z" />
              </svg>
            )}

            {h.type === 'rose' && (
              <span
                className="text-lg select-none"
                style={{
                  filter: 'drop-shadow(0 0 8px #FF2E63)',
                }}
              >
                🌹
              </span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
