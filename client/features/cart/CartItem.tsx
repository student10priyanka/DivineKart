import Image from "next/image";
import Button from "@/components/ui/Button";

export default function CartItem() {
  return (
    <div className="mx-auto flex items-center justify-between gap-6 rounded-xl border p-6 bg-zinc-950">
      {/* Product Image */}
      <div className="relative h-32 w-32 overflow-hidden rounded-xl">
        <Image
          src="/images/products/dress.jpg"
          alt="Janmashtami Dress"
          fill
          className="object-cover"
          sizes="112px"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1">
        <h3 className="text-xl font-semibold">
          Janmashtami Dress
        </h3>

        <p className="mt-2 text-orange-600 font-bold">
          ₹799
        </p>
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-4">
  <Button variant="secondary">-</Button>

  <span className="w-8 text-center text-lg font-semibold">
    1
  </span>

  <Button variant="secondary">+</Button>
</div>

      {/* Remove */}
      <button className="rounded-lg border border-red-500 px-5 py-3 font-medium text-red-500 transition hover:bg-red-50">
  Remove
</button>
    </div>
  );
}