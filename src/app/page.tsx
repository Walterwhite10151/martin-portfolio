import Navbar from "@/components/layout/Navbar"; import Footer from "@/components/layout/Footer"; import BackToTop from "@/components/ui/BackToTop";
import Hero from "@/components/sections/Hero"; import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import { About, Skills, Research, Education, Experience, Contact } from "@/components/sections/Sections";
export default function Home(){return <><Navbar/><main><Hero/><About/><Achievements/><Skills/><Projects/><Experience/><Research/><Education/><Contact/></main><Footer/><BackToTop/></>;}
