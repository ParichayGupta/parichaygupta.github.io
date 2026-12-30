import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AppShell } from '@/components/AppShell';
import { HomeClient } from '@/components/pages/HomeClient';
import { SkillsClient } from '@/components/pages/SkillsClient';
import { ExperienceClient } from '@/components/pages/ExperienceClient';
import { ProjectsClient } from '@/components/pages/ProjectsClient';
import { AboutClient } from '@/components/pages/AboutClient';
import { ContactClient } from '@/components/pages/ContactClient';
import { NotFoundClient } from '@/components/pages/NotFoundClient';
import { ExploreClient } from '@/components/pages/ExploreClient';
import { MinimalClient } from '@/components/pages/MinimalClient';
import { MinimalShell } from '@/components/MinimalShell';
import { ThemeProvider } from '@/context/ThemeContext';
import { FirstVisitOrbitLoader } from '@/components/FirstVisitOrbitLoader';
import { QuoteSection } from '@/components/QuoteSection';
import { NextStopCard } from '@/components/NextStopCard';
import Loading from '@/app/loading';
import { QUOTES } from '@/data/quotes';

describe('Portfolio Next.js App', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.sessionStorage.setItem('pg_boot_seen', '1');
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('renders Story Mode Home with continuous cosmic scenes and no Recruiter Mode or card clutter', async () => {
    render(
      <AppShell>
        <HomeClient />
      </AppShell>
    );

    expect(
      await screen.findByRole('heading', { name: /Parichay Gupta/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(/I build apps that stay fast when lots of people use them\./i).textContent
    ).toMatch(/Full Stack Engineer, 6 years\./i);

    expect(screen.queryByRole('button', { name: /^Play$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^Skip$/i })).not.toBeInTheDocument();

    expect(
      screen.getByRole('status', { name: /Minimal mode button hint/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('status', { name: /Universe theme toggle hint/i })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Dismiss minimal mode tip/i }));
    await waitFor(() => {
      expect(screen.queryByRole('status', { name: /Minimal mode button hint/i })).not.toBeInTheDocument();
      expect(screen.queryByRole('status', { name: /Universe theme toggle hint/i })).not.toBeInTheDocument();
    });
    expect(window.sessionStorage.getItem('pg_home_button_hints_seen')).toBe('1');

    // Recruiter Mode toggle present in header and switches to static summary view
    const recruiterBtn = screen.getByRole('button', { name: /Recruiter Mode/i });
    expect(recruiterBtn).toBeInTheDocument();

    // Story scenes in order
    expect(screen.getByRole('heading', { name: /College in Indore, 2016–2020\./i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Cognizant, 2020–2024: apps for 100k\+ people a day\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /KPMG, 2024–now: faster reports, safer systems\./i })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /480\+ coding puzzles solved\./i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /All skills/i })).toHaveAttribute('href', '/skills');

    expect(screen.getByRole('heading', { name: /Three projects/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /All projects/i })).toHaveAttribute('href', '/projects');

    expect(screen.getByRole('heading', { name: /Say hello/i })).toBeInTheDocument();
    expect(screen.getByTestId('home-cosmic-quote')).toBeInTheDocument();

    // Removed Home clutter should be absent
    expect(screen.queryByText(/Deep-Space Highlights/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Flight Log/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/^Next: /i)).not.toBeInTheDocument();

    const footer = document.querySelector('footer');
    expect(footer).toBeInTheDocument();
    const footerLinks = footer?.querySelectorAll('a') ?? [];
    expect(footerLinks).toHaveLength(1);
    expect(footerLinks[0]).toHaveAttribute('href', '/explore');
    expect(footerLinks[0]).toHaveAttribute('aria-label', 'Galaxy Wall');
    expect(footer?.textContent).toMatch(/Parichay Gupta\. All rights reserved\./i);

    expect(screen.queryByText(/Deep-Space Highlights/i)).not.toBeInTheDocument();

    const orbitDock = screen.getByRole('navigation', { name: /Primary navigation/i });
    const dockLinks = Array.from(orbitDock.querySelectorAll('a'));
    expect(dockLinks.map((a) => a.textContent?.trim())).toEqual([
      'Home',
      'Skills',
      'Experience',
      'Projects',
      'About',
      'Contact',
    ]);
    expect(dockLinks[0]).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('region', { name: /Next stop: Skills/i })).toBeInTheDocument();

    const scatterTarget = screen.getByRole('heading', { name: /Parichay Gupta/i }).firstElementChild;
    if (scatterTarget) {
      fireEvent.click(scatterTarget);
    }

    fireEvent.click(recruiterBtn);
    expect(screen.getByText(/Recruiter Quick View/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Download Resume/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Interactive View/i }));
    expect(screen.queryByText(/Recruiter Quick View/i)).not.toBeInTheDocument();
  });

  it('toggles dark/light theme and persists to localStorage', async () => {
    render(
      <AppShell>
        <HomeClient />
      </AppShell>
    );

    const toggleBtn = await screen.findByRole('button', { name: /Switch to dark mode/i });
    fireEvent.click(toggleBtn);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('theme')).toBe('dark');
  });

  it('filters and inspects skills in the periodic table', async () => {
    render(
      <AppShell>
        <SkillsClient />
      </AppShell>
    );

    const kafkaTile = await screen.findByRole('button', { name: /Kf/i });
    fireEvent.click(kafkaTile);

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Apache Kafka/i })).toBeInTheDocument();
    });
    expect(screen.getByText(/0 message loss during peak spikes/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Next: Experience/i })).toHaveAttribute(
      'href',
      '/experience'
    );
  });

  it('shows email fallback when VITE_API_URL is unset and submits contact form when configured', async () => {
    vi.stubEnv('VITE_API_URL', '');
    vi.stubEnv('NEXT_PUBLIC_API_URL', '');

    const { unmount } = render(
      <AppShell>
        <ContactClient />
      </AppShell>
    );

    expect(await screen.findByRole('heading', { name: /^Contact$/i })).toBeInTheDocument();
    expect(screen.queryByText(/Facebook/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/POST http:\/\/localhost/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Send Message/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Email parichaygupta93@gmail\.com/i })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:parichaygupta93@gmail.com')
    );
    expect(screen.getByRole('link', { name: /Next: Home/i })).toHaveAttribute('href', '/');
    unmount();

    vi.stubEnv('VITE_API_URL', 'https://api.example.com');
    const fetchSpy = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: 'accepted' }),
    });
    vi.stubGlobal('fetch', fetchSpy);

    render(
      <AppShell>
        <ContactClient />
      </AppShell>
    );

    const submitBtn = await screen.findByRole('button', { name: /Send Message/i });
    fireEvent.click(submitBtn);
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Hiring Manager' } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'hr@example.com' } });
    fireEvent.change(screen.getByLabelText(/^Message$/i), {
      target: { value: 'Would love to schedule an interview for a backend role.' },
    });
    fireEvent.click(submitBtn);

    await waitFor(
      () => {
        expect(screen.getByText(/Message dispatched!/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );
    expect(fetchSpy).toHaveBeenCalledWith(
      'https://api.example.com/api/contact',
      expect.objectContaining({ method: 'POST' })
    );
  });

  it('renders Experience and About with single-occurrence details and plain Next links', async () => {
    const { unmount } = render(
      <AppShell>
        <ExperienceClient />
      </AppShell>
    );

    expect(await screen.findByRole('heading', { name: /^Experience$/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Next: Projects/i })).toHaveAttribute(
      'href',
      '/projects'
    );
    unmount();

    render(
      <AppShell>
        <AboutClient />
      </AppShell>
    );

    expect(await screen.findByRole('heading', { name: /^About$/i })).toBeInTheDocument();
    expect(screen.queryByText(/Chapter Index/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Tracking chapter/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /KPMG/i })).toHaveAttribute(
      'href',
      '/experience#exp-kpmg'
    );
    expect(screen.getByRole('link', { name: /Cognizant/i })).toHaveAttribute(
      'href',
      '/experience#exp-cognizant'
    );
    expect(screen.getByRole('link', { name: /Next: Contact/i })).toHaveAttribute(
      'href',
      '/contact'
    );
  });

  it('renders Projects planets that zoom into case study details on click', async () => {
    render(
      <AppShell>
        <ProjectsClient />
      </AppShell>
    );

    expect(await screen.findByRole('heading', { name: /^Projects$/i })).toBeInTheDocument();
    const zoomBtn = screen.getByRole('button', { name: /Zoom into Social Media Application/i });
    fireEvent.click(zoomBtn);

    const dialog = await screen.findByRole('dialog', { name: /Social Media Application/i });
    expect(dialog).toBeInTheDocument();
    expect(dialog.textContent).toMatch(/01 · Problem/i);
    expect(dialog.textContent).toMatch(/02 · Solution/i);
    expect(dialog.textContent).toMatch(/03 · Impact/i);

    fireEvent.click(screen.getByRole('button', { name: /Close project details/i }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /Social Media Application/i })).not.toBeInTheDocument();
    });
  });

  it('renders playful 404 page on unknown routes', async () => {
    render(
      <AppShell>
        <NotFoundClient />
      </AppShell>
    );

    expect(await screen.findByText(/RouteNotFoundException/i)).toBeInTheDocument();
  });

  it('shows skippable space warp boot splash when session flag is unset', async () => {
    window.sessionStorage.removeItem('pg_boot_seen');

    render(
      <AppShell>
        <HomeClient />
      </AppShell>
    );

    const splash = await screen.findByRole('status', {
      name: /Space warp portfolio startup sequence/i,
    });
    expect(splash).toBeInTheDocument();

    const skipBtn = screen.getByRole('button', { name: /Skip \[Esc\]/i });
    fireEvent.click(skipBtn);

    expect(window.sessionStorage.getItem('pg_boot_seen')).toBe('1');
  });

  it('renders Typographic Wall navigator screen with links to all pages', async () => {
    render(
      <AppShell>
        <ExploreClient />
      </AppShell>
    );

    expect(
      await screen.findByRole('heading', { name: /Universe Typographic Wall/i })
    ).toBeInTheDocument();

    expect(screen.getAllByRole('link', { name: /^HOME$/i })[0]).toHaveAttribute('href', '/');
    expect(screen.getAllByRole('link', { name: /^SKILLS$/i })[0]).toHaveAttribute('href', '/skills');
    expect(screen.getAllByRole('link', { name: /^EXPERIENCE$/i })[0]).toHaveAttribute(
      'href',
      '/experience'
    );
    expect(screen.getAllByRole('link', { name: /^PROJECTS$/i })[0]).toHaveAttribute(
      'href',
      '/projects'
    );
    expect(screen.getAllByRole('link', { name: /^ABOUT$/i })[0]).toHaveAttribute('href', '/about');
    expect(screen.getAllByRole('link', { name: /^CONTACT$/i })[0]).toHaveAttribute(
      'href',
      '/contact'
    );
  });

  it('renders minimal blueprint portfolio with tabs, sky toggle, theme switch, and contact form', async () => {
    vi.stubEnv('VITE_API_URL', 'https://api.example.com');
    const fetchSpy = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: 'ok' }),
    });
    vi.stubGlobal('fetch', fetchSpy);

    const onSwitchToFull = vi.fn();

    render(
      <ThemeProvider>
        <MinimalShell onSwitchToFull={onSwitchToFull}>
          <MinimalClient />
        </MinimalShell>
      </ThemeProvider>
    );

    expect(
      screen.getByRole('heading', { name: /I’m Parichay Gupta\./i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Indore, Madhya Pradesh/i).length).toBeGreaterThan(0);

    // All 7 tabs present in minimal header navigation
    const minimalNav = screen.getByRole('navigation', { name: /Minimal navigation/i });
    expect(minimalNav).toBeInTheDocument();
    for (const tabHref of [
      '/minimal',
      '/minimal/explore',
      '/minimal/skills',
      '/minimal/experience',
      '/minimal/projects',
      '/minimal/about',
      '/minimal/contact',
    ]) {
      expect(
        Array.from(minimalNav.querySelectorAll('a')).some((a) => a.getAttribute('href') === tabHref)
      ).toBe(true);
    }

    expect(screen.getByRole('link', { name: /Resume PDF/i })).toHaveAttribute(
      'href',
      '/resume.pdf'
    );

    fireEvent.click(screen.getByRole('button', { name: /Close sky banner/i }));
    expect(screen.getByRole('button', { name: /Open sky banner/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Switch to full site/i }));
    expect(onSwitchToFull).toHaveBeenCalledTimes(1);

    fireEvent.change(screen.getByLabelText(/^Name$/i), { target: { value: 'Alex' } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), {
      target: { value: 'alex@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/^Message$/i), {
      target: { value: 'Quick note about a role.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send message/i }));

    await waitFor(() => {
      expect(screen.getByText(/^Message sent\.$/i)).toBeInTheDocument();
    });
    expect(fetchSpy).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/contact$/),
      expect.objectContaining({ method: 'POST' })
    );
    vi.unstubAllGlobals();
  });

  it('shows Entering next orbit loader on first visit only and non-repeating QuoteSection from 30 quotes', async () => {
    window.sessionStorage.removeItem('pg_boot_seen');
    window.sessionStorage.removeItem('pg_orbit_entered');

    const { rerender } = render(<FirstVisitOrbitLoader />);
    expect(screen.getByText(/Entering next orbit\.\.\./i)).toBeInTheDocument();
    expect(window.sessionStorage.getItem('pg_orbit_entered')).toBe('1');

    rerender(<QuoteSection />);

    expect(QUOTES).toHaveLength(30);
    expect(new Set(QUOTES).size).toBe(30);

    window.localStorage.setItem('pg_last_quote_idx', '0');

    render(<QuoteSection />);

    await waitFor(() => {
      const nextIdx = window.localStorage.getItem('pg_last_quote_idx');
      expect(nextIdx).not.toBeNull();
      expect(nextIdx).not.toBe('0');
      const quotesRendered = screen.getAllByTestId('home-cosmic-quote');
      expect(quotesRendered[quotesRendered.length - 1].textContent || '').toContain(
        QUOTES[Number(nextIdx)]
      );
    });
  });

  it('loops Contact NextStopCard back to Home and renders Entering next orbit only on first visit', () => {
    render(<NextStopCard currentRoute="/contact" />);
    expect(screen.getByRole('region', { name: /Next stop: Home/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Home$/i })).toHaveAttribute('href', '/');

    window.sessionStorage.clear();
    const { unmount } = render(<Loading />);
    expect(screen.getByText(/Entering next orbit\.\.\./i)).toBeInTheDocument();
    expect(window.sessionStorage.getItem('pg_orbit_entered')).toBe('1');
    unmount();

    render(<Loading />);
    expect(screen.queryByText(/Entering next orbit\.\.\./i)).not.toBeInTheDocument();
  });
});
