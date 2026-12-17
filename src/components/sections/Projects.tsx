"use client";
import { useState } from "react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/projects/Cards";
import { SectionHeading } from "@/components/ui/ui";
const F=[["all","All Projects"],["hardware","Hardware / Edge AI"],["software","Software / AI Applications"]] as const;
export default function Projects(){
  const [f,setF]=useState<string>("all");
  const list=projects.filter(p=>f==="all"||p.kind===f);
  return <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
    <SectionHeading eyebrow="04 — Projects" title="Physical systems and digital products." sub="Embedded and Edge AI prototypes alongside full-stack and AI applications."/>
    <div role="tablist" className="mb-10 flex flex-wrap gap-2">{F.map(([k,l])=><button key={k} role="tab" aria-selected={f===k} onClick={()=>setF(k)} className={`rounded-full border px-4 py-2 text-sm transition ${f===k?"border-ac bg-ac/10 text-ac":"border-line text-mute hover:text-fg"}`}>{l}</button>)}</div>
    {/* auto-rows-fr => every row is as tall as the tallest card, so all cards match */}
    <div key={f} className="grid auto-rows-fr grid-cols-1 gap-8 lg:grid-cols-2">{list.map(p=><ProjectCard key={p.slug} p={p}/>)}</div>
  </section>;
}
