import { FAQ_ITEMS } from "@/data/faq";
import Script from "next/script";
import { SITE } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/tracking";

export default function FAQ() {
  const waUrl = buildWhatsAppUrl(SITE.phone, "Halo Sentra, saya ada pertanyaan tentang layanan ganti kaca depan.");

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
    <section className="bg-muted py-16 md:py-20" id="faq">
      <div className="mx-auto max-w-2xl px-5">
        <h2 className="text-xl font-semibold text-foreground md:text-2xl">
          Common questions
        </h2>

        <div className="mt-10 space-y-8">
          {FAQ_ITEMS.map((x) => (
            <div key={x.q}>
              <h3 className="text-sm font-medium text-foreground">{x.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{x.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <p className="text-sm text-muted-foreground">
            Have other questions?{" "}
            <a className="underline underline-offset-4 hover:text-foreground" href={waUrl}>
              Ask on WhatsApp
            </a>
          </p>
        </div>
      </div>

      <Script id="faq-schema" type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </Script>
    </section>
  );
}
