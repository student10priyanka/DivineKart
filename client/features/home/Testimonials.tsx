import Container from "@/components/layout/Container";

const testimonials = [
  {
    name: "Priya Sharma",
    review:
      "Beautiful dress quality. My Laddu Gopal looked amazing during Janmashtami.",
  },
  {
    name: "Anjali Gupta",
    review:
      "Very premium packaging and fast delivery. Highly recommended!",
  },
  {
    name: "Radhika Verma",
    review:
      "Exactly as shown in the photos. Excellent finishing and quality.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-20">
      <Container>
        {/* Heading */}
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-bold">
            What Our Customers Say
          </h2>

          <p className="mt-4 text-gray-600">
            Thousands of devotees trust DivineKart for premium Laddu Gopal
            dresses and accessories.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border bg-orange-50 p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
            >
              {/* Stars */}
              <div className="mb-4 text-xl text-yellow-500">
                ⭐⭐⭐⭐⭐
              </div>

              {/* Review */}
              <p className="mb-6 text-gray-700">
                "{item.review}"
              </p>

              {/* Customer */}
              <h4 className="font-semibold text-orange-600">
                — {item.name}
              </h4>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}