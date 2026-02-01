const indicators = [
  {
    value: "3",
    label: "workshops",
  },
  {
    value: "1000+",
    label: "cars serviced",
  },
  {
    value: "3 years",
    label: "warranty",
  },
];

export default function TrustIndicators() {
  return (
    <section className="bg-background py-10 md:py-14">
      <div className="mx-auto max-w-5xl px-5">
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 md:justify-between">
          {indicators.map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-2xl font-semibold text-foreground">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
