const reviews = [
  {
    id: 1,
    name: "Ahmad R.",
    car: "BMW 320i",
    text: "Kerjanya rapi. Tidak ada kebocoran.",
  },
  {
    id: 2,
    name: "Dewi S.",
    car: "Toyota Alphard",
    text: "Home service, teknisinya teliti. Hasil bagus.",
  },
  {
    id: 3,
    name: "Budi S.",
    car: "Mercedes C200",
    text: "Sudah 2x pakai. Konsisten hasilnya.",
  },
];

export default function Reviews() {
  return (
    <section className="bg-background py-16 md:py-20" id="reviews">
      <div className="mx-auto max-w-5xl px-5">
        <div className="md:flex md:items-end md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground md:text-2xl">
              Customer feedback
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              4.9 rating on Google
            </p>
          </div>
          <a
            href="https://www.google.com/maps/place/Sentra+Autoglass"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground md:mt-0"
          >
            See all reviews
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="border-l-2 border-border pl-5"
            >
              <p className="text-sm leading-relaxed text-foreground">
                {review.text}
              </p>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">{review.name}</p>
                <p className="text-xs text-muted-foreground/70">{review.car}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
