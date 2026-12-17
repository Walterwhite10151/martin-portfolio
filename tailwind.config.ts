import type { Config } from "tailwindcss";
export default { content:["./src/**/*.{ts,tsx}"], theme:{extend:{
 colors:{bg:"var(--bg)",bg2:"var(--bg2)",card:"var(--card)",fg:"var(--fg)",mute:"var(--mute)",line:"var(--line)",ac:"var(--ac)",ac2:"var(--ac2)",hw:"var(--hw)"},
 fontFamily:{sans:["var(--font-inter)","system-ui","sans-serif"],head:["var(--font-grotesk)","system-ui","sans-serif"]}}},plugins:[]} satisfies Config;
