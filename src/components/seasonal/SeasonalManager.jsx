import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Eye, EyeOff, RotateCcw, Calendar, X, MessageSquare } from 'lucide-react';
import {
  SEASONAL_EVENTS,
  getActiveSeason,
  getSeasonById,
  getPopupStorageKey,
} from '../../config/seasonalConfig';
import SeasonalOverlay from './SeasonalOverlay';
import SeasonalPopup from './SeasonalPopup';
import '../../styles/seasonal.css';

const STORAGE_ENABLED_KEY = 'portfolio_seasonal_enabled';
const isDev = process.env.NODE_ENV === 'development';

/**
 * SeasonalManager
 * Orchestrates automatic date detection, user toggle persistence,
 * reduced-motion accessibility, greeting popup scheduling & dismissal,
 * and a development-only preview switcher.
 */
const SeasonalManager = () => {
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [previewSeasonId, setPreviewSeasonId] = useState(null); // Dev-only override
  const [isDevPanelOpen, setIsDevPanelOpen] = useState(false);

  const [isEnabled, setIsEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    try {
      const saved = localStorage.getItem(STORAGE_ENABLED_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    return Boolean(mq && mq.matches);
  });

  const [isPopupVisible, setIsPopupVisible] = useState(false);

  // Listen to OS reduced-motion preference changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    const handleChange = (e) => setPrefersReducedMotion(Boolean(e && e.matches));

    if (mq.addEventListener) {
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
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
      5
    );
    const msUntilMidnight = Math.max(1000, nextMidnight.getTime() - now.getTime());

    const timer = setTimeout(() => {
      setCurrentDate(new Date());
    }, msUntilMidnight);

    return () => clearTimeout(timer);
  }, [currentDate]);

  // Determine active season: dev override (in development only) or automatic date match
  const activeSeason = useMemo(() => {
    if (isDev && previewSeasonId === '__none__') return null;
    if (isDev && previewSeasonId) return getSeasonById(previewSeasonId);
    return getActiveSeason(currentDate);
  }, [currentDate, previewSeasonId]);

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

    // In dev preview mode, show the popup quickly so it's easy to test
    if (isDev && previewSeasonId && previewSeasonId !== '__none__') {
      const previewTimer = setTimeout(() => setIsPopupVisible(true), 600);
      return () => clearTimeout(previewTimer);
    }

    const storageKey = getPopupStorageKey(activeSeason.id, currentDate);
    let isDismissed = false;
    try {
      isDismissed = localStorage.getItem(storageKey) === 'true';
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
  }, [activeSeason, isEnabled, currentDate, previewSeasonId]);

  const handleDismissPopup = useCallback(() => {
    setIsPopupVisible(false);
    if (!activeSeason) return;
    // Don't permanently suppress when manually previewing in dev mode
    if (isDev && previewSeasonId) return;
    try {
      const storageKey = getPopupStorageKey(activeSeason.id, currentDate);
      localStorage.setItem(storageKey, 'true');
    } catch {
      // Ignore storage errors
    }
  }, [activeSeason, currentDate, previewSeasonId]);

  // Keep the preference available year-round; show preview tools only in development.
  const shouldShowControls = true;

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

      {/* Sleek Bottom-Left Toggle & Dev Preview Bar */}
      {shouldShowControls && (
        <div className="fixed bottom-4 left-4 z-[60] flex flex-col items-start gap-2 pointer-events-none">
          {/* Development-Only Preview Panel */}
          <AnimatePresence>
            {isDev && isDevPanelOpen && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                transition={{ duration: 0.18 }}
                className="pointer-events-auto w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/15 bg-[#0f1115]/95 p-3 shadow-2xl backdrop-blur-xl text-white"
              >
                <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-brand-secondary" />
                    <span className="text-xs font-semibold tracking-wide uppercase text-gray-200">
                      Season Preview
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsDevPanelOpen(false)}
                    aria-label="Close Season Preview"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div className="mb-2 grid grid-cols-1 gap-1 max-h-60 overflow-y-auto pr-0.5">
                  <button
                    type="button"
                    onClick={() => setPreviewSeasonId(null)}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                      previewSeasonId === null
                        ? 'bg-brand-primary/25 text-white border border-brand-primary/50'
                        : 'text-gray-300 hover:bg-white/10 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <RotateCcw size={12} /> Auto (Local Date)
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewSeasonId('__none__')}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                      previewSeasonId === '__none__'
                        ? 'bg-white/15 text-white border border-white/30'
                        : 'text-gray-400 hover:bg-white/10 border border-transparent'
                    }`}
                  >
                    <span>None (Default Portfolio)</span>
                  </button>

                  {SEASONAL_EVENTS.map((ev) => {
                    const selected = previewSeasonId === ev.id;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => {
                          setPreviewSeasonId(ev.id);
                          if (!isEnabled) toggleEnabled();
                        }}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                          selected
                            ? 'bg-white/15 text-white border border-white/35'
                            : 'text-gray-300 hover:bg-white/10 border border-transparent'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="inline-block h-2 w-2 rounded-full"
                            style={{ backgroundColor: ev.accentColor }}
                          />
                          {ev.shortLabel}
                        </span>
                        <span className="text-[10px] text-gray-500">P{ev.priority}</span>
                      </button>
                    );
                  })}
                </div>

                {activeSeason && isEnabled && (
                  <button
                    type="button"
                    onClick={() => setIsPopupVisible(true)}
                    className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-gray-200 hover:bg-white/15 transition-colors"
                  >
                    <MessageSquare size={12} /> Show Greeting Popup
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Compact Toggle Pill */}
          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleEnabled}
              aria-label={
                isEnabled
                  ? `Disable ${activeSeason ? `${activeSeason.name} ` : ''}seasonal effects`
                  : `Enable ${activeSeason ? `${activeSeason.name} ` : ''}seasonal effects`
              }
              title={
                isEnabled
                  ? `${activeSeason ? `${activeSeason.name} theme` : 'Seasonal effects'} — click to hide decorations`
                  : 'Click to enable seasonal decorations'
              }
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0f1115]/80 px-3 py-1.5 text-xs font-medium text-gray-200 shadow-lg backdrop-blur-md transition-all duration-200 hover:border-white/30 hover:bg-[#171a21]/95 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            >
              <span
                className="h-2 w-2 rounded-full transition-opacity"
                style={{
                  backgroundColor: activeSeason ? activeSeason.accentColor : '#38bdf8',
                  opacity: isEnabled ? 1 : 0.35,
                  boxShadow: isEnabled ? `0 0 8px ${activeSeason ? activeSeason.accentColor : '#38bdf8'}` : 'none',
                }}
              />
              <span className="hidden sm:inline">
                {activeSeason ? activeSeason.shortLabel : 'Seasonal'}
              </span>
              {isEnabled ? (
                <Eye size={13} className="text-gray-300" />
              ) : (
                <EyeOff size={13} className="text-gray-500" />
              )}
            </button>

            {isDev && (
              <button
                type="button"
                onClick={() => setIsDevPanelOpen((prev) => !prev)}
                aria-label="Toggle seasonal preview menu"
                title="Dev: Preview seasonal themes"
                className={`flex h-7 w-7 items-center justify-center rounded-full border shadow-lg backdrop-blur-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 ${
                  isDevPanelOpen
                    ? 'border-brand-primary/60 bg-brand-primary/30 text-white'
                    : 'border-white/15 bg-[#0f1115]/80 text-gray-300 hover:border-white/30 hover:text-white'
                }`}
              >
                <Sparkles size={13} />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default SeasonalManager;
