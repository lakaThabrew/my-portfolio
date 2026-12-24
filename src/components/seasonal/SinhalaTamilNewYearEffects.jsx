import React, { useMemo } from "react";

/**
 * SinhalaTamilNewYearEffects (Avurudu / Puthandu)
 * Culturally respectful, elegant golden motifs inspired by traditional
 * kolam/rabana geometry, subtle golden particles, and a glowing oil lamp (pahana).
 */
const SinhalaTamilNewYearEffects = ({ reducedMotion = false }) => {
  const goldMotes = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: ((i * 22.1 + 5) % 92) + 4,
        size: 2.5 + (i % 3) * 1.4,
        duration: 13 + ((i * 2.3) % 7),
        delay: -((i * 1.7) % 14),
        drift: (i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 6),
        opacity: 0.35 + (i % 3) * 0.14,
      })),
    [],
  );

  return (
    <div className="pointer-events-none" aria-hidden="true">
      {/* Subtle Warm Golden Corner Radiance */}
      <div
        className="fixed -top-28 -left-28 z-[13] h-80 w-80 rounded-full blur-[110px] opacity-15 pointer-events-none"
        style={{ background: "#f59e0b" }}
      />
      <div
        className="fixed -bottom-24 -right-24 z-[13] h-80 w-80 rounded-full blur-[110px] opacity-15 pointer-events-none"
        style={{ background: "#dc2626" }}
      />

      {/* Slowly Rotating Kolam / Rabana-inspired Geometric Corner Motif */}
      <div className="fixed top-20 -right-14 sm:-right-12 z-[14] opacity-25 pointer-events-none">
        <svg
          viewBox="0 0 180 180"
          className={`h-44 w-44 sm:h-56 sm:w-56 ${reducedMotion ? "" : "seasonal-mandala"}`}
          fill="none"
        >
          <circle
            cx="90"
            cy="90"
            r="82"
            stroke="#fbbf24"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="90" cy="90" r="64" stroke="#f59e0b" strokeWidth="1.2" />
          <circle
            cx="90"
            cy="90"
            r="42"
            stroke="#fcd34d"
            strokeWidth="1"
            strokeOpacity="0.8"
          />
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <ellipse
              key={deg}
              cx="90"
              cy="90"
              rx="60"
              ry="16"
              transform={`rotate(${deg} 90 90)`}
              stroke="#fbbf24"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
          ))}
          <circle
            cx="90"
            cy="90"
            r="10"
            fill="#dc2626"
            fillOpacity="0.35"
            stroke="#fde68a"
            strokeWidth="1.4"
          />
        </svg>
      </div>

      {/* Subtle Golden Floating Particles */}
      <div className="fixed inset-0 z-[15] overflow-hidden pointer-events-none">
        {(reducedMotion ? goldMotes.slice(0, 6) : goldMotes).map((m) => (
          <span
            key={m.id}
            className="seasonal-mote bg-amber-300"
            style={{
              left: `${m.left}%`,
              width: `${m.size}px`,
              height: `${m.size}px`,
              "--mote-duration": `${m.duration}s`,
              "--mote-delay": `${m.delay}s`,
              "--mote-drift": `${m.drift}px`,
              "--mote-opacity": m.opacity,
              boxShadow: "0 0 8px rgba(251, 191, 36, 0.7)",
            }}
          />
        ))}
      </div>

      {/* Traditional Glowing Brass Oil Lamp (Pahana) Accent in Bottom-Right */}
      <div className="fixed bottom-3 right-4 z-[36] pointer-events-none opacity-90">
        <svg
          viewBox="0 0 72 90"
          className="h-[74px] w-[58px] sm:h-[84px] sm:w-[66px]"
          fill="none"
          style={{ filter: "drop-shadow(0 6px 18px rgba(245, 158, 11, 0.3))" }}
        >
          {/* Ambient Flame Halo */}
          <circle cx="36" cy="24" r="18" fill="url(#lampGlow)" />
          {/* Gentle Flickering Flame */}
          <g className={reducedMotion ? "" : "seasonal-flame"}>
            <path
              d="M36 9c-4 6-6 10.5-6 14.2a6 6 0 0 0 12 0C42 19.5 40 15 36 9z"
              fill="#fbbf24"
            />
            <path
              d="M36 14c-2 3.4-3 6-3 8.2a3 3 0 0 0 6 0c0-2.2-1-4.8-3-8.2z"
              fill="#fef9c3"
            />
          </g>
          {/* Wick Basin */}
          <path
            d="M16 32h40c-2 8-9 13-20 13s-18-5-20-13z"
            fill="#b45309"
            stroke="#fcd34d"
            strokeWidth="1.2"
          />
          <path
            d="M12 31h48"
            stroke="#fbbf24"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Stem */}
          <rect
            x="32.5"
            y="45"
            width="7"
            height="26"
            rx="2"
            fill="#92400e"
            stroke="#f59e0b"
            strokeWidth="0.9"
          />
          <ellipse cx="36" cy="58" rx="7" ry="2.6" fill="#d97706" />
          {/* Base */}
          <path
            d="M18 78c0-5 8-8 18-8s18 3 18 8H18z"
            fill="#b45309"
            stroke="#fcd34d"
            strokeWidth="1.1"
          />
          <defs>
            <radialGradient id="lampGlow" cx="0.5" cy="0.5" r="0.5">
              <stop stopColor="#fde047" stopOpacity="0.45" />
              <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default SinhalaTamilNewYearEffects;
