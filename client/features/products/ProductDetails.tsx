import Container from "@/components/layout/Container";
import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";
import ProductTabs from "./ProductTabs";
import RelatedProducts from "./RelatedProducts";

export default function ProductDetails() {
  return (
    <section className="pt-24 pb-16">
      <Container>
        {/* Top Section */}
        <div className="grid gap-12 lg:grid-cols-2">
          <ProductGallery />

          <ProductInfo />
        </div>

        {/* Description */}
        <div className="mt-16">
          <ProductTabs />
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <RelatedProducts />
        </div>
      </Container>
    </section>
  );
}