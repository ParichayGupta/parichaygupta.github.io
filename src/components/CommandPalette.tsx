'use client';

import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  FiSearch,
  FiHome,
  FiCpu,
  FiTerminal,
  FiLayers,
  FiUser,
  FiMail,
  FiSun,
  FiBriefcase,
  FiCopy,
  FiExternalLink,
  FiFileText,
  FiCompass,
} from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { useTheme } from '@/context/ThemeContext';
import { BlackHoleEmblem } from '@/components/GalaxyEmblems';

interface CommandAction {
  id: string;
  group: 'Navigate' | 'Actions' | 'External';
  label: string;
  subtitle?: string;
  icon: ComponentType<{ className?: string }>;
  run: (event?: KeyboardEvent | React.MouseEvent<HTMLElement>) => void | Promise<void>;
  keepOpen?: boolean;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme, toggleRecruiterMode, setRecruiterMode } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const reduced = useReducedMotion();

  const actions = useMemo<CommandAction[]>(
    () => [
      { id: 'nav-home', group: 'Navigate', label: 'Home', subtitle: 'Solar Launchpad', icon: FiHome, run: () => router.push('/') },
      { id: 'nav-skills', group: 'Navigate', label: 'Skills', subtitle: 'Periodic Table', icon: FiCpu, run: () => router.push('/skills') },
      { id: 'nav-exp', group: 'Navigate', label: 'Experience', subtitle: 'Orbit Log', icon: FiTerminal, run: () => router.push('/experience') },
      { id: 'nav-proj', group: 'Navigate', label: 'Projects', subtitle: 'Case Studies', icon: FiLayers, run: () => router.push('/projects') },
      { id: 'nav-about', group: 'Navigate', label: 'About', subtitle: 'Story Chapters', icon: FiUser, run: () => router.push('/about') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact', subtitle: 'Subspace Relay', icon: FiMail, run: () => router.push('/contact') },
      { id: 'nav-explore', group: 'Navigate', label: 'Galaxy Wall', subtitle: 'Typographic Navigator', icon: FiCompass, run: () => router.push('/explore') },
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        icon: FiSun,
        run: (e) => toggleTheme(e),
      },
      {
        id: 'act-recruiter',
        group: 'Actions',
        label: 'Toggle Recruiter Mode (Static Summary)',
        icon: FiBriefcase,
        run: () => toggleRecruiterMode(),
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: `Copy Email (${PROFILE.links.email})`,
        icon: FiCopy,
        run: async () => {
          await navigator.clipboard?.writeText(PROFILE.links.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        },
        keepOpen: true,
      },
      {
        id: 'ext-github',
        group: 'External',
        label: 'Open GitHub Profile',
        icon: FiExternalLink,
        run: () => {
          window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'ext-linkedin',
        group: 'External',
        label: 'Open LinkedIn Profile',
        icon: FiExternalLink,
        run: () => {
          window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'ext-resume',
        group: 'External',
        label: 'Download Resume PDF',
        icon: FiFileText,
        run: () => {
          window.open(PROFILE.resume.path, '_blank', 'noopener,noreferrer');
        },
      },
    ],
    [router, theme, toggleTheme, toggleRecruiterMode]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        (a.subtitle && a.subtitle.toLowerCase().includes(q)) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        const item = filtered[activeIndex];
        if (item.group === 'Navigate') setRecruiterMode(false);
        item.run(e);
        if (!item.keepOpen) onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose, setRecruiterMode]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-20 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-berry/25 bg-white shadow-2xl dark:border-sky/25 dark:bg-obsidian-elevated"
          >
            <div className="h-1.5 w-full bg-gradient-to-r from-coral via-berry via-accent to-sky" />
            <div className="flex items-center gap-3 border-b border-black/8 px-4 py-3 dark:border-white/10">
              <BlackHoleEmblem className="h-6 w-6 shrink-0" />
              <FiSearch className="h-4 w-4 shrink-0 text-black/45 dark:text-white/45" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search galaxy routes, skills, or actions..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-black/40 focus:outline-none dark:text-chalk dark:placeholder:text-white/40"
              />
              <kbd className="rounded border border-black/12 px-1.5 py-0.5 font-mono text-[10px] text-black/55 dark:border-white/15 dark:text-white/55">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-black/50 dark:text-white/50">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={(e) => {
                        if (item.group === 'Navigate') setRecruiterMode(false);
                        item.run(e);
                        if (!item.keepOpen) onClose();
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        active
                          ? 'bg-accent/10 text-accent dark:bg-accent-bright/15 dark:text-accent-bright'
                          : 'text-ink/85 hover:bg-black/4 dark:text-chalk/85 dark:hover:bg-white/5'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="flex items-baseline gap-2">
                          <span className="font-medium">
                            {item.id === 'act-copy-email' && copied
                              ? 'Copied email to clipboard!'
                              : item.label}
                          </span>
                          {item.subtitle && (
                            <span className="font-mono text-[11px] opacity-60">
                              · {item.subtitle}
                            </span>
                          )}
                        </span>
                      </span>
                      <span className="font-mono text-[11px] opacity-55">{item.group}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
