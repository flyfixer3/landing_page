const benefits = [
  {
    title: "Consistent process",
    desc: "Same standards whether at workshop or your location.",
  },
  {
    title: "Proper equipment",
    desc: "We use the right tools. No shortcuts.",
  },
  {
    title: "Checked twice",
    desc: "Inspected before and after installation.",
  },
  {
    title: "Warranty included",
    desc: "Up to 3 years leak warranty on all work.",
  },
];

export default function Benefits() {
  return (
    <section className="bg-muted py-16 md:py-20" id="garansi">
      <div className="mx-auto max-w-5xl px-5">
        <h2 className="text-xl font-semibold text-foreground md:text-2xl">
          What you get
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((item) => (
            <div key={item.title}>
              <h3 className="text-sm font-medium text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
