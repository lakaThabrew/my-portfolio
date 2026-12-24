import React, { useMemo } from "react";

const VesakLantern = ({
  className = "",
  duration = "6.5s",
  delay = "0s",
  reducedMotion = false,
}) => (
  <div
    className={`${reducedMotion ? "" : "seasonal-lantern"} ${className}`}
    style={{
      "--lantern-duration": duration,
      "--lantern-delay": delay,
      filter: "drop-shadow(0 6px 18px rgba(253, 224, 71, 0.25))",
    }}
  >
    <svg
      viewBox="0 0 64 128"
      className="h-28 w-14 sm:h-36 sm:w-[72px]"
      fill="none"
    >
      {/* Hanging String */}
      <line
        x1="32"
        y1="0"
        x2="32"
        y2="20"
        stroke="#fde047"
        strokeWidth="1"
        strokeOpacity="0.6"
      />
      {/* Soft Halo */}
      <circle cx="32" cy="46" r="24" fill="url(#vesakGlow)" />
      {/* Octagonal Frame (Vesak Koodu) */}
      <polygon
        points="22,20 42,20 54,32 54,54 42,66 22,66 10,54 10,32"
        fill="rgba(254, 249, 195, 0.14)"
        stroke="#fde047"
        strokeWidth="1.4"
      />
      <polygon
        points="26,27 38,27 46,35 46,51 38,59 26,59 18,51 18,35"
        fill="rgba(254, 240, 138, 0.18)"
        stroke="#fbbf24"
        strokeWidth="0.9"
      />
      {/* Warm Inner Flame / Core */}
      <circle cx="32" cy="43" r="6" fill="#fef08a" fillOpacity="0.78" />
      <circle cx="32" cy="43" r="3" fill="#ffffff" fillOpacity="0.9" />
      {/* Trailing Buddhist Flag Inspired Delicate Streamers */}
      <path
        d="M18 63c-2 18 2 32-3 50"
        stroke="#38bdf8"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M25 66c1 20-3 36 1 56"
        stroke="#fde047"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M32 66c-1 22 2 38-1 58"
        stroke="#f8fafc"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M39 66c2 20-2 36 2 55"
        stroke="#fb923c"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M46 63c2 18-2 32 3 48"
        stroke="#ef4444"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.65"
      />
      <defs>
        <radialGradient id="vesakGlow" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#fef08a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fde047" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  </div>
);

/**
 * VesakEffects
 * Calm, dignified Vesak theme featuring hanging octagonal lanterns (Vesak Koodu),
 * soft golden ambient glow, minimalist lotus accent, and subtle floating light motes.
 */
const VesakEffects = ({ reducedMotion = false }) => {
  const lightMotes = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: ((i * 23.4 + 6) % 90) + 5,
        size: 2.5 + (i % 3) * 1.2,
        duration: 16 + ((i * 2.5) % 8),
        delay: -((i * 2.1) % 16),
        drift: (i % 2 === 0 ? 1 : -1) * 16,
      })),
    [],
  );

  return (
    <div className="pointer-events-none" aria-hidden="true">
      {/* Gentle Top Warm Radiance */}
      <div
        className="fixed -top-24 left-1/2 -translate-x-1/2 z-[13] h-64 w-[520px] rounded-full blur-[120px] opacity-15 pointer-events-none"
        style={{ background: "#fde047" }}
      />

      {/* Hanging Vesak Lanterns */}
      <div className="fixed top-16 left-4 sm:left-10 z-[16] opacity-85 pointer-events-none">
        <VesakLantern duration="7s" delay="0s" reducedMotion={reducedMotion} />
      </div>
      <div className="fixed top-16 right-4 sm:right-10 z-[16] opacity-85 pointer-events-none">
        <VesakLantern
          duration="6.2s"
          delay="-2.1s"
          reducedMotion={reducedMotion}
        />
      </div>
      <div className="fixed top-14 left-28 z-[15] hidden lg:block opacity-60 scale-75 pointer-events-none">
        <VesakLantern
          duration="8s"
          delay="-1.3s"
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Serene Floating Light Motes */}
      <div className="fixed inset-0 z-[15] overflow-hidden pointer-events-none">
        {(reducedMotion ? lightMotes.slice(0, 4) : lightMotes).map((m) => (
          <span
            key={m.id}
            className="seasonal-mote bg-yellow-200"
            style={{
              left: `${m.left}%`,
              width: `${m.size}px`,
              height: `${m.size}px`,
              "--mote-duration": `${m.duration}s`,
              "--mote-delay": `${m.delay}s`,
              "--mote-drift": `${m.drift}px`,
              "--mote-opacity": "0.32",
              boxShadow: "0 0 9px rgba(253, 224, 71, 0.65)",
            }}
          />
        ))}
      </div>

      {/* Minimal Lotus Accent (Bottom-Right) */}
      <div className="fixed bottom-3 right-4 z-[34] opacity-55 pointer-events-none hidden sm:block">
        <svg viewBox="0 0 90 48" className="h-10 w-[76px]" fill="none">
          <path
            d="M45 8c-7 10-7 22 0 32 7-10 7-22 0-32z"
            stroke="#fde047"
            strokeWidth="1.2"
            fill="#fde047"
            fillOpacity="0.1"
          />
          <path
            d="M45 40c-14-4-22-14-24-24 10 2 18 10 24 24z"
            stroke="#fde047"
            strokeWidth="1.1"
            fill="#fde047"
            fillOpacity="0.06"
          />
          <path
            d="M45 40c14-4 22-14 24-24-10 2-18 10-24 24z"
            stroke="#fde047"
            strokeWidth="1.1"
            fill="#fde047"
            fillOpacity="0.06"
          />
          <path
            d="M45 40c-20 0-32-6-38-14 14 0 26 5 38 14z"
            stroke="#fbbf24"
            strokeWidth="1"
          />
          <path
            d="M45 40c20 0 32-6 38-14-14 0-26 5-38 14z"
            stroke="#fbbf24"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
};

export default VesakEffects;
