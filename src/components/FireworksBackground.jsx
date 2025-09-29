// src/components/FireworksBackground.jsx
import React, { useEffect, useRef } from "react";

const FireworksBackground = ({ colors = ["#ff0000", "#00ff00", "#0000ff"], particles = 50 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.radius = Math.random() * 3 + 2; // hạt to hơn một chút
        this.alpha = 1;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1; // chậm lại
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.gravity = 0.02; // ít rơi hơn
      }
      update() {
        this.vx *= 0.98;
        this.vy *= 0.98;
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.005; // mờ chậm hơn
      }
      draw() {
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

        // Glow effect
        ctx.shadowBlur = 20;
        ctx.shadowColor = this.color;

        ctx.fillStyle = this.color;
        ctx.fill();

        // reset shadow để không ảnh hưởng phần khác
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      }
    }

    let particleArray = [];

    function createFirework() {
      const x = Math.random() * w;
      const y = Math.random() * (h / 2);
      const color = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < particles; i++) {
        particleArray.push(new Particle(x, y, color));
      }
    }

    function animate() {
      ctx.clearRect(0, 0, w, h);
      if (Math.random() < 0.03) createFirework(); // ít hơn, đỡ loạn
      particleArray.forEach((p, i) => {
        p.update();
        p.draw();
        if (p.alpha <= 0) particleArray.splice(i, 1);
      });
      requestAnimationFrame(animate);
    }

    animate();
  }, [colors, particles]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-50"
    />
  );
};

export default FireworksBackground;
