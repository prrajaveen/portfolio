import {Menu} from "./@components/menu"
import {Hero} from "./@components/hero"
import {Skills} from "./@components/skills"
import {Projects} from "./@components/projects"
import {Contact} from "./@components/contact"

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">
        <Menu />
        <Hero />
        <Skills />
        <Projects />
        <Contact />
    </div>
  );
}
