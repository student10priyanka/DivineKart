const features = [
  {
    icon: "🙏",
    title: "Handmade with Devotion",
    description: "Every product is crafted with love and care.",
  },
  {
    icon: "🚚",
    title: "Fast Delivery",
    description: "Safe delivery across India.",
  },
  {
    icon: "💳",
    title: "Secure Payments",
    description: "100% secure online payment options.",
  },
  {
    icon: "⭐",
    title: "Premium Quality",
    description: "High-quality fabrics and accessories.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-bold">
            Why Choose DivineKart?
          </h2>

          <p className="mt-4 text-gray-600">
            We make every festival special with devotion and quality.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border bg-white p-8 text-center shadow-sm transition hover:shadow-lg"
            >
              <div className="mb-4 text-5xl">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
