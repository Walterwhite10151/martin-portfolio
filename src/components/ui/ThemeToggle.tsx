"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
export default function ThemeToggle(){
  const [t,setT]=useState("dark");
  useEffect(()=>{const s=localStorage.getItem("theme")||"dark";setT(s);document.documentElement.dataset.theme=s;},[]);
  const f=()=>{const n=t==="dark"?"light":"dark";setT(n);document.documentElement.dataset.theme=n;localStorage.setItem("theme",n);};
  return <button onClick={f} aria-label="Toggle theme" className="rounded-full border border-line p-2 text-mute transition hover:text-ac">{t==="dark"?<Sun size={16}/>:<Moon size={16}/>}</button>;
}
