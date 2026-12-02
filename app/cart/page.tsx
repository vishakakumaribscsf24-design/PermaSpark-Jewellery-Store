"use client";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
export default function CartPage() {
 const {items,change,remove,total}=useCart();
 return <main className="page-wrap"><div className="page-title"><span className="eyebrow">YOUR PICKS</span><h1>Shopping bag</h1></div>{!items.length?<div className="empty"><p>Your bag is waiting for something lovely.</p><Link className="primary-btn" href="/products">Explore jewellery</Link></div>:<div className="cart-layout"><div>{items.map(p=><div className="cart-row" key={p.id}><img src={p.image_url} alt={p.name}/><div className="cart-desc"><h3>{p.name}</h3><p>Rs. {p.price.toLocaleString("en-PK")}</p><div className="quantity"><button onClick={()=>change(p.id,p.quantity-1)}>−</button><span>{p.quantity}</span><button onClick={()=>change(p.id,p.quantity+1)}>+</button></div></div><button className="remove" onClick={()=>remove(p.id)}>Remove</button></div>)}</div><aside className="summary"><h2>Order summary</h2><div><span>Subtotal</span><b>Rs. {total.toLocaleString("en-PK")}</b></div><div><span>Delivery</span><span>Calculated by store</span></div><hr/><div className="total"><span>Total</span><b>Rs. {total.toLocaleString("en-PK")}</b></div><Link href="/checkout" className="primary-btn full">Continue to checkout</Link></aside></div>}</main>;
}
