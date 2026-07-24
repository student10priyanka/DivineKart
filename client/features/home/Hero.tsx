import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Categories from "./Categories";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-7xl items-center justify-between px-6">
      {/* Left Content */}
      <div className="max-w-xl space-y-6">
        <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-700">
          ✨ Handmade with Devotion
        </span>

        <h1 className="text-5xl font-bold leading-tight">
          Premium Laddu Gopal Dresses & Accessories
        </h1>

        <p className="text-lg text-gray-600">
          Discover handcrafted dresses, mukuts, malas, and festive collections
          designed with love for your Laddu Gopal Ji.
        </p>

        <div className="flex gap-4">
         <Link href="/products">
  <Button>Shop Collection</Button>
</Link>

<Link href="/categories">
  <Button variant="secondary">
    Explore Categories
  </Button>
</Link>
        </div>
      </div>

      {/* Right Content */}
      <div className="relative h-[500px] w-[450px] overflow-hidden rounded-3xl">
  <Image
    src="/images/hero/hero-image.jpg"
    alt="Laddu Gopal Dress"
    fill
    className="object-cover"
    priority
    sizes="(max-width:768px) 100vw, 50vw"
  />
</div>
    </section>
  );
}
