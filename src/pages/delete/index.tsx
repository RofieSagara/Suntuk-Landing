import Link from "next/link"

import { Background } from "../../background/Background"
import { Meta } from "../../layout/Meta"
import { Section } from "../../layout/Section"
import { NavbarTwoColumns } from "../../navigation/NavbarTwoColumns"
import { Logo } from "../../templates/Logo"
import { AppConfig } from "../../utils/AppConfig"

const Delete = () => (
    <Background color="bg-gray-100">
        <Meta
            title="Hapus Akun Suntuk"
            description="Cara mengirim permintaan penghapusan akun dan data Suntuk."
            canonical={`${AppConfig.canonical_url}delete/`}
        />
        <Section yPadding="py-6">
            <NavbarTwoColumns logo={<Logo xl />}>
                <li>
                    <Link href={AppConfig.play_store_url}>Download</Link>
                </li>
            </NavbarTwoColumns>
        </Section>

        <Section yPadding="pt-20 pb-32" title="Hapus akun dan data">
            <div className="max-w-2xl mx-auto text-center text-xl leading-8">
                <p>
                    {"Untuk menghapus akun dan data Suntuk, kirim permintaan ke "}
                    <a
                        href={`mailto:${AppConfig.contact_email}?subject=Delete%20Account`}
                        className="text-primary-500 hover:underline">
                        {AppConfig.contact_email}
                    </a>
                    {"."}
                </p>
                <p className="mt-4">
                    {"Proses penghapusan akan diproses sesuai dengan "}
                    <a
                        href={AppConfig.privacy_policy_url}
                        className="text-primary-500 hover:underline"
                        target="_blank"
                        rel="noopener noreferrer">
                        Kebijakan Privasi
                    </a>
                    {" kami."}
                </p>
            </div>
        </Section>
    </Background>
)

export default Delete
