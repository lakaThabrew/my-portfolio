/**
 * Seasonal Effects System Configuration
 * -------------------------------------
 * Modular, priority-based configuration supporting:
 * - Fixed annual dates
 * - Cross-year date ranges (e.g., Dec 27 – Jan 2)
 * - Dynamically calculated movable dates (Easter via Computus algorithm)
 * - Annually configured lunar/cultural dates (Vesak Poya)
 *
 * Adding a new event only requires appending an entry to SEASONAL_EVENTS
 * and registering its renderer in SeasonalOverlay.jsx.
 */

/**
 * Calculate Easter Sunday for any Gregorian year using the
 * Anonymous Gregorian (Meeus/Jones/Butcher) Computus algorithm.
 */
export function getEasterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3 = March, 4 = April
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}

/**
 * Configured annual Vesak Full Moon Poya dates (YYYY-MM-DD, Sri Lanka calendar).
 * Easily extendable for future years without changing any logic.
 */
export const VESAK_DATES = {
  2024: "2024-05-23",
  2025: "2025-05-12",
  2026: "2026-05-30",
  2027: "2027-05-20",
  2028: "2028-05-08",
  2029: "2029-05-27",
  2030: "2030-05-17",
  2031: "2031-05-06",
  2032: "2032-05-24",
  2033: "2033-05-13",
  2034: "2034-05-03",
  2035: "2035-05-22",
};

function parseISOLocalDate(isoStr) {
  const [y, m, d] = isoStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function toDayStart(date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  ).getTime();
}

function addDays(date, days) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + days);
  return next;
}

/**
 * Check if a local Date falls inside a fixed month/day window.
 * Supports ranges that wrap across calendar years (e.g. Dec 27 -> Jan 2).
 */
export function isDateInMonthDayRange(date, start, end) {
  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate(); // 1-31
  const currentMD = month * 100 + day;
  const startMD = start.month * 100 + start.day;
  const endMD = end.month * 100 + end.day;

  if (startMD <= endMD) {
    return currentMD >= startMD && currentMD <= endMD;
  }
  // Cross-year range (e.g. 1227 -> 102)
  return currentMD >= startMD || currentMD <= endMD;
}

/**
 * Get the dynamic Easter activation window (Good Friday -> Easter Monday).
 */
export function getEasterWindow(year) {
  const sunday = getEasterSunday(year);
  return {
    start: addDays(sunday, -2),
    end: addDays(sunday, 1),
    primary: sunday,
  };
}

/**
 * Get the configured Vesak activation window (Vesak Day - 1 -> Vesak Day + 1).
 */
export function getVesakWindow(year) {
  const iso = VESAK_DATES[year];
  if (!iso) return null;
  const primary = parseISOLocalDate(iso);
  return {
    start: addDays(primary, -1),
    end: addDays(primary, 2),
    primary,
  };
}

/**
 * Check if a local date is inside a { start: Date, end: Date } window.
 */
function isDateInWindow(date, windowObj) {
  if (!windowObj) return false;
  const current = toDayStart(date);
  return (
    current >= toDayStart(windowObj.start) &&
    current <= toDayStart(windowObj.end)
  );
}

/**
 * Complete registry of seasonal events.
 * Higher `priority` wins if two events ever overlap.
 */
