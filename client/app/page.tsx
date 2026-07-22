import Button from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="p-10">
      <h1 className="mb-6 text-4xl font-bold">Welcome to DivineKart 🚀</h1>

      <Button>Shop Now</Button>

      <div className="h-4"></div>

      <Button variant="secondary">Explore Collection</Button>
    </div>
  );
}