"use client";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
export default function BackToTop(){const [s,setS]=useState(false);
 useEffect(()=>{const f=()=>setS(window.scrollY>600);f();window.addEventListener("scroll",f,{passive:true});return()=>window.removeEventListener("scroll",f)},[]);
 return s?<button aria-label="Back to top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} className="fixed bottom-5 right-5 z-40 rounded-full border border-line bg-card p-3 text-mute hover:text-ac"><ArrowUp size={16}/></button>:null;}
