import { ReactNode } from 'react';
import Link from 'next/link';

import { AppConfig } from '../utils/AppConfig';

type IFaqItem = {
  question: string;
  answer: ReactNode;
};

const faqItems: IFaqItem[] = [
  {
    question: 'Apakah aku harus memakai nama asli?',
    answer:
      'Tidak perlu menampilkan identitas pada post yang kamu pilih sebagai anonim.',
  },
  {
    question: 'Apakah perlu akun?',
    answer: 'Ya. Suntuk meminta akun dan email terverifikasi untuk masuk ke aplikasi.',
  },
  {
    question: 'Bagaimana data dikirim?',
    answer:
      'Deklarasi Data Safety Google Play menyatakan data dikirim melalui koneksi terenkripsi.',
  },
  {
    question: 'Bagaimana meminta penghapusan data?',
    answer: (
      <>
        {'Kirim permintaan ke '}
        <a
          href={`mailto:${AppConfig.contact_email}`}
          className="text-glow hover:underline"
        >
          {AppConfig.contact_email}
        </a>
        {', lalu lihat halaman '}
        <Link href="/delete" className="text-glow hover:underline">
          penghapusan data
        </Link>
        {' dan '}
        <a
          href={AppConfig.privacy_policy_url}
          className="text-glow hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          kebijakan privasi
        </a>
        {' yang berlaku.'}
      </>
    ),
  },
];

const FAQ = () => (
  <section className="night relative py-24">
    <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <span className="eyebrow">Privasi &amp; akun</span>
        <h2 className="mt-5 font-display text-4xl font-semibold text-mist sm:text-5xl">
          Jujur soal cara kerjanya.
        </h2>
        <p className="mt-4 max-w-sm text-lg leading-8 text-slate">
          Suntuk adalah aplikasi curhat anonim. Ini yang perlu kamu tahu soal privasi
          dan akun.
        </p>
      </div>

      <div className="border-b border-line">
        {faqItems.map((item) => (
          <details key={item.question} className="faq group">
            <summary>
              <span className="text-lg font-semibold text-mist group-open:text-glow">
                {item.question}
              </span>
              <span className="plus" aria-hidden="true" />
            </summary>
            <div className="-mt-1 max-w-xl pb-6 leading-7 text-slate">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export { FAQ };
