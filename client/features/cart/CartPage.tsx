import Container from "@/components/layout/Container";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

export default function CartPage() {
  return (
    <section className="pt-24 pb-16">
      <Container>
        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            Shopping Cart
          </h1>

          <p className="mt-2 text-gray-500">
            Review your selected products before checkout.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <CartItem />
          </div>

          <div>
            <div className="sticky top-24">
              <CartSummary />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}