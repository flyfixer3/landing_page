const brands = ["SIKA", "BOYOU", "XYG", "Fuyao", "Mulia", "Asahimas"];

export default function BrandPartners() {
  return (
    <section className="border-y border-border bg-background py-10">
      <div className="mx-auto max-w-5xl px-5">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <p className="text-sm text-muted-foreground">
            Materials we use
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {brands.map((brand) => (
              <span
                key={brand}
                className="text-xs font-medium tracking-wide text-muted-foreground/50"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
