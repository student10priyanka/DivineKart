"use client";

import { useState } from "react";
import Image from "next/image";

const images = [
  "/images/products/dress.jpg",
  "/images/products/mukut.jpg",
  "/images/products/mala.jpg",
  "/images/products/bansuri.jpg",
];

export default function ProductGallery() {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="flex gap-6">
      {/* Thumbnails */}
      <div className="flex flex-col gap-4">
        {images.map((img) => (
          <button
            key={img}
            onClick={() => setSelectedImage(img)}
            className={`relative h-24 w-24 overflow-hidden rounded-lg border-2 transition
              ${
                selectedImage === img
                  ? "border-orange-600"
                  : "border-gray-300"
              }`}
          >
            <Image
              src={img}
              alt="Thumbnail"
              fill
              className="object-cover"
              sizes="96px"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="relative h-[550px] flex-1 overflow-hidden rounded-2xl border">
        <Image
          src={selectedImage}
          alt="Product"
          fill
          className="object-cover transition duration-300 hover:scale-110"
          priority
          sizes="(max-width:768px) 100vw, 50vw"
        />
      </div>
    </div>
  );
}