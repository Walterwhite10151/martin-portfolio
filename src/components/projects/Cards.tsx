"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Github, Play, ExternalLink, Cpu, Monitor, FlaskConical } from "lucide-react";
import { Project } from "@/data/projects";
import { Tag } from "@/components/ui/ui";
const Btn=({href,children,primary}:{href:string;children:React.ReactNode;primary?:boolean})=><a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm transition active:scale-95 ${primary?"bg-fg text-bg hover:opacity-90":"border border-line hover:border-ac hover:text-ac"}`}>{children}</a>;

/** Desktop: lift + enlarge on hover. Touch: card is "focused" while it sits in the middle band of the viewport. */
export default function ProjectCard({p}:{p:Project}){
  const hw=p.kind==="hardware"; const ref=useRef<HTMLElement>(null); const reduce=useReducedMotion();
  const focused=useInView(ref,{margin:"-38% 0px -38% 0px"}); // only the card crossing the centre is focused
  const touch=typeof window!=="undefined"&&window.matchMedia("(hover: none)").matches;
  const on=touch&&focused&&!reduce;
  const Icon=hw?Cpu:Monitor; const accent=hw?"text-hw border-hw/50":"text-ac border-ac/50";
  return <motion.article ref={ref} data-kind={p.kind} data-slug={p.slug}
    initial={reduce?false:{opacity:0,y:24}} whileInView={reduce?undefined:{opacity:1,y:0}} viewport={{once:true,margin:"-40px"}}
    animate={on?{scale:1.02,y:-3}:undefined} whileHover={reduce||touch?undefined:{scale:1.03,y:-5}} transition={{duration:.3,ease:"easeInOut"}}
    className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-[border-color,box-shadow] duration-300 hover:z-10 hover:border-ac hover:shadow-[0_12px_40px_-12px_rgba(139,156,245,.35)] ${on?"z-10 border-ac shadow-[0_12px_40px_-12px_rgba(139,156,245,.35)]":"border-line"}`}>
    {/* Top: image + classification + status */}
    <div className="flex h-12 shrink-0 items-center justify-between gap-2 border-b border-line px-4">
      <span className={`inline-flex h-7 items-center gap-1.5 rounded-md border px-2.5 font-mono text-[11px] font-medium uppercase tracking-wide ${accent}`}><Icon size={13}/>{hw?"Hardware":"Software"} / {p.label}</span>
      <span className="inline-flex h-7 items-center rounded-md border border-line px-2.5 font-mono text-[11px] text-mute">{p.status}</span>
    </div>
    <Link href={`/projects/${p.slug}`} aria-label={`${p.name} details`} className={`relative block aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-line ${hw?"bg-black":"bg-bg2"}`}>
      {hw&&<div className="grid-bg absolute inset-0 opacity-[.06]" aria-hidden/>}
      <Image src={p.image} alt={p.alt} fill sizes="(min-width:1024px) 560px,100vw" className="object-contain transition-transform duration-500 group-hover:scale-[1.04]"/>
    </Link>
    {/* Middle */}
    <div className="flex flex-1 flex-col gap-4 p-6">
      <p className="font-mono text-[11px] text-mute">{p.category}</p>
      <h3 className="font-head text-2xl font-medium">{p.name}<span className="mt-1 block text-base font-normal text-mute">{p.title}</span></h3>
      <p className="text-sm leading-relaxed text-mute">{p.description}</p>
      {p.badges&&<div className="flex flex-wrap gap-2">{p.badges.map(b=><Tag key={b} tone={hw?"hw":"sw"}>{b}</Tag>)}</div>}
      <div className={`rounded-lg border p-3 ${hw?"border-dashed border-hw/30":"border-line"}`}>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-mute">{hw?"Components":"Technologies"}</p>
        <div className="flex flex-wrap gap-1.5">{p.stack.map(s=><Tag key={s} tone={hw?"hw":"sw"}>{s}</Tag>)}</div></div>
      {/* Bottom: actions pinned to the card's bottom edge */}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
        {p.demo&&<Btn href={p.demo} primary><ExternalLink size={14}/>Live Demo</Btn>}
        {p.video&&<Btn href={p.video} primary><Play size={14}/>Watch Demonstration</Btn>}
        {p.github&&<Btn href={p.github}><Github size={14}/>GitHub</Btn>}
        {!p.github&&!p.demo&&!p.video&&<span className="inline-flex items-center gap-1.5 rounded-full border border-hw/40 px-4 py-2 text-sm text-hw"><FlaskConical size={14}/>Research & Development</span>}
        <Link href={`/projects/${p.slug}`} className="px-3 py-2 text-sm text-mute hover:text-ac">Details →</Link></div>
    </div></motion.article>;
}
