"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Download } from "lucide-react";
import { Btn, SocialLinks } from "@/components/ui/ui";
import { site } from "@/data/site";
const roles=["AI/ML Development","Edge AI Engineering","Full-Stack Development","Intelligent Systems"];
export default function Hero(){
  const [i,setI]=useState(0),[n,setN]=useState(0),[del,setDel]=useState(false);
  useEffect(()=>{const w=roles[i];const t=setTimeout(()=>{
    if(!del&&n<w.length)setN(n+1);else if(!del)setDel(true);else if(n>0)setN(n-1);else{setDel(false);setI((i+1)%roles.length)}},del?30:(n===w.length?1400:70));return()=>clearTimeout(t)},[n,del,i]);
  const hl=["National Winner — AI for All","Selected Industry Exhibitor — Qualcomm Booth, India AI Impact Summit 2026","Top 50 — Arduino Physical AI Challenge 2026"];
  return <section id="home" className="relative flex min-h-screen items-center pt-16"><div className="grid-bg absolute inset-0 opacity-[.05] [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden/>
   <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.15fr_.85fr]"><motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
    <p className="mb-5 font-mono text-sm text-ac2">AI/ML Developer | Edge AI Engineer | Full-Stack Developer</p>
    <h1 className="font-head text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-6xl">Engineering Intelligence.<br/><span className="text-ac">Building Impact.</span></h1>
    <p className="mt-3 font-head text-lg tracking-widest text-mute">MARTIN PATEL</p>
    <p className="mt-6 h-6 font-mono text-sm text-ac2" aria-live="off">{roles[i].slice(0,n)}<span className="animate-pulse">|</span></p>
    <p className="mt-4 max-w-xl text-mute">I'm passionate about building intelligent systems and scalable software solutions through artificial intelligence, machine learning and engineering.</p>
    <ul className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">{hl.map(h=><li key={h} className="flex gap-2 rounded-xl border border-line bg-card/60 p-3 text-xs text-mute"><Award size={14} className="mt-0.5 shrink-0 text-ac2"/>{h}</li>)}</ul>
    <div className="mt-8 flex flex-wrap gap-3"><Btn href="#projects">Explore My Projects</Btn><Btn href={site.resume} variant="ghost"><Download size={15}/>Download Resume</Btn><Btn href="#contact" variant="ghost">Contact Me</Btn></div>
    <div className="mt-8"><SocialLinks/></div></motion.div>
    <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.15}} className="mx-auto w-full max-w-md lg:max-w-none">
     <div className="rounded-3xl border border-line bg-card p-2.5"><Image src="/images/profile/summit-photo.jpg" alt="Martin Patel at the India AI Impact Summit 2026, standing in front of international flags" width={1456} height={1359} priority sizes="(min-width:1024px) 460px,90vw" className="h-auto w-full rounded-2xl"/></div>
     <p className="mt-3 text-center font-mono text-[11px] text-mute">India AI Impact Summit 2026</p></motion.div></div></section>;
}
