import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { supabase } from "@/lib/supabase";
import type { Product } from "@/lib/types";
const fallback: Product[] = [
{id:"demo-1",name:"Golden Bloom Bracelet",description:"A delicate everyday bracelet with a warm golden finish.",price:1800,image_url:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900",category:"Bracelets",stock:12,featured:true},
{id:"demo-2",name:"Pearl Glow Necklace",description:"A graceful pearl-inspired necklace for special moments.",price:2400,image_url:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900",category:"Necklaces",stock:8,featured:true},
{id:"demo-3",name:"Everyday Spark Hoops",description:"Minimal hoops designed to go with everything.",price:1350,image_url:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=900",category:"Earrings",stock:15},
{id:"demo-4",name:"Dainty Charm Anklet",description:"A sweet little detail for your everyday look.",price:1500,image_url:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900",category:"Anklets",stock:10}
];
async function getProducts(): Promise<Product[]> {
  if (!supabase) return fallback;
  const {data,error} = await supabase.from("products").select("*").eq("active",true).order("created_at",{ascending:false}).limit(4);
  return !error && data?.length ? data as Product[] : fallback;
}
export default async function Home() {
 const products = await getProducts();
 return <main><section className="hero"><div className="hero-copy"><span className="eyebrow">A LITTLE EXTRA SPARKLE</span><h1>Jewellery that<br/><em>feels like you.</em></h1><p>Thoughtful details. Everyday elegance. Pieces made to celebrate your own kind of shine.</p><Link href="/products" className="primary-btn">Explore the collection <span>→</span></Link><div className="hero-note">♡ Made for moments big and small</div></div><div className="hero-art"><img src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1200" alt="Elegant gold jewellery"/></div></section><section className="section"><div className="section-heading"><div><span className="eyebrow">THE COLLECTION</span><h2>Little treasures, <em>big feelings.</em></h2></div><Link href="/products" className="text-link">View all products →</Link></div><div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div></section><section id="about" className="story"><span className="eyebrow">OUR STORY</span><h2>Everyday pieces.<br/><em>Meaningful moments.</em></h2><p>PermaSpark is a jewellery destination for the little details that make an outfit — and a day — feel special. Find a piece you love, make it yours, and let it tell your story.</p></section></main>;
}
