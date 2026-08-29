import Link from 'next/link';

import { AppConfig } from '../utils/AppConfig';
import { Button } from '../button/Button';
import { GooglePlayIcon } from '../button/GooglePlayIcon';
import { Logo } from './Logo';

type IToggle = {
  label: string;
  on: boolean;
};

const controls: IToggle[] = [
  { label: 'Tampil anonim', on: true },
  { label: 'Izinkan balasan', on: true },
  { label: 'Izinkan chat langsung', on: false },
];

const Hero = () => (
  <header className="night gridlines relative">
    <div className="orb orb-glow -top-32 -right-24 h-[26rem] w-[26rem]" />
    <div className="orb orb-navy top-40 -left-32 h-[30rem] w-[30rem]" />

    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <Link href="/" className="text-mist">
        <Logo xl />
      </Link>
      <Link href={AppConfig.play_store_url}>
        <Button variant="outline">Download</Button>
      </Link>
    </div>

    <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 pb-28 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pt-20">
      <div>
        <span className="eyebrow rise rise-1">Social media anonim</span>

        <h1 className="rise rise-1 mt-6 font-display text-5xl font-semibold leading-hero text-mist sm:text-6xl lg:text-7xl">
          Curhat dengan pilihan untuk{' '}
          <em className="italic text-glow">tetap anonim</em>.
        </h1>

        <p className="rise rise-2 mt-7 max-w-xl text-lg leading-8 text-slate">
          Tulis, baca, dan ikut ngobrol di Suntuk. Untuk setiap post, kamu bisa
          menyembunyikan identitas serta mengatur apakah orang lain bisa membalas
          atau mulai chat.
        </p>

        <div className="rise rise-3 mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href={AppConfig.play_store_url} aria-label="Download Suntuk di Google Play">
            <Button xl>
              <GooglePlayIcon />
              Download di Google Play
            </Button>
          </Link>
          <span className="text-sm text-slate-2">
            Untuk Android · Butuh akun terverifikasi
          </span>
        </div>
      </div>

      <div className="rise rise-3 mx-auto w-full max-w-sm">
        <div className="compose p-6">
          <div className="flex items-center gap-3">
            <span className="avatar-mask">
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3l18 18M10.6 5.1A9.7 9.7 0 0112 5c5 0 9 4.5 10 7-.5 1.2-1.5 2.7-3 4M6.6 6.6C4.3 8 2.7 10 2 12c1 2.5 5 7 10 7 1.6 0 3.1-.4 4.4-1.1M9.9 9.9a3 3 0 004.2 4.2"
                />
              </svg>
            </span>
            <div>
              <div className="font-semibold text-mist">Anonim</div>
              <div className="text-xs text-slate-2">kamu yang memilih</div>
            </div>
            <span className="ml-auto text-xs font-medium tracking-widest text-glow">
              DRAF
            </span>
          </div>

          <p className="mt-5 text-[0.95rem] text-slate-2">Nulis apa hari ini…</p>
          <div className="mt-4 space-y-2.5">
            <div className="skeleton w-full" />
            <div className="skeleton w-11/12" />
            <div className="skeleton w-3/5" />
          </div>

          <div className="my-6 h-px bg-line" />

          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-2">
            Kontrol kamu
          </div>
          <ul className="space-y-4">
            {controls.map((control) => (
              <li key={control.label} className="flex items-center justify-between">
                <span className="text-mist">{control.label}</span>
                <span className={control.on ? 'switch on' : 'switch'} aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </header>
);

export { Hero };
