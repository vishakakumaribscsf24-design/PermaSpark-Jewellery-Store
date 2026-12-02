"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/lib/types";
const demos: Product[] = [
{id:"demo-1",name:"Golden Bloom Bracelet",description:"A delicate everyday bracelet with a warm golden finish. Designed to layer beautifully or shine on its own.",price:1800,image_url:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900",category:"Bracelets",stock:12},
{id:"demo-2",name:"Pearl Glow Necklace",description:"A graceful pearl-inspired necklace for special moments.",price:2400,image_url:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900",category:"Necklaces",stock:8},
{id:"demo-3",name:"Everyday Spark Hoops",description:"Minimal hoops designed to go with everything.",price:1350,image_url:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900",category:"Earrings",stock:15},
{id:"demo-4",name:"Dainty Charm Anklet",description:"A sweet little detail for your everyday look.",price:1500,image_url:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900",category:"Anklets",stock:10}
];
export default function ProductDetail() {
 const params=useParams<{id:string}>(); const [product,setProduct]=useState<Product|null>(null); const {add}=useCart();
 useEffect(()=>{ const demo=demos.find(p=>p.id===params.id); if(demo){setProduct(demo);return;} if(supabase) supabase.from("products").select("*").eq("id",params.id).single().then(({data})=>setProduct(data as Product||null)); },[params.id]);
 if(!product) return <main className="page-wrap"><p>Loading product…</p></main>;
 return <main className="detail-wrap"><img src={product.image_url} alt={product.name}/><div><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><h2>Rs. {product.price.toLocaleString("en-PK")}</h2><p>{product.description}</p><p className="muted">{product.stock>0?`${product.stock} available`:"Currently unavailable"}</p><button className="primary-btn" disabled={!product.stock} onClick={()=>add(product)}>Add to bag</button></div></main>;
}
