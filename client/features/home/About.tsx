import Button from "@/components/ui/Button";

export default function About() {
  return (
    <section className="bg-orange-50 py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">

        {/* Left Side */}
        <div>
          <div className="flex h-[450px] items-center justify-center rounded-3xl bg-orange-100">
            <p className="text-2xl font-semibold text-orange-700">
              Temple / Product Image
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div>
          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700">
            ❤️ About DivineKart
          </span>

          <h2 className="mt-6 text-5xl font-bold leading-tight">
            Crafted with Faith, Love and Tradition
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            DivineKart offers premium handcrafted Laddu Gopal dresses,
            mukuts, malas and accessories created by skilled artisans.
            Every product is made with devotion and quality to make every
            festival and every darshan more beautiful.
          </p>

          <div className="mt-8">
            <Button>Know More</Button>
          </div>
        </div>

      </div>
    </section>
  );
}