'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { useTheme } from '@/context/ThemeContext';
import {
  fetchLocalSkyWeather,
  getDefaultSkyState,
  type SkyWeatherState,
} from '@/lib/weather';
import {
  MinimalSkyBanner,
  MinimalCursorPixels,
  MinimalGroundStrip,
} from '@/components/minimal/MinimalPixelCanvas';
import { PixelPortrait, PixelHeart } from '@/components/minimal/MinimalSprites';

const MinimalWeatherContext = createContext<SkyWeatherState>(getDefaultSkyState(new Date(2026, 0, 1, 18)));

export function useMinimalWeather() {
  return useContext(MinimalWeatherContext);
}

export const MINIMAL_NAV_ITEMS = [
  { to: '/minimal', label: 'Home' },
  { to: '/minimal/explore', label: 'Wall' },
  { to: '/minimal/skills', label: 'Skills' },
  { to: '/minimal/experience', label: 'Experience' },
  { to: '/minimal/projects', label: 'Projects' },
  { to: '/minimal/about', label: 'About' },
  { to: '/minimal/contact', label: 'Contact' },
] as const;

interface MinimalShellProps {
  children: ReactNode;
  onSwitchToFull: () => void;
}

/**
 * Kathyaini-inspired blueprint shell for /minimal and /minimal/* tabs:
 * 24px graph paper grid, live weather & time-of-day pixel sky, grid-locked cursor pixel trail,
 * crisp legible monospace header with all portfolio tabs, 3-column colophon footer, and pixel meadow.
 */
