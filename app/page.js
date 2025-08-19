import Navbar from "@/components/navbar";
import Image from "next/image";
import About from "@/app/about/page";
import Skill from "@/app/skills/page";
import Sections from "@/components/sections";
import Project from "@/app/projects/page";
import Contact from "@/app/contact/page";

export default function Home() {
  return (
   <>
    <Navbar/>
    <Sections/>
    <About/>
    <Skill/>
    <Project/>
    <Contact/>
   </>
  );
}
