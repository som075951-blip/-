import React from 'react';
import { motion } from 'motion/react';

interface AudioVisualizerProps {
  isPlaying: boolean;
  reduceMotion?: boolean;
  barsCount?: number;
  variant?: 'bars' | 'circular' | 'wave';
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  isPlaying,
  reduceMotion = false,
  barsCount = 24,
  variant = 'bars',
}) => {
  if (variant === 'circular') {
    return (
      <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center pointer-events-none">
        {/* Pulsing Outer Rings */}
        <motion.div
          className="absolute inset-0 rounded-full border border-[#F5B72C]/30"
          animate={{
            scale: isPlaying && !reduceMotion ? [1, 1.18, 1] : 1,
            opacity: isPlaying ? [0.3, 0.7, 0.3] : 0.2,
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute -inset-4 rounded-full border border-[#FFD85A]/20"
          animate={{
            scale: isPlaying && !reduceMotion ? [1, 1.25, 1] : 1,
            opacity: isPlaying ? [0.2, 0.5, 0.2] : 0.1,
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.4,
          }}
        />

        {/* Circular Radial Frequency Rays */}
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i / 16) * 360;
          return (
            <motion.div
              key={i}
              className="absolute w-1 origin-bottom rounded-full bg-gradient-to-t from-[#F5B72C] to-[#FFD85A]"
              style={{
                height: '24px',
                transform: `rotate(${angle}deg) translateY(-85px)`,
              }}
              animate={{
                scaleY: isPlaying && !reduceMotion ? [0.6, 1.6, 0.4, 1.2, 0.8] : 0.4,
                opacity: isPlaying ? [0.4, 0.9, 0.5] : 0.2,
              }}
              transition={{
                duration: 1.2 + (i % 4) * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: (i * 0.08) % 1,
              }}
            />
          );
        })}
      </div>
    );
  }

  if (variant === 'wave') {
    return (
      <div className="flex items-center justify-center gap-1.5 h-8">
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.span
            key={i}
            className="w-1 bg-gradient-to-t from-[#FF9D35] via-[#FFD85A] to-[#FFF6D5] rounded-full shadow-[0_0_8px_#F5B72C]"
            animate={{
              height: isPlaying && !reduceMotion ? ['4px', `${Math.sin(i) * 16 + 18}px`, '6px'] : '4px',
            }}
            transition={{
              duration: 0.7 + (i % 3) * 0.2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.1,
            }}
          />
        ))}
      </div>
    );
  }

  // Default 'bars'
  return (
    <div className="flex items-end justify-center gap-[3px] sm:gap-1.5 h-10 px-4">
      {Array.from({ length: barsCount }).map((_, i) => {
        const heightPattern = ((i * 7) % 24) + 8;
        return (
          <motion.div
            key={i}
            className="w-1 sm:w-1.5 rounded-full bg-gradient-to-t from-[#F5B72C] via-[#FFD85A] to-white/90 shadow-[0_0_6px_rgba(245,183,44,0.4)]"
            animate={{
              height: isPlaying && !reduceMotion
                ? [`${Math.max(4, heightPattern * 0.3)}px`, `${Math.min(36, heightPattern * 1.5)}px`, `${Math.max(4, heightPattern * 0.5)}px`]
                : '4px',
              opacity: isPlaying ? 0.9 : 0.3,
            }}
            transition={{
              duration: 0.6 + ((i * 3) % 7) * 0.1,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: (i * 0.05) % 0.8,
            }}
          />
        );
      })}
    </div>
  );
};
