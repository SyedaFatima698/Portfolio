"use client";
import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId, W, H;
    let dots = [];
    let mouse = { x: -9999, y: -9999 };
    const rand = (a, b) => a + Math.random() * (b - a);

    class Dot {
      constructor() {
        this.x = rand(0, W);
        this.y = rand(0, H);
        // angle-based spawn so every dot moves fast from the start
        const angle = rand(0, Math.PI * 2);
        const speed = rand(1.8, 3.2);
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.r = rand(2, 3.5);
      }
    }

    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }

    function init() {
      dots = [];
      const count = Math.max(Math.floor((W * H) / 11000), 30);
      for (let i = 0; i < count; i++) dots.push(new Dot());
    }

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const MAXD = 160;
      const MR = 150;

      dots.forEach((p) => {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < MR && d > 0) {
          const f = ((MR - d) / MR) * 0.6;
          p.vx += (dx / d) * f * 0.3;
          p.vy += (dy / d) * f * 0.3;
        }

        // very light friction — keeps speed high
        p.vx *= 0.995;
        p.vy *= 0.995;

        // if slowed down, boost back to minimum
        const sp = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (sp < 1.5) { p.vx *= 1.5 / sp; p.vy *= 1.5 / sp; }
        if (sp > 5)   { p.vx *= 5 / sp;   p.vy *= 5 / sp;   }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -15) p.x = W + 15;
        if (p.x > W + 15) p.x = -15;
        if (p.y < -15) p.y = H + 15;
        if (p.y > H + 15) p.y = -15;
      });

      // lines
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i], b = dots[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAXD) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(160,172,192,${(1 - dist / MAXD) * 0.32})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // dots
      dots.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(190,202,220,0.85)";
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    }

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onMouseLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    const onResize = () => { resize(); init(); };

    resize(); init(); draw();

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);
    canvas.parentElement?.addEventListener("mouseleave", onMouseLeave);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      canvas.parentElement?.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    />
  );
}