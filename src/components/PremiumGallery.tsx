const galleryItems = [
  { id: 1, car: "BMW" },
  { id: 2, car: "Mercedes-Benz" },
  { id: 3, car: "Toyota Alphard" },
  { id: 4, car: "Lexus" },
  { id: 5, car: "Honda" },
  { id: 6, car: "Mitsubishi" },
];

export default function PremiumGallery() {
  return (
    <section className="bg-background py-16 md:py-20" id="gallery">
      <div className="mx-auto max-w-5xl px-5">
        <div className="md:flex md:items-end md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-foreground md:text-2xl">
              Recent work
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              We service all types of vehicles. Premium or daily drivers.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-3 grid-cols-2 md:grid-cols-3">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="relative aspect-[4/3] overflow-hidden bg-muted"
            >
              {/* Placeholder - replace with real images */}
              <div className="absolute inset-0 flex items-center justify-center bg-muted">
                <div className="text-center">
                  <svg className="mx-auto h-10 w-10 text-muted-foreground/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="mt-2 text-xs text-muted-foreground/50">{item.car}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
