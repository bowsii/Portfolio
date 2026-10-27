import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  color: string;
  hasSpike: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  alpha: number;
  active: boolean;
}

const Background3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animIdRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX / width - 0.5) * 40;
      mouseRef.current.targetY = (e.clientY / height - 0.5) * 40;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Warm palette starlight colors
    const starColors = [
      '244, 239, 234', // warm cream
      '255, 248, 238', // champagne starlight
      '201, 155, 109', // golden bronze
      '225, 205, 178', // soft amber
    ];

    // Generate gazing stars
    const STAR_COUNT = 180;
    const stars: Star[] = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.8 + 0.6,
        baseAlpha: Math.random() * 0.5 + 0.25,
        twinkleSpeed: Math.random() * 1.8 + 0.8,
        phase: Math.random() * Math.PI * 2,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        hasSpike: Math.random() > 0.82, // subtle 4-point sparkle on prominent stars
      });
    }

    // Pool of comets falling from high in the sky
    const COMET_POOL_SIZE = 4;
    const comets: ShootingStar[] = Array.from({ length: COMET_POOL_SIZE }, () => ({
      x: 0,
      y: 0,
      length: 0,
      speed: 0,
      angle: 0,
      alpha: 0,
      active: false,
    }));

    const triggerComet = () => {
      const comet = comets.find((c) => !c.active);
      if (!comet) return;
      // High in the background: spawns above the viewport or at the very top edge
      comet.x = Math.random() * (width * 1.15) - width * 0.08;
      comet.y = Math.random() * -70 - 10; // Spawns above viewport top edge
      comet.length = Math.random() * 110 + 130; // Longer majestic comet tail
      comet.speed = Math.random() * 7 + 12;
      comet.angle = Math.PI * 0.25 + (Math.random() * 0.16 - 0.08); // ~45 deg down-right
      comet.alpha = 1;
      comet.active = true;
    };

    // Trigger initial high comet immediately, then frequent falls
    setTimeout(triggerComet, 800);
    const cometInterval = setInterval(() => {
      triggerComet();
    }, 2800);

    let time = 0;

    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse parallax
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const parallaxX = mouseRef.current.x;
      const parallaxY = mouseRef.current.y;

      // ==========================================
      // 1. ANIMATED AURORA BOREALIS WAVES
      // ==========================================
      // Aurora Ribbon 1: Upper-Right Golden Amber / Warm Bronze
      ctx.save();
      const auroraGrad1 = ctx.createLinearGradient(0, 0, width, height * 0.7);
      auroraGrad1.addColorStop(0, 'rgba(0, 0, 0, 0)');
      auroraGrad1.addColorStop(0.3, 'rgba(201, 155, 109, 0.13)'); // warm amber
      auroraGrad1.addColorStop(0.6, 'rgba(168, 110, 60, 0.10)'); // deep mocha bronze
      auroraGrad1.addColorStop(0.85, 'rgba(74, 130, 120, 0.07)'); // faint emerald aurora tint
      auroraGrad1.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = auroraGrad1;
      ctx.beginPath();
      ctx.moveTo(0, 0);

      // Undulating sine wave path for Aurora 1
      for (let x = 0; x <= width; x += 30) {
        const wave1 = Math.sin(x * 0.003 + time * 0.5 + parallaxX * 0.02) * 55;
        const wave2 = Math.cos(x * 0.0015 - time * 0.35) * 40;
        const y = height * 0.28 + wave1 + wave2;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Aurora Ribbon 2: Upper-Left & Mid-Sky Ethereal Veil
      ctx.save();
      const auroraGrad2 = ctx.createLinearGradient(width * 0.2, 0, width * 0.9, height * 0.65);
      auroraGrad2.addColorStop(0, 'rgba(0, 0, 0, 0)');
      auroraGrad2.addColorStop(0.25, 'rgba(74, 138, 125, 0.08)'); // soft boreal teal
      auroraGrad2.addColorStop(0.55, 'rgba(215, 170, 125, 0.12)'); // warm golden champagne
      auroraGrad2.addColorStop(0.8, 'rgba(125, 75, 45, 0.08)'); // warm espresso
      auroraGrad2.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = auroraGrad2;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.45);

      for (let x = 0; x <= width; x += 35) {
        const waveA = Math.sin(x * 0.0025 - time * 0.45 + parallaxX * 0.015) * 65;
        const waveB = Math.sin(x * 0.005 + time * 0.7) * 30;
        const y = height * 0.42 + waveA + waveB;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, 0);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Aurora Ribbon 3: Lower-Sky Emerald & Champagne Glow
      ctx.save();
      const auroraGrad3 = ctx.createLinearGradient(0, height * 0.4, width, height);
      auroraGrad3.addColorStop(0, 'rgba(0, 0, 0, 0)');
      auroraGrad3.addColorStop(0.35, 'rgba(74, 138, 125, 0.07)'); // emerald aurora
      auroraGrad3.addColorStop(0.65, 'rgba(201, 155, 109, 0.10)'); // warm bronze
      auroraGrad3.addColorStop(0.9, 'rgba(168, 110, 60, 0.06)');
      auroraGrad3.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = auroraGrad3;
      ctx.beginPath();
      ctx.moveTo(0, height);

      for (let x = 0; x <= width; x += 35) {
        const waveC = Math.sin(x * 0.002 + time * 0.4 - parallaxX * 0.015) * 50;
        const waveD = Math.cos(x * 0.003 - time * 0.3) * 35;
        const y = height * 0.72 + waveC + waveD;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // ==========================================
      // 2. GAZING STARS (TWINKLE & PARALLAX)
      // ==========================================
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        // Individual twinkle phase
        const twinkle = Math.sin(time * s.twinkleSpeed + s.phase);
        const currentAlpha = Math.max(0.12, Math.min(0.9, s.baseAlpha + twinkle * 0.35));

        // Parallax position
        const posX = (s.x + parallaxX * (s.size * 0.4) + width) % width;
        const posY = (s.y + parallaxY * (s.size * 0.4) + height) % height;

        // Draw star dot
        ctx.fillStyle = `rgba(${s.color}, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(posX, posY, s.size, 0, Math.PI * 2);
        ctx.fill();

        // 4-point gaze sparkle on prominent stars when bright
        if (s.hasSpike && currentAlpha > 0.6) {
          ctx.strokeStyle = `rgba(${s.color}, ${(currentAlpha - 0.4) * 0.5})`;
          ctx.lineWidth = 0.5;
          const spikeLen = s.size * 4;

          ctx.beginPath();
          ctx.moveTo(posX - spikeLen, posY);
          ctx.lineTo(posX + spikeLen, posY);
          ctx.moveTo(posX, posY - spikeLen);
          ctx.lineTo(posX, posY + spikeLen);
          ctx.stroke();
        }
      }

      // ==========================================
      // 3. FALLING COMETS (HIGH SKY SWEEP)
      // ==========================================
      for (let i = 0; i < comets.length; i++) {
        const c = comets[i];
        if (!c.active) continue;

        c.x += Math.cos(c.angle) * c.speed;
        c.y += Math.sin(c.angle) * c.speed;
        c.alpha -= 0.012;

        if (c.alpha <= 0 || c.x > width + 100 || c.y > height + 100) {
          c.active = false;
        } else {
          ctx.save();
          const tailX = c.x - Math.cos(c.angle) * c.length;
          const tailY = c.y - Math.sin(c.angle) * c.length;

          // Outer soft atmospheric glow
          const glowGrad = ctx.createLinearGradient(tailX, tailY, c.x, c.y);
          glowGrad.addColorStop(0, 'rgba(201, 155, 109, 0)');
          glowGrad.addColorStop(0.6, `rgba(244, 239, 234, ${c.alpha * 0.35})`);
          glowGrad.addColorStop(1, `rgba(255, 255, 255, ${c.alpha * 0.95})`);

          ctx.strokeStyle = glowGrad;
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(c.x, c.y);
          ctx.stroke();

          // Inner bright white laser core
          ctx.strokeStyle = `rgba(255, 255, 255, ${c.alpha})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(tailX + (c.x - tailX) * 0.35, tailY + (c.y - tailY) * 0.35);
          ctx.lineTo(c.x, c.y);
          ctx.stroke();

          // Comet head flare & sparkle
          ctx.fillStyle = `rgba(255, 255, 255, ${c.alpha})`;
          ctx.beginPath();
          ctx.arc(c.x, c.y, 2.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
      }

      animIdRef.current = requestAnimationFrame(render);
    };

    animIdRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(cometInterval);
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-80 mix-blend-screen"
      style={{ willChange: 'transform' }}
    />
  );
};

export default Background3D;
