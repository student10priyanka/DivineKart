import ProductCard from "@/components/common/ProductCard";

const relatedProducts = [
  {
    image: "/images/products/dress.jpg",
    name: "Janmashtami Dress",
    price: 799,
    badge: "Best Seller",
  },
  {
    image: "/images/products/mukut.jpg",
    name: "Peacock Mukut",
    price: 499,
    badge: "New",
  },
  {
    image: "/images/products/mala.jpg",
    name: "Designer Mala",
    price: 299,
  },
  {
    image: "/images/products/bansuri.jpg",
    name: "Wooden Bansuri",
    price: 199,
  },
];

export default function RelatedProducts() {
  return (
    <section>
      <div className="mb-10">
        <h2 className="text-4xl font-bold">
          Related Products
        </h2>

        <p className="mt-2 text-gray-600">
          You may also like these handcrafted products.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
        {relatedProducts.map((product) => (
          <ProductCard
            key={product.name}
            image={product.image}
            name={product.name}
            price={product.price}
            badge={product.badge}
          />
        ))}
      </div>
    </section>
  );
}