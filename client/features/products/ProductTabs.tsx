"use client";

import { useState } from "react";

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <section className="mt-20">
      {/* Tabs */}
      <div className="flex gap-8 border-b">
        <button
          onClick={() => setActiveTab("description")}
          className={`pb-4 text-lg font-semibold transition ${
            activeTab === "description"
              ? "border-b-2 border-orange-600 text-orange-600"
              : "text-gray-500 hover:text-orange-600"
          }`}
        >
          Description
        </button>

        <button
          onClick={() => setActiveTab("reviews")}
          className={`pb-4 text-lg font-semibold transition ${
            activeTab === "reviews"
              ? "border-b-2 border-orange-600 text-orange-600"
              : "text-gray-500 hover:text-orange-600"
          }`}
        >
          Reviews
        </button>

        <button
          onClick={() => setActiveTab("shipping")}
          className={`pb-4 text-lg font-semibold transition ${
            activeTab === "shipping"
              ? "border-b-2 border-orange-600 text-orange-600"
              : "text-gray-500 hover:text-orange-600"
          }`}
        >
          Shipping & Returns
        </button>
      </div>

      {/* Content */}
      <div className="mt-8 rounded-2xl border bg-white p-8 shadow-sm">

        {/* DESCRIPTION */}
        {activeTab === "description" && (
          <div className="space-y-6">

            <h2 className="text-3xl font-bold">
              Product Description
            </h2>

            <p className="leading-8 text-gray-600">
              Dress your Laddu Gopal Ji beautifully with this handcrafted
              Janmashtami Special Dress made from premium-quality fabric,
              elegant lace, decorative pearls, and intricate embroidery.
              Every piece is carefully handcrafted by skilled artisans to
              make your deity look divine during festivals and daily worship.
            </p>

            <div>
              <h3 className="mb-4 text-xl font-semibold">
                Features
              </h3>

              <ul className="grid gap-3 md:grid-cols-2">
                <li>✅ Premium Quality Fabric</li>
                <li>✅ Handmade by Skilled Artisans</li>
                <li>✅ Lightweight & Comfortable</li>
                <li>✅ Elegant Traditional Design</li>
                <li>✅ Decorative Lace & Pearls</li>
                <li>✅ Perfect for Janmashtami</li>
                <li>✅ Washable & Durable</li>
                <li>✅ Beautiful Gift Option</li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xl font-semibold">
                Package Includes
              </h3>

              <ul className="space-y-2 text-gray-600">
                <li>• 1 Premium Dress</li>
                <li>• Matching Decorative Accessories</li>
                <li>• Premium Packaging</li>
              </ul>
            </div>

          </div>
        )}

        {/* REVIEWS */}
        {activeTab === "reviews" && (
          <div className="space-y-8">

            <h2 className="text-3xl font-bold">
              Customer Reviews
            </h2>

            <div className="rounded-xl border p-6">

              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold">
                  Priya Sharma
                </h3>

                <span className="text-yellow-500">
                  ⭐⭐⭐⭐⭐
                </span>
              </div>

              <p className="text-gray-600">
                Beautiful quality dress. My Laddu Gopal looked amazing during
                Janmashtami. Packaging was also very premium.
              </p>

            </div>

            <div className="rounded-xl border p-6">

              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold">
                  Anjali Gupta
                </h3>

                <span className="text-yellow-500">
                  ⭐⭐⭐⭐⭐
                </span>
              </div>

              <p className="text-gray-600">
                Excellent stitching and premium fabric.
                Delivery was fast and product matched the pictures.
              </p>

            </div>

            <div className="rounded-xl border p-6">

              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold">
                  Radhika Verma
                </h3>

                <span className="text-yellow-500">
                  ⭐⭐⭐⭐⭐
                </span>
              </div>

              <p className="text-gray-600">
                Very satisfied with the purchase.
                Will definitely order more accessories from DivineKart.
              </p>

            </div>

          </div>
        )}

        {/* SHIPPING */}
        {activeTab === "shipping" && (
          <div className="space-y-6">

            <h2 className="text-3xl font-bold">
              Shipping & Return Policy
            </h2>

            <div className="space-y-5">

              <div className="rounded-xl border p-5">
                <h3 className="font-semibold">
                  🚚 Free Shipping
                </h3>

                <p className="mt-2 text-gray-600">
                  We provide FREE shipping across India on all prepaid
                  orders.
                </p>
              </div>

              <div className="rounded-xl border p-5">
                <h3 className="font-semibold">
                  📦 Delivery Time
                </h3>

                <p className="mt-2 text-gray-600">
                  Orders are delivered within 3–5 business days depending
                  on your location.
                </p>
              </div>

              <div className="rounded-xl border p-5">
                <h3 className="font-semibold">
                  🔄 Easy Returns
                </h3>

                <p className="mt-2 text-gray-600">
                  Return your order within 7 days if the product is damaged
                  or incorrect.
                </p>
              </div>

              <div className="rounded-xl border p-5">
                <h3 className="font-semibold">
                  💳 Payment Options
                </h3>

                <p className="mt-2 text-gray-600">
                  UPI, Debit Card, Credit Card, Net Banking and Cash on
                  Delivery are supported.
                </p>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}