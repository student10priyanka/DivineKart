import Link from "next/link";
import Container from "./Container";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-orange-600">
            DivineKart
          </Link>

          {/* Navigation */}
          <div className="hidden gap-8 md:flex">
            <Link href="/">Home</Link>
            <Link href="/products">Products</Link>
            <Link href="/categories">Categories</Link>
            <Link href="/about">About</Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-5 text-xl">
            <button>🛒</button>
            <button>👤</button>
          </div>
        </nav>
      </Container>
    </header>
  );
}
