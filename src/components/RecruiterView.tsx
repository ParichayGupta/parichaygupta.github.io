'use client';

import { FiDownload, FiMail, FiExternalLink, FiArrowLeft } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa6';
import { PROFILE } from '@/data/profile';
import { useTheme } from '@/context/ThemeContext';
import { SunEmblem } from '@/components/GalaxyEmblems';

const TOP_SKILLS = [
  'Java (8/11/17)',
  'Spring Boot',
  'Microservices',
  'React & TypeScript',
  'Apache Kafka',
  'Redis',
  'AWS',
  'MySQL & MongoDB',
  'DynamoDB',
  'Docker & Kubernetes',
  'Spring Security & SSO',
  'JUnit5 & Mockito',
  'System Design (LLD/HLD)',
] as const;

export function RecruiterView() {
  const { setRecruiterMode } = useTheme();

  return (
    <main className="mx-auto max-w-5xl px-4 pt-10 pb-28 sm:px-6 sm:pt-12 sm:pb-32">
      <div className="sticker-shadow overflow-hidden rounded-3xl border border-black/12 bg-white dark:border-white/12 dark:bg-obsidian-elevated">
        <div className="h-2.5 w-full bg-gradient-to-r from-coral via-sunny via-mint to-accent" />
        <div className="p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-6 sm:flex-row sm:items-start dark:border-white/10">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-accent dark:text-accent-bright">
                <SunEmblem className="h-4 w-4 shrink-0" />
                <span>Recruiter Quick View · Static One-Screen Summary</span>
              </p>
              <h1 className="mt-1 font-serif text-4xl tracking-tight text-ink sm:text-5xl dark:text-chalk">
                {PROFILE.name}
              </h1>
              <p className="mt-1.5 text-base font-semibold text-black/80 dark:text-white/85">
                {PROFILE.title} · {PROFILE.yearsExperience} Years Experience
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-black/65 dark:text-white/65">
                {PROFILE.summary}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.resume.path}
                download="Parichay_Gupta_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 dark:bg-accent-bright dark:text-obsidian"
              >
                <FiDownload className="h-4 w-4" />
                Download Resume
              </a>
              <button
                type="button"
                onClick={() => setRecruiterMode(false)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-black/15 px-3.5 py-2.5 text-sm font-medium text-ink hover:border-accent dark:border-white/15 dark:text-chalk"
              >
                <FiArrowLeft className="h-4 w-4" />
                Interactive View
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div className="space-y-4 md:col-span-2">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-black/55 dark:text-white/55">
                Experience &amp; Key Impact
              </h2>
              {PROFILE.experience.map((job) => (
                <div
                  key={job.id}
                  className="rounded-xl border border-black/8 bg-paper/60 p-4 dark:border-white/10 dark:bg-obsidian/60"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-ink dark:text-chalk">
                      {job.role} — {job.company}
                    </h3>
                    <span className="font-mono text-xs text-black/55 dark:text-white/55">
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-black/75 sm:text-sm dark:text-white/75">
                    {job.highlights.slice(0, 4).map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent dark:bg-accent-bright" />
                        <span>{h.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="space-y-5">
              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-black/55 dark:text-white/55">
                  Top Skills
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {TOP_SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-black/10 bg-paper px-2.5 py-1 font-mono text-xs text-ink dark:border-white/10 dark:bg-obsidian dark:text-chalk"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-black/55 dark:text-white/55">
                  Achievement &amp; Education
                </h2>
                <div className="mt-2 space-y-2 text-xs text-black/75 dark:text-white/75">
                  <p className="font-semibold text-ink dark:text-chalk">
                    480+ DSA Solved · 599-Day Scaler Streak
                  </p>
                  <p>
                    <span className="font-semibold text-ink dark:text-chalk">
                      {PROFILE.education.degree}
                    </span>
                    <br />
                    {PROFILE.education.institution} ({PROFILE.education.period})
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-black/55 dark:text-white/55">
                  Direct Contact
                </h2>
                <div className="mt-2.5 flex flex-col gap-2 text-xs">
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="inline-flex items-center gap-2 font-mono text-accent hover:underline dark:text-accent-bright"
                  >
                    <FiMail className="h-3.5 w-3.5" />
                    {PROFILE.links.email}
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-black/80 hover:text-accent dark:text-white/80 dark:hover:text-accent-bright"
                  >
                    <FaLinkedinIn className="h-3.5 w-3.5" />
                    LinkedIn Profile
                    <FiExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-black/80 hover:text-accent dark:text-white/80 dark:hover:text-accent-bright"
                  >
                    <FaGithub className="h-3.5 w-3.5" />
                    GitHub Profile
                    <FiExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                  <a
                    href={PROFILE.links.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-black/80 hover:text-accent dark:text-white/80 dark:hover:text-accent-bright"
                  >
                    <FaInstagram className="h-3.5 w-3.5" />
                    Instagram Profile
                    <FiExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                </div>
                <p className="mt-3 rounded border border-dashed border-black/15 p-2 font-mono text-[11px] text-black/55 dark:border-white/15 dark:text-white/55">
                  {PROFILE.resume.todo}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
