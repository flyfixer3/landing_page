import { SITE } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/tracking";

const WA_TEXT =
  "Halo Sentra, saya mau konsultasi ganti kaca depan. Mobil: [merek+tipe+tahun]. Lokasi: [kota]. Bisa dibantu estimasi & jadwal?";

export default function Hero() {
  const waUrl = buildWhatsAppUrl(SITE.phone, WA_TEXT);

  return (
    <section className="relative" id="cta-wa">
      <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="absolute inset-0 -z-10 overflow-hidden rounded-3xl bg-slate-950">
          {/* Ganti ini ke foto hero kamu nanti */}
          <div className="h-full w-full bg-[radial-gradient(circle_at_20%_20%,rgba(220,38,38,0.35),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.08),transparent_35%)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />
        </div>

        <div className="max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white">
            Workshop & Home Service Resmi
          </div>

          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white md:text-5xl">
            GARANSI PEMASANGAN KACA DEPAN
          </h1>

          <p className="mt-3 text-base leading-relaxed text-white/85 md:text-lg">
            Standar kerja yang kami pegang, baik di workshop maupun home service.
          </p>

          <ul className="mt-6 space-y-2 text-sm text-white/90">
            <li>✓ Garansi kebocoran hingga 3 tahun</li>
            <li>✓ Quality check langsung di tempat</li>
            <li>✓ Bisa workshop atau home service</li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waUrl}
              data-cta="wa_primary"
              className="rounded-full bg-red-600 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-red-700"
            >
              💬 Konsultasi via WhatsApp
            </a>
            <a
              href="#lokasi"
              className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-white/15"
            >
              📍 Cek Lokasi Terdekat
            </a>
          </div>

          <p className="mt-3 text-xs text-white/70">
            Fast response jam kerja • Tangerang • Bekasi • Surabaya
          </p>
        </div>
      </div>
    </section>
  );
}
