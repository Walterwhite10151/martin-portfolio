import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
const inter=Inter({subsets:["latin"],variable:"--font-inter"}); const grot=Space_Grotesk({subsets:["latin"],variable:"--font-grotesk"});
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000"),
 title:"Martin Patel — AI/ML Developer | Edge AI Engineer | Full-Stack Developer",
 description:"Portfolio of Martin Patel: Edge AI, TinyML, embedded systems and full-stack AI applications. National Winner, AI for All 2026.",
 openGraph:{title:"Martin Patel — Engineering Intelligence. Building Impact.",description:"AI/ML, Edge AI and full-stack projects by Martin Patel.",type:"website"}};
export default function Root({children}:{children:React.ReactNode}){
 return <html lang="en" data-theme="dark" className={`${inter.variable} ${grot.variable}`}><body className="font-sans antialiased"><MotionConfig reducedMotion="user">{children}</MotionConfig></body></html>;}
