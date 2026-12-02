"use client";
import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
export default function LoginPage() {
 const [mode,setMode]=useState<"login"|"signup">("login"); const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [name,setName]=useState(""); const [message,setMessage]=useState("");
 async function submit(e:React.FormEvent){e.preventDefault();setMessage("");if(!supabase){setMessage("Connect Supabase first using your .env.local settings.");return;}
  if(mode==="signup"){const {data,error}=await supabase.auth.signUp({email,password,options:{data:{full_name:name}}});setMessage(error?.message||"Account created. Check your email if confirmation is enabled.");}
  else {const {error}=await supabase.auth.signInWithPassword({email,password});setMessage(error?.message||"You are logged in successfully.");}
 }
 return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}><span className="eyebrow">WELCOME TO PERMASPARK</span><h1>{mode==="login"?"Welcome back":"Create your account"}</h1><p>Sign in to make your next favourite find.</p>{mode==="signup"&&<label>Full name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label>}<label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<input type="password" minLength={6} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters"/></label><button className="primary-btn full">{mode==="login"?"Log in":"Sign up"}</button>{message&&<p className="notice">{message}</p>}<p className="switch">{mode==="login"?"New here?":"Already have an account?"} <button type="button" onClick={()=>setMode(mode==="login"?"signup":"login")}>{mode==="login"?"Create an account":"Log in"}</button></p><Link href="/products" className="text-link">Continue shopping →</Link></form></main>;
}
