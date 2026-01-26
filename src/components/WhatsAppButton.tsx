import { SITE } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/tracking";

export default function WhatsAppButton() {
  const waUrl = buildWhatsAppUrl(
    SITE.phone,
    "Halo Sentra, saya mau konsultasi ganti kaca depan. Mobil: [merek+tipe+tahun]. Lokasi: [kota]."
  );

  return (
    <a
      href={waUrl}
      data-cta="wa_floating"
      className="fixed bottom-5 right-5 z-50 rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-red-700"
    >
      💬 WhatsApp
    </a>
  );
}
