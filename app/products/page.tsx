import { ProductCard } from "@/components/ProductCard";
import { supabase } from "@/lib/supabase";
import type { Product } from "@/lib/types";
const demo: Product[] = [
{id:"demo-1",name:"Golden Bloom Bracelet",description:"A delicate everyday bracelet.",price:1800,image_url:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900",category:"Bracelets",stock:12,featured:true},
{id:"demo-2",name:"Pearl Glow Necklace",description:"A graceful pearl-inspired necklace.",price:2400,image_url:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900",category:"Necklaces",stock:8,featured:true},
{id:"demo-3",name:"Everyday Spark Hoops",description:"Minimal hoops designed to go with everything.",price:1350,image_url:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900",category:"Earrings",stock:15},
{id:"demo-4",name:"Dainty Charm Anklet",description:"A sweet little detail for your everyday look.",price:1500,image_url:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900",category:"Anklets",stock:10},
{id:"demo-5",name:"Classic Layered Chain",description:"A versatile layered chain for effortless styling.",price:2100,image_url:"https://images.unsplash.com/photo-1599459183200-59c7687a0279?w=900",category:"Necklaces",stock:6},
{id:"demo-6",name:"Tiny Star Studs",description:"A subtle sparkle for every day.",price:950,image_url:"https://images.unsplash.com/photo-1630019852942-f89202989a59?w=900",category:"Earrings",stock:20}
];
export default async function ProductsPage() {
 let products: Product[] = demo;
 if (supabase) { const {data,error}=await supabase.from("products").select("*").eq("active",true).order("created_at",{ascending:false}); if(!error && data?.length) products=data as Product[]; }
 return <main className="page-wrap"><div className="page-title"><span className="eyebrow">FIND YOUR FAVOURITE</span><h1>The collection</h1><p>Little details that make a big difference.</p></div><div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div></main>;
}
