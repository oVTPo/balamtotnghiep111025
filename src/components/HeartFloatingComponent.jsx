import React, { useEffect, useRef, useState } from "react";

export default function EmojiHeartsBackground({ maxHearts = 40 }) {
  const [hearts, setHearts] = useState([]);
  const idRef = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = idRef.current++;
      const left = Math.random() * 100; // vị trí ngang %
      const size = 16 + Math.random() * 32; // font-size px
      const duration = 4 + Math.random() * 4; // thời gian bay lên
      const tilt = (Math.random() * 40 - 20).toFixed(1);

      const newHeart = { id, left, size, duration, tilt };
      setHearts((prev) => {
        const next = [...prev, newHeart];
        if (next.length > maxHearts) next.shift();
        return next;
      });

      // Xoá trái tim khi xong animation
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== id));
      }, (duration + 0.5) * 1000);
    }, 400);

    return () => clearInterval(interval);
  }, [maxHearts]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(-120vh) rotate(var(--tilt)); opacity: 0; }
        }
      `}</style>
      {hearts.map((h) => (
        <span
          key={h.id}
          style={{
            position: "absolute",
            left: `${h.left}%`,
            bottom: -20,
            fontSize: `${h.size}px`,
            animation: `floatUp ${h.duration}s linear forwards`,
            ["--tilt"]: `${h.tilt}deg`,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}
