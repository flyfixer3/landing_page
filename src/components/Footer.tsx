import { SITE } from "@/lib/seo";
import { buildWhatsAppUrl } from "@/lib/tracking";

export default function Footer() {
  const waUrl = buildWhatsAppUrl(SITE.phone, "Halo Sentra, saya mau konsultasi ganti kaca depan.");

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-5 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Sentra Autoglass</p>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              Windshield installation. Workshop and home service.
            </p>
          </div>

          <div className="flex flex-col gap-6 text-sm md:flex-row md:gap-12">
            <div>
              <p className="text-muted-foreground">Locations</p>
              <p className="mt-2 text-foreground">Bekasi, Tangerang, Surabaya</p>
            </div>
            <div>
              <p className="text-muted-foreground">Hours</p>
              <p className="mt-2 text-foreground">Mon - Sat, 08:00 - 17:00</p>
            </div>
            <div>
              <p className="text-muted-foreground">Contact</p>
              <a href={waUrl} className="mt-2 block text-foreground underline underline-offset-4 hover:text-muted-foreground">
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Sentra Autoglass
          </p>
        </div>
      </div>
    </footer>
  );
}
