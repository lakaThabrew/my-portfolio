import { useState, useCallback, useEffect, useRef } from "react";

const EXPRESSIONS = ["grin", "spooky", "wink", "surprised", "eerie"];

const PumpkinFace = ({ expression }) => {
  const eyeColor = expression === "eerie" ? "#c084fc" : "#fde047";
  if (expression === "spooky") {
    return (
      <>
        <path
          className="seasonal-pumpkin-eye"
          d="M26 39l8-6 4 9-12-3z"
          fill={eyeColor}
        />
        <path
          className="seasonal-pumpkin-eye"
          d="M62 39l-8-6-4 9 12-3z"
          fill={eyeColor}
        />
        <path d="M41 47l3-4 3 4h-6z" fill={eyeColor} />
        <path
          d="M24 55c6 6 12-2 20 2s14 4 20-2c-4 9-12 12-20 12s-16-3-20-12z"
          fill={eyeColor}
        />
      </>
    );
  }
  if (expression === "wink") {
    return (
      <>
        <path
          className="seasonal-pumpkin-eye"
          d="M27 40l6-7 6 7H27z"
          fill={eyeColor}
        />
        <path
          d="M51 39c3-3 7-3 10 0"
          stroke={eyeColor}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path d="M41 46l3-3 3 3h-6z" fill={eyeColor} />
        <path
          d="M28 55c5 7 27 7 32 0-4 9-10 11-16 11s-12-2-16-11z"
          fill={eyeColor}
        />
      </>
    );
  }
  if (expression === "surprised") {
    return (
      <>
        <circle
          className="seasonal-pumpkin-eye"
          cx="33"
          cy="38"
          r="5"
          fill={eyeColor}
        />
        <circle
          className="seasonal-pumpkin-eye"
          cx="55"
          cy="38"
          r="5"
          fill={eyeColor}
        />
        <ellipse cx="44" cy="57" rx="7" ry="8" fill={eyeColor} />
      </>
    );
  }
  if (expression === "eerie") {
    return (
      <>
        <path
          className="seasonal-pumpkin-eye"
          d="M26 36l13 5-12 3-1-8z"
          fill={eyeColor}
        />
        <path
          className="seasonal-pumpkin-eye"
          d="M62 36l-13 5 12 3 1-8z"
          fill={eyeColor}
        />
        <path
          d="M28 56h4l3 4 4-4h10l4 4 3-4h4"
          stroke={eyeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </>
    );
  }
  return (
    <>
      <path
        className="seasonal-pumpkin-eye"
        d="M27 41l6-8 6 8H27z"
        fill={eyeColor}
      />
      <path
        className="seasonal-pumpkin-eye"
        d="M49 41l6-8 6 8H49z"
        fill={eyeColor}
      />
      <path d="M41 47l3-4 3 4h-6z" fill={eyeColor} />
      <path
        d="M24 54l6 4 4-3 5 4 5-4 5 4 5-4 4 3 6-4c-4 10-12 13-20 13s-16-3-20-13z"
        fill={eyeColor}
      />
    </>
  );
};

const JackOLantern = ({
  expression,
  onClick,
  className = "",
  duration = "4.8s",
  delay = "0s",
  label,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    title="Click to change expression!"
    className={`pointer-events-auto seasonal-pumpkin-float focus:outline-none focus:ring-2 focus:ring-orange-400/60 rounded-full transition-[filter] duration-300 hover:brightness-110 active:brightness-125 ${className}`}
    style={{
      "--p-duration": duration,
      "--p-delay": delay,
      filter:
        expression === "eerie"
          ? "drop-shadow(0 0 18px rgba(168, 85, 247, 0.55))"
          : "drop-shadow(0 0 16px rgba(249, 115, 22, 0.48))",
    }}
  >
    <svg
      viewBox="0 0 88 84"
      className={`h-[68px] w-[72px] sm:h-[80px] sm:w-[84px] seasonal-pumpkin-image seasonal-pumpkin--${expression}`}
      fill="none"
    >
      <defs>
        <radialGradient
          id={`pumpkin-skin-${label.replace(/[^a-z0-9]/gi, "")}`}
          cx="42%"
          cy="35%"
          r="70%"
        >
          <stop stopColor="#fb923c" />
          <stop offset="0.72" stopColor="#ea580c" />
          <stop offset="1" stopColor="#9a3412" />
        </radialGradient>
        <radialGradient
          id={`pumpkin-glow-${label.replace(/[^a-z0-9]/gi, "")}`}
          cx="50%"
          cy="48%"
          r="55%"
        >
          <stop stopColor="#fde68a" stopOpacity="0.85" />
          <stop offset="1" stopColor="#f97316" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M44 11c1 5-1 8-4 11h9c-2-3-2-7-5-11z"
        fill="#4d7c0f"
        stroke="#84cc16"
        strokeWidth="1"
      />
      <ellipse cx="44" cy="49" rx="34" ry="25" fill="#9a3412" />
      <ellipse
        cx="30"
        cy="49"
        rx="17"
        ry="24"
        fill={`url(#pumpkin-skin-${label.replace(/[^a-z0-9]/gi, "")})`}
      />
      <ellipse
        cx="58"
        cy="49"
        rx="17"
        ry="24"
        fill={`url(#pumpkin-skin-${label.replace(/[^a-z0-9]/gi, "")})`}
      />
      <ellipse cx="44" cy="49" rx="15" ry="25" fill="#f97316" />
      <path
        d="M17 49c4-15 12-22 27-25M71 49c-4-15-12-22-27-25"
        stroke="#fdba74"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />
      <ellipse
        cx="44"
        cy="49"
        rx="23"
        ry="20"
        fill={`url(#pumpkin-glow-${label.replace(/[^a-z0-9]/gi, "")})`}
        className="seasonal-pumpkin-glow"
      />
      <g filter="drop-shadow(0 0 5px rgba(253,224,71,0.8))">
        <PumpkinFace expression={expression} />
      </g>
    </svg>
  </button>
);

const BatSVG = ({ className = "" }) => (
  <svg viewBox="0 0 64 28" className={className} fill="none" aria-hidden="true">
    <path
      d="M32 14c-4-7-14-12-28-6 6 2 9 7 8 12 4-4 9-5 14-2 2 2 4 4 6 6 2-2 4-4 6-6 5-3 10-2 14 2-1-5 2-10 8-12-14-6-24-1-28 6z"
      fill="#1e1b4b"
      stroke="rgba(168, 85, 247, 0.45)"
      strokeWidth="0.9"
    />
    <circle cx="30" cy="13" r="0.9" fill="#f97316" />
    <circle cx="34" cy="13" r="0.9" fill="#f97316" />
  </svg>
);

/**
 * HalloweenEffects
 * - Subtle spider webs in top corners.
 * - Dark orange & purple atmospheric fog at the bottom edge.
 * - Flying SVG bats crossing the screen.
 * - Interactive corner Jack-o'-lanterns (blinking eyes, click cycles expression).
 * - Surprise mini-bat burst when clicking the corner web!
 */
const HalloweenEffects = ({ reducedMotion = false }) => {
  const [rightExpIdx, setRightExpIdx] = useState(0);
  const [leftExpIdx, setLeftExpIdx] = useState(1);
  const [surpriseCount, setSurpriseCount] = useState(0);
  const surpriseTimer = useRef(null);

  useEffect(
    () => () => {
      if (surpriseTimer.current) clearTimeout(surpriseTimer.current);
    },
    [],
  );

  const cycleRight = useCallback(() => {
    setRightExpIdx((prev) => (prev + 1) % EXPRESSIONS.length);
  }, []);

  const cycleLeft = useCallback(() => {
    setLeftExpIdx((prev) => (prev + 1) % EXPRESSIONS.length);
  }, []);

  const triggerWebSurprise = useCallback(() => {
    setSurpriseCount((prev) => prev + 1);
    if (surpriseTimer.current) clearTimeout(surpriseTimer.current);
    surpriseTimer.current = setTimeout(() => setSurpriseCount(0), 2200);
  }, []);

  return (
    <div className="pointer-events-none" aria-hidden="false">
      {/* Subtle Orange & Purple Atmospheric Lighting */}
      <div
        className="fixed -bottom-24 left-0 right-0 z-[13] h-52 pointer-events-none seasonal-fog"
        style={{
          background:
            "radial-gradient(ellipse at 20% 80%, rgba(249,115,22,0.16), transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(168,85,247,0.18), transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* Corner Spider Webs */}
      <div
        className="fixed top-14 left-0 z-[16] opacity-35 pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 120 120"
          className="h-24 w-24 sm:h-28 sm:w-28"
          fill="none"
        >
          <path
            d="M0 0L110 28M0 0L84 74M0 0L42 110"
            stroke="rgba(226,232,240,0.45)"
            strokeWidth="0.9"
          />
          <path
            d="M26 7Q22 18 10 26M54 14Q46 38 22 52M82 21Q68 58 32 82"
            stroke="rgba(226,232,240,0.35)"
            strokeWidth="0.8"
          />
        </svg>
      </div>
      <div className="fixed top-14 right-0 z-[16] pointer-events-none">
        <button
          type="button"
          onClick={triggerWebSurprise}
          aria-label="Click spider web for a Halloween surprise"
          title="Boo! Click the web"
          className="pointer-events-auto opacity-35 hover:opacity-75 transition-opacity focus:outline-none"
        >
          <svg
            viewBox="0 0 120 120"
            className="h-24 w-24 sm:h-28 sm:w-28"
            fill="none"
            style={{ transform: "scaleX(-1)" }}
          >
            <path
              d="M0 0L110 28M0 0L84 74M0 0L42 110"
              stroke="rgba(226,232,240,0.5)"
              strokeWidth="0.9"
            />
            <path
              d="M26 7Q22 18 10 26M54 14Q46 38 22 52M82 21Q68 58 32 82"
              stroke="rgba(226,232,240,0.4)"
              strokeWidth="0.8"
            />
          </svg>
        </button>
      </div>

      {/* Surprise Bat Scatter on Web Click */}
      {surpriseCount > 0 && !reducedMotion && (
        <div
          key={surpriseCount}
          className="fixed top-20 right-10 z-[40] pointer-events-none"
          aria-hidden="true"
        >
          {[
            { sx: "-90px", sy: "30px" },
            { sx: "-130px", sy: "-10px" },
            { sx: "-60px", sy: "70px" },
          ].map((s, idx) => (
            <div
              key={idx}
              className="seasonal-spark-particle absolute"
              style={{ "--sx": s.sx, "--sy": s.sy, animationDuration: "1.4s" }}
            >
              <BatSVG className="h-6 w-12" />
            </div>
          ))}
        </div>
      )}

      {/* Flying Bats */}
      {!reducedMotion && (
        <div
          className="fixed inset-0 z-[16] overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          {[
            { id: "b1", y: "20vh", scale: "0.9", dur: "15s", delay: "-3s" },
            { id: "b2", y: "34vh", scale: "0.68", dur: "19s", delay: "-11s" },
            { id: "b3", y: "14vh", scale: "0.78", dur: "23s", delay: "-16s" },
          ].map((b) => (
            <div
              key={b.id}
              className="seasonal-bat"
              style={{
                "--bat-y": b.y,
                "--bat-scale": b.scale,
                "--bat-duration": b.dur,
                "--bat-delay": b.delay,
              }}
            >
              <BatSVG className="h-7 w-14" />
            </div>
          ))}
        </div>
      )}

      {/* Corner Interactive Jack-o'-lanterns */}
      <div className="fixed bottom-4 left-3 sm:bottom-12 sm:left-3 z-[34] hidden sm:block pointer-events-none">
        <JackOLantern
          expression={EXPRESSIONS[leftExpIdx]}
          onClick={cycleLeft}
          duration="5.3s"
          delay="-1.1s"
          label="Click left pumpkin to change its expression"
        />
      </div>

      <div className="fixed bottom-3 right-3 sm:right-5 z-[34] pointer-events-none">
        <JackOLantern
          expression={EXPRESSIONS[rightExpIdx]}
          onClick={cycleRight}
          duration="4.6s"
          delay="0s"
          label="Click right pumpkin to change its expression"
        />
      </div>
    </div>
  );
};

export default HalloweenEffects;
