import React, { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EGG_CONFIGS = [
  {
    id: "e1",
    top: "26%",
    left: "5%",
    primary: "#c4b5fd",
    stripe: "#fde68a",
    delay: "0s",
    duration: "6.2s",
  },
  {
    id: "e2",
    top: "62%",
    left: "8%",
    primary: "#6ee7b7",
    stripe: "#f9a8d4",
    delay: "1.1s",
    duration: "5.8s",
  },
  {
    id: "e3",
    top: "28%",
    right: "5%",
    primary: "#fbcfe8",
    stripe: "#93c5fd",
    delay: "0.6s",
    duration: "6.6s",
  },
  {
    id: "e4",
    top: "58%",
    right: "9%",
    primary: "#fde68a",
    stripe: "#a78bfa",
    delay: "1.6s",
    duration: "5.4s",
  },
  {
    id: "e5",
    top: "44%",
    right: "4%",
    primary: "#93c5fd",
    stripe: "#6ee7b7",
    delay: "2.1s",
    duration: "6.8s",
  },
];

/**
 * EasterEffects
 * - Floating clickable pastel SVG Easter eggs with collection counter & pop animation.
 * - Animated SVG Easter bunny peeking from the bottom-right corner.
 * - Delicate spring blossoms and fluttering SVG butterflies.
 */
const EasterEffects = ({ reducedMotion = false }) => {
  const [collectedIds, setCollectedIds] = useState([]);
  const [bunnyHop, setBunnyHop] = useState(false);
  const hopTimerRef = useRef(null);

  useEffect(
    () => () => {
      if (hopTimerRef.current) clearTimeout(hopTimerRef.current);
    },
    [],
  );

  const handleCollectEgg = useCallback((id) => {
    setCollectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setBunnyHop(true);
    if (hopTimerRef.current) clearTimeout(hopTimerRef.current);
    hopTimerRef.current = setTimeout(() => setBunnyHop(false), 650);
  }, []);

  const handleResetEggs = useCallback(() => {
    setCollectedIds([]);
  }, []);

  const allCollected = collectedIds.length === EGG_CONFIGS.length;

  return (
    <div className="pointer-events-none" aria-hidden="false">
      {/* Subtle Fluttering Butterflies */}
      {!reducedMotion && (
        <div
          className="fixed inset-0 z-[15] overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          {[
            {
              id: "bf1",
              y: "22vh",
              color: "#c4b5fd",
              dur: "17s",
              delay: "-2s",
            },
            {
              id: "bf2",
              y: "56vh",
              color: "#fde68a",
              dur: "22s",
              delay: "-11s",
            },
          ].map((b) => (
            <div
              key={b.id}
              className="seasonal-butterfly"
              style={{
                "--by-start": b.y,
                "--bf-duration": b.dur,
                "--bf-delay": b.delay,
              }}
            >
              <svg viewBox="0 0 36 28" className="h-6 w-7" fill="none">
                <g className="seasonal-wing">
                  <path
                    d="M18 14C12 4 2 5 4 14c1 5 9 6 14 0z"
                    fill={b.color}
                    fillOpacity="0.65"
                    stroke={b.color}
                    strokeWidth="0.9"
                  />
                  <path
                    d="M18 14C24 4 34 5 32 14c-1 5-9 6-14 0z"
                    fill={b.color}
                    fillOpacity="0.65"
                    stroke={b.color}
                    strokeWidth="0.9"
                  />
                  <path
                    d="M18 15c-4 2-8 6-6 9 3 1 5-2 6-5z"
                    fill={b.color}
                    fillOpacity="0.45"
                  />
                  <path
                    d="M18 15c4 2 8 6 6 9-3 1-5-2-6-5z"
                    fill={b.color}
                    fillOpacity="0.45"
                  />
                </g>
                <line
                  x1="18"
                  y1="8"
                  x2="18"
                  y2="20"
                  stroke="#e2e8f0"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          ))}
        </div>
      )}

      {/* Subtle Floating Collectible Easter Eggs (side margins so content stays clear) */}
      <div className="hidden md:block">
        {EGG_CONFIGS.map((egg) => {
          const isCollected = collectedIds.includes(egg.id);
          return (
            <AnimatePresence key={egg.id}>
              {!isCollected && (
                <motion.div
                  initial={{ scale: 0.86, opacity: 0, y: 8 }}
                  animate={{ scale: 1, opacity: 0.84, y: 0 }}
                  exit={{ scale: 0.92, opacity: 0, y: -14 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed z-[36] pointer-events-none"
                  style={{ top: egg.top, left: egg.left, right: egg.right }}
                >
                  <button
                    type="button"
                    onClick={() => handleCollectEgg(egg.id)}
                    aria-label="Collect Easter egg"
                    title="Click to collect this Easter egg!"
                    className="pointer-events-auto seasonal-egg-bob focus:outline-none focus:ring-2 focus:ring-purple-300/60 rounded-full p-1 transition-transform hover:scale-115 active:scale-90"
                    style={{
                      "--egg-delay": egg.delay,
                      "--egg-duration": egg.duration,
                      filter: `drop-shadow(0 0 12px ${egg.primary}66)`,
                    }}
                  >
                    <svg viewBox="0 0 36 44" className="h-10 w-8" fill="none">
                      <defs>
                        <linearGradient
                          id={`egg-${egg.id}`}
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="1"
                        >
                          <stop stopColor="#ffffff" stopOpacity="0.65" />
                          <stop offset="0.42" stopColor={egg.primary} />
                          <stop
                            offset="1"
                            stopColor={egg.primary}
                            stopOpacity="0.72"
                          />
                        </linearGradient>
                      </defs>
                      <path
                        d="M18 3C10 3 4 14 4 25c0 9 6.2 16 14 16s14-7 14-16C32 14 26 3 18 3z"
                        fill={`url(#egg-${egg.id})`}
                        stroke="rgba(255,255,255,0.55)"
                        strokeWidth="1.2"
                      />
                      <path
                        d="M5.5 22c4 3 8.5-3 12.5 0s8.5-3 12.5 0"
                        stroke={egg.stripe}
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <circle cx="13" cy="30" r="2" fill={egg.stripe} />
                      <circle cx="23" cy="30" r="2" fill={egg.stripe} />
                      <circle
                        cx="18"
                        cy="14"
                        r="1.8"
                        fill="#ffffff"
                        fillOpacity="0.7"
                      />
                    </svg>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          );
        })}
      </div>

      {/* Egg Collection Counter (only appears after collecting at least 1 egg) */}
      <AnimatePresence>
        {collectedIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-24 right-4 sm:right-6 z-[39] pointer-events-auto"
          >
            <div className="flex items-center gap-2 rounded-full border border-purple-300/30 bg-[#0f1115]/85 px-3 py-1 text-xs font-medium text-purple-100 shadow-lg backdrop-blur-md">
              <span>
                Eggs: {collectedIds.length}/{EGG_CONFIGS.length}
              </span>
              {allCollected && (
                <button
                  type="button"
                  onClick={handleResetEggs}
                  className="ml-1 rounded-full bg-purple-400/20 px-2 py-0.5 text-[10px] font-semibold text-purple-200 hover:bg-purple-400/35 transition-colors"
                >
                  Replay
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spring Blossom Accent + Cute Corner Bunny */}
      <div className="fixed bottom-3 right-3 sm:right-6 z-[34] flex items-end gap-1 pointer-events-none">
        {/* Small Spring Flowers */}
        <svg
          viewBox="0 0 42 28"
          className="h-6 w-9 mb-1 opacity-85 hidden sm:block"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 28V16M28 28V18"
            stroke="#6ee7b7"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="13" r="3" fill="#fbcfe8" />
          <circle cx="16" cy="13" r="2.2" fill="#fbcfe8" />
          <circle cx="8" cy="13" r="2.2" fill="#fbcfe8" />
          <circle cx="12" cy="9.5" r="2.2" fill="#fbcfe8" />
          <circle cx="12" cy="13" r="1.6" fill="#fde68a" />
          <circle cx="28" cy="16" r="2.4" fill="#c4b5fd" />
          <circle cx="25" cy="16" r="1.8" fill="#c4b5fd" />
          <circle cx="31" cy="16" r="1.8" fill="#c4b5fd" />
          <circle cx="28" cy="16" r="1.3" fill="#fde68a" />
        </svg>

        <motion.button
          type="button"
          onClick={() => {
            setBunnyHop(true);
            if (hopTimerRef.current) clearTimeout(hopTimerRef.current);
            hopTimerRef.current = setTimeout(() => setBunnyHop(false), 650);
          }}
          animate={
            bunnyHop && !reducedMotion
              ? { y: [0, -5, -11, 0], rotate: [0, -2, 2, 0] }
              : { y: 0, rotate: 0 }
          }
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Click Easter bunny"
          title="Hop! Happy Easter"
          className="pointer-events-auto focus:outline-none focus:ring-2 focus:ring-purple-300/60 rounded-2xl"
          style={{ filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.45))" }}
        >
          <svg
            viewBox="0 0 80 96"
            className="h-[74px] w-[62px] sm:h-[84px] sm:w-[70px]"
            fill="none"
          >
            {/* Ears */}
            <ellipse
              cx="29"
              cy="24"
              rx="7.5"
              ry="20"
              transform="rotate(-10 29 24)"
              fill="#f1f5f9"
            />
            <ellipse
              cx="29"
              cy="25"
              rx="3.8"
              ry="13"
              transform="rotate(-10 29 25)"
              fill="#fbcfe8"
            />
            <ellipse
              cx="51"
              cy="24"
              rx="7.5"
              ry="20"
              transform="rotate(10 51 24)"
              fill="#f1f5f9"
            />
            <ellipse
              cx="51"
              cy="25"
              rx="3.8"
              ry="13"
              transform="rotate(10 51 25)"
              fill="#fbcfe8"
            />
            {/* Body */}
            <ellipse cx="40" cy="74" rx="20" ry="18" fill="#e2e8f0" />
            {/* Head */}
            <circle cx="40" cy="50" r="18" fill="#f8fafc" />
            {/* Eyes */}
            <circle cx="34" cy="48" r="2.2" fill="#1e293b" />
            <circle cx="46" cy="48" r="2.2" fill="#1e293b" />
            <circle cx="34.7" cy="47.2" r="0.7" fill="#fff" />
            <circle cx="46.7" cy="47.2" r="0.7" fill="#fff" />
            {/* Nose */}
            <path d="M37.5 53h5l-2.5 3-2.5-3z" fill="#fb7185" />
            {/* Pastel Bowtie */}
            <path
              d="M40 65l-7-3.5v7L40 65zm0 0l7-3.5v7L40 65z"
              fill="#a78bfa"
            />
            <circle cx="40" cy="65" r="2" fill="#fde68a" />
          </svg>
        </motion.button>
      </div>
    </div>
  );
};

export default EasterEffects;
