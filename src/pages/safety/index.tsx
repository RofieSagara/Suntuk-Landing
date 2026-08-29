import { Meta } from "../../layout/Meta"
import { AppConfig } from "../../utils/AppConfig"

const ChildSafetyPolicy = () => {
    const appName = AppConfig.site_name
    const developerName = "Bukan Lantai Dasar"
    const contactEmail = AppConfig.contact_email

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <Meta
                title="Kebijakan Keamanan Anak & CSAE - Suntuk"
                description="Kebijakan keamanan anak dan pelaporan CSAE untuk aplikasi Suntuk."
                canonical={`${AppConfig.canonical_url}safety/`}
            />

            <h1 className="text-3xl font-bold mb-6 text-gray-800">
                Kebijakan Keamanan Anak & CSAE untuk {appName}
            </h1>

            <div className="mb-8">
                <p className="text-lg text-gray-600 mb-4">
                    {appName} melarang segala konten atau perilaku yang membahayakan anak, termasuk
                    materi eksploitasi seksual anak (CSAM), grooming, dan sexualisasi pengguna di
                    bawah umur.
                </p>
            </div>

            <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">1. Larangan Konten CSAE</h2>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                    <li>{appName} tidak mengizinkan:
                        <ul className="list-[circle] pl-6 mt-2 space-y-2">
                            <li>Materi eksploitasi seksual anak (CSAM) atau tautan ke konten tersebut</li>
                            <li>Grooming, perilaku predator, atau sexualisasi anak di bawah umur</li>
                            <li>Berbagi konten seksual eksplisit yang melibatkan pengguna di bawah umur</li>
                        </ul>
                    </li>
                    <li>Pelanggaran kebijakan ini ditindaklanjuti melalui peninjauan laporan dan
                        pengambilan tindakan pada akun terkait.</li>
                </ul>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">2. Cara Melaporkan</h2>
                <div className="space-y-3 text-gray-700">
                    <div>
                        <h3 className="font-medium mb-1">Laporan dalam aplikasi:</h3>
                        <p>Tekan tombol &quot;Report&quot; pada profil, post, atau pesan untuk menandai konten yang bermasalah.</p>
                    </div>
                    <div>
                        <h3 className="font-medium mb-1">Email:</h3>
                        <p>Kirim laporan detail ke <a
                            href={`mailto:${contactEmail}`}
                            className="text-blue-600 hover:underline">
                            {contactEmail}
                        </a> beserta bukti (tangkapan layar, waktu kejadian).</p>
                    </div>
                </div>
            </section>

            <section>
                <h2 className="text-xl font-semibold mb-4 text-gray-800">3. Bukan Layanan Darurat</h2>
                <p className="text-gray-700">
                    {appName} bukan layanan terapi atau bantuan darurat. Jika kamu atau orang lain
                    dalam bahaya, hubungi layanan darurat atau otoritas setempat.
                </p>
            </section>

            <section className="mt-8">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">4. Kontak</h2>
                <p className="text-gray-700">
                    Untuk masalah keamanan anak, kirim email ke {' '}
                    <a
                        href={`mailto:${contactEmail}`}
                        className="text-blue-600 hover:underline">
                        {contactEmail}
                    </a>.
                </p>
            </section>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">
                    Pengembang: {developerName}
                </p>
            </div>
        </div>
    )
}

export default ChildSafetyPolicy
