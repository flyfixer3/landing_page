export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-600">
        <div className="font-semibold text-slate-900">Sentra Autoglass</div>
        <div className="mt-2">© {new Date().getFullYear()} Sentra Autoglass. All rights reserved.</div>
      </div>
    </footer>
  );
}
