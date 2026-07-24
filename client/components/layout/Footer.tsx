import Link from "next/link";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-black py-16 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-4">
          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold text-orange-500">
              DivineKart
            </h2>

            <p className="mt-4 text-gray-400">
              Premium handcrafted Laddu Gopal dresses, mukuts,
              malas and accessories made with devotion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Quick Links
            </h3>

            <div className="space-y-2">
              <Link href="/">Home</Link>
              <br />
              <Link href="/products">Products</Link>
              <br />
              <Link href="/categories">Categories</Link>
              <br />
              <Link href="/about">About</Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Categories
            </h3>

            <div className="space-y-2 text-gray-400">
              <p>Dresses</p>
              <p>Mukut</p>
              <p>Mala</p>
              <p>Bansuri</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Contact
            </h3>

            <p className="text-gray-400">
              📍 India
            </p>

            <p className="mt-2 text-gray-400">
              📧 support@divinekart.com
            </p>

            <p className="mt-2 text-gray-400">
              📞 +91 XXXXX XXXXX
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-gray-400">
          © 2026 DivineKart. All Rights Reserved.
        </div>
      </Container>
    </footer>
  );
}