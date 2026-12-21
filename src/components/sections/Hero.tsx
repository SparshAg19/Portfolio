import Deck from "../Deck";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Resume from "../Resume";

export default function Hero() {
  return (
    <section className="hero">
      <div className="intro">
        <div className="kicker">Vellore, India <span aria-hidden="true">/</span> <time id="clock" suppressHydrationWarning>IST</time></div>
        <h1>Sparsh{" "}<em>Agarwal<span>.</span></em></h1>
        <p>I study <b>cybersecurity at VIT Vellore</b>. My latest project puts tricky contract clauses and their plain-English explanations side by side.</p>
        <div className="actions">
          <Resume />
          <a className="solid" href="#work">View work <ArrowDown size={17} /></a>
        </div>
        <div className="social">
          <a href="https://github.com/SparshAg19" target="_blank" rel="noopener">GitHub <ArrowUpRight size={15} /></a>
          <a href="https://www.linkedin.com/in/sparsh-agarwal19" target="_blank" rel="noopener">LinkedIn <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <Deck />
    </section>
  );
}
