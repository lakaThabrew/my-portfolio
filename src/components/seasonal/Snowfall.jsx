import React, { useMemo } from "react";

/**
 * Snowfall
 * Pure CSS GPU-accelerated snowfall across the viewport.
 * Varied sizes, speeds, horizontal sway, and subtle blur for depth.
 */
const Snowfall = ({ reducedMotion = false, count = 42 }) => {
  const flakes = useMemo(() => {
    const items = [];
    for (let i = 0; i < count; i += 1) {
      // Staggered depth and speed produce a softer layered snowfall.
      const depth = i % 5;
      const isFar = depth < 2;
      const size = isFar ? 2.2 + ((i * 1.3) % 2.1) : 4.2 + ((i * 1.7) % 3.4);
      const left = (i * 23.7 + 7) % 100;
      const duration = isFar ? 17 + ((i * 3.1) % 9) : 10 + ((i * 2.3) % 7);
      const delay = -((i * 1.9) % duration);
      const drift = (i % 2 === 0 ? 1 : -1) * (12 + ((i * 9) % 32));
      const spin = (i % 2 === 0 ? 1 : -1) * (70 + ((i * 31) % 170));
      const opacity = isFar ? 0.2 + (i % 4) * 0.07 : 0.42 + (i % 3) * 0.09;
      const isCrystal = !isFar && i % 9 === 0;

      items.push({
        id: i,
        size,
        left,
        duration,
        delay,
        drift,
        opacity,
        isFar,
        isCrystal,
        spin,
      });
    }
    return items;
  }, [count]);

  const visibleFlakes = reducedMotion ? flakes.slice(0, 12) : flakes;

  return (
    <div
      className="fixed inset-0 z-[15] overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {visibleFlakes.map((flake) =>
        flake.isCrystal ? (
          <svg
            key={flake.id}
            viewBox="0 0 24 24"
            className="seasonal-snowflake"
            style={{
              left: `${flake.left}%`,
              width: `${flake.size * 2.2}px`,
              height: `${flake.size * 2.2}px`,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--snow-drift": `${flake.drift}px`,
              "--snow-spin": `${flake.spin}deg`,
              "--snow-opacity": flake.opacity,
              filter: flake.isFar
                ? "blur(0.5px)"
                : "drop-shadow(0 0 3px rgba(186, 230, 253, 0.45))",
            }}
            fill="none"
          >
            <path
              d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"
              stroke="#e0f2fe"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <span
            key={flake.id}
            className="seasonal-snowflake rounded-full bg-sky-50"
            style={{
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--snow-drift": `${flake.drift}px`,
              "--snow-spin": `${flake.spin}deg`,
              "--snow-opacity": flake.opacity,
              opacity: flake.isFar ? 0.8 : 1,
              filter: flake.isFar
                ? "blur(0.6px)"
                : "drop-shadow(0 0 3px rgba(224,242,254,0.55))",
            }}
          />
        ),
      )}
    </div>
  );
};

export default Snowfall;
