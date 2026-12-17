"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";
export function Reveal({children,delay=0,className=""}:{children:React.ReactNode;delay?:number;className?:string}){
  return <motion.div className={className} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}} transition={{duration:.5,delay}}>{children}</motion.div>;
}
export function SectionHeading({eyebrow,title,sub}:{eyebrow:string;title:string;sub?:string}){
  return <Reveal className="mb-10 max-w-2xl"><p className="mb-2 font-mono text-xs uppercase tracking-widest text-ac2">{eyebrow}</p>
  <h2 className="font-head text-3xl font-medium sm:text-4xl">{title}</h2>{sub&&<p className="mt-3 text-mute">{sub}</p>}</Reveal>;
}
export function Btn({href,children,variant="solid",external}:{href:string;children:React.ReactNode;variant?:"solid"|"ghost";external?:boolean}){
  const c=variant==="solid"?"bg-fg text-bg hover:opacity-90":"border border-line text-fg hover:border-ac hover:text-ac";
  return <a href={href} {...(external?{target:"_blank",rel:"noopener noreferrer"}:{})} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition active:scale-95 ${c}`}>{children}</a>;
}
export function SocialLinks(){
  const l=[{h:site.github,i:Github,n:"GitHub"},{h:site.linkedin,i:Linkedin,n:"LinkedIn"},{h:`mailto:${site.email}`,i:Mail,n:"Email"}].filter(x=>x.h);
  return <div className="flex gap-3">{l.map(({h,i:I,n})=><a key={n} href={h} aria-label={n} target={n==="Email"?undefined:"_blank"} rel="noopener noreferrer" className="rounded-full border border-line p-2.5 text-mute transition hover:border-ac hover:text-ac"><I size={18}/></a>)}</div>;
}
export function Tag({children,tone="mute"}:{children:React.ReactNode;tone?:"mute"|"hw"|"sw"}){
  const c=tone==="hw"?"border-hw/40 text-hw":tone==="sw"?"border-ac/40 text-ac":"border-line text-mute";
  return <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${c}`}>{children}</span>;
}
