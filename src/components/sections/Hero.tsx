import Computer from "../Computer";
export default function Hero() {
  return (

    <section className="hero">
      <div className="intro">
        <div className="kicker">Vellore, India <span aria-hidden="true">/</span> <time id="clock" suppressHydrationWarning>IST</time>
        </div>
        <h1>Sparsh{" "}<em>Agarwal<span className="accent">.</span>
        </em>
        </h1>
        <p>I study <b>computer science at VIT Vellore</b>. I build security tools and AI apps that let you check the evidence yourself.</p>
        <div className="actions">
          <a className="solid" href="#work">View work <span>↓</span>
          </a>
          <div className="social">
            <a href="https://github.com/SparshAg19" target="_blank" rel="noopener">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/sparsh-agarwal19" target="_blank" rel="noopener">LinkedIn ↗</a>
          </div>
        </div>
      </div>
      <button className="art" aria-label="Play Star Catch" data-open="arcade">
        <Computer />
        <span className="note">play a round</span>
      </button>
    </section>

  );
}
