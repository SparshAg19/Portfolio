import Guide from "@/components/Guide";
import Studio from "@/components/Studio";
import { House, FolderOpen, UserRound, Mail } from "lucide-react";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import ThemeToggle from "@/components/ui/ThemeToggle";
import QuickFind from "@/components/QuickFind";
import Arcade from "@/components/Arcade";
import Header from "@/components/Header";

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <span id="top" aria-hidden="true" />
      <Header>
        <div className="bar">
          <a className="logo" href="#top" aria-label="Sparsh Agarwal home">
            <svg viewBox="0 0 51 35" aria-hidden="true">
              <path d="M29 3H12a9 9 0 0 0 0 18h7a2 2 0 0 1 0 4H3v7h16a9 9 0 0 0 0-18h-7a2 2 0 0 1 0-4h14zM20 32 32 3h7l11 29h-8l-6.5-18L29 32z"/>
            </svg>
            <span>Sparsh Agarwal</span>
          </a>
          <nav aria-label="Main">
            <a href="#top" aria-label="Home"><House/><span>Home</span></a>
            <a href="#work" aria-label="Work"><FolderOpen/><span>Work</span></a>
            <a href="#about" aria-label="About"><UserRound/><span>About</span></a>
            <a href="#contact" aria-label="Contact"><Mail/><span>Contact</span></a>
          </nav>
          <div className="controls">
            <button data-play className="sound" aria-label="Play music" title="Music">
              <svg width="22" height="22" viewBox="0 0 22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M3 9v4"/><path d="M7 5v12"/><path d="M11 2v18"/><path d="M15 7v8"/><path d="M19 9v4"/>
              </svg>
            </button>
            <button className="find" aria-label="Search portfolio" data-open="finder">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="10" cy="10" r="7" />
                <path d="M15 15l7 7" />
              </svg>
              <span>Ctrl K</span>
            </button>
            <ThemeToggle />
          </div>
        </div>
        <div className="progress" aria-hidden="true" />
      </Header>

      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />

      </main>
      <footer><span>© {new Date().getFullYear()} Sparsh Agarwal</span><a href="https://github.com/SparshAg19/Portfolio" target="_blank" rel="noopener">Site source ↗</a><a href="#top">Back to top ↑</a></footer>
      <Guide />
      <Arcade />
      <Studio />
      <QuickFind />
    </>
  );
}
