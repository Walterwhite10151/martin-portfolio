import Image from "next/image"; import Link from "next/link"; import { notFound } from "next/navigation";
import { ArrowLeft, Github, Play, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects"; import { Tag } from "@/components/ui/ui"; import Navbar from "@/components/layout/Navbar"; import Footer from "@/components/layout/Footer";
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export function generateMetadata({params}:{params:{slug:string}}){const p=projects.find(x=>x.slug===params.slug);return p?{title:`${p.name} — Martin Patel`,description:p.description}:{};}
export default function Page({params}:{params:{slug:string}}){
 const p=projects.find(x=>x.slug===params.slug); if(!p)notFound(); const hw=p.kind==="hardware";
 const b="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm hover:border-ac hover:text-ac";
 return <><Navbar/><main className="mx-auto max-w-4xl px-5 pb-24 pt-28">
  <Link href="/#projects" className="mb-8 inline-flex items-center gap-2 text-sm text-mute hover:text-ac"><ArrowLeft size={14}/>All projects</Link>
  <p className={`font-mono text-xs ${hw?"text-hw":"text-ac"}`}>{p.category} · {p.status}</p>
  <h1 className="mt-2 font-head text-4xl font-medium">{p.name}</h1><p className="mt-1 text-lg text-mute">{p.title}</p>
  {p.badges&&<div className="mt-4 flex flex-wrap gap-2">{p.badges.map(x=><Tag key={x} tone={hw?"hw":"sw"}>{x}</Tag>)}</div>}
  <div className={`relative mt-8 overflow-hidden rounded-2xl border border-line ${hw?"aspect-[4/3] bg-black sm:aspect-[16/10]":"aspect-[16/9]"}`}><Image src={p.image} alt={p.alt} fill priority sizes="900px" className={hw?"object-contain":"object-cover object-top"}/></div>
  <p className="mt-8 text-mute">{p.description}</p>
  <h2 className="mt-8 font-head text-xl">{hw?"Documented contributions":"Key features & work"}</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-mute">{p.work.map(w=><li key={w}>{w}</li>)}</ul>
  {p.note&&<p className="mt-6 rounded-xl border border-line bg-card p-4 text-sm text-mute">{p.note}</p>}
  <h2 className="mt-8 font-head text-xl">{hw?"Hardware & technologies":"Technology"}</h2><div className="mt-3 flex flex-wrap gap-2">{p.stack.map(s=><Tag key={s} tone={hw?"hw":"sw"}>{s}</Tag>)}</div>
  <div className="mt-10 flex flex-wrap gap-3">{p.demo&&<a className={b} href={p.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={15}/>Live Demo</a>}{p.github&&<a className={b} href={p.github} target="_blank" rel="noopener noreferrer"><Github size={15}/>GitHub</a>}{p.video&&<a className={b} href={p.video} target="_blank" rel="noopener noreferrer"><Play size={15}/>Watch Demonstration</a>}</div>
 </main><Footer/></>;}
