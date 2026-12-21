import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Resume from "../Resume";

export default function Hero() {
  return (
    <section className="hero">
      <div className="intro">
        <div className="kicker">Vellore, India <span aria-hidden="true">/</span> <time id="clock" suppressHydrationWarning>IST</time></div>
        <h1>Sparsh{" "}<em>Agarwal.</em></h1>
        <p>I study <b>cybersecurity at VIT Vellore</b>. I build Python tools for network security and web apps that make AI results easier to check.</p>
        <div className="actions">
          <Resume />
          <a className="solid" href="#work">View work <ArrowDown size={17} /></a>
        </div>
        <div className="social">
          <a href="https://github.com/SparshAg19" target="_blank" rel="noopener">GitHub <ArrowUpRight size={15} /></a>
          <a href="https://www.linkedin.com/in/sparsh-agarwal19" target="_blank" rel="noopener">LinkedIn <ArrowUpRight size={15} /></a>
        </div>
      </div>
      <figure className="print">
        <Image src="/sparsh.jpg" width={640} height={640} unoptimized loading="eager" alt="Sparsh Agarwal by the sea" />
        <figcaption>
          <svg viewBox="0 0 90 20" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path d="M2 12q10 -16 21 0t21 0t21 0t21 0" />
          </svg>
          <span>Sparsh Agarwal</span>
        </figcaption>
      </figure>
    </section>
  );
}
