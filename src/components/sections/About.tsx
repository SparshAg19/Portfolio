import Computer from "../Computer";

export default function About() {
  return (
    <section className="zone bio" id="about">
      <div>
        <h2>About <i>me.</i></h2>
        <button className="art" aria-label="Play Star Catch" data-open="arcade">
          <Computer />
          <span className="note">play a round</span>
        </button>
      </div>
      <div>
        <p>I started with a question about my home network. Which services were running, and which ones actually needed attention?</p>
        <p>The scanner taught me that a version number only tells part of the story. I ran into a similar problem with ClauseIQ. If a summary sounds convincing, how do you check it? That’s why the app keeps the original text in view.</p>
        <p>I also wrote a short note on StyleSmuggler, a security incident involving online stores, for WhiteHats.</p>
        <div className="links reading">
          <a href="https://github.com/SparshAg19/Whitehat" target="_blank" rel="noopener">Read the note ↗</a>
          <a href="https://github.com/SparshAg19/SparshAg19" target="_blank" rel="noopener">Profile README ↗</a>
        </div>
        <details>
          <summary>Tools I use</summary>
          <p>Python and Nmap for network reports, React and FastAPI for web apps, and Ollama for running models locally. I also work with TypeScript, C, Wireshark and scikit-learn.</p>
        </details>
        <details>
          <summary>Education &amp; training</summary>
          <p>B.Tech in Computer Science and Engineering (Cybersecurity), VIT Vellore, 2025–2029. My CGPA is 8.34/10. I’m also working through cybersecurity labs on TryHackMe.</p>
        </details>
      </div>
    </section>

  );
}
