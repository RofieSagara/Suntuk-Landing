import Link from 'next/link';

import { AppConfig } from '../utils/AppConfig';
import { Button } from '../button/Button';
import { Logo } from '../templates/Logo';

const SiteNav = () => (
  <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
    <Link href="/" className="text-mist">
      <Logo xl />
    </Link>
    <Link href={AppConfig.play_store_url}>
      <Button variant="outline">Download</Button>
    </Link>
  </div>
);

export { SiteNav };
