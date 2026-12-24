import React, { useEffect, useState, useMemo, useCallback } from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  getActiveSeason,
  getPopupStorageKey,
} from "../../config/seasonalConfig";
import SeasonalOverlay from "./SeasonalOverlay";
import SeasonalPopup from "./SeasonalPopup";
import "../../styles/seasonal.css";

const STORAGE_ENABLED_KEY = "portfolio_seasonal_enabled";

/**
 * SeasonalManager
 * Orchestrates automatic date detection, user toggle persistence,
 * reduced-motion accessibility, and greeting popup scheduling & dismissal.
 */
const SeasonalManager = () => {
  const [currentDate, setCurrentDate] = useState(() => new Date());

  const [isEnabled, setIsEnabled] = useState(() => {
    if (typeof window === "undefined") return true;
    
    try {
      const saved = localStorage.getItem(STORAGE_ENABLED_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    return Boolean(mq && mq.matches);
  });

  const [isPopupVisible, setIsPopupVisible] = useState(false);

  // Listen to OS reduced-motion preference changes
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq) return undefined;
    const handleChange = (e) =>
      setPrefersReducedMotion(Boolean(e && e.matches));

    if (mq.addEventListener) {
      mq.addEventListener("change", handleChange);
      return () => mq.removeEventListener("change", handleChange);
    }
    if (mq.addListener) {
      mq.addListener(handleChange);
      return () => mq.removeListener(handleChange);
    }
    return undefined;
  }, []);

  // Refresh date once a day right after local midnight (no wasteful polling)
  useEffect(() => {
    const now = new Date();
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      5,
    );
    const msUntilMidnight = Math.max(
      1000,
      nextMidnight.getTime() - now.getTime(),
    );

    const timer = setTimeout(() => {
      setCurrentDate(new Date());
    }, msUntilMidnight);

    return () => clearTimeout(timer);
  }, [currentDate]);

  const activeSeason = useMemo(
    () => getActiveSeason(currentDate),
    [currentDate],
  );

  const toggleEnabled = useCallback(() => {
    setIsEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_ENABLED_KEY, String(next));
      } catch {
        // Ignore storage quota / privacy mode errors
      }
      if (!next) {
        setIsPopupVisible(false);
      }
      return next;
    });
  }, []);

  // Check popup dismissal & schedule occasional appearance
  useEffect(() => {
    setIsPopupVisible(false);
    if (!activeSeason || !isEnabled) return undefined;

    const storageKey = getPopupStorageKey(activeSeason.id, currentDate);
    let isDismissed = false;
    try {
      isDismissed = localStorage.getItem(storageKey) === "true";
    } catch {
      isDismissed = false;
    }

    if (isDismissed) {
      setIsPopupVisible(false);
      return undefined;
    }

    const delay = activeSeason.popupDelayMs || 4500;
    const timer = setTimeout(() => {
      setIsPopupVisible(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [activeSeason, isEnabled, currentDate]);

  const handleDismissPopup = useCallback(() => {
    setIsPopupVisible(false);
    if (!activeSeason) return;

    try {
      const storageKey = getPopupStorageKey(activeSeason.id, currentDate);
      localStorage.setItem(storageKey, "true");
    } catch {
      // Ignore storage errors
    }
  }, [activeSeason, currentDate]);

  return (
    <>
      {/* Active Seasonal Visual Layer */}
      {activeSeason && isEnabled && (
        <SeasonalOverlay
          season={activeSeason}
          reducedMotion={prefersReducedMotion}
          onRequestGreeting={() => setIsPopupVisible(true)}
        />
      )}

      {/* Non-intrusive Greeting Popup */}
      <SeasonalPopup
        season={activeSeason}
        isOpen={Boolean(activeSeason && isEnabled && isPopupVisible)}
        onDismiss={handleDismissPopup}
      />

      {/* Compact seasonal preference toggle */}
      <div className="fixed bottom-4 left-4 z-[60] pointer-events-auto">
        <button
          type="button"
          onClick={toggleEnabled}
          aria-label={
            isEnabled
              ? `Disable ${activeSeason ? `${activeSeason.name} ` : ""}seasonal effects`
              : `Enable ${activeSeason ? `${activeSeason.name} ` : ""}seasonal effects`
          }
          title={
            isEnabled
              ? `${activeSeason ? `${activeSeason.name} theme` : "Seasonal effects"} — click to hide decorations`
              : "Click to enable seasonal decorations"
          }
          className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0f1115]/80 px-3 py-1.5 text-xs font-medium text-gray-200 shadow-lg backdrop-blur-md transition-all duration-200 hover:border-white/30 hover:bg-[#171a21]/95 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
        >
          <span
            className="h-2 w-2 rounded-full transition-opacity"
            style={{
              backgroundColor: activeSeason
                ? activeSeason.accentColor
                : "#38bdf8",
              opacity: isEnabled ? 1 : 0.35,
              boxShadow: isEnabled
                ? `0 0 8px ${activeSeason ? activeSeason.accentColor : "#38bdf8"}`
                : "none",
            }}
          />
          <span className="hidden sm:inline">
            {activeSeason ? activeSeason.shortLabel : "Seasonal"}
          </span>
          {isEnabled ? (
            <Eye size={13} className="text-gray-300" />
          ) : (
            <EyeOff size={13} className="text-gray-500" />
          )}
        </button>
      </div>
    </>
  );
};

export default SeasonalManager;
