import { useEffect, useRef } from 'react';

const HeroVideoBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const WIDTH = window.innerWidth;
    const HEIGHT = window.innerHeight;

    canvas.width = WIDTH;
    canvas.height = HEIGHT;

    // Colors for the animation
    const DARK_BG = '#1a1a3e';
    const PURPLE = '#b537f2';
    const PINK = '#ff006e';
    const CYAN = '#00f5ff';

    let animationFrameId;
    let startTime = Date.now();

    // Particle system
    const particles = [];

    class Particle {
      constructor() {
        this.x = Math.random() * WIDTH;
        this.y = Math.random() * HEIGHT;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.color = [PURPLE, PINK, CYAN][Math.floor(Math.random() * 3)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around
        if (this.x < 0) this.x = WIDTH;
        if (this.x > WIDTH) this.x = 0;
        if (this.y < 0) this.y = HEIGHT;
        if (this.y > HEIGHT) this.y = 0;
      }

      draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Initialize particles
    for (let i = 0; i < 50; i++) {
      particles.push(new Particle());
    }

    // Draw animated lines
    const drawLines = (time) => {
      ctx.save();
      ctx.globalAlpha = 0.1;
      ctx.strokeStyle = CYAN;
      ctx.lineWidth = 1;

      for (let i = 0; i < 5; i++) {
        const y = (time * 20 + i * 100) % HEIGHT;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(WIDTH, y);
        ctx.stroke();
      }

      for (let i = 0; i < 5; i++) {
        const x = (time * 20 + i * 100) % WIDTH;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, HEIGHT);
        ctx.stroke();
      }

      ctx.restore();
    };

    // Draw animated circles
    const drawCircles = (time) => {
      ctx.save();

      for (let i = 0; i < 3; i++) {
        const radius = 100 + i * 150 + Math.sin(time * 0.5 + i) * 50;
        const opacity = 0.05 * (1 - i * 0.2);

        ctx.globalAlpha = opacity;
        ctx.strokeStyle = PURPLE;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(WIDTH / 2, HEIGHT / 2, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = PINK;
        ctx.beginPath();
        ctx.arc(WIDTH / 2, HEIGHT / 2, radius + 30, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    };

    // Draw gradient background
    const drawBackground = () => {
      const gradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
      gradient.addColorStop(0, '#1a1a3e');
      gradient.addColorStop(0.5, '#2d1b4e');
      gradient.addColorStop(1, '#1a1a3e');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Add radial gradient overlay
      const radialGradient = ctx.createRadialGradient(WIDTH / 2, HEIGHT / 2, 0, WIDTH / 2, HEIGHT / 2, Math.sqrt(WIDTH * WIDTH + HEIGHT * HEIGHT) / 2);
      radialGradient.addColorStop(0, 'rgba(181, 55, 242, 0.1)');
      radialGradient.addColorStop(1, 'rgba(26, 26, 62, 0.5)');

      ctx.fillStyle = radialGradient;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
    };

    const animate = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      const time = elapsed;

      // Draw background
      drawBackground();

      // Draw animated elements
      drawLines(time);
      drawCircles(time);

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update();
        particle.draw(ctx);
      });

      // Draw floating shapes
      ctx.save();
      ctx.globalAlpha = 0.15;

      for (let i = 0; i < 3; i++) {
        const x = WIDTH / 2 + Math.sin(time * 0.3 + i) * 200;
        const y = HEIGHT / 2 + Math.cos(time * 0.2 + i) * 150;
        const size = 50 + Math.sin(time * 0.5 + i) * 20;

        // Draw hexagon
        ctx.strokeStyle = i % 2 === 0 ? PURPLE : PINK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let j = 0; j < 6; j++) {
          const angle = (j / 6) * Math.PI * 2;
          const px = x + Math.cos(angle) * size;
          const py = y + Math.sin(angle) * size;
          if (j === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }

      ctx.restore();

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
};

export default HeroVideoBackground;
