import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

/**
 * Custom minimal SVG emblem per season (avoids generic emojis).
 */
const SeasonEmblem = ({ seasonId, accentColor, secondaryColor }) => {
  switch (seasonId) {
    case "christmas":
      return (
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 4l3.1 6.5 7.2 1-5.2 5 1.2 7.1L18 20.2l-6.3 3.4 1.2-7.1-5.2-5 7.2-1L18 4z"
            fill={accentColor}
            fillOpacity="0.22"
            stroke={accentColor}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="15" r="2.2" fill="#fde68a" />
          <path
            d="M18 25v6M14 29h8"
            stroke={secondaryColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "newyear":
      return (
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="18"
            cy="18"
            r="10"
            stroke={accentColor}
            strokeWidth="1.3"
            strokeDasharray="3 3"
            opacity="0.7"
          />
          <path
            d="M18 4v6M18 26v6M4 18h6M26 18h6M8.1 8.1l4.2 4.2M23.7 23.7l4.2 4.2M27.9 8.1l-4.2 4.2M12.3 23.7l-4.2 4.2"
            stroke={accentColor}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="18" cy="18" r="3" fill="#fef3c7" />
        </svg>
      );
    case "valentine":
      return (
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 30s-10.5-6.2-10.5-14A6.2 6.2 0 0 1 18 11.4 6.2 6.2 0 0 1 28.5 16C28.5 23.8 18 30 18 30z"
            fill={accentColor}
            fillOpacity="0.28"
            stroke={secondaryColor}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="13.5" cy="14.5" r="1.4" fill="#ffe4e6" opacity="0.85" />
        </svg>
      );
    case "easter":
      return (
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 5c-5.8 0-10 8.2-10 15.2C8 26.7 12.4 31 18 31s10-4.3 10-10.8C28 13.2 23.8 5 18 5z"
            fill={accentColor}
            fillOpacity="0.24"
            stroke={accentColor}
            strokeWidth="1.6"
          />
          <path
            d="M9.5 18.5c2.8 2 5.6-2 8.5 0s5.7-2 8.5 0"
            stroke={secondaryColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="14" cy="24" r="1.5" fill="#fde68a" />
          <circle cx="22" cy="24" r="1.5" fill="#fde68a" />
        </svg>
      );
    case "sinhalaTamilNewYear":
      return (
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="18"
            cy="18"
            r="11"
            stroke={accentColor}
            strokeWidth="1.3"
            strokeOpacity="0.55"
          />
          <path
            d="M18 7l3 7 7 4-7 4-3 7-3-7-7-4 7-4 3-7z"
            fill={accentColor}
            fillOpacity="0.25"
            stroke="#fcd34d"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="18" r="2.8" fill={secondaryColor} />
        </svg>
      );
    case "vesak":
      return (
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 6l7.5 4.3v9.4L18 24l-7.5-4.3v-9.4L18 6z"
            fill={accentColor}
            fillOpacity="0.22"
            stroke={accentColor}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="15" r="3" fill="#fef9c3" />
          <path
            d="M13 24l-1 6M18 24v7M23 24l1 6"
            stroke={secondaryColor}
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>
      );
    case "halloween":
      return (
        <svg
          viewBox="0 0 36 36"
          className="h-8 w-8"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M18 7c0 2.2-1 3.5-2.5 4"
            stroke="#84cc16"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse
            cx="18"
            cy="20"
            rx="11"
            ry="8.8"
            fill={accentColor}
            fillOpacity="0.25"
            stroke={accentColor}
            strokeWidth="1.6"
          />
          <path
            d="M12.5 18l2-2.2 2 2.2H12.5zM19.5 18l2-2.2 2 2.2h-4z"
            fill="#fde047"
          />
          <path
            d="M13 23.2l2.2 1.6 2.8-1.6 2.8 1.6 2.2-1.6"
            stroke="#fde047"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
};

/**
 * SeasonalPopup
 * Non-intrusive, dismissible glassmorphic greeting card matching the dark portfolio theme.
 */
const SeasonalPopup = ({ season, isOpen, onDismiss }) => {
  if (!season) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          role="dialog"
          aria-live="polite"
          aria-label={`${season.name} greeting`}
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.94 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-[calc(6.5rem+env(safe-area-inset-bottom))] sm:bottom-28 right-4 sm:right-6 z-[45] w-[calc(100vw-2rem)] max-w-xs rounded-2xl border border-white/15 bg-[#0f1115]/88 p-4 shadow-2xl backdrop-blur-xl text-white"
          style={{
            boxShadow: `0 18px 45px rgba(0,0,0,0.55), 0 0 28px ${season.glowColor}`,
          }}
        >
          {/* Top Accent Glow Line */}
          <div
            className="absolute inset-x-4 top-0 h-px opacity-80"
            style={{
              background: `linear-gradient(90deg, transparent, ${season.accentColor}, transparent)`,
            }}
          />

          <div className="flex items-start gap-3">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5"
              style={{ boxShadow: `inset 0 0 18px ${season.glowColor}` }}
            >
              <SeasonEmblem
                seasonId={season.id}
                accentColor={season.accentColor}
                secondaryColor={season.secondaryColor}
              />
            </div>

            <div className="min-w-0 flex-1 pr-4">
              <p
                className="text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: season.accentColor }}
              >
                {season.greetingSubtitle}
              </p>
              <h3 className="mt-0.5 text-base font-bold leading-snug text-white">
                {season.greetingTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-gray-300">
                {season.greetingMessage}
              </p>
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss seasonal greeting"
              className="absolute right-3 top-3 rounded-lg p-1 text-gray-400 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30"
            >
              <X size={15} />
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default SeasonalPopup;
