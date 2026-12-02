"use client";
import Link from "next/link";
import { ShoppingBag, Gem } from "lucide-react";
import { useCart } from "./CartProvider";
export function Navbar() {
  const {count} = useCart();
  return <header className="nav"><Link href="/" className="brand"><span className="brand-icon"><Gem size={19}/></span><span>PERMA<span className="pink">SPARK</span><small>JEWELLERY STUDIO</small></span></Link><nav><Link href="/">Home</Link><Link href="/products">Shop</Link><Link href="/#about">Our story</Link><Link href="/login">Account</Link><Link href="/cart" className="cart-link"><ShoppingBag size={18}/> Cart <b>{count}</b></Link></nav></header>;
}
