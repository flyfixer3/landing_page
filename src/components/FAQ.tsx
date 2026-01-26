import { FAQ_ITEMS } from "@/data/faq";
import Script from "next/script";
import { SITE } from "@/lib/seo";

export default function FAQ() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-14" id="faq">
      <h2 className="text-2xl font-bold tracking-tight">Pertanyaan yang Sering Ditanyakan</h2>

      <div className="mt-6 space-y-3">
        {FAQ_ITEMS.map((x) => (
          <details key={x.q} className="rounded-2xl border border-slate-200 bg-white p-5">
            <summary className="cursor-pointer text-sm font-semibold text-slate-900">{x.q}</summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{x.a}</p>
          </details>
        ))}
      </div>

      <div className="mt-6 text-sm text-slate-700">
        Masih ada pertanyaan?{" "}
        <a className="font-semibold text-red-600 hover:text-red-700" href={`https://wa.me/${SITE.phone}`}>
          Konsultasi via WhatsApp
        </a>
      </div>

      <Script id="faq-schema" type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </Script>
    </section>
  );
}
