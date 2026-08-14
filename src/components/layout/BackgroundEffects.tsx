"use client";

import { useEffect, useRef, useState } from "react";

export default function BackgroundEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const mouse = { x: null as number | null, y: null as number | null };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      alphaSpeed: number;
      maxAlpha: number;

      constructor(width: number, height: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.15; // Slow, modern floating speed
        this.vy = (Math.random() - 0.5) * 0.15;
        this.radius = Math.random() * 1.2 + 0.5; // Tiny, elegant particles
        this.maxAlpha = Math.random() * 0.35 + 0.15;
        this.alpha = Math.random() * this.maxAlpha;
        this.alphaSpeed = 0.001 + Math.random() * 0.002;
      }

      update(width: number, height: number) {
        this.x += this.vx;
        this.y += this.vy;

        // Subtle boundary bouncing with margin
        const margin = 20;
        if (this.x < -margin || this.x > width + margin) this.vx = -this.vx;
        if (this.y < -margin || this.y > height + margin) this.vy = -this.vy;

        // Keep inside bounds just in case
        if (this.x < -margin * 2) this.x = width + margin;
        if (this.x > width + margin * 2) this.x = -margin;
        if (this.y < -margin * 2) this.y = height + margin;
        if (this.y > height + margin * 2) this.y = -margin;

        // Subtle opacity pulsing (breathing effect)
        this.alpha += this.alphaSpeed;
        if (this.alpha > this.maxAlpha || this.alpha < 0.08) {
          this.alphaSpeed = -this.alphaSpeed;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        // Aurora color: cycle between cyan, violet, pink per particle
        const hues = [
          `rgba(0, 229, 255, ${this.alpha})`,
          `rgba(99, 102, 241, ${this.alpha})`,
          `rgba(236, 72, 153, ${this.alpha})`,
        ];
        context.fillStyle = hues[Math.floor((this.x * 3) / window.innerWidth) % 3];
        context.shadowBlur = this.radius * 4;
        context.shadowColor = "rgba(99, 102, 241, 0.40)"; // Violet glow
        context.fill();
        context.shadowBlur = 0; // Reset shadow for performance
      }
    }

    // High DPI resizing logic
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);

      initParticles(width, height);
    };

    const initParticles = (width: number, height: number) => {
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
      // Adjust particle count for optimal performance
      const count = isMobile ? 30 : isTablet ? 55 : 85;

      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(width, height));
      }
    };

    const drawLines = () => {
      const maxDistance = 95;
      const mouseMaxDistance = 140;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Draw line to mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = p1.x - mouse.x;
          const dy = p1.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseMaxDistance) {
            const alpha = (1 - dist / mouseMaxDistance) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            
            const grad = ctx.createLinearGradient(p1.x, p1.y, mouse.x, mouse.y);
            grad.addColorStop(0, `rgba(0, 229, 255, ${alpha})`);          // Cyan
            grad.addColorStop(1, `rgba(99, 102, 241, ${alpha * 0.5})`);   // Violet
            
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.45;
            ctx.stroke();
          }
        }

        // Draw connections between neighboring particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.08;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`; // Violet
            ctx.lineWidth = 0.35;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update(width, height);
        p.draw(ctx);
      });

      drawLines();

      animationFrameId = requestAnimationFrame(animate);
    };

    // Tracking mouse movements for interactive network connections
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    };

    const handleTouchEnd = () => {
      mouse.x = null;
      mouse.y = null;
    };

    // Accessibility check: disable animations if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    if (!prefersReducedMotion) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseleave", handleMouseLeave);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleTouchEnd);
      animate();
    } else {
      // Draw static nodes and links if reduced motion is requested
      particles.forEach((p) => p.draw(ctx));
      drawLines();
    }

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <>
      {/* Background Deep Midnight Gradient Base */}
      <div className="fixed inset-0 -z-20" style={{ backgroundColor: "var(--bg-dark-1)" }} />

      {/* Floating Ambient Glow Orbs */}
      <div className="glow-orbs-container">
        <div className="glow-orb glow-orb-blue" />
        <div className="glow-orb glow-orb-cyan" />
        <div className="glow-orb glow-orb-violet" />
      </div>

      {/* Faint Digital Grid */}
      <div className="digital-grid" />

      {/* Neural Network Interactive Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 -z-8 pointer-events-none block"
      />
    </>
  );
}