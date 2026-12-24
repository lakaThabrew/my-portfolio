import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * SantaCharacter
 * Custom SVG Santa Claus who occasionally peeks from the left or right edge,
 * waves cheerfully, and tucks back away. Clicking opens the Christmas greeting.
 */
const SantaCharacter = ({ reducedMotion = false, onClick }) => {
  const [isPeeking, setIsPeeking] = useState(false);
  const [side, setSide] = useState("right");

  useEffect(() => {
    if (reducedMotion) return undefined;

    let hideTimer;
    let loopTimer;

    const schedulePeek = (initialDelay) => {
      loopTimer = setTimeout(() => {
        setSide((prev) => (prev === "right" ? "left" : "right"));
        setIsPeeking(true);

        hideTimer = setTimeout(() => {
          setIsPeeking(false);
          schedulePeek(12000);
        }, 3100);
      }, initialDelay);
    };

    // First peek arrives shortly after landing so visitors notice the charm
    schedulePeek(4250);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(loopTimer);
    };
  }, [reducedMotion]);

  const isRight = side === "right";

  return (
    <AnimatePresence>
      {isPeeking && (
        <motion.div
          key={side}
          initial={{
            x: isRight ? 88 : -88,
            y: 18,
            rotate: isRight ? 5 : -5,
            opacity: 0,
          }}
          animate={{ x: 0, y: [0, -2, 0], rotate: 0, opacity: 1 }}
          exit={{ x: isRight ? 88 : -88, y: 12, opacity: 0 }}
          transition={{
            x: { type: "spring", stiffness: 105, damping: 20 },
            y: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 0.6 },
            opacity: { duration: 0.45 },
          }}
          className={`fixed bottom-36 sm:bottom-44 z-[37] pointer-events-none ${
            isRight ? "right-0" : "left-0"
          }`}
        >
          <button
            type="button"
            onClick={() => {
              if (onClick) onClick();
              setIsPeeking(false);
            }}
            aria-label="Click Santa Claus for Christmas greeting"
            title="Ho Ho Ho! Click for a greeting"
            className="pointer-events-auto origin-bottom focus:outline-none focus:ring-2 focus:ring-red-400/60 rounded-2xl transition-transform duration-300 hover:-translate-y-1"
            style={{
              transform: isRight ? "none" : "scaleX(-1)",
              cursor: "pointer",
              filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.55))",
            }}
          >
            <svg
              viewBox="0 0 96 96"
              className="h-20 w-20 sm:h-24 sm:w-24"
              fill="none"
            >
              <path d="M22 92c4-24 24-30 52-24v24H22z" fill="#dc2626" />
              <path
                d="M22 92c4-12 20-20 52-18"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="6"
              />
              <g className="seasonal-santa-hand">
                <path
                  d="M62 72l14-14"
                  stroke="#dc2626"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <circle cx="77" cy="57" r="6" fill="#fef2f2" />
                <circle cx="77" cy="57" r="5" fill="#fecaca" />
              </g>
              <circle cx="48" cy="48" r="18" fill="#fed7aa" />
              <path
                d="M30 50c0 16 8 28 18 28s18-12 18-28c-6 4-12 5-18 5s-12-1-18-5z"
                fill="#f8fafc"
              />
              <path
                d="M48 53c-5-4-11-2-12 2 5 2 9 1 12-1 3 2 7 3 12 1-1-4-7-6-12-2z"
                fill="#ffffff"
              />
              <circle cx="42" cy="45" r="2" fill="#0f172a" />
              <circle cx="54" cy="45" r="2" fill="#0f172a" />
              <circle cx="48" cy="50" r="3.4" fill="#fb7185" />
              <path
                d="M28 38c6-18 26-26 42-12-12-2-24 2-42 12z"
                fill="#dc2626"
              />
              <rect
                x="26"
                y="34"
                width="42"
                height="9"
                rx="4.5"
                fill="#f8fafc"
              />
              <circle cx="72" cy="27" r="5.5" fill="#f8fafc" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SantaCharacter;
