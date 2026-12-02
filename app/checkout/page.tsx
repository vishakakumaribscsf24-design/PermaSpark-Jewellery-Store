"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useCart } from "@/components/CartProvider";
export default function CheckoutPage() {
 const {items,total,clear}=useCart(); const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [phone,setPhone]=useState(""); const [address,setAddress]=useState(""); const [city,setCity]=useState("Sukkur"); const [busy,setBusy]=useState(false); const [message,setMessage]=useState(""); const router=useRouter();
 async function placeOrder(e:React.FormEvent){e.preventDefault();if(!items.length)return; if(!supabase){setMessage("Database is not connected. Configure Supabase to save real orders.");return;}setBusy(true);setMessage("");
  const {data:userData}=await supabase.auth.getUser();
  if(!userData.user){setBusy(false);setMessage("Please log in or create an account before placing your order.");return;}
  const {data:order,error}=await supabase.from("orders").insert({user_id:userData.user.id,customer_name:name,email,phone,shipping_address:address,city,total,status:"pending"}).select().single();
  if(error||!order){setBusy(false);setMessage(error?.message||"Could not create order.");return;}
  const rows=items.map(i=>({order_id:order.id,product_id:i.id.startsWith("demo-")?null:i.id,product_name:i.name,unit_price:i.price,quantity:i.quantity}));
  const {error:itemError}=await supabase.from("order_items").insert(rows);
  if(itemError){setBusy(false);setMessage("Order was created, but its items could not be saved: "+itemError.message);return;}
  clear();setBusy(false);router.push(`/order-success?id=${order.id}`);
 }
 return <main className="page-wrap"><div className="page-title"><span className="eyebrow">ALMOST YOURS</span><h1>Checkout</h1></div>{!items.length?<div className="empty"><p>Your shopping bag is empty.</p><Link href="/products" className="primary-btn">Shop now</Link></div>:<div className="checkout-layout"><form className="checkout-form" onSubmit={placeOrder}><h2>Delivery details</h2><label>Full name<input required value={name} onChange={e=>setName(e.target.value)}/></label><label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Phone number<input required value={phone} onChange={e=>setPhone(e.target.value)} placeholder="03XX XXXXXXX"/></label><label>Delivery address<textarea required value={address} onChange={e=>setAddress(e.target.value)} rows={3}/></label><label>City<input required value={city} onChange={e=>setCity(e.target.value)}/></label><p className="muted">Payment method: Cash on Delivery (demo checkout)</p>{message&&<p className="notice">{message}</p>}<button className="primary-btn full" disabled={busy}>{busy?"Placing order…":"Place order · Rs. "+total.toLocaleString("en-PK")}</button></form><aside className="summary"><h2>Your order</h2>{items.map(i=><div key={i.id}><span>{i.name} × {i.quantity}</span><b>Rs. {(i.price*i.quantity).toLocaleString("en-PK")}</b></div>)}<hr/><div className="total"><span>Total</span><b>Rs. {total.toLocaleString("en-PK")}</b></div></aside></div>}</main>;
}
