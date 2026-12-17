"use client";
import { useEffect, useRef, useState } from "react";
import { Brain, ShieldCheck, Cpu, Trophy, Mail, Send, Briefcase, Copy, Github, Linkedin } from "lucide-react";
import { Reveal, SectionHeading, Tag, SocialLinks } from "@/components/ui/ui";
import { skillDomains, experience, leadership, research, site } from "@/data/site";
const Card=({children,className=""}:{children:React.ReactNode;className?:string})=><div className={`rounded-2xl border border-line bg-card p-6 transition hover:border-ac/50 ${className}`}>{children}</div>;
export function About(){
  const info=[["University","Adani University"],["Degree","B.Tech — Information and Communication Technology"],["CGPA","7.98/10"],["Period","August 2024 – Present"],["Location","Ahmedabad, Gujarat, India"]];
  return <section id="about" className="mx-auto max-w-6xl px-5 py-24"><SectionHeading eyebrow="01 — About" title="Beyond Code, Into Innovation."/>
   <div className="grid gap-10 lg:grid-cols-5"><Reveal className="space-y-4 text-mute lg:col-span-3">
    <p>I'm an undergraduate pursuing a Bachelor of Technology in Information and Communication Technology at Adani University, Ahmedabad.</p>
    <p>My interests lie in developing intelligent, scalable and practical technology solutions, particularly in Artificial Intelligence, Machine Learning, Edge Computing and Full-Stack Development.</p>
    <p>Through academic projects, technical competitions and collaborative development, I've explored applications ranging from real-time fall detection and predictive maintenance to intelligent cybersecurity and satellite-based environmental monitoring.</p>
    <p>I enjoy working across the complete development lifecycle, from understanding a problem and designing an architecture to implementation, experimentation and deployment.</p></Reveal>
    <Reveal className="lg:col-span-2"><Card><p className="mb-4 font-mono text-xs uppercase tracking-widest text-ac2">Education</p><dl className="space-y-3 text-sm">{info.map(([k,v])=><div key={k} className="flex justify-between gap-4 border-b border-line pb-2 last:border-0"><dt className="text-mute">{k}</dt><dd className="text-right">{v}</dd></div>)}</dl></Card></Reveal></div></section>;
}
const pad=(n:number)=>String(n).padStart(2,"0");
export function Skills(){
  const total=skillDomains.reduce((n,d)=>n+d.skills.length,0);
  return <section id="skills" className="bg-bg2 py-24"><div className="mx-auto max-w-6xl px-5"><SectionHeading eyebrow="03 — Technical Toolkit" title="Technical toolkit." sub={`${total} SKILLS ACROSS ${pad(skillDomains.length)} DOMAINS.`}/>
   <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{skillDomains.map((d,i)=><Reveal key={d.title} delay={i*.05}><Card className="h-full"><div className="mb-4 flex items-baseline justify-between gap-3"><h3 className="font-head text-lg leading-snug">{d.title}</h3><span className="shrink-0 font-mono text-xs text-ac2">{pad(d.skills.length)} SKILLS</span></div><div className="flex flex-wrap gap-2">{d.skills.map(x=><Tag key={x}>{x}</Tag>)}</div></Card></Reveal>)}</div></div></section>;
}
const RI=[Brain,ShieldCheck,Cpu];
export function Research(){
  return <section id="research" className="mx-auto max-w-6xl px-5 py-24"><SectionHeading eyebrow="06 — Research Interests" title="Areas I'm Exploring."/>
   <div className="grid gap-5 md:grid-cols-3">{research.map((r,i)=>{const I=RI[i];return <Reveal key={r.t} delay={i*.08}><Card className="h-full"><I className="mb-4 text-ac2" size={26}/><h3 className="mb-2 font-head text-lg leading-snug">{r.t}</h3><p className="text-sm text-mute">{r.d}</p></Card></Reveal>})}</div></section>;
}
export function Experience(){
  return <section id="experience" className="mx-auto max-w-6xl px-5 py-24"><SectionHeading eyebrow="05 — Experience & Leadership" title="Experience & Collaboration."/>
   <div className="grid gap-10 lg:grid-cols-2"><div>{experience.map(e=><Reveal key={e.role}><Card><Briefcase className="mb-3 text-ac2" size={20}/><h3 className="font-head text-xl">{e.role}</h3><p className="text-sm text-mute">{e.org} · {e.when}</p>
     <p className="mt-3 text-sm text-mute">Worked with the AI team on data processing, AI prompting and quality assurance activities.</p><ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-mute">{e.pts.map(p=><li key={p}>{p}</li>)}</ul></Card></Reveal>)}</div>
    <ol className="relative space-y-6 border-l border-line pl-6">{leadership.map((l,i)=><Reveal key={l.role} delay={i*.06}><li className="relative"><span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-ac"/><p className="font-mono text-xs text-ac2">{l.when}</p><h3 className="font-head text-lg">{l.role}</h3><p className="text-sm text-mute">{l.text}</p></li></Reveal>)}</ol></div></section>;
}
export function Education(){
  return <section id="education" className="mx-auto max-w-6xl px-5 pb-24"><SectionHeading eyebrow="07 — Education" title="Education."/>
   <Reveal><Card><p className="font-mono text-xs text-ac2">August 2024 – Present</p><h3 className="mt-1 font-head text-xl">Bachelor of Technology (B.Tech) — Information and Communication Technology</h3><p className="mt-1 text-sm text-mute">Adani University, Ahmedabad, Gujarat · CGPA 7.98 / 10.00</p></Card></Reveal></section>;
}
const EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export function Contact(){
  const [m,setM]=useState({name:"",email:"",msg:""});
  const [err,setErr]=useState<Record<string,string>>({});
  const [status,setStatus]=useState<{ok:boolean;text:string}|null>(null);
  const validate=()=>{const e:Record<string,string>={};
    if(!m.name.trim())e.name="Please enter your name.";
    if(!m.email.trim())e.email="Please enter your email address.";else if(!EMAIL_RE.test(m.email.trim()))e.email="Please enter a valid email address.";
    if(!m.msg.trim())e.msg="Please enter a message.";
    setErr(e);return Object.keys(e).length===0;};
  const compose=()=>{const name=m.name.trim(),email=m.email.trim(),message=m.msg.trim();
    const subject=`Portfolio Enquiry from ${name}`;
    const body=`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n`;
    return {subject,body,url:`mailto:${site.uniEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`};};
  const buildUrls=()=>{const {subject,body}=compose();const to=site.uniEmail,su=encodeURIComponent(subject),bd=encodeURIComponent(body);
    return {
      mailto:`mailto:${to}?subject=${su}&body=${bd}`,
      gmail:`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${su}&body=${bd}`,
      outlook:`https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(to)}&subject=${su}&body=${bd}`};};
  const timer=useRef<ReturnType<typeof setTimeout>>();
  useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
  // Default mail app. If the browser/OS has no mail handler nothing happens, so detect that and say so.
  const send=(ev:React.FormEvent)=>{ev.preventDefault();setStatus(null);if(!validate())return;
    const {mailto}=buildUrls();
    if(mailto.length>1900){setStatus({ok:false,text:"Your message is too long for an email link. Use Open in Gmail, Open in Outlook or Copy Message instead."});return;}
    let left=false;const mark=()=>{left=true;};
    window.addEventListener("blur",mark,{once:true});document.addEventListener("visibilitychange",mark,{once:true});
    const a=document.createElement("a");a.href=mailto;document.body.appendChild(a);a.click();document.body.removeChild(a);
    setStatus({ok:true,text:"Trying to open your default email app… Nothing has been sent yet — press Send in your email app."});
    timer.current=setTimeout(()=>{window.removeEventListener("blur",mark);document.removeEventListener("visibilitychange",mark);
      if(!left)setStatus({ok:false,text:"No email app seems to have opened on this device. Use Open in Gmail, Open in Outlook or Copy Message below."});
      else setStatus({ok:true,text:"Your email app opened with the message pre-filled. Nothing has been sent yet — press Send there."});},1800);};
  const web=(k:"gmail"|"outlook")=>{setStatus(null);if(!validate())return;
    const w=window.open(buildUrls()[k],"_blank","noopener,noreferrer");
    setStatus(w?{ok:true,text:`${k==="gmail"?"Gmail":"Outlook"} compose opened in a new tab with the message pre-filled. Nothing has been sent yet — press Send there (you may need to sign in).`}:{ok:false,text:"Your browser blocked the new tab. Allow pop-ups for this site, or use Copy Message."});};
  const copy=async()=>{setStatus(null);if(!validate())return;
    const {subject,body}=compose();const text=`To: ${site.uniEmail}\nSubject: ${subject}\n\n${body}`;
    try{await navigator.clipboard.writeText(text);}catch{
      const t=document.createElement("textarea");t.value=text;t.style.position="fixed";t.style.opacity="0";document.body.appendChild(t);t.select();
      const ok=document.execCommand("copy");document.body.removeChild(t);if(!ok){setStatus({ok:false,text:"Couldn't copy automatically. Please select and copy your message manually."});return;}}
    setStatus({ok:true,text:`Message copied. Paste it into an email to ${site.uniEmail} and send it from your email app.`});};
  const inp="w-full rounded-lg border bg-bg px-4 py-3 text-sm outline-none focus:border-ac";
  const field=(k:"name"|"email"|"msg")=>({value:m[k],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>setM({...m,[k]:e.target.value}),"aria-invalid":!!err[k],"aria-describedby":err[k]?`err-${k}`:undefined,className:`${inp} mt-1 ${err[k]?"border-red-400":"border-line"}`});
  const E=({k}:{k:string})=>err[k]?<span id={`err-${k}`} role="alert" className="mt-1 block text-xs text-red-400">{err[k]}</span>:null;
  const rows=[
   {i:Mail,l:"Personal email",t:site.email,h:`mailto:${site.email}`},
   {i:Mail,l:"University email (Outlook)",t:site.uniEmail,h:`mailto:${site.uniEmail}`},
   {i:Linkedin,l:"LinkedIn",t:site.linkedin.replace("https://www.",""),h:site.linkedin,ext:true},
   {i:Github,l:"GitHub",t:site.github.replace("https://",""),h:site.github,ext:true}];
  return <section id="contact" className="bg-bg2 py-24"><div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2"><div>
   <SectionHeading eyebrow="08 — Contact" title="Have an idea? Let's build something meaningful." sub="I'm always interested in exploring innovative technologies, collaborating on engineering projects and connecting with people working on impactful solutions."/>
   <ul className="space-y-4 text-sm">{rows.map(({i:I,l,t,h,ext})=><li key={l}><a className="group flex items-start gap-3 hover:text-ac" href={h} {...(ext?{target:"_blank",rel:"noopener noreferrer"}:{})}><I size={18} className="mt-0.5 shrink-0"/><span><span className="block font-mono text-[11px] uppercase tracking-widest text-mute">{l}</span><span className="break-all">{t}</span></span></a></li>)}</ul></div>
   <form onSubmit={send} noValidate className="space-y-4 self-start rounded-2xl border border-line bg-card p-6">
    <label className="block text-sm">Name<input {...field("name")} autoComplete="name"/><E k="name"/></label>
    <label className="block text-sm">Email<input type="email" {...field("email")} autoComplete="email"/><E k="email"/></label>
    <label className="block text-sm">Message<textarea rows={4} {...field("msg") as any}/><E k="msg"/></label>
    <div className="flex flex-wrap gap-3"><button type="submit" className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg active:scale-95"><Send size={14}/>Send via email app</button>
     <button type="button" onClick={()=>web("gmail")} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm hover:border-ac hover:text-ac active:scale-95"><Mail size={14}/>Open in Gmail</button>
     <button type="button" onClick={()=>web("outlook")} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm hover:border-ac hover:text-ac active:scale-95"><Mail size={14}/>Open in Outlook</button>
     <button type="button" onClick={copy} className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm hover:border-ac hover:text-ac active:scale-95"><Copy size={14}/>Copy Message</button></div>
    <p className="text-xs text-mute">Pick how you want to send: your default email app, Gmail or Outlook in the browser, or copy the message. Nothing is sent until you press Send in the email service.</p>
    {status&&<p role="status" aria-live="polite" className={`rounded-lg border p-3 text-xs ${status.ok?"border-ac2/40 text-ac2":"border-red-400/40 text-red-400"}`}>{status.text}</p>}</form></div></section>;
}
