import React, { useState, useRef, useEffect } from "react";

const SNOWMAN_SPARKS = [
  { sx: "-24px", sy: "-32px", color: "#bae6fd" },
  { sx: "0px", sy: "-42px", color: "#ffffff" },
  { sx: "24px", sy: "-30px", color: "#38bdf8" },
  { sx: "-32px", sy: "-10px", color: "#fde68a" },
  { sx: "32px", sy: "-8px", color: "#bae6fd" },
];

/**
 * SnowmanCharacter
 * Interactive SVG snowman sitting in the bottom-right corner.
 * Clicking triggers a cute bounce, hat tip, and snow sparkle burst.
 */
const SnowmanCharacter = ({ reducedMotion = false }) => {
  const [animKey, setAnimKey] = useState(0);
  const [isBouncing, setIsBouncing] = useState(false);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const handleClick = () => {
    setAnimKey((prev) => prev + 1);
    setIsBouncing(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setIsBouncing(false), 900);
  };

  return (
    <div className="fixed bottom-3 right-3 sm:right-5 z-[34] pointer-events-none">
      <div className="relative">
        {/* Sparkle Burst on click */}
        {isBouncing && !reducedMotion && (
          <div
            key={animKey}
            className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2"
            aria-hidden="true"
          >
            {SNOWMAN_SPARKS.map((sp, i) => (
              <span
                key={i}
                className="seasonal-spark-particle absolute block h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: sp.color,
                  "--sx": sp.sx,
                  "--sy": sp.sy,
                  boxShadow: `0 0 8px ${sp.color}`,
                }}
              />
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={handleClick}
          aria-label="Click snowman for a holiday animation"
          title="Say hi to Frosty!"
          className={`pointer-events-auto focus:outline-none focus:ring-2 focus:ring-sky-400/50 rounded-2xl transition-[opacity,filter] duration-300 opacity-90 hover:opacity-100 ${
            isBouncing && !reducedMotion ? "seasonal-snowman-bounce" : ""
          }`}
          style={{
            filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.45))",
          }}
        >
          <svg
            viewBox="0 0 96 112"
            className="h-[78px] w-[68px] sm:h-[92px] sm:w-[78px]"
            fill="none"
          >
            <ellipse
              cx="48"
              cy="105"
              rx="28"
              ry="5"
              fill="rgba(56,189,248,0.18)"
            />
            <path
              d="M26 66L10 54M14 57l-4-6"
              stroke="#78350f"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M70 66L86 52M81 56l5 4"
              stroke="#78350f"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <circle
              cx="48"
              cy="80"
              r="24"
              fill="url(#snowGrad)"
              stroke="rgba(186,230,253,0.45)"
              strokeWidth="1"
            />
            <circle cx="48" cy="74" r="2.2" fill="#1e293b" />
            <circle cx="48" cy="84" r="2.2" fill="#1e293b" />
            <circle
              cx="48"
              cy="46"
              r="17"
              fill="url(#snowGrad)"
              stroke="rgba(186,230,253,0.5)"
              strokeWidth="1"
            />
            <path
              d="M32 58c8 5 24 5 32 0"
              stroke="#ef4444"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M58 60l4 15"
              stroke="#dc2626"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <path
              d="M34 59c8 4 20 4 28 0"
              stroke="#fca5a5"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              opacity="0.7"
            />
            <circle cx="42.5" cy="42.5" r="2" fill="#0f172a" />
            <circle cx="53.5" cy="42.5" r="2" fill="#0f172a" />
            <circle cx="43.1" cy="41.8" r="0.6" fill="#fff" />
            <circle cx="54.1" cy="41.8" r="0.6" fill="#fff" />
            <path d="M48 45.5l12 2.2-12 2.3V45.5z" fill="#f97316" />
            <circle
              cx="38.5"
              cy="47.5"
              r="2.5"
              fill="#fb7185"
              fillOpacity="0.35"
            />
            <circle
              cx="57.5"
              cy="47.5"
              r="2.5"
              fill="#fb7185"
              fillOpacity="0.35"
            />
            <g
              style={{
                transformOrigin: "48px 30px",
                transform: isBouncing
                  ? "rotate(-14deg) translateY(-4px)"
                  : "rotate(-4deg)",
                transition: "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <rect
                x="30"
                y="29"
                width="36"
                height="4.5"
                rx="2.2"
                fill="#0f172a"
              />
              <rect
                x="36"
                y="10"
                width="24"
                height="20"
                rx="3"
                fill="#1e293b"
              />
              <rect x="36" y="24" width="24" height="4" fill="#ef4444" />
              <circle cx="54" cy="26" r="1.5" fill="#fbbf24" />
            </g>
            <defs>
              <radialGradient id="snowGrad" cx="0.38" cy="0.32" r="0.7">
                <stop stopColor="#ffffff" />
                <stop offset="0.75" stopColor="#e2e8f0" />
                <stop offset="1" stopColor="#cbd5e1" />
              </radialGradient>
            </defs>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default SnowmanCharacter;
