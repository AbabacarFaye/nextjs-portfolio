import Grid from "@/components/Grid";
import Hero from "@/components/hero";
import RecentProjects from "@/components/RecentProjects";
import Approach from "@/components/Approach";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { navItems } from "@/data";
import { FaHome } from "react-icons/fa";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-black-100 flex 
    justify-center items-center flex-col overflow-hidden
     mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full ">
        <h1 className="text-white ">Bonjour, tout le monde!</h1>
      <FloatingNav navItems={navItems}/>
      <Hero />
      <Grid/>
      <RecentProjects/>
      <Approach/>
      <Footer/>
      </div>
    </main>
  ) };