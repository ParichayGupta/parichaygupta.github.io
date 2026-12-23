'use client';

import Link from 'next/link';
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa6';
import { FiMail } from 'react-icons/fi';
import { PROFILE } from '@/data/profile';
import { PlanetEmblem, NebulaEmblem } from '@/components/GalaxyEmblems';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-black/10 bg-paper/95 py-10 backdrop-blur-xs dark:border-white/10 dark:bg-obsidian/95">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3.5">
          <PlanetEmblem className="h-10 w-10 shrink-0" from="#ff6b4a" to="#5b4bff" ringColor="#38bdf8" />
          <div>
            <p className="font-script text-3xl font-bold text-ink dark:text-chalk">
              {PROFILE.name}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-black/60 dark:text-white/60">
              <NebulaEmblem className="h-3.5 w-3.5 shrink-0" />
              <span>{PROFILE.title} · {PROFILE.yearsExperience} years in orbit</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-sky/40 bg-sky/12 text-sky-700 transition-transform hover:-translate-y-0.5 dark:text-sky"
          >
            <FaLinkedinIn className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 bg-accent/12 text-accent transition-transform hover:-translate-y-0.5 dark:text-accent-bright"
          >
            <FaGithub className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.links.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-berry/40 bg-berry/12 text-berry transition-transform hover:-translate-y-0.5"
          >
            <FaInstagram className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.links.email}`}
            aria-label="Email Parichay Gupta"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-mint/40 bg-mint/12 text-emerald-700 transition-transform hover:-translate-y-0.5 dark:text-mint"
          >
            <FiMail className="h-4 w-4" />
          </a>
          <Link
            href="/explore"
            className="ml-2 rounded-full border border-black/12 bg-paper px-3.5 py-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-coral dark:border-white/15 dark:bg-obsidian-elevated dark:text-chalk dark:hover:border-sky"
          >
            Galaxy Wall
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-gradient-to-r from-coral via-berry to-accent px-4 py-1.5 font-mono text-xs font-semibold text-white shadow-xs transition-opacity hover:opacity-90"
          >
            Say hi ↗
          </Link>
        </div>
      </div>
    </footer>
  );
}
