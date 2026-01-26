export default function Benefits() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14" id="garansi">
      <h2 className="text-2xl font-bold tracking-tight">Standar Kerja Sentra</h2>
      <p className="mt-2 text-sm text-slate-600">Ringkas, jelas, dan konsisten.</p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Card title="Standar kerja jelas" desc="Proses pemasangan mengikuti SOP yang konsisten, baik di workshop maupun home service." />
        <Card title="Fleksibel: workshop & home service" desc="Datang ke workshop atau teknisi kami yang datang ke lokasi Anda." />
        <Card title="Rapi & aman digunakan" desc="Dicek sebelum & sesudah pemasangan untuk hasil yang nyaman." />
      </div>

      <p className="mt-6 text-sm text-slate-600">
        Tujuan kami sederhana: hasil rapi, aman, dan nyaman saat digunakan.
      </p>
    </section>
  );
}

function Card({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="text-base font-semibold">{title}</div>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
    </div>
  );
}
