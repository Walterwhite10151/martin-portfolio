import { MetadataRoute } from "next"; import { projects } from "@/data/projects";
const b=process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000";
export default function sitemap():MetadataRoute.Sitemap{return [{url:b},...projects.map(p=>({url:`${b}/projects/${p.slug}`}))];}
