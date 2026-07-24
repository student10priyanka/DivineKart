import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DivineKart",
  description: "Handcrafted Laddu Gopal Dresses and Accessories",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
   <html
  lang="en"
  className={`${poppins.variable} ${inter.variable} h-full`}
>
     <body className={`${inter.className} flex min-h-screen flex-col bg-white text-gray-900`}>
  <Navbar />
  <main className="flex-1">
    {children}
  </main>
  <Footer />
</body>
    </html>
  );
}
