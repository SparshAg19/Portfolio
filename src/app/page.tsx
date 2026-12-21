import Resume from "@/components/Resume";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import ThemeToggle from "@/components/ui/ThemeToggle";
import QuickFind from "@/components/QuickFind";
import Arcade from "@/components/Arcade";

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <header id="top">
        <a className="logo" href="#top" aria-label="Sparsh Agarwal home">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M14 0h4v10l7-7 4 4-7 7h10v4H22l7 7-4 4-7-7v10h-4V22l-7 7-4-4 7-7H0v-4h10L3 7l4-4 7 7z" />
          </svg>
          <span>Sparsh Agarwal</span>
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact ↗</a>
        </nav>
        <div className="controls">
          <button className="find" aria-label="Search portfolio" data-open="finder">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="10" r="7" />
              <path d="M15 15l7 7" />
            </svg>
            <span>Ctrl K</span>
          </button>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <Hero />
        <Projects />
        <About />
        <section className="zone contact" id="contact">
          <h2>Get in <i>touch<span className="accent">.</span>
          </i>
          </h2>
          <p>For internship opportunities, research or questions about a project, email me.</p>
          <div className="mail">
            <a className="textlink email" id="email" href="mailto:sparsh.agarwal2025@vitstudent.ac.in">sparsh.agarwal2025@vitstudent.ac.in</a>
            <button id="copy" className="find" aria-live="polite"><span>Copy</span></button>
          </div>
          <div className="social">
            <Resume />
            <a href="https://github.com/SparshAg19" target="_blank" rel="noopener">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/sparsh-agarwal19" target="_blank" rel="noopener">LinkedIn ↗</a>
          </div>
        </section>

      </main>
      <footer><span>© {new Date().getFullYear()} Sparsh Agarwal</span><a href="#top">Back to top ↑</a></footer>
      <Arcade />
      <QuickFind />
    </>
  );
}
