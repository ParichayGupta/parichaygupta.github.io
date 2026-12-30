'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'light' | 'dark';

interface ViewTransitionLike {
  ready: Promise<void>;
}

type DocumentWithTransition = Document & {
  startViewTransition?: (cb: () => void) => ViewTransitionLike;
};

interface ThemeContextValue {
  theme: Theme;
  mounted: boolean;
  toggleTheme: (event?: ReactMouseEvent<HTMLElement> | KeyboardEvent) => void;
  recruiterMode: boolean;
  setRecruiterMode: React.Dispatch<React.SetStateAction<boolean>>;
  toggleRecruiterMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function resolveClientTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);
  const [recruiterMode, setRecruiterMode] = useState(false);

  useEffect(() => {
    const initial = resolveClientTheme();
    setTheme(initial);
    setMounted(true);
    const root = document.documentElement;
    if (initial === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme, mounted]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      if (!window.localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = useCallback(
    (event?: ReactMouseEvent<HTMLElement> | KeyboardEvent) => {
      const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const apply = () => {
        window.localStorage.setItem('theme', nextTheme);
        setTheme(nextTheme);
      };

      const doc = document as DocumentWithTransition;
      if (!doc.startViewTransition || prefersReduced) {
        apply();
        return;
      }

      const mouseEvent = event && 'clientX' in event ? event : undefined;
      const rect = mouseEvent?.currentTarget?.getBoundingClientRect?.();
      const x = mouseEvent?.clientX || (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
      const y = mouseEvent?.clientY || (rect ? rect.top + rect.height / 2 : 24);
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          apply();
        });
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 520,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      });
    },
    [theme]
  );

  const toggleRecruiterMode = useCallback(() => {
    setRecruiterMode((prev) => !prev);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        mounted,
        toggleTheme,
        recruiterMode,
        setRecruiterMode,
        toggleRecruiterMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
