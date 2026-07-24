import Button from "@/components/ui/Button";

const categories = [
  "Dresses",
  "Mukut",
  "Mala",
  "Bansuri",
  "Pagdi",
  "Jewellery",
];

export default function Categories() {
  return (
    <section className="py16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">
            Shop by Category
          </h2>

          <p className="mt-3 text-gray-500">
            Find everything for your Laddu Gopal Ji.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <div
              key={category}
              className="rounded-xl border bg-white p-8 text-center shadow-sm hover:shadow-lg transition"
            >
              <div className="mb-4 text-5xl">🪔</div>

              <h3 className="font-semibold">
                {category}
              </h3>

              <div className="mt-5">
                <Button variant="secondary">
                  Explore
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}