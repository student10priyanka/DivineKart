import Container from "@/components/layout/Container";
import ProductSearch from "./ProductsSearch";
import ProductFilters from "./ProductFilters";
import ProductGrid from "./ProductGrid";


export default function ProductsPage() {
  return (
    <section className="py-16">
      <Container>
        {/* Heading */}
        <div className="mb-10 text-center">
          <h1 className="text-5xl font-bold">
            Our Products
          </h1>

          <p className="mt-3 text-gray-600">
            Explore our handcrafted Laddu Gopal dresses and accessories.
          </p>
        </div>

        {/* Search */}
        <ProductSearch />

        <div className="mt-10 grid gap-10 lg:grid-cols-4">
          {/* Left Sidebar */}
          <ProductFilters />

          {/* Right Products */}
          <div className="lg:col-span-3">
            <ProductGrid />
          </div>
        </div>
      </Container>
    </section>
  );
}