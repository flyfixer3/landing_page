import { LOCATIONS } from "@/data/locations";
import { SITE } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/tracking";

export default function LocationsSection() {
  return (
    <section className="bg-background py-16 md:py-20" id="lokasi">
      <div className="mx-auto max-w-5xl px-5">
        <h2 className="text-xl font-semibold text-foreground md:text-2xl">
          Our workshops
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Pick the nearest location. Or we can come to you.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {LOCATIONS.map((l) => {
            const phone = l.branchWhatsapp ?? SITE.phone;
            const waUrl = buildWhatsAppUrl(
              phone,
              `Halo Sentra, saya mau booking pemasangan kaca depan. Lokasi: ${l.name}. Mobil: [merek+tipe+tahun]. Jadwal: [hari/jam].`
            );

            return (
              <div key={l.slug} className="border-l-2 border-border pl-5">
                <h3 className="text-sm font-medium text-foreground">{l.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{l.hours}</p>

                <div className="mt-5 flex flex-col gap-2">
                  <a
                    href={waUrl}
                    data-cta={`wa_branch_${l.slug}`}
                    className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={l.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
                  >
                    Directions
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