export function MinimalShell({ children, onSwitchToFull }: MinimalShellProps) {
  const pathname = usePathname();
  const { theme, mounted, toggleTheme } = useTheme();
  const [skyOpen, setSkyOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [weather, setWeather] = useState<SkyWeatherState>(() =>
    getDefaultSkyState(new Date(2026, 0, 1, 18))
  );

  useEffect(() => {
    let cancelled = false;
    setWeather(getDefaultSkyState());
    fetchLocalSkyWeather().then((next) => {
      if (!cancelled) setWeather(next);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const isHome = pathname === '/minimal';

  return (
    <MinimalWeatherContext.Provider value={weather}>
      <div
        id="top"
        className="minimal-blueprint animate-minimal-fade relative flex min-h-screen flex-col font-sans"
      >
        {/* Fixed 24x24px blueprint graph paper background */}
        <div
          aria-hidden="true"
          className="minimal-grid-bg pointer-events-none fixed inset-0 z-0"
        />

        {/* Dynamic weather/time-of-day sky banner + grid-locked pixel cursor trail */}
        <MinimalSkyBanner open={skyOpen} weather={weather} />
        <MinimalCursorPixels />

        {/* Top-right hanging pixel pull-cord (toggles pixel sky band) */}
        <button
          type="button"
          onClick={() => setSkyOpen((prev) => !prev)}
          title={skyOpen ? 'Close window' : 'Open window'}
          aria-label={skyOpen ? 'Close sky banner' : 'Open sky banner'}
          className="group fixed top-0 right-5 z-30 hidden flex-col items-center focus:outline-none sm:flex md:right-10"
        >
          <span
            aria-hidden="true"
            className={`block w-[2px] bg-[var(--q-ink)] transition-all duration-300 ${
              skyOpen ? 'h-14 group-hover:h-16' : 'h-7 group-hover:h-9'
            }`}
          />
          <span className="flex items-center gap-2">
            <span className="rounded bg-[var(--q-bg)]/85 px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-[var(--q-ink)] opacity-85 backdrop-blur-xs transition-opacity group-hover:opacity-100">
              {skyOpen ? 'Close window' : 'Open window'}
            </span>
            <span
              aria-hidden="true"
              className="block h-2.5 w-2.5 border-2 border-[var(--q-ink)] bg-[var(--q-blue)] transition-transform group-hover:scale-110"
            />
          </span>
        </button>

        {/* Monospace blueprint header over clean smooth sky with crisp ink contrast */}
        <header className="relative z-20 mx-auto w-full max-w-[820px] px-5 pt-7 sm:px-8">
          <div className="flex items-center justify-between gap-3 font-mono text-xs tracking-[0.02em]">
            {/* Left: Pixel portrait + Name + Switch back to Full Site */}
            <div className="flex min-w-0 items-center gap-2.5">
              <Link
                href="/minimal"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-w-0 items-center gap-2.5 font-semibold text-[var(--q-ink)] transition-colors hover:text-[var(--q-blue)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--q-blue)]"
              >
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[var(--q-ink)] bg-[var(--q-card)] p-0.5">
                  <PixelPortrait className="h-4 w-4" />
                </span>
                <span className="truncate">{PROFILE.name}</span>
              </Link>

              <button
                type="button"
                onClick={onSwitchToFull}
                title="Switch to full site"
                aria-label="Switch to full site"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--q-ink)]/25 bg-[var(--q-card)]/90 text-[var(--q-ink)] transition-colors hover:border-[var(--q-ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--q-blue)]"
              >
                <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                  <circle cx="8" cy="8" r="2.1" fill="currentColor" />
                  <ellipse
                    cx="8"
                    cy="8"
                    rx="6.2"
                    ry="2.6"
                    transform="rotate(-28 8 8)"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                </svg>
              </button>
            </div>

            {/* Center/Right: All portfolio tabs (desktop) with crisp ink legibility */}
            <nav
              aria-label="Minimal navigation"
              className="hidden items-center gap-3.5 md:flex"
            >
              {MINIMAL_NAV_ITEMS.map((item) => {
                const active =
                  item.to === '/minimal'
                    ? pathname === '/minimal'
                    : pathname?.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    href={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-sm px-1.5 py-0.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--q-blue)] ${
                      active
                        ? 'minimal-dashed-underline bg-[var(--q-card)]/85 font-semibold text-[var(--q-blue)]'
                        : 'font-medium text-[var(--q-ink)] hover:bg-[var(--q-card)]/75 hover:text-[var(--q-blue)]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right actions: dark/light toggle + mobile menu toggle */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                title={mounted && theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                aria-label={mounted && theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--q-ink)]/25 bg-[var(--q-card)]/90 text-[var(--q-ink)] transition-colors hover:border-[var(--q-ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--q-blue)]"
              >
                {mounted && theme === 'light' ? (
                  <FiMoon className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <FiSun className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation menu"
                className="inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--q-ink)]/25 bg-[var(--q-card)]/90 text-[var(--q-ink)] md:hidden"
              >
                {mobileOpen ? (
                  <FiX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <FiMenu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile navigation drawer */}
          {mobileOpen && (
            <nav
              aria-label="Minimal mobile navigation"
              className="mt-3 grid grid-cols-2 gap-1.5 border border-[var(--q-ink)] bg-[var(--q-card)] p-2.5 font-mono text-xs shadow-[3px_3px_0_var(--q-terra)] md:hidden"
            >
              {MINIMAL_NAV_ITEMS.map((item) => {
                const active =
                  item.to === '/minimal'
                    ? pathname === '/minimal'
                    : pathname?.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    href={item.to}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded px-2.5 py-2 transition-colors ${
                      active
                        ? 'bg-[var(--q-bg)] font-semibold text-[var(--q-blue)]'
                        : 'text-[var(--q-ink)] hover:bg-[var(--q-bg)]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          )}
        </header>

      {/* Left sticky section rail on Home (/minimal) for wide desktop viewports */}
      {isHome && (
        <aside
          aria-label="Section index"
          className="fixed top-1/2 left-6 z-20 hidden -translate-y-1/2 flex-col gap-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--q-muted)] xl:flex"
        >
          {[
            { href: '#now', label: 'Now' },
            { href: '#work', label: 'Work' },
            { href: '#skills', label: 'Skills' },
            { href: '#background', label: 'Background' },
            { href: '#connect', label: 'Contact' },
          ].map((sec) => (
            <a
              key={sec.href}
              href={sec.href}
              className="group flex items-center gap-2 transition-colors hover:text-[var(--q-blue)]"
            >
              <span
                aria-hidden="true"
                className="block h-[1px] w-3 bg-[var(--q-muted)] transition-all group-hover:w-5 group-hover:bg-[var(--q-blue)]"
              />
              <span>{sec.label}</span>
            </a>
          ))}
        </aside>
      )}

      {/* Main content container */}
      <main className="relative z-10 mx-auto w-full max-w-[820px] flex-1 px-5 sm:px-8">
        {children}
      </main>

      {/* 3-column Blueprint Colophon Footer */}
      <footer className="relative z-10 mx-auto mt-16 w-full max-w-[820px] px-5 pt-4 sm:px-8">
        <div className="flex flex-wrap gap-x-12 gap-y-6 border-t border-[var(--q-line)] pt-7">
          <div className="min-w-[165px] flex-1">
            <h4 className="mb-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--q-muted)] opacity-85">
              Built with
            </h4>
            <p className="font-mono text-xs leading-relaxed text-[var(--q-ink)]">
              Next.js, TypeScript, Spring Boot
              <br />
              and a lot of{' '}
              <span className="minimal-heart inline-block align-[-1px]" role="img" aria-label="craft">
                <PixelHeart className="inline h-3 w-3.5" />
              </span>
            </p>
          </div>

          <div className="min-w-[165px] flex-1">
            <h4 className="mb-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--q-muted)] opacity-85">
              Based in
            </h4>
            <p className="font-mono text-xs leading-relaxed text-[var(--q-ink)]">
              {PROFILE.location}
              <br />
              {PROFILE.yearsExperience} yrs · Java &amp; Full Stack
            </p>
          </div>

          <div className="min-w-[165px] flex-1">
            <h4 className="mb-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--q-muted)] opacity-85">
              Find me
            </h4>
            <p className="font-mono text-xs leading-relaxed text-[var(--q-ink)]">
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="minimal-link-step"
              >
                LinkedIn
              </a>{' '}
              ·{' '}
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="minimal-link-step"
              >
                GitHub
              </a>{' '}
              ·{' '}
              <a href={`mailto:${PROFILE.links.email}`} className="minimal-link-step">
                Email
              </a>
              <br />
              <a
                href={PROFILE.resume.path}
                download="Parichay_Gupta_Resume.pdf"
                className="minimal-link-step"
              >
                Resume
              </a>{' '}
              ·{' '}
              <a href="#top" className="minimal-link-step">
                Back to top ↑
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Pixel meadow edge anchored cleanly at bottom */}
      <MinimalGroundStrip />
    </div>
    </MinimalWeatherContext.Provider>
  );
}
