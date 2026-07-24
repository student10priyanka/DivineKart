import ProductCard from "@/components/common/ProductCard";
import Button from "@/components/ui/Button";
import Container from "@/components/layout/Container";

const festivalProducts = [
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
  },
  {
    image: "/images/products/mala.jpg",
    name: "Designer Mala",
    price: 299,
    badge: "New",
  },
];

export default function FestivalCollection() {
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">
            Festival Collection
          </h2>

          <p className="mt-4 text-gray-600">
            Celebrate every festival with handcrafted Laddu Gopal
            dresses and accessories.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {festivalProducts.map((product) => (
            <ProductCard
              key={product.name}
              image={product.image}
              name={product.name}
              price={product.price}
              badge={product.badge}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button>View All Collection</Button>
        </div>
      </Container>
    </section>
  );
}