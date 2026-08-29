type IStep = {
  number: string;
  title: string;
  description: string;
};

const steps: IStep[] = [
  {
    number: '01',
    title: 'Buat akun dan verifikasi email',
    description:
      'Suntuk meminta akun dan email terverifikasi sebelum kamu bisa mulai posting.',
  },
  {
    number: '02',
    title: 'Tulis post dan pilih mode anonim',
    description:
      'Kamu yang menentukan apakah identitas ditampilkan atau disembunyikan pada setiap post.',
  },
  {
    number: '03',
    title: 'Atur balasan dan chat, lalu ikuti thread',
    description:
      'Tentukan siapa yang bisa membalas atau mengirim pesan langsung, lalu baca perkembangan diskusinya.',
  },
];

const HowItWorks = () => (
  <section className="night relative py-24">
    <div className="mx-auto max-w-6xl px-6">
      <span className="eyebrow">Cara kerjanya</span>
      <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold text-mist sm:text-5xl">
        Tiga langkah, lalu kamu pegang kendali.
      </h2>
      <p className="mt-4 max-w-xl text-lg leading-8 text-slate">
        Tiga langkah singkat untuk mulai posting anonim dan ikut diskusi anonim di
        Suntuk.
      </p>

      <ol className="relative mt-16 grid gap-12 sm:grid-cols-3">
        <div className="absolute left-0 right-0 top-6 hidden h-px bg-line sm:block" />
        {steps.map((step) => (
          <li key={step.number} className="relative">
            <div className="flex items-center gap-4">
              <span className="step-node relative z-10 bg-ink pr-3">
                {step.number}
              </span>
            </div>
            <h3 className="mt-6 text-xl font-semibold text-mist">{step.title}</h3>
            <p className="mt-3 leading-7 text-slate">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export { HowItWorks };
