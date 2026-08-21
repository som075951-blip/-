import React, { useState } from 'react';
import { motion } from 'motion/react';

interface ThreeDCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  reduceMotion?: boolean;
  intensity?: number;
  glowColor?: string;
}

export const ThreeDCard: React.FC<ThreeDCardProps> = ({
  children,
  className = '',
  onClick,
  reduceMotion = false,
  intensity = 15,
  glowColor = 'rgba(245, 183, 44, 0.25)',
}) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !e.currentTarget || typeof e.currentTarget.getBoundingClientRect !== 'function') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = -((y - centerY) / centerY) * intensity;
    const rotY = ((x - centerX) / centerX) * intensity;

    setRotate({ x: rotX, y: rotY });
    setGlarePosition({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      className="perspective-1000 w-full"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <motion.div
        className={`relative preserve-3d rounded-2xl transition-all duration-200 ${className}`}
        animate={{
          rotateX: reduceMotion ? 0 : rotate.x,
          rotateY: reduceMotion ? 0 : rotate.y,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        style={{
          boxShadow: isHovered
            ? `0 20px 40px -15px ${glowColor}, 0 0 15px ${glowColor}`
            : '0 8px 24px -10px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Dynamic Light Sheen */}
        {!reduceMotion && isHovered && (
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none z-20 transition-opacity duration-300 opacity-40"
            style={{
              background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255, 235, 170, 0.35) 0%, transparent 60%)`,
            }}
          />
        )}

        {children}
      </motion.div>
    </div>
  );
};
