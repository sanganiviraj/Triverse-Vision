'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_CONFIG } from '@/constants';
import { Icons } from '@/components/common/Icons';

const FOOTER_COLUMNS = [
  {
    title: 'Services',
    links: [
      { label: 'Personal Branding', href: '/#services' },
      { label: 'Reel & Video Production', href: '/#services' },
      { label: 'High-Attention Editing', href: '/#services' },
      { label: 'Social Media Management', href: '/#services' },
      { label: 'Motion Graphics', href: '/#services' },
    ],
  },
  {
    title: 'Agency',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Our Work', href: '/#work' },
      { label: 'Process', href: '/#process' },
      { label: 'Packages', href: '/#packages' },
    ],
  },
];

export default function Footer() {
  const [currentYear, setCurrentYear] = useState(2027);
  const [email, setEmail] = useState('');

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    const subject = encodeURIComponent('Strategy call request');
    const body = encodeURIComponent(`Hi Triverse Vision, please reach out to me at ${email}.`);
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const socials = [
    { href: SITE_CONFIG.socials.instagram, label: 'Instagram', Icon: Icons.Instagram },
    { href: SITE_CONFIG.socials.linkedin, label: 'LinkedIn', Icon: Icons.Linkedin },
    { href: SITE_CONFIG.socials.whatsapp, label: 'WhatsApp', Icon: Icons.WhatsApp },
    { href: SITE_CONFIG.socials.facebook, label: 'Facebook', Icon: Icons.Facebook },
  ];

  return (
    <footer className="tvf">
      <div className="tvf-panel">
        {/* Decorative flowing lines */}
        <svg className="tvf-waves" viewBox="0 0 1440 640" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 9 }).map((_, i) => (
            <path
              key={i}
              d={`M-20 ${40 + i * 14} C 380 ${120 + i * 10}, 640 ${300 + i * 16}, 1000 ${400 + i * 12} S 1360 ${430 + i * 14}, 1460 ${380 + i * 20}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity={0.18 + i * 0.07}
            />
          ))}
        </svg>

        <div className="container tvf-inner">
          <div className="tvf-top">
            {/* Brand + newsletter */}
            <div className="tvf-brand">
              <Link href="/" className="tvf-logo" aria-label="Triverse Vision home">
                <Image
                  src="/assets/triverse_vision_logo.png"
                  alt="Triverse Vision"
                  width={220}
                  height={100}
                  sizes="140px"
                />
              </Link>
              <p className="tvf-tagline">
                Personal branding and video production for founders and creators. Content, strategy and growth, handled end to end.
              </p>

              <h3 className="tvf-title tvf-title-sm">Let&apos;s build your authority.</h3>
              <form className="tvf-form" onSubmit={handleSubscribe}>
                <label htmlFor="tvf-email" className="tvf-sr">Your email address</label>
                <input
                  id="tvf-email"
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                />
                <button type="submit" aria-label="Request a call">
                  <Icons.ArrowRight size={18} />
                </button>
              </form>
              <p className="tvf-note">Drop your email and we&apos;ll get back to you about your project.</p>
            </div>

            {/* Link columns */}
            <div className="tvf-links">
              {FOOTER_COLUMNS.map((col) => (
                <nav key={col.title} aria-label={col.title} className="tvf-col">
                  <h3 className="tvf-title">{col.title}</h3>
                  <ul>
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <Link href={l.href}>{l.label}</Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}

              <div className="tvf-col tvf-contact">
                <h3 className="tvf-title">Get in touch</h3>
                <a href={`mailto:${SITE_CONFIG.email}`} className="tvf-contact-line">{SITE_CONFIG.email}</a>
                <a href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`} className="tvf-contact-line">{SITE_CONFIG.phone}</a>
                <p className="tvf-address">{SITE_CONFIG.address}</p>

                <Link href="/#contact" className="tvf-cta">
                  <span>Contact us</span>
                  <span className="tvf-cta-arrow"><Icons.ArrowRight size={16} /></span>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="tvf-bottom">
            <p suppressHydrationWarning>&copy; {currentYear} Triverse Vision. Crafted in Surat, India.</p>
            <div className="tvf-socials">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon className="tvf-social-icon" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
