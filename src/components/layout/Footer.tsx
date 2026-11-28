import { Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';
import { servicesData } from '../../data/services';
import { FacebookIcon } from '../ui/FacebookIcon';
import { ThumbcodeLogo } from '../ui/ThumbcodeLogo';

const CURRENT_YEAR = new Date().getFullYear();

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Project Five', to: '/project-five' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const year = CURRENT_YEAR;

  return (
    <footer className="border-t border-[#27232F] bg-[#09090B]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="space-y-4">
            <Link to="/" aria-label="Thumbcode Home">
              <ThumbcodeLogo size="md" />
            </Link>
            <p className="text-sm font-medium text-[#C4B5FD]">{siteConfig.tagline}</p>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              Independent software development studio in the Philippines founded by{' '}
              {siteConfig.founder}.
            </p>
            <p className="font-mono text-xs text-[#A1A1AA]">{siteConfig.footerTagline}</p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#F5F5F5] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#F5F5F5] uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wide text-[#F5F5F5] uppercase">
              Connect &amp; Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#A1A1AA]">
              <li>
                <a
                  href={siteConfig.contact.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#F5F5F5]"
                >
                  <FacebookIcon className="h-4 w-4 text-[#8B5CF6]" />
                  <span>
                    Facebook Page
                    {!siteConfig.contact.facebookConfigured && ' https://www.facebook.com/gloriousplae'}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#F5F5F5]"
                >
                  <MessageCircle className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
                  <span>Message on Messenger</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#C4B5FD]" aria-hidden="true" />
                {siteConfig.contact.emailConfigured ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition-colors hover:text-[#F5F5F5]"
                  >
                    {siteConfig.contact.email}
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[#A1A1AA]">
                    Email: Thumbcode16@gmail.com
                  </span>
                )}
              </li>
            </ul>

            <div className="mt-6 space-y-2 border-t border-[#27232F] pt-4 text-sm">
              <div>
                <Link
                  to="/rebranding"
                  className="text-[#C4B5FD] transition-colors hover:text-[#F5F5F5]"
                >
                  Official Rebranding Announcement
                </Link>
              </div>
              <div>
                <Link
                  to="/privacy-policy"
                  className="text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#27232F] pt-8 text-xs text-[#A1A1AA] sm:flex-row">
          <p>
            &copy; {year} {siteConfig.brandName}. All rights reserved.
          </p>
          <p className="font-mono">{siteConfig.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
