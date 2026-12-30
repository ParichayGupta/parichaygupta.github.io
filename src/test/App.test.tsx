import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { AppShell } from '@/components/AppShell';
import { HomeClient } from '@/components/pages/HomeClient';
import { SkillsClient } from '@/components/pages/SkillsClient';
import { ContactClient } from '@/components/pages/ContactClient';
import { NotFoundClient } from '@/components/pages/NotFoundClient';
import { ExploreClient } from '@/components/pages/ExploreClient';
import { MinimalClient } from '@/components/pages/MinimalClient';
import { MinimalShell } from '@/components/MinimalShell';
import { ThemeProvider } from '@/context/ThemeContext';
import { CosmicOrbitTimeline } from '@/components/CosmicOrbitTimeline';
import { QuoteSection } from '@/components/QuoteSection';
import { NextStopCard } from '@/components/NextStopCard';
import { SkillConstellation } from '@/components/SkillConstellation';
import Loading from '@/app/loading';
import { QUOTES } from '@/data/quotes';

describe('Portfolio Next.js App', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.sessionStorage.setItem('pg_boot_seen', '1');
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('renders Home with Parichay Gupta and toggles Recruiter Mode', async () => {
    render(
      <AppShell>
        <HomeClient />
      </AppShell>
    );

    expect(
      await screen.findByRole('heading', { name: /Parichay Gupta/i })
    ).toBeInTheDocument();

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

    expect(
      screen.getByRole('heading', { name: /From Indore Classrooms to/i })
    ).toBeInTheDocument();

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

    const recruiterBtn = screen.getByRole('button', { name: /Recruiter Mode/i });
    fireEvent.click(recruiterBtn);

    expect(screen.getByText(/Recruiter Quick View/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Download Resume/i })).toHaveAttribute(
      'href',
      '/resume.pdf'
    );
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
  });

  it('validates and submits contact form successfully', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: 'accepted' }),
    }) as unknown as typeof fetch;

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

  it('renders interactive CosmicOrbitTimeline and non-repeating QuoteSection from 30 quotes', async () => {
    expect(QUOTES).toHaveLength(30);
    expect(new Set(QUOTES).size).toBe(30);

    window.localStorage.setItem('pg_last_quote_idx', '0');

    render(
      <div>
        <CosmicOrbitTimeline />
        <QuoteSection />
      </div>
    );

    expect(
      screen.getByRole('heading', { name: /Engineering Milestones & Capabilities/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /High-Throughput Core APIs/i }));
    expect(
      screen.getByRole('heading', { name: /Event-Driven Microservices & Distributed Caching/i })
    ).toBeInTheDocument();

    await waitFor(() => {
      const nextIdx = window.localStorage.getItem('pg_last_quote_idx');
      expect(nextIdx).not.toBeNull();
      expect(nextIdx).not.toBe('0');
      const rendered = screen.getByTestId('home-cosmic-quote').textContent || '';
      expect(rendered).toContain(QUOTES[Number(nextIdx)]);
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

  it('renders category-clustered SkillConstellation with legend and interactive usage links', () => {
    render(
      <ThemeProvider>
        <SkillConstellation />
      </ThemeProvider>
    );

    expect(screen.getByText(/^Languages$/i)).toBeInTheDocument();
    expect(screen.getByText(/^Architecture$/i)).toBeInTheDocument();
    expect(screen.getByText(/^Data & Cache$/i)).toBeInTheDocument();
    expect(screen.getByText(/^Cloud$/i)).toBeInTheDocument();
    expect(screen.getByText(/^DevOps & AI$/i)).toBeInTheDocument();

    expect(screen.getByText(/Bigger = used more/i)).toBeInTheDocument();
    expect(screen.getByText(/Color = category/i)).toBeInTheDocument();
    expect(screen.getByText(/Line = used together/i)).toBeInTheDocument();

    const kafkaStar = screen.getByRole('button', { name: /Apache Kafka/i });
    fireEvent.click(kafkaStar);

    expect(screen.getByRole('link', { name: /Cognizant/i })).toHaveAttribute(
      'href',
      '/experience#exp-cognizant'
    );
    expect(screen.getByRole('link', { name: /High-Throughput Event-Driven/i })).toHaveAttribute(
      'href',
      '/projects?open=event-driven-core-platform'
    );
    expect(screen.getByRole('button', { name: /DynamoDB/i }).className).toContain('opacity-16');
  });
});
