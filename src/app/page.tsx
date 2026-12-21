import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { ArrowUp, ArrowUpRight } from "lucide-react";

const email = "sparsh.agarwal2025@vitstudent.ac.in";

export default function Home() {
  return (
    <div className="wrap" id="top">
      <header>
        <a className="brand" href="#top"><span className="mark" />Sparsh Agarwal</a>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact <ArrowUpRight size={16} /></a>
          <ThemeToggle />
        </nav>
      </header>
      <main>
        <Hero />
        <Projects />
        <About />
        <section id="contact">
          <h2>Get in touch</h2>
          <p>For internships, research or a question about a project, email me.</p>
          <a className="email" href={`mailto:${email}`}>{email} <ArrowUpRight /></a>
        </section>
      </main>
      <footer>
        <span>© {new Date().getFullYear()} Sparsh Agarwal</span>
        <a href="#top">Back to top <ArrowUp size={16} /></a>
      </footer>
    </div>
  );
}