export const SEASONAL_EVENTS = [
  {
    id: "christmas",
    name: "Christmas",
    shortLabel: "Christmas",
    priority: 10,
    dateDescription: "December 15 – 26",
    accentColor: "#38bdf8",
    secondaryColor: "#ef4444",
    goldColor: "#fbbf24",
    glowColor: "rgba(56, 189, 248, 0.35)",
    greetingTitle: "Merry Christmas",
    greetingSubtitle: "Season of Light & Wonder",
    greetingMessage:
      "Wishing you warmth, joy, and bright moments with the people who matter most this holiday season.",

    popupDelayMs: 4200,
    isActive: (date) =>
      isDateInMonthDayRange(
        date,
        { month: 12, day: 15 },
        { month: 12, day: 26 },
      ),
  },
  {
    id: "newyear",
    name: "New Year",
    shortLabel: "New Year",
    priority: 12,
    dateDescription: "December 27 – January 2",
    accentColor: "#fbbf24",
    secondaryColor: "#e2e8f0",
    goldColor: "#f59e0b",
    glowColor: "rgba(251, 191, 36, 0.35)",
    greetingTitle: "Happy New Year",
    greetingSubtitle: "Cheers to What Lies Ahead",
    greetingMessage:
      "Here is to fresh ideas, bold builds, and an inspiring year full of new milestones.",

    popupDelayMs: 4500,
    isActive: (date) =>
      isDateInMonthDayRange(date, { month: 12, day: 27 }, { month: 1, day: 2 }),
  },
  {
    id: "valentine",
    name: "Valentine's Day",
    shortLabel: "Valentine",
    priority: 8,
    dateDescription: "February 10 – 15",
    accentColor: "#fb7185",
    secondaryColor: "#f43f5e",
    goldColor: "#fda4af",
    glowColor: "rgba(251, 113, 133, 0.32)",
    greetingTitle: "Happy Valentine's Day",
    greetingSubtitle: "Crafted with Care",
    greetingMessage:
      "Celebrating creativity, kindness, and the little connections that make everything brighter.",

    popupDelayMs: 4500,
    isActive: (date) =>
      isDateInMonthDayRange(date, { month: 2, day: 10 }, { month: 2, day: 15 }),
  },
  {
    id: "easter",
    name: "Easter",
    shortLabel: "Easter",
    priority: 9,
    dateDescription: "Dynamic (Computus, Good Friday – Mon)",
    accentColor: "#a78bfa",
    secondaryColor: "#6ee7b7",
    goldColor: "#fde68a",
    glowColor: "rgba(167, 139, 250, 0.32)",
    greetingTitle: "Happy Easter",
    greetingSubtitle: "A Season of Renewal",
    greetingMessage:
      "Wishing you hope, fresh beginnings, and a playful spirit. Click the floating eggs to collect them!",

    popupDelayMs: 4800,
    isActive: (date) =>
      isDateInWindow(date, getEasterWindow(date.getFullYear())),
  },
  {
    id: "sinhalaTamilNewYear",
    name: "Sinhala & Tamil New Year",
    shortLabel: "Avurudu",
    priority: 11,
    dateDescription: "April 13 – 14",
    accentColor: "#f59e0b",
    secondaryColor: "#dc2626",
    goldColor: "#fcd34d",
    glowColor: "rgba(245, 158, 11, 0.38)",
    greetingTitle: "Suba Aluth Avuruddak Wewa",
    greetingSubtitle: "Puthandu Vazthukal",
    greetingMessage:
      "Warm wishes for prosperity, harmony, health, and happiness in the Sinhala and Tamil New Year.",

    popupDelayMs: 4500,
    isActive: (date) =>
      isDateInMonthDayRange(date, { month: 4, day: 13 }, { month: 4, day: 14 }),
  },
  {
    id: "vesak",
    name: "Vesak",
    shortLabel: "Vesak",
    priority: 11,
    dateDescription: "Annual Full Moon Poya (±1 day)",
    accentColor: "#fde047",
    secondaryColor: "#38bdf8",
    goldColor: "#fbbf24",
    glowColor: "rgba(253, 224, 71, 0.32)",
    greetingTitle: "Peaceful Vesak",
    greetingSubtitle: "Festival of Light & Compassion",
    greetingMessage:
      "May the serene light of Vesak bring peace, wisdom, and compassion to you and your loved ones.",

    popupDelayMs: 4800,
    isActive: (date) =>
      isDateInWindow(date, getVesakWindow(date.getFullYear())),
  },
  {
    id: "halloween",
    name: "Halloween",
    shortLabel: "Halloween",
    priority: 8,
    dateDescription: "October 20 – 31",
    accentColor: "#f97316",
    secondaryColor: "#a855f7",
    goldColor: "#fb923c",
    glowColor: "rgba(249, 115, 22, 0.38)",
    greetingTitle: "Happy Halloween",
    greetingSubtitle: "A Touch of Spooky Magic",
    greetingMessage:
      "Enter if you dare! Try clicking the pumpkins in the corners to switch up their expressions.",

    popupDelayMs: 4500,
    isActive: (date) =>
      isDateInMonthDayRange(
        date,
        { month: 10, day: 20 },
        { month: 10, day: 31 },
      ),
  },
];

/**
 * Determine the highest-priority active seasonal event for a given local Date.
 * Returns null if no seasonal event is currently active.
 */
export function getActiveSeason(date = new Date()) {
  const matches = SEASONAL_EVENTS.filter((event) => {
    try {
      return event.isActive(date);
    } catch {
      return false;
    }
  });

  if (matches.length === 0) return null;

  matches.sort((a, b) => b.priority - a.priority);
  return matches[0];
}

/**
 * Lookup a seasonal configuration by its ID.
 */
export function getSeasonById(id) {
  if (!id) return null;
  return SEASONAL_EVENTS.find((event) => event.id === id) || null;
}

/**
 * Get a unique storage key for popup dismissal per season & calendar year.
 * Ensures New Year across Dec 27–Jan 2 shares the same target year key.
 */
export function getPopupStorageKey(seasonId, date = new Date()) {
  let year = date.getFullYear();
  if (seasonId === "newyear" && date.getMonth() === 0) {
    // Early January belongs to the same New Year celebration as late December
    year -= 1;
  }
  return `portfolio_seasonal_popup_dismissed_${seasonId}_${year}`;
}

/**
 * Compute target midnight timestamp for New Year countdown using local time.
 * If already Jan 1 or Jan 2, signals celebration mode instead of countdown.
 */
export function getNewYearCountdownState(now = new Date()) {
  const month = now.getMonth(); // 0 = Jan, 11 = Dec
  const day = now.getDate();

  if (month === 0 && day <= 2) {
    return {
      isCelebrating: true,
      targetYear: now.getFullYear(),
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const nextYear = now.getFullYear() + 1;
  const target = new Date(nextYear, 0, 1, 0, 0, 0, 0);
  const diff = Math.max(0, target.getTime() - now.getTime());

  if (diff <= 0) {
    return {
      isCelebrating: true,
      targetYear: nextYear,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    isCelebrating: false,
    targetYear: nextYear,
    days,
    hours,
    minutes,
    seconds,
  };
}
