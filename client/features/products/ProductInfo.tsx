"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

const sizes = ["0 No.", "1 No.", "2 No.", "3 No."];

export default function ProductInfo() {
  const [selectedSize, setSelectedSize] = useState("1 No.");
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="space-y-6">
      {/* Product Name */}
      <div>
        <h1 className="text-4xl font-bold">
          Janmashtami Special Dress
        </h1>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-yellow-500 text-xl">
            ★★★★★
          </span>

          <span className="text-gray-500">
            (120 Reviews)
          </span>
        </div>
      </div>

      {/* Price */}
      <div>
        <span className="text-4xl font-bold text-orange-600">
          ₹799
        </span>

        <span className="ml-3 text-xl text-gray-400 line-through">
          ₹999
        </span>
      </div>

      {/* Description */}
      <p className="leading-7 text-gray-600">
        Beautiful handcrafted Laddu Gopal dress made with premium fabric,
        decorative lace, pearls and festive embroidery.
      </p>

      {/* Size */}
      <div>
        <h3 className="mb-3 text-lg font-semibold">
          Select Size
        </h3>

        <div className="flex gap-3">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`rounded-lg border px-5 py-2 transition ${
                selectedSize === size
                  ? "border-orange-600 bg-orange-600 text-white"
                  : "border-gray-300"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <h3 className="mb-3 text-lg font-semibold">
          Quantity
        </h3>

        <div className="flex items-center gap-4">
          <button
            onClick={() =>
              quantity > 1 && setQuantity(quantity - 1)
            }
            className="rounded-lg border px-4 py-2"
          >
            −
          </button>

          <span className="text-xl font-semibold">
            {quantity}
          </span>

          <button
            onClick={() =>
              setQuantity(quantity + 1)
            }
            className="rounded-lg border px-4 py-2"
          >
            +
          </button>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <Button>Add to Cart</Button>

        <Button variant="secondary">
          Buy Now
        </Button>
      </div>

      {/* Extra Info */}
      <div className="space-y-2 border-t pt-6 text-gray-600">
        <p>✅ Premium Quality Fabric</p>
        <p>🚚 Free Shipping Across India</p>
        <p>🔄 Easy 7-Day Returns</p>
      </div>
    </div>
  );
}