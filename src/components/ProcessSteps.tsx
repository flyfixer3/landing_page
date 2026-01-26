export default function ProcessSteps() {
  const steps = [
    { t: "Konsultasi awal", d: "Kirim tipe mobil & lokasi. Tim bantu cek kebutuhan kaca." },
    { t: "Konfirmasi metode", d: "Pilih pemasangan di workshop atau home service sesuai kondisi Anda." },
    { t: "Pemasangan & QC", d: "Dikerjakan teknisi berpengalaman, dicek langsung di tempat." },
    { t: "Serah terima & garansi", d: "Kendaraan dicek bersama, lalu garansi pemasangan berlaku." },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="text-2xl font-bold tracking-tight">Alur Pemasangan di Sentra</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {steps.map((s, i) => (
          <div key={s.t} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold text-slate-500">STEP {i + 1}</div>
            <div className="mt-2 text-base font-semibold">{s.t}</div>
            <p className="mt-2 text-sm text-slate-600">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
