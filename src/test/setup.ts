import '@testing-library/jest-dom/vitest';
import React, { type AnchorHTMLAttributes, type ForwardedRef, type ReactNode } from 'react';
import { vi } from 'vitest';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin: string = '';
  readonly thresholds: ReadonlyArray<number> = [];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

window.IntersectionObserver = MockIntersectionObserver;
window.scrollTo = () => {};

interface MockLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string | { pathname?: string };
  children?: ReactNode;
}

vi.mock('next/link', () => ({
  default: React.forwardRef(function MockLink(
    { href, children, ...props }: MockLinkProps,
    ref: ForwardedRef<HTMLAnchorElement>
  ) {
    const resolvedHref = typeof href === 'string' ? href : href?.pathname || '/';
    return React.createElement('a', { ref, href: resolvedHref, ...props }, children);
  }),
}));

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
}));
