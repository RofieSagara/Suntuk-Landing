import Link from 'next/link';

import { AppConfig } from '../utils/AppConfig';
import { Logo } from './Logo';

type ILink = {
  label: string;
  href: string;
  external?: boolean;
};

const links: ILink[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Kebijakan Keamanan', href: '/safety' },
  { label: 'Kebijakan Privasi', href: AppConfig.privacy_policy_url, external: true },
  { label: 'Hapus Akun', href: '/delete' },
];

const Footer = () => (
  <footer className="night relative border-t border-line">
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Link href="/" className="text-mist">
            <Logo />
          </Link>
          <p className="mt-4 text-sm leading-6 text-slate-2">
            Suntuk bukan layanan terapi atau bantuan darurat.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-slate">
            {links.map((link) => (
              <li key={link.label}>
                {link.external ? (
                  <a
                    href={link.href}
                    className="transition-colors hover:text-glow"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} className="transition-colors hover:text-glow">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-12 border-t border-line pt-6 text-sm text-slate-2">
        © {new Date().getFullYear()} {AppConfig.site_name}. Semua hak dilindungi.
      </div>
    </div>
  </footer>
);

export { Footer };
