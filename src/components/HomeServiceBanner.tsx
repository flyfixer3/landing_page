import { SITE } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/tracking";

export default function HomeServiceBanner() {
  const waUrl = buildWhatsAppUrl(
    SITE.phone,
    "Halo Sentra, saya tertarik dengan layanan home service. Mobil: [merek+tipe+tahun]. Lokasi: [alamat]."
  );

  return (
    <section className="bg-secondary py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-5">
        <div className="md:flex md:items-start md:justify-between md:gap-16">
          <div className="md:max-w-md">
            <h2 className="text-xl font-semibold text-secondary-foreground md:text-2xl">
              Home service available
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary-foreground/60">
              Can&apos;t come to the workshop? We bring our equipment to you. 
              Same process, same warranty.
            </p>

            <a
              href={waUrl}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-secondary-foreground underline underline-offset-4 hover:text-white"
            >
              Ask about home service
            </a>
          </div>

          {/* Image placeholder */}
          <div className="mt-8 aspect-video w-full overflow-hidden bg-secondary-foreground/10 md:mt-0 md:w-80">
            <div className="flex h-full items-center justify-center">
              <svg className="h-10 w-10 text-secondary-foreground/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
