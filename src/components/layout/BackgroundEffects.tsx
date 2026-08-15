"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/* ─── Constants ──────────────────────────────────────────────── */
const PARTICLE_PALETTE: readonly [number, number, number][] = [
  [34,  211, 238], // Cyan
  [59,  130, 246], // Blue
  [139,  92, 246], // Violet
];

/* ─── Particle Class ─────────────────────────────────────────── */
class Particle {
  x: number;
  y: number;
  ox: number; // original x for mouse repel restore
  oy: number; // original y
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  alphaDir: number;
  maxAlpha: number;
  color: readonly [number, number, number];

  constructor(width: number, height: number) {
    this.x   = Math.random() * width;
    this.y   = Math.random() * height;
    this.ox  = this.x;
    this.oy  = this.y;
    this.vx  = (Math.random() - 0.5) * 0.18;
    this.vy  = (Math.random() - 0.5) * 0.18;
    this.radius   = Math.random() * 1.4 + 0.4;
    this.maxAlpha = Math.random() * 0.30 + 0.10;
    this.alpha    = Math.random() * this.maxAlpha;
    this.alphaDir = 0.0012 + Math.random() * 0.0018;
    this.color    = PARTICLE_PALETTE[Math.floor(Math.random() * PARTICLE_PALETTE.length)];
  }

