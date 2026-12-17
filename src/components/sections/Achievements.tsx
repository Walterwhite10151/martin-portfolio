"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Maximize2, X, Medal } from "lucide-react";
import { Reveal, SectionHeading, Tag } from "@/components/ui/ui";
import { achievements, Img } from "@/data/site";
type Open=(i:Img)=>void;
function Shot({img,onOpen,max="max-h-[28rem]",box=""}:{img:Img;onOpen:Open;max?:string;box?:string}){
  return <figure className={`flex min-w-0 flex-col gap-2 ${box?"flex-1":""}`}><button type="button" onClick={()=>onOpen(img)} aria-label={`Enlarge: ${img.alt}`}
    className={`group/img relative flex items-center justify-center overflow-hidden rounded-xl border border-line bg-bg p-1.5 transition hover:border-ac ${box}`}>
    <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(min-width:1024px) 540px,100vw" className={`h-auto w-auto max-w-full rounded-lg object-contain transition duration-500 group-hover/img:scale-[1.02] ${max}`}/>
    <span className="absolute right-3 top-3 rounded-full bg-bg/80 p-1.5 text-mute opacity-100 transition group-hover/img:text-ac sm:opacity-0 sm:group-hover/img:opacity-100"><Maximize2 size={14}/></span></button>
    {img.caption&&<figcaption className="text-center font-mono text-[11px] text-mute">{img.caption}</figcaption>}</figure>;
}
function Lightbox({img,onClose}:{img:Img|null;onClose:()=>void}){
  useEffect(()=>{if(!img)return;const k=(e:KeyboardEvent)=>e.key==="Escape"&&onClose();window.addEventListener("keydown",k);const o=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{window.removeEventListener("keydown",k);document.body.style.overflow=o};},[img,onClose]);
  if(!img)return null;
  return <div role="dialog" aria-modal="true" aria-label={img.alt} onClick={onClose} className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4">
    <button autoFocus aria-label="Close" onClick={onClose} className="absolute right-4 top-4 rounded-full border border-line bg-bg/80 p-2.5 text-fg hover:text-ac"><X size={18}/></button>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={img.src} alt={img.alt} onClick={e=>e.stopPropagation()} className="max-h-[90vh] max-w-full rounded-lg object-contain"/></div>;
}
export default function Achievements(){
  const [open,setOpen]=useState<Img|null>(null);
  const hero=achievements[0], rest=achievements.slice(1);
  const meta=(a:typeof hero)=><div className="mt-3 flex flex-wrap gap-2">{a.project&&<Link href={`/projects/${a.project.slug}`} className="rounded-full border border-ac/40 px-2.5 py-0.5 font-mono text-[11px] text-ac hover:bg-ac/10">Project: {a.project.name} →</Link>}{a.role&&<Tag tone="hw">{a.role}</Tag>}{a.date&&<Tag>{a.date}</Tag>}</div>;
  return <section id="achievements" className="bg-bg2 py-24"><div className="mx-auto max-w-6xl px-5"><SectionHeading eyebrow="02 — Achievements & Recognition" title="Achievements & Recognition."/>
   <Reveal><article className="rounded-2xl border border-hw/40 bg-card p-6 transition hover:border-hw sm:p-8">
     <div className="mb-6 max-w-2xl"><p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-hw"><Medal size={16}/>{hero.kicker} — {hero.org}</p>
      <h3 className="mt-2 font-head text-3xl font-medium sm:text-4xl">{hero.kicker} — {hero.title}</h3><p className="mt-3 text-mute">{hero.text}</p>{meta(hero)}</div>
     <div className="grid items-start gap-5 md:grid-cols-[1.05fr_1fr]">{hero.images.map(i=><Shot key={i.src} img={i} onOpen={setOpen} max="max-h-[30rem]"/>)}</div></article></Reveal>
   <div className="mt-6 grid gap-6 md:grid-cols-2">{rest.map((a,i)=><Reveal key={a.id} delay={i*.06} className={`flex ${a.images.length>1?"md:col-span-2":""}`}>
     <article className="flex w-full flex-col rounded-2xl border border-line bg-card p-6 transition hover:-translate-y-1 hover:border-ac/60">
      <p className="font-mono text-xs uppercase tracking-widest text-hw">{a.kicker} · {a.org}</p><h3 className="mt-2 font-head text-2xl font-medium">{a.title}</h3><p className="mt-2 text-sm text-mute">{a.text}</p>{meta(a)}
      <div className={`mt-5 flex-1 ${a.images.length>1?"grid items-start gap-5 md:grid-cols-2":"flex flex-col"}`}>{a.images.map(im=><Shot key={im.src} img={im} onOpen={setOpen} max={a.images.length>1?"max-h-[26rem]":"max-h-[24rem]"} box={a.images.length>1?"":"min-h-[26rem]"}/>)}</div></article></Reveal>)}</div></div>
   <Lightbox img={open} onClose={()=>setOpen(null)}/></section>;
}
