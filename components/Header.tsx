'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '@/data/profile';

const links = [
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label={`${profile.name} — home`}>
          <span className="brand-mark">MO</span>
          <span className="brand-name">{profile.name}</span>
        </Link>
        <nav className="nav-desktop" aria-label="Main">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          <a href={profile.cv} className="button button-small" download>
            <Download size={14} /> CV
          </a>
        </nav>
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="nav-mobile" aria-label="Mobile">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
          <a href={profile.cv} className="button" download><Download size={16} /> Download CV</a>
        </nav>
      )}
    </header>
  );
}
