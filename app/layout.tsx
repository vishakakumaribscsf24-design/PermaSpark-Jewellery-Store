import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Navbar } from "@/components/Navbar";
export const metadata: Metadata = {
  title: "PermaSpark | Jewellery made to shine",
  description: "Discover everyday jewellery, permanent bracelets and thoughtful gifts."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><CartProvider><Navbar />{children}<footer className="footer">PERMASPARK · Jewellery made to shine · <span>Crafted for your everyday moments</span></footer></CartProvider></body></html>;
}
