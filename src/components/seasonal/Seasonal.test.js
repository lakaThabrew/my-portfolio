import { render, screen, fireEvent, act } from '@testing-library/react';
import {
  getEasterSunday,
  getActiveSeason,
  getPopupStorageKey,
  getNewYearCountdownState,
  VESAK_DATES,
} from '../../config/seasonalConfig';
import SeasonalManager from './SeasonalManager';
import SeasonalOverlay from './SeasonalOverlay';


describe('Seasonal Date Detection Engine', () => {
  test('calculates Easter Sunday accurately across multiple years', () => {
    const e2025 = getEasterSunday(2025);
    expect(e2025.getMonth()).toBe(3);
    expect(e2025.getDate()).toBe(20);

    const e2026 = getEasterSunday(2026);
    expect(e2026.getMonth()).toBe(3);
    expect(e2026.getDate()).toBe(5);

    const e2027 = getEasterSunday(2027);
    expect(e2027.getMonth()).toBe(2);
    expect(e2027.getDate()).toBe(28);
  });

  test('detects Christmas and New Year boundaries using local dates', () => {
    expect(getActiveSeason(new Date(2026, 11, 15))?.id).toBe('christmas');
    expect(getActiveSeason(new Date(2026, 11, 26))?.id).toBe('christmas');
    expect(getActiveSeason(new Date(2026, 11, 27))?.id).toBe('newyear');
    expect(getActiveSeason(new Date(2027, 0, 2))?.id).toBe('newyear');
    expect(getActiveSeason(new Date(2027, 0, 3))).toBeNull();
  });

  test('detects movable and fixed events', () => {
    expect(getActiveSeason(new Date(2026, 1, 14))?.id).toBe('valentine');
    expect(getActiveSeason(new Date(2026, 3, 5))?.id).toBe('easter');
    expect(getActiveSeason(new Date(2026, 3, 13))?.id).toBe('sinhalaTamilNewYear');
    expect(getActiveSeason(new Date(2026, 9, 31))?.id).toBe('halloween');

    const [year, month, day] = VESAK_DATES[2026].split('-').map(Number);
    expect(getActiveSeason(new Date(year, month - 1, day))?.id).toBe('vesak');
  });

  test('returns null for regular dates and resolves overlap by configured priority', () => {
    expect(getActiveSeason(new Date(2026, 6, 15))).toBeNull();
    expect(getActiveSeason(new Date(2026, 11, 27))?.id).toBe('newyear');
  });

  test('keeps New Year popup storage key consistent across year rollover', () => {
    expect(getPopupStorageKey('newyear', new Date(2026, 11, 31)))
      .toBe(getPopupStorageKey('newyear', new Date(2027, 0, 1)));
  });


  test('uses visitor local time for countdown and celebration state', () => {
    const before = getNewYearCountdownState(new Date(2026, 11, 31, 23, 59, 50));
    expect(before).toMatchObject({ isCelebrating: false, targetYear: 2027, seconds: 10 });

    const after = getNewYearCountdownState(new Date(2027, 0, 1, 0, 0, 1));
    expect(after).toMatchObject({ isCelebrating: true, targetYear: 2027 });
  });
});

describe('SeasonalManager UI & Persistence', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 11, 24, 15, 0, 0));
  });

  afterEach(() => {
    jest.useRealTimers();
    localStorage.clear();
  });

  test('toggles seasonal effects and persists preference in localStorage', () => {
    render(<SeasonalManager />);
    fireEvent.click(screen.getByRole('button', { name: /Disable Christmas seasonal effects/i }));
    expect(localStorage.getItem('portfolio_seasonal_enabled')).toBe('false');
    expect(screen.getByRole('button', { name: /Enable Christmas seasonal effects/i })).toBeInTheDocument();
  });

  test('shows a greeting after its delay and remembers dismissal', () => {
    const { unmount } = render(<SeasonalManager />);
    expect(screen.queryByRole('dialog', { name: /Christmas greeting/i })).not.toBeInTheDocument();

    act(() => jest.advanceTimersByTime(5000));
    expect(screen.getByRole('dialog', { name: /Christmas greeting/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Dismiss seasonal greeting/i }));
    expect(localStorage.getItem('portfolio_seasonal_popup_dismissed_christmas_2026')).toBe('true');

    unmount();
    render(<SeasonalManager />);
    act(() => jest.advanceTimersByTime(5000));
    expect(screen.queryByRole('dialog', { name: /Christmas greeting/i })).not.toBeInTheDocument();
  });

  test('renders the Halloween theme through the seasonal dispatcher', async () => {
    const halloween = getActiveSeason(new Date(2026, 9, 31));
    render(
      <SeasonalOverlay season={halloween} reducedMotion onRequestGreeting={jest.fn()} />
    );
    expect(await screen.findByLabelText(/Click right pumpkin/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Click left pumpkin/i)).toBeInTheDocument();
  });
});
