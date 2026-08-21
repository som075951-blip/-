import React, { useEffect, useRef } from 'react';

interface ParticleCanvasProps {
  reduceMotion?: boolean;
  theme?: 'gold' | 'rose';
}

interface Particle {
  x: number;
  y: number;
  z: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  type: 'gold-dust' | 'heart' | 'note';
  char?: string;
  rotation: number;
  rotSpeed: number;
}

export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
  reduceMotion = false,
  theme = 'gold',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX - width / 2) * 0.05;
      mouseRef.current.targetY = (e.clientY - height / 2) * 0.05;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.targetX = (e.touches[0].clientX - width / 2) * 0.04;
        mouseRef.current.targetY = (e.touches[0].clientY - height / 2) * 0.04;
      }
    };

    // Gyroscope / Device orientation if available
    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null) {
        mouseRef.current.targetX = (e.gamma || 0) * 1.5;
        mouseRef.current.targetY = ((e.beta || 0) - 45) * 1.2;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('deviceorientation', handleOrientation);

    // Create particles
    const particleCount = reduceMotion ? 18 : 45;
    const particles: Particle[] = [];
    const notes = ['♪', '♫', '♬', '♩', '✨'];

    for (let i = 0; i < particleCount; i++) {
      const typeRand = Math.random();
      let type: Particle['type'] = 'gold-dust';
      let char: string | undefined = undefined;

      if (typeRand > 0.85) {
        type = 'heart';
      } else if (typeRand > 0.65) {
        type = 'note';
        char = notes[Math.floor(Math.random() * notes.length)];
      }

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 2 + 0.5,
        size: Math.random() * (type === 'gold-dust' ? 3 : 14) + 1.5,
        speedX: (Math.random() - 0.5) * (reduceMotion ? 0.15 : 0.4),
        speedY: (Math.random() * -0.5 - 0.2) * (reduceMotion ? 0.2 : 0.8),
        opacity: Math.random() * 0.6 + 0.2,
        type,
        char,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
      });
    }

    const drawHeart = (c: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) => {
      c.save();
      c.translate(x, y);
      c.fillStyle = color;
      c.beginPath();
      const topCurveHeight = size * 0.3;
      c.moveTo(0, topCurveHeight);
      // Top left curve
      c.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
      // Bottom left curve
      c.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.5, 0, size);
      // Bottom right curve
      c.bezierCurveTo(0, (size + topCurveHeight) / 1.5, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
      // Top right curve
      c.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
      c.closePath();
      c.fill();
      c.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reduceMotion) {
          p.x += p.speedX;
          p.y += p.speedY;
          p.rotation += p.rotSpeed;
        }

        // Wrap around boundaries
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;

        const parallaxX = p.x + mouseRef.current.x * p.z;
        const parallaxY = p.y + mouseRef.current.y * p.z;

        if (p.type === 'gold-dust') {
          ctx.save();
          ctx.beginPath();
          ctx.arc(parallaxX, parallaxY, p.size * p.z, 0, Math.PI * 2);
          if (theme === 'rose') {
            ctx.fillStyle = `rgba(255, 140, 170, ${p.opacity})`;
            ctx.shadowColor = '#FF4D6D';
          } else {
            ctx.fillStyle = `rgba(255, 216, 90, ${p.opacity})`;
            ctx.shadowColor = '#F5B72C';
          }
          ctx.shadowBlur = 8 * p.z;
          ctx.fill();
          ctx.restore();
        } else if (p.type === 'heart') {
          ctx.save();
          if (theme === 'rose') {
            ctx.shadowColor = '#FF2E63';
            ctx.shadowBlur = 12;
            drawHeart(ctx, parallaxX, parallaxY, p.size * p.z, `rgba(255, 77, 109, ${p.opacity * 0.85})`);
          } else {
            ctx.shadowColor = '#FF9D35';
            ctx.shadowBlur = 10;
            drawHeart(ctx, parallaxX, parallaxY, p.size * p.z, `rgba(245, 183, 44, ${p.opacity * 0.75})`);
          }
          ctx.restore();
        } else if (p.type === 'note' && p.char) {
          ctx.save();
          ctx.translate(parallaxX, parallaxY);
          ctx.rotate(p.rotation);
          ctx.font = `${Math.floor(p.size * p.z * 1.2)}px sans-serif`;
          if (theme === 'rose') {
            ctx.fillStyle = `rgba(255, 200, 220, ${p.opacity * 0.85})`;
            ctx.shadowColor = '#FF758F';
          } else {
            ctx.fillStyle = `rgba(255, 240, 180, ${p.opacity * 0.8})`;
            ctx.shadowColor = '#F5B72C';
          }
          ctx.shadowBlur = 6;
          ctx.fillText(p.char, 0, 0);
          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('deviceorientation', handleOrientation);
      cancelAnimationFrame(animationFrameId);
    };
  }, [reduceMotion, theme]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-70"
      style={{ willChange: 'transform' }}
    />
  );
};
