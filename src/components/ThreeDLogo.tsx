import React, { useState } from 'react';
import { motion } from 'motion/react';
import { APP_ASSETS } from '../data/songs';

interface ThreeDLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  showText?: boolean;
  language?: 'ar' | 'en';
  onClick?: () => void;
  reduceMotion?: boolean;
  glowColor?: string;
}

export const ThreeDLogo: React.FC<ThreeDLogoProps> = ({
  size = 'md',
  showText = true,
  language = 'ar',
  onClick,
  reduceMotion = false,
}) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-36 h-36 sm:w-44 sm:h-44',
    '2xl': 'w-48 h-48 sm:w-60 sm:h-60',
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !e.currentTarget || typeof e.currentTarget.getBoundingClientRect !== 'function') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 22, y: x * 22 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  return (
    <div
      className="flex items-center gap-3 select-none cursor-pointer perspective-1000"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className={`relative ${sizeClasses[size]} rounded-full preserve-3d`}
        animate={{
          rotateX: reduceMotion ? 0 : tilt.x,
          rotateY: reduceMotion ? 0 : tilt.y,
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Ambient Gold Halo Glow */}
        <div className="absolute -inset-2 bg-gradient-to-r from-[#F5B72C]/40 via-[#FFD85A]/50 to-[#FF9D35]/40 rounded-full blur-md opacity-70 animate-pulse pointer-events-none" />

        {/* 3D Outer Gold Ring Bevel */}
        <div className="relative w-full h-full rounded-full p-[2.5px] bg-gradient-to-tr from-[#FF9D35] via-[#FFD85A] to-[#F5B72C] shadow-[0_8px_20px_rgba(0,0,0,0.6)]">
          {/* Inner Circular Frame */}
          <div className="w-full h-full rounded-full overflow-hidden bg-[#050914] relative shadow-inner">
            <img
              src={APP_ASSETS.logo}
              alt="شمس النهار - Shams Al Nahar Logo"
              className="w-full h-full object-cover object-center"
              loading="eager"
              referrerPolicy="no-referrer"
            />
            {/* Dynamic Glass Shimmer Overlay */}
            <div
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none transition-opacity duration-300"
              style={{
                opacity: isHovered ? 0.6 : 0.25,
                transform: `translateX(${tilt.y * 1.5}%) translateY(${tilt.x * 1.5}%)`,
              }}
            />
          </div>
        </div>
      </motion.div>

      {showText && (
        <div className="flex flex-col">
          <span className="font-bold tracking-wide text-lg sm:text-xl gold-gradient-text drop-shadow-[0_2px_8px_rgba(245,183,44,0.3)]">
            {language === 'ar' ? 'شمس النهار' : 'Shams Al Nahar'}
          </span>
          <span className="text-xs text-amber-200/70 font-light flex items-center gap-1">
            <span>❤️</span>
            <span>{language === 'ar' ? 'أغاني رومانسية خاصة' : 'Special Romantic Songs'}</span>
          </span>
        </div>
      )}
    </div>
  );
};
