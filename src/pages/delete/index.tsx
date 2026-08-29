import { Meta } from '../../layout/Meta';
import { PageShell } from '../../layout/PageShell';
import { AppConfig } from '../../utils/AppConfig';

const Delete = () => (
  <PageShell>
    <Meta
      title="Hapus Akun Suntuk"
      description="Cara mengirim permintaan penghapusan akun dan data Suntuk."
      canonical={`${AppConfig.canonical_url}delete/`}
    />

    <div className="mx-auto max-w-2xl px-6 pb-28 pt-10 text-center lg:pt-16">
      <span className="eyebrow">Akun &amp; data</span>
      <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-mist sm:text-5xl">
        Hapus akun dan data
      </h1>

      <div className="card mt-12 p-8 text-left sm:p-10">
        <p className="text-lg leading-8 text-slate">
          {'Untuk menghapus akun dan data Suntuk, kirim permintaan ke '}
          <a
            href={`mailto:${AppConfig.contact_email}?subject=Delete%20Account`}
            className="text-glow hover:underline"
          >
            {AppConfig.contact_email}
          </a>
          {'.'}
        </p>
        <p className="mt-4 text-lg leading-8 text-slate">
          {'Proses penghapusan akan diproses sesuai dengan '}
          <a
            href={AppConfig.privacy_policy_url}
            className="text-glow hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Kebijakan Privasi
          </a>
          {' kami.'}
        </p>
      </div>
    </div>
  </PageShell>
);

export default Delete;
