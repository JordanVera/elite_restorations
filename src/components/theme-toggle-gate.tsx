'use client';

import dynamic from 'next/dynamic';

import './theme-toggle.css';

const ThemeToggle = dynamic(
  () => import('@/components/theme-toggle').then((mod) => mod.ThemeToggle),
  {
    ssr: false,
    loading: () => (
      <span
        aria-hidden
        className="theme-switch pointer-events-none inline-flex shrink-0"
      />
    ),
  },
);

export function ThemeToggleGate({ className }: { className?: string }) {
  return <ThemeToggle className={className} />;
}
