import { ReactNode } from 'react';

import { Meta } from '../../layout/Meta';
import { PageShell } from '../../layout/PageShell';
import { AppConfig } from '../../utils/AppConfig';

type IPolicySection = {
  number: string;
  title: string;
  body: ReactNode;
};

const ChildSafetyPolicy = () => {
  const appName = AppConfig.site_name;
  const developerName = 'Bukan Lantai Dasar';
  const contactEmail = AppConfig.contact_email;

  const sections: IPolicySection[] = [
    {
      number: '01',
      title: 'Larangan konten CSAE',
      body: (
        <>
          <p>{appName} tidak mengizinkan:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-glow">
            <li>Materi eksploitasi seksual anak (CSAM) atau tautan ke konten tersebut</li>
            <li>Grooming, perilaku predator, atau sexualisasi anak di bawah umur</li>
            <li>Berbagi konten seksual eksplisit yang melibatkan pengguna di bawah umur</li>
          </ul>
          <p className="mt-4">
            Pelanggaran kebijakan ini ditindaklanjuti melalui peninjauan laporan dan
            pengambilan tindakan pada akun terkait.
          </p>
        </>
      ),
    },
    {
      number: '02',
      title: 'Cara melaporkan',
      body: (
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-mist">Laporan dalam aplikasi</h3>
            <p className="mt-1">
              Tekan tombol &quot;Report&quot; pada profil, post, atau pesan untuk
              menandai konten yang bermasalah.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-mist">Email</h3>
            <p className="mt-1">
              Kirim laporan detail ke{' '}
              <a href={`mailto:${contactEmail}`} className="text-glow hover:underline">
                {contactEmail}
              </a>{' '}
              beserta bukti (tangkapan layar, waktu kejadian).
            </p>
          </div>
        </div>
      ),
    },
    {
      number: '03',
      title: 'Bukan layanan darurat',
      body: (
        <p>
          {appName} bukan layanan terapi atau bantuan darurat. Jika kamu atau orang lain
          dalam bahaya, hubungi layanan darurat atau otoritas setempat.
        </p>
      ),
    },
    {
      number: '04',
      title: 'Kontak',
      body: (
        <p>
          Untuk masalah keamanan anak, kirim email ke{' '}
          <a href={`mailto:${contactEmail}`} className="text-glow hover:underline">
            {contactEmail}
          </a>
          .
        </p>
      ),
    },
  ];

  return (
    <PageShell>
      <Meta
        title="Kebijakan Keamanan Anak & CSAE - Suntuk"
        description="Kebijakan keamanan anak dan pelaporan CSAE untuk aplikasi Suntuk."
        canonical={`${AppConfig.canonical_url}safety/`}
      />

      <div className="mx-auto max-w-3xl px-6 pb-24 pt-10 lg:pt-16">
        <span className="eyebrow">Keamanan &amp; kepatuhan</span>
        <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-mist sm:text-5xl">
          Kebijakan Keamanan Anak &amp; CSAE untuk {appName}
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate">
          {appName} melarang segala konten atau perilaku yang membahayakan anak,
          termasuk materi eksploitasi seksual anak (CSAM), grooming, dan sexualisasi
          pengguna di bawah umur.
        </p>

        <div className="mt-14 space-y-6">
          {sections.map((section) => (
            <section key={section.number} className="card p-7 sm:p-8">
              <div className="flex items-baseline gap-4">
                <span className="step-node text-2xl">{section.number}</span>
                <h2 className="font-display text-2xl font-semibold text-mist">
                  {section.title}
                </h2>
              </div>
              <div className="mt-4 leading-7 text-slate">{section.body}</div>
            </section>
          ))}
        </div>

        <p className="mt-10 text-sm text-slate-2">Pengembang: {developerName}</p>
      </div>
    </PageShell>
  );
};

export default ChildSafetyPolicy;
