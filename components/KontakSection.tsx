import FormKonsultasi from "@/components/FormKonsultasi";
import { site } from "@/lib/site";

export default function KontakSection() {
  return (
    <section id="kontak" className="section bg-navy on-navy" aria-labelledby="kontak-judul">
      <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <h2 id="kontak-judul" className="h-section">
            Diskusikan kebutuhan lini produksi Anda
          </h2>
          <p className="lede">
            Kirim gambar teknik, sampel, atau ringkasan masalah di lini. Tim engineering kami meninjau, lalu
            menjadwalkan survei ke pabrik bila diperlukan.
          </p>
          <ul className="mt-8 flex flex-col gap-5 text-[15px]">
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-white/80 mt-0.5" aria-hidden="true">
                mail
              </span>
              <div>
                <span className="sr-only">Email: </span>
                <span>
                  <a className="font-semibold text-white underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </span>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-white/80 mt-0.5" aria-hidden="true">
                call
              </span>
              <div>
                <span className="sr-only">Telepon: </span>
                <span>
                  <a className="font-semibold text-white underline-offset-4 hover:underline" href={site.phoneHref}>
                    {site.phone}
                  </a>
                </span>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-white/80 mt-0.5" aria-hidden="true">
                location_on
              </span>
              <div>
                <span className="sr-only">Kantor: </span>
                <span className="text-[#C9D3E3] leading-relaxed">{site.kantor}</span>
              </div>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          <FormKonsultasi />
        </div>
      </div>
    </section>
  );
}