  update(
    width: number,
    height: number,
    mouseX: number | null,
    mouseY: number | null,
    isMobile: boolean
  ) {
    // Natural drift
    this.ox += this.vx;
    this.oy += this.vy;

    // Soft mouse attraction (gentle pull toward cursor, not repulsion)
    if (!isMobile && mouseX !== null && mouseY !== null) {
      const dx = mouseX - this.ox;
      const dy = mouseY - this.oy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const influence = 140; // radius of attraction
      if (dist < influence && dist > 0) {
        const strength = (1 - dist / influence) * 0.016;
        this.x = this.ox + dx * strength * 6;
        this.y = this.oy + dy * strength * 6;
      } else {
        this.x = this.ox;
        this.y = this.oy;
      }
    } else {
      this.x = this.ox;
      this.y = this.oy;
    }

    // Boundary wrap (seamless)
    const margin = 30;
    if (this.ox < -margin)        { this.ox = width  + margin; this.x = this.ox; }
    if (this.ox > width  + margin) { this.ox = -margin;         this.x = this.ox; }
    if (this.oy < -margin)        { this.oy = height + margin;  this.y = this.oy; }
    if (this.oy > height + margin) { this.oy = -margin;          this.y = this.oy; }

    // Breathing alpha
    this.alpha += this.alphaDir;
    if (this.alpha > this.maxAlpha || this.alpha < 0.05) {
      this.alphaDir = -this.alphaDir;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    const [r, g, b] = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${r},${g},${b},${this.alpha})`;
    // shadowBlur removed — too expensive per-particle per-frame (GPU cost).
    // The CSS aurora orbs already provide the glow atmosphere.
    ctx.fill();
  }
}

/* ─── Component ──────────────────────────────────────────────── */
export default function BackgroundEffects() {
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const cursorRef   = useRef<HTMLDivElement>(null);
  const mouseRef    = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });
  const [mounted, setMounted] = useState(false);
  const [aiOpen,  setAiOpen]  = useState(false); // drives extra glow when AI panel opens

  useEffect(() => { setMounted(true); }, []);

  // Listen for custom event from FullScreenAI so we can amplify glow
  useEffect(() => {
    const handleOpen  = () => setAiOpen(true);
    const handleClose = () => setAiOpen(false);
    window.addEventListener("ai-panel-open",  handleOpen);
    window.addEventListener("ai-panel-close", handleClose);
    return () => {
      window.removeEventListener("ai-panel-open",  handleOpen);
      window.removeEventListener("ai-panel-close", handleClose);
    };
  }, []);

  // Cursor glow tracker
  const handleGlobalMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY };
    if (cursorRef.current) {
      cursorRef.current.style.left = `${e.clientX}px`;
      cursorRef.current.style.top  = `${e.clientY}px`;
    }
  }, []);

  const handleGlobalMouseLeave = useCallback(() => {
    mouseRef.current = { x: null, y: null };
    if (cursorRef.current) {
      cursorRef.current.style.opacity = "0";
    }
  }, []);

  const handleGlobalMouseEnter = useCallback(() => {
    if (cursorRef.current) {
      cursorRef.current.style.opacity = "1";
    }
  }, []);

  // Canvas particle system
  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animId: number;
    let particles: Particle[] = [];

    // ── Resize ──
    const resize = () => {
      const dpr    = window.devicePixelRatio || 1;
      const w      = window.innerWidth;
      const h      = window.innerHeight;
      canvas.width  = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width  = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.scale(dpr, dpr);
      init(w, h);
    };

    // ── Init ──
    const init = (w: number, h: number) => {
      const isMobile  = w < 768;
      const isTablet  = w >= 768 && w < 1024;
      const count     = isMobile ? 20 : isTablet ? 40 : 60;
      particles = Array.from({ length: count }, () => new Particle(w, h));
    };

    // ── Draw connections ──
    const drawConnections = (w: number, isMobile: boolean) => {
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const maxDist      = isMobile ? 80 : 100;
      const mouseDist    = 160;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        // Mouse connection
        if (!isMobile && mx !== null && my !== null) {
          const dx   = p1.x - mx;
          const dy   = p1.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouseDist) {
            const nearCursor = dist < 80;
            const alpha = (1 - dist / mouseDist) * (nearCursor ? 0.18 : 0.10);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mx, my);
            const grad = ctx.createLinearGradient(p1.x, p1.y, mx, my);
            grad.addColorStop(0, `rgba(34,211,238,${alpha})`);
            grad.addColorStop(1, `rgba(59,130,246,${alpha * 0.4})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth   = nearCursor ? 0.6 : 0.4;
            ctx.stroke();
          }
        }

        // Particle-to-particle connections
        for (let j = i + 1; j < particles.length; j++) {
          const p2   = particles[j];
          const dx   = p1.x - p2.x;
          const dy   = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.07;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(139,92,246,${alpha})`;
            ctx.lineWidth   = 0.35;
            ctx.stroke();
          }
        }
      }
    };

    // ── Animate ──
    const animate = () => {
      const w       = window.innerWidth;
      const h       = window.innerHeight;
      const isMobile = w < 768;
      ctx.clearRect(0, 0, w, h);

      particles.forEach(p => {
        p.update(w, h, mouseRef.current.x, mouseRef.current.y, isMobile);
        p.draw(ctx);
      });
      drawConnections(w, isMobile);

      animId = requestAnimationFrame(animate);
    };

    // ── Events ──
    const onMouseMove  = (e: MouseEvent) => { mouseRef.current = { x: e.clientX, y: e.clientY }; };
    const onMouseLeave = ()              => { mouseRef.current = { x: null, y: null }; };
    const onTouchMove  = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };
    const onTouchEnd = () => { mouseRef.current = { x: null, y: null }; };

    resize();
    window.addEventListener("resize", resize);

    if (!prefersReduced) {
      window.addEventListener("mousemove",  onMouseMove);
      window.addEventListener("mouseleave", onMouseLeave);
      window.addEventListener("touchmove",  onTouchMove,  { passive: true });
      window.addEventListener("touchend",   onTouchEnd);
      // Defer animation start by one frame so it doesn't compete with LCP paint
      requestAnimationFrame(animate);
    } else {
      // Static render only for reduced-motion users
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isMobile = w < 768;
      particles.forEach(p => p.draw(ctx));
      drawConnections(w, isMobile);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize",     resize);
      window.removeEventListener("mousemove",  onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("touchmove",  onTouchMove);
      window.removeEventListener("touchend",   onTouchEnd);
    };
  }, [mounted]);

  // Cursor glow mouse tracking (document-level)
  useEffect(() => {
    if (!mounted) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    document.addEventListener("mousemove",  handleGlobalMouseMove);
    document.addEventListener("mouseleave", handleGlobalMouseLeave);
    document.addEventListener("mouseenter", handleGlobalMouseEnter);
    return () => {
      document.removeEventListener("mousemove",  handleGlobalMouseMove);
      document.removeEventListener("mouseleave", handleGlobalMouseLeave);
      document.removeEventListener("mouseenter", handleGlobalMouseEnter);
    };
  }, [mounted, handleGlobalMouseMove, handleGlobalMouseLeave, handleGlobalMouseEnter]);

  if (!mounted) return null;

  return (
    <>
      {/* ── Layer 1: Deep Dark Base ── */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ backgroundColor: "#050816", zIndex: -20 }}
      />

      {/* ── Layer 2: Aurora Gradient Orbs ── */}
      <div className="glow-orbs-container">
        <div className="glow-orb glow-orb-1" />
        <div className="glow-orb glow-orb-2" />
        <div className="glow-orb glow-orb-3" />
        <div className="glow-orb glow-orb-4" />
        <div className="glow-orb glow-orb-5" />
      </div>

      {/* ── Layer 3: Futuristic Data Grid ── */}
      <div className="digital-grid" />

      {/* ── Layer 4: Neural Particle Canvas ── */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none block"
        style={{ zIndex: -8 }}
        aria-hidden="true"
      />

      {/* ── Layer 4.5: Cursor Glow ── */}
      <div
        ref={cursorRef}
        className="cursor-glow"
        aria-hidden="true"
        style={{
          opacity: 1,
          // Extra glow when AI panel is open
          filter: aiOpen
            ? "blur(8px) brightness(1.6)"
            : "blur(8px)",
        }}
      />

      {/* ── Layer 5: Readability Overlay ── */}
      <div className="readability-overlay" aria-hidden="true" />

      {/* ── AI panel open: subtle extra ambient light ── */}
      {aiOpen && (
        <div
          className="fixed inset-0 pointer-events-none"
          style={{
            zIndex: -6,
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(34,211,238,0.04) 0%, transparent 100%)",
          }}
          aria-hidden="true"
        />
      )}
    </>
  );
}