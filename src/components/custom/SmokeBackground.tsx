import React, { useEffect, useRef } from 'react';

interface Props {
  className?: string;
  density?: number;
  color?: string;
}

const SmokeBackground: React.FC<Props> = ({ className = '', density = 12, color = '184, 100, 45' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setSize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
    };
    setSize();
    window.addEventListener('resize', setSize);

    type Wisp = { x: number; y: number; r: number; vy: number; vx: number; life: number; maxLife: number };
    const wisps: Wisp[] = [];

    const spawn = (): Wisp => ({
      x: Math.random() * canvas.width,
      y: canvas.height + 50,
      r: 80 + Math.random() * 120,
      vy: -0.3 - Math.random() * 0.4,
      vx: (Math.random() - 0.5) * 0.2,
      life: 0,
      maxLife: 600 + Math.random() * 400,
    });

    for (let i = 0; i < density; i++) {
      const w = spawn();
      w.y = Math.random() * canvas.height;
      w.life = Math.random() * w.maxLife;
      wisps.push(w);
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      wisps.forEach((w, i) => {
        w.x += w.vx;
        w.y += w.vy;
        w.life += 1;
        const alpha = Math.sin((w.life / w.maxLife) * Math.PI) * 0.08;
        const g = ctx.createRadialGradient(w.x, w.y, 0, w.x, w.y, w.r);
        g.addColorStop(0, `rgba(${color}, ${alpha})`);
        g.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.fill();
        if (w.life > w.maxLife || w.y < -100) wisps[i] = spawn();
      });
      rafRef.current = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', setSize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [density, color]);

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
};

export default SmokeBackground;
