import Button from "@/components/ui/Button";

export default function CartSummary() {
  return (
    <div className="rounded-xl border p-6 shadow-sm">
      <h2 className="mb-6 text-2xl font-bold">
        Order Summary
      </h2>

      <div className="space-y-4">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹799</span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>
          <span className="text-green-600">
            Free
          </span>
        </div>

        <div className="flex justify-between">
          <span>Tax</span>
          <span>₹0</span>
        </div>

        <hr />

        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span className="text-orange-600">
            ₹799
          </span>
        </div>
      </div>

      <Button>
        Proceed to Checkout
      </Button>
    </div>
  );
}