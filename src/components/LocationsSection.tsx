import { LOCATIONS } from "@/data/locations";
import { SITE } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/tracking";

export default function LocationsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14" id="lokasi">
      <h2 className="text-2xl font-bold tracking-tight">Workshop Sentra Autoglass</h2>
      <p className="mt-2 text-sm text-slate-600">
        Pilih lokasi terdekat untuk pemasangan di workshop. Home service juga tersedia.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {LOCATIONS.map((l) => {
          const phone = l.branchWhatsapp ?? SITE.phone;
          const waUrl = buildWhatsAppUrl(
            phone,
            `Halo Sentra, saya mau booking pemasangan kaca depan. Lokasi: ${l.name}. Mobil: [merek+tipe+tahun]. Jadwal: [hari/jam].`
          );

          return (
            <div key={l.slug} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-base font-semibold">{l.name}</div>
              <div className="mt-2 text-sm text-slate-600">🕘 {l.hours}</div>

              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={waUrl}
                  data-cta={`wa_branch_${l.slug}`}
                  className="rounded-full bg-red-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-red-700"
                >
                  WhatsApp Cabang
                </a>
                <a
                  href={l.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-200 px-4 py-2 text-center text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Petunjuk Arah
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
