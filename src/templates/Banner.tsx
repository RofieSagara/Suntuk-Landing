import Link from 'next/link';

import { AppConfig } from '../utils/AppConfig';
import { Button } from '../button/Button';
import { GooglePlayIcon } from '../button/GooglePlayIcon';
import { CTABanner } from '../cta/CTABanner';

const Banner = () => (
  <section className="night relative pb-24 pt-8">
    <div className="mx-auto max-w-6xl px-6">
      <CTABanner
        title="Suntuk sudah tersedia di Google Play"
        subtitle="Download sekarang"
        button={
          <Link href={AppConfig.play_store_url} aria-label="Download Suntuk di Google Play">
            <Button xl>
              <GooglePlayIcon />
              Download di Google Play
            </Button>
          </Link>
        }
      />
    </div>
  </section>
);

export { Banner };
