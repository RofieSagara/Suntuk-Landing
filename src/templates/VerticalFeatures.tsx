import { ControlCard } from '../feature/ControlCard';
import { PhoneFrame } from '../feature/PhoneFrame';
import { VerticalFeatureRow } from '../feature/VerticalFeatureRow';

const expressions = ['Teks', 'Gambar', 'Audio', 'Stiker'];

const VerticalFeatures = () => (
  <section className="night relative py-24">
    <div className="orb orb-navy top-1/3 -right-40 h-[28rem] w-[28rem]" />
    <div className="mx-auto max-w-6xl px-6">
      <span className="eyebrow">Fitur Suntuk</span>
      <h2 className="mt-5 max-w-2xl font-display text-4xl font-semibold text-mist sm:text-5xl">
        Kamu yang atur cara post tampil dan siapa yang boleh masuk.
      </h2>
      <p className="mt-4 max-w-xl text-lg leading-8 text-slate">
        Kamu yang menentukan bagaimana post ditampilkan dan siapa yang bisa membalas
        atau mengirim chat anonim.
      </p>

      <VerticalFeatureRow
        kicker="Anonimitas"
        title="Pilih tampil anonim"
        description="Sembunyikan identitas pada post saat kamu ingin bercerita."
        visual={
          <PhoneFrame
            image="/assets/images/Screenshot_20260818_192810.png"
            imageAlt="Timeline Suntuk menampilkan post dari pengguna dengan nama anonim"
          />
        }
      />
      <VerticalFeatureRow
        kicker="Kontrol"
        title="Kamu atur interaksi"
        description="Tentukan apakah post menerima balasan dan pesan langsung."
        visual={<ControlCard />}
        reverse
      />
      <VerticalFeatureRow
        kicker="Diskusi"
        title="Lanjutkan percakapan"
        description="Baca post di timeline, beri balasan di thread, dan temukan perspektif lain."
        visual={
          <PhoneFrame
            image="/assets/images/Screenshot_20260818_193008.png"
            imageAlt="Halaman jelajah Suntuk dengan post populer, post suara, dan snapshot"
          />
        }
      />

      <div className="mt-28 card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xl text-mist">
          Ekspresikan caramu — posting teks, gambar, audio, dan stiker.
        </p>
        <div className="flex flex-wrap gap-3">
          {expressions.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export { VerticalFeatures };
