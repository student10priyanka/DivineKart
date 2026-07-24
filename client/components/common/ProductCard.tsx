import Link from "next/link";
import Image from "next/image";
import Button from "../ui/Button";

interface ProductCardProps {
  image: string;
  name: string;
  price: number;
  badge?: string;
}

export default function ProductCard({
  image,
  name,
  price,
  badge,
}: ProductCardProps) {
  return (
    <Link href="/products/1" className="block">
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md">
        {/* Product Image */}
        <div className="relative flex h-64 items-center justify-center bg-orange-50">
          {badge && (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-orange-600 px-3 py-1 text-xs text-white">
              {badge}
            </span>
          )}

          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 33vw"
          />
        </div>

        {/* Product Details */}
        <div className="space-y-3 p-5">
          <h3 className="text-lg font-semibold">{name}</h3>

          <p className="text-xl font-bold text-orange-600">
            ₹{price}
          </p>

          <Button>View Product</Button>
        </div>
      </div>
    </Link>
  );
}