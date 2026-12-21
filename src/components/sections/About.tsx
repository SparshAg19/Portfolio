import { ArrowUpRight, Gamepad2 } from "lucide-react";
import Computer from "../Computer";

export default function About() {
  return (
    <section className="zone bio" id="about">
      <div className="story">
        <h2>About me<span className="accent">.</span></h2>
        <p>I’m Sparsh, a computer science student in Vellore. My favourite part of a project is deciding what someone should see first when they open it.</p>
        <p>With my network scanner, that meant putting the most important findings at the top. With ClauseIQ, it meant keeping the original contract right beside the explanation. Here, it meant giving you a record to play.</p>
        <dl>
          <div><dt>Studying</dt><dd>Computer Science &amp; Engineering<br/>Cybersecurity · VIT Vellore, 2025–29</dd></div>
          <div><dt>Building with</dt><dd>Python, FastAPI, React and Ollama</dd></div>
          <div><dt>Learning</dt><dd>Network security through TryHackMe labs</dd></div>
        </dl>
        <div className="links reading">
          <a href="https://github.com/SparshAg19/Whitehat" target="_blank" rel="noopener">My WhiteHats note <ArrowUpRight size={16}/></a>
          <a href="https://github.com/SparshAg19/SparshAg19" target="_blank" rel="noopener">GitHub bio <ArrowUpRight size={16}/></a>
        </div>
      </div>
      <button className="art" aria-label="Play Star Catch" data-open="arcade">
        <span className="tiny">Study break</span>
        <Computer />
        <span className="play-label"><Gamepad2 size={19}/> Play Star Catch</span>
      </button>
    </section>
  );
}
