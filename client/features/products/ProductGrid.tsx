import ProductCard from "@/components/common/ProductCard";

const products = [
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
    image: "/images/products/dress.jpg",
    name: "Festival Dress",
    price: 999,
  },
  {
    image: "/images/products/mukut.jpg",
    name: "Golden Mukut",
    price: 599,
  },
  {
    image: "/images/products/mala.jpg",
    name: "Premium Mala",
    price: 399,
  },
];

export default function ProductGrid() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.name}
          image={product.image}
          name={product.name}
          price={product.price}
          badge={product.badge}
        />
      ))}
    </div>
  );
}