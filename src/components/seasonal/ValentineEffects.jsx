import React, { useMemo } from "react";

/**
 * ValentineEffects
 * Elegant, minimal floating SVG hearts and subtle rose/crimson glowing particles.
 * Designed to complement the dark futuristic portfolio without visual clutter.
 */
const ValentineEffects = ({ reducedMotion = false }) => {
  const hearts = useMemo(() => {
    const colors = ["#fb7185", "#f43f5e", "#fda4af", "#e11d48"];
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: ((i * 21.3 + 5) % 92) + 4,
      size: 14 + (i % 4) * 5,
      color: colors[i % colors.length],
      duration: 12 + ((i * 2.1) % 8),
      delay: -((i * 1.8) % 14),
      sway: (i % 2 === 0 ? 1 : -1) * (16 + ((i * 7) % 28)),
      opacity: 0.25 + (i % 3) * 0.12,
    }));
  }, []);

  const glowMotes = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: ((i * 17.9 + 8) % 94) + 3,
        size: 3 + (i % 3) * 1.5,
        duration: 14 + (i % 5) * 2.5,
        delay: -((i * 2.1) % 12),
        drift: (i % 2 === 0 ? 1 : -1) * 18,
      })),
    [],
  );

  return (
    <div
      className="fixed inset-0 z-[15] overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Soft Rose Ambient Vignette Corners */}
      <div
        className="absolute -top-24 -right-24 h-72 w-72 rounded-full blur-[90px] opacity-20"
        style={{ background: "#f43f5e" }}
      />
      <div
        className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-[90px] opacity-15"
        style={{ background: "#fb7185" }}
      />

      {/* Glowing Particles */}
      {(reducedMotion ? glowMotes.slice(0, 5) : glowMotes).map((m) => (
        <span
          key={`mote-${m.id}`}
          className="seasonal-mote bg-rose-300"
          style={{
            left: `${m.left}%`,
            width: `${m.size}px`,
            height: `${m.size}px`,
            "--mote-duration": `${m.duration}s`,
            "--mote-delay": `${m.delay}s`,
            "--mote-drift": `${m.drift}px`,
            "--mote-opacity": "0.35",
            boxShadow: "0 0 10px rgba(251, 113, 133, 0.7)",
          }}
        />
      ))}

      {/* Minimal Floating Outline/Soft Hearts */}
      {(reducedMotion ? hearts.slice(0, 5) : hearts).map((h) => (
        <svg
          key={h.id}
          viewBox="0 0 24 24"
          className="seasonal-heart"
          style={{
            left: `${h.left}%`,
            width: `${h.size}px`,
            height: `${h.size}px`,
            "--heart-duration": `${h.duration}s`,
            "--heart-delay": `${h.delay}s`,
            "--heart-sway": `${h.sway}px`,
            "--heart-opacity": h.opacity,
            filter: `drop-shadow(0 0 8px ${h.color})`,
          }}
          fill={h.id % 3 === 0 ? h.color : "none"}
          fillOpacity={h.id % 3 === 0 ? 0.35 : 0}
        >
          <path
            d="M12 20.5S3.5 15.2 3.5 9.2A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.5 3.1c0 6-8.5 11.3-8.5 11.3z"
            stroke={h.color}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </div>
  );
};

export default ValentineEffects;
