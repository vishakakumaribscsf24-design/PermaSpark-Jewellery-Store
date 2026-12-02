"use client";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "./CartProvider";
export function ProductCard({product}: {product: Product}) {
  const {add} = useCart();
  return <article className="product-card"><Link href={`/products/${product.id}`} className="product-image"><img src={product.image_url} alt={product.name}/>{product.featured && <span className="tag">BESTSELLER</span>}</Link><div className="product-info"><div><h3>{product.name}</h3><p>{product.category}</p></div><strong>Rs. {product.price.toLocaleString("en-PK")}</strong></div><button className="add-btn" onClick={() => add(product)} disabled={product.stock < 1}><ShoppingBag size={16}/> {product.stock < 1 ? "Out of stock" : "Add to bag"}</button></article>;
}
