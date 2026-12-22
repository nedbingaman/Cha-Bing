'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabs = [
  { href: '/', label: 'Home' },
  { href: '/ledger', label: 'Ledger' },
  { href: '/bills', label: 'Bills' },
  { href: '/goals', label: 'Goals' },
  { href: '/nw', label: 'NW' },
];

export function BottomNav() {
  const path = usePathname();
  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      background: 'var(--surface)', borderTop: '1px solid var(--line)',
      display: 'flex', justifyContent: 'space-around', padding: '10px 0 20px',
      zIndex: 10
    }}>
      {tabs.map(t => (
        <Link key={t.href} href={t.href} style={{
          color: path === t.href ? 'var(--accent)' : 'var(--ink-2)',
          textDecoration: 'none', fontSize: 13, fontWeight: 500
        }}>{t.label}</Link>
      ))}
    </nav>
  );
}
