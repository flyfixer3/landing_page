import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold tracking-tight">
          Sentra Autoglass
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-slate-700 md:flex">
          <a href="#lokasi" className="hover:text-slate-900">Lokasi</a>
          <a href="#garansi" className="hover:text-slate-900">Garansi</a>
          <a href="#faq" className="hover:text-slate-900">FAQ</a>
        </nav>

        <a
          href="#cta-wa"
          className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}
