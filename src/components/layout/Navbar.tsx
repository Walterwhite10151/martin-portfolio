"use client";
import { useEffect, useState } from "react";
import { Menu, X, Download, Github, Linkedin, Mail } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { site } from "@/data/site";
const Outlook=({size=17}:{size?:number})=><svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="12" cy="12" r="3.6"/></svg>;
const socials=[{n:"GitHub",h:site.github,I:Github,ext:true},{n:"LinkedIn",h:site.linkedin,I:Linkedin,ext:true},{n:"Email (Gmail)",h:`mailto:${site.email}`,I:Mail},{n:"University email (Outlook)",h:`mailto:${site.uniEmail}`,I:Outlook}];
const SocialIcons=({cls=""}:{cls?:string})=><div className={`items-center gap-1 ${cls}`}>{socials.map(({n,h,I,ext})=><a key={n} href={h} aria-label={n} title={n} {...(ext?{target:"_blank",rel:"noopener noreferrer"}:{})} className="rounded-full p-2 text-mute transition hover:text-ac"><I size={17}/></a>)}</div>;
const links=["home","about","achievements","skills","projects","experience","research","education","contact"];
export default function Navbar(){
  const [open,setOpen]=useState(false); const [active,setActive]=useState("home");
  useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:"-45% 0px -50% 0px"});
    links.forEach(l=>{const el=document.getElementById(l);el&&o.observe(el)});return()=>o.disconnect();},[]);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
    <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
      <a href="/#home" className="font-head font-semibold tracking-wide">MARTIN<span className="text-ac2">.</span></a>
      <ul className="hidden items-center gap-5 text-sm xl:flex">{links.map(l=><li key={l}><a href={`/#${l}`} className={`capitalize transition ${active===l?"text-fg":"text-mute hover:text-fg"}`}>{l==="skills"?"toolkit":l}</a></li>)}</ul>
      <div className="flex items-center gap-2"><SocialIcons cls="hidden xl:flex"/><span className="mx-1 hidden h-5 w-px bg-line xl:block" aria-hidden/><ThemeToggle/>
        <a href={site.resume} download className="hidden items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm hover:border-ac sm:inline-flex"><Download size={14}/>Resume</a>
        <button className="rounded-full border border-line p-2 xl:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={16}/>:<Menu size={16}/>}</button></div>
    </nav>
    {open&&<ul className="border-t border-line bg-bg px-5 py-3 xl:hidden">{links.map(l=><li key={l}><a onClick={()=>setOpen(false)} href={`/#${l}`} className="block py-2.5 capitalize text-mute">{l==="skills"?"toolkit":l}</a></li>)}
      <li><a href={site.resume} download className="block py-2.5 text-ac">Download Resume</a></li><li className="py-2"><SocialIcons cls="flex"/></li></ul>}
  </header>;
}
