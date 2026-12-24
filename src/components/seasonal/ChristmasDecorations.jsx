import React, { useState, useCallback, useEffect, useRef } from "react";

const BULB_COLORS = ["#38bdf8", "#fbbf24", "#ef4444", "#34d399", "#a78bfa", "#f472b6", "#1a75ddff", "#FF7F47"];

const SPARKS = [
  { sx: "-26px", sy: "-30px", color: "#fde047" },
  { sx: "0px", sy: "-40px", color: "#38bdf8" },
  { sx: "28px", sy: "-28px", color: "#f87171" },
  { sx: "-34px", sy: "-6px", color: "#34d399" },
  { sx: "34px", sy: "-4px", color: "#fde047" },
  { sx: "-18px", sy: "20px", color: "#bae6fd" },
  { sx: "20px", sy: "18px", color: "#f9a8d4" },
];

/**
 * ChristmasDecorations
 * - Subtle glowing fairy-light strand hugging the top edge.
 * - Minimal glowing pine tree accent on the lower-left (desktop/tablet).
 * - Clickable ornament triggers a delicate sparkle burst surprise.
 */
const ChristmasDecorations = ({ reducedMotion = false }) => {
  const [burstId, setBurstId] = useState(0);
  const [isGlowing, setIsGlowing] = useState(false);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    [],
  );

  const triggerSurprise = useCallback(() => {
    setBurstId((prev) => prev + 1);
    setIsGlowing(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setIsGlowing(false), 950);
  }, []);

  const bulbs = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    x: 40 + i * 62,
    y: i % 2 === 0 ? 15 : 21,
    color: BULB_COLORS[i % BULB_COLORS.length],
    delay: `${((i * 0.73) % 4.6).toFixed(2)}s`,
    duration: `${(3.8 + ((i * 1.37) % 2.8)).toFixed(2)}s`,
  }));

  return (
    <div className="pointer-events-none" aria-hidden="false">
      {/* Subtle Top Fairy Lights (sits just at the top edge, never blocks clicks) */}
      <div className="fixed top-0 left-0 right-0 z-[51] h-8 pointer-events-none overflow-hidden opacity-85">
        <svg
          viewBox="0 0 1120 36"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M0 10 Q140 24 280 12 T560 14 T840 12 T1120 14"
            fill="none"
            stroke="rgba(148, 163, 184, 0.35)"
            strokeWidth="1.2"
          />
          {bulbs.map((b) => (
            <g key={b.id}>
              <circle
                cx={b.x}
                cy={b.y - 3}
                r="1.8"
                fill="rgba(71, 85, 105, 0.9)"
              />
              <circle
                cx={b.x}
                cy={b.y}
                r="3.2"
                fill={b.color}
                className="seasonal-bulb"
                style={{
                  "--bulb-delay": b.delay,
                  "--bulb-duration": b.duration,
                  filter: `drop-shadow(0 0 3px ${b.color})`,
                }}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Subtle Corner Pine Tree & Clickable Ornament (above bottom-left toggle pill) */}
      <div className="fixed bottom-4 left-4 sm:bottom-12 z-[34] hidden sm:block pointer-events-none">
        <div className="relative flex flex-col items-center">
          {/* Sparkle Burst */}
          {burstId > 0 && !reducedMotion && (
            <div
              key={burstId}
              className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2"
              aria-hidden="true"
            >
              {SPARKS.map((sp, idx) => (
                <span
                  key={idx}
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
            onClick={triggerSurprise}
            aria-label="Interact with Christmas tree ornament"
            title="Click for a festive sparkle!"
            className="pointer-events-auto group relative focus:outline-none focus:ring-2 focus:ring-sky-400/60 rounded-xl transition-transform duration-300 hover:scale-105 active:scale-95"
            style={{
              filter: isGlowing
                ? "drop-shadow(0 0 12px rgba(251, 191, 36, 0.55))"
                : "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.4))",
            }}
          >
            <svg viewBox="0 0 90 118" className="h-24 w-[74px]" fill="none">
              {/* Soft Ambient Aura */}
              <ellipse cx="45" cy="68" rx="34" ry="38" fill="url(#treeAura)" />
              {/* Trunk */}
              <rect
                x="39"
                y="96"
                width="12"
                height="16"
                rx="2"
                fill="#5c3a21"
              />
              {/* Pine Layers */}
              <path
                d="M45 14L23 48h44L45 14z"
                fill="#0f5132"
                stroke="#198754"
                strokeWidth="1"
              />
              <path
                d="M45 34L17 72h56L45 34z"
                fill="#0d442a"
                stroke="#198754"
                strokeWidth="1"
              />
              <path
                d="M45 55L10 98h70L45 55z"
                fill="#0a3622"
                stroke="#198754"
                strokeWidth="1"
              />
              {/* Snow Tips */}
              <path
                d="M35 30Q45 36 55 30"
                stroke="rgba(224,242,254,0.75)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M27 56Q45 64 63 56"
                stroke="rgba(224,242,254,0.7)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Star Topper */}
              <path
                d="M45 4l2.8 5.8 6.4.9-4.6 4.5 1.1 6.4L45 18.6l-5.7 3 1.1-6.4-4.6-4.5 6.4-.9L45 4z"
                fill="#fde047"
                className="seasonal-bulb"
                style={{ "--bulb-duration": "2.2s" }}
              />
              {/* Ornaments */}
              <circle
                cx="38"
                cy="44"
                r="3.4"
                fill="#ef4444"
                style={{ filter: "drop-shadow(0 0 4px #ef4444)" }}
              />
              <circle
                cx="54"
                cy="64"
                r="3.8"
                fill="#38bdf8"
                style={{ filter: "drop-shadow(0 0 4px #38bdf8)" }}
              />
              <circle
                cx="33"
                cy="79"
                r="3.8"
                fill="#fbbf24"
                style={{ filter: "drop-shadow(0 0 4px #fbbf24)" }}
              />
              <circle
                cx="58"
                cy="86"
                r="3.4"
                fill="#f472b6"
                style={{ filter: "drop-shadow(0 0 4px #f472b6)" }}
              />
              <defs>
                <radialGradient id="treeAura" cx="0.5" cy="0.5" r="0.5">
                  <stop stopColor="#38bdf8" stopOpacity="0.18" />
                  <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChristmasDecorations;
