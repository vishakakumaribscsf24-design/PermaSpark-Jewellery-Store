"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
export default function SuccessPage(){const params=useSearchParams();return <main className="success-wrap"><div className="success-card"><div className="success-mark">✓</div><span className="eyebrow">THANK YOU</span><h1>Your order is placed!</h1><p>Your order has been saved. Our team will contact you to confirm the delivery details.</p><small>Order reference: {params.get("id")||"—"}</small><Link href="/products" className="primary-btn">Continue shopping</Link></div></main>}
