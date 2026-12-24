import { useEffect, useRef, useState, useMemo } from "react";
import { getNewYearCountdownState } from "../../config/seasonalConfig";

/**
 * NewYearEffects
 * - Lightweight Canvas fireworks in the background.
 * - Golden & silver CSS confetti particles.
 * - Live visitor-local-time countdown to midnight on December 31.
 * - Celebratory burst when the year changes (Jan 1 – Jan 2).
 */
const NewYearEffects = ({ reducedMotion = false }) => {
  const canvasRef = useRef(null);
  const [countdown, setCountdown] = useState(() =>
    getNewYearCountdownState(new Date()),
  );
  const wasCelebratingRef = useRef(false);

  // Update countdown once per second using local time
  useEffect(() => {
    const interval = setInterval(() => {
      const next = getNewYearCountdownState(new Date());
      setCountdown(next);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Gold & silver confetti particles (pure CSS transform)
  const confetti = useMemo(() => {
    const colors = ["#fbbf24", "#f8fafc", "#cbd5e1", "#fde68a", "#38bdf8"];
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: ((i * 19.3 + 4) % 96) + 2,
      width: 5 + (i % 4),
      height: 8 + (i % 6),
      color: colors[i % colors.length],
      duration: 8 + ((i * 1.7) % 6),
      delay: -((i * 1.3) % 10),
      drift: (i % 2 === 0 ? 1 : -1) * (25 + ((i * 13) % 60)),
      spin: `${(i % 2 === 0 ? 1 : -1) * (360 + (i % 3) * 180)}deg`,
      opacity: 0.45 + (i % 4) * 0.12,
    }));
  }, []);

  // Lightweight Canvas Fireworks
  useEffect(() => {
    if (reducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(pixelRatio, pixelRatio);
    let rafId;
    let particles = [];
    let rockets = [];
    let lastLaunch = performance.now();
    let launchDelay = 1800;

    const palette = [
      "251, 191, 36", // gold
      "253, 224, 71", // bright gold
      "226, 232, 240", // silver
      "56, 189, 248", // brand sky accent
      "244, 114, 182", // subtle rose accent
    ];

    const spawnBurst = (cx, cy, size = 1) => {
      const color = palette[Math.floor(Math.random() * palette.length)];
      const count = Math.floor(24 * size);
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = (1.6 + Math.random() * 2.8) * size;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.95,
          decay: 0.008 + Math.random() * 0.006,
          color,
          radius: 1.1 + Math.random() * 1.5,
          flicker: 0.7 + Math.random() * 0.3,
        });
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    window.addEventListener("resize", handleResize);

    const launchRocket = () => {
      const x = width * (0.16 + Math.random() * 0.68);
      const apex = height * (0.12 + Math.random() * 0.32);
      rockets.push({
        x,
        y: height + 4,
        vx: (Math.random() - 0.5) * 0.65,
        vy: -(5.2 + Math.random() * 2.2),
        apex,
        color: palette[Math.floor(Math.random() * palette.length)],
      });
    };

    if (countdown.isCelebrating && !wasCelebratingRef.current) {
      wasCelebratingRef.current = true;
      [0.25, 0.5, 0.75].forEach((point, index) => {
        rockets.push({
          x: width * point,
          y: height + 4,
          vx: (index - 1) * 0.2,
          vy: -7,
          apex: height * (0.17 + (index % 2) * 0.05),
          color: palette[index],
        });
      });
    } else if (!countdown.isCelebrating) {
      wasCelebratingRef.current = false;
    }

    const render = (now = performance.now()) => {
      ctx.clearRect(0, 0, width, height);

      if (now - lastLaunch > launchDelay && rockets.length < 2) {
        launchRocket();
        lastLaunch = now;
        launchDelay = countdown.isCelebrating
          ? 2400 + Math.random() * 1700
          : 4200 + Math.random() * 4300;
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const rocket = rockets[i];
        const previousY = rocket.y;
        rocket.x += rocket.vx;
        rocket.y += rocket.vy;
        rocket.vy += 0.045;
        ctx.beginPath();
        ctx.moveTo(rocket.x, previousY + 12);
        ctx.lineTo(rocket.x, rocket.y);
        ctx.strokeStyle = `rgba(${rocket.color}, 0.55)`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        if (rocket.y <= rocket.apex || rocket.vy >= -0.4) {
          spawnBurst(rocket.x, rocket.y, countdown.isCelebrating ? 1.2 : 0.88);
          rockets.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.032; // gentle gravity
        p.vx *= 0.985;
        p.alpha -= p.decay;
        p.radius *= 0.997;

        if (p.alpha <= 0 || p.radius < 0.45) {
          particles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha * p.flicker})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    // One quiet opening rocket gives the scene a clear launch-to-burst moment.
    launchRocket();
    lastLaunch = performance.now();
    render(lastLaunch);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, countdown.isCelebrating]);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="pointer-events-none" aria-hidden="false">
      {/* Canvas Fireworks Layer */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 z-[14] h-full w-full pointer-events-none opacity-80"
          aria-hidden="true"
        />
      )}

      {/* Golden & Silver Confetti */}
      <div
        className="fixed inset-0 z-[15] overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        {(reducedMotion ? confetti.slice(0, 8) : confetti).map((c) => (
          <span
            key={c.id}
            className="seasonal-confetti rounded-[1px]"
            style={{
              left: `${c.left}%`,
              width: `${c.width}px`,
              height: `${c.height}px`,
              backgroundColor: c.color,
              "--confetti-duration": `${c.duration}s`,
              "--confetti-delay": `${c.delay}s`,
              "--confetti-drift": `${c.drift}px`,
              "--confetti-spin": c.spin,
              "--confetti-opacity": c.opacity,
              boxShadow: "0 0 6px rgba(251, 191, 36, 0.35)",
            }}
          />
        ))}
      </div>

      {/* Compact Midnight Countdown / Celebration Badge */}
      <div className="fixed bottom-4 right-4 z-[38] pointer-events-none">
        <div
          className="rounded-2xl border border-amber-400/25 bg-[#0f1115]/82 px-3.5 py-2 backdrop-blur-xl shadow-2xl transition-colors duration-500"
          style={{
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.45), 0 0 22px rgba(251,191,36,0.18)",
          }}
        >
          {countdown.isCelebrating ? (
            <div
              className="flex items-center gap-2 text-xs font-semibold tracking-wide text-amber-200"
              aria-live="polite"
            >
              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4 text-amber-300"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 2v4M10 14v4M2 10h4M14 10h4M4.3 4.3l2.8 2.8M12.9 12.9l2.8 2.8M15.7 4.3l-2.8 2.8M7.1 12.9l-2.8 2.8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span>Welcome {countdown.targetYear}</span>
            </div>
          ) : (
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-amber-300/85">
                Countdown to {countdown.targetYear}
              </span>
              <div className="mt-0.5 flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold text-white tabular-nums">
                {countdown.days > 0 && (
                  <>
                    <span>{countdown.days}d</span>
                    <span className="text-amber-400/60">:</span>
                  </>
                )}
                <span>{pad(countdown.hours)}h</span>
                <span className="text-amber-400/60">:</span>
                <span>{pad(countdown.minutes)}m</span>
                <span className="text-amber-400/60">:</span>
                <span className="text-amber-200">
                  {pad(countdown.seconds)}s
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewYearEffects;
