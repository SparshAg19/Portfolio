export default function About() {
  return (
    <section className="zone bio" id="about">
      <h2>About <i>me.</i>
      </h2>
      <div>
        <p>I started with a question about my home network. Which services were running, and which ones actually needed attention?</p>
        <p>The scanner taught me that a version number only tells part of the story. I ran into a similar problem with ClauseIQ. If a summary sounds convincing, how do you check it? That’s why the app keeps the original text in view.</p>
        <p>At VIT Vellore, I’m studying computer science with a focus on cybersecurity. Lately I’ve been looking at how AI systems distinguish instructions from the documents they read.</p>
        <details>
          <summary>Tools I use</summary>
          <p>Python and Nmap for network reports, React and FastAPI for web apps, and Ollama for running models locally. I also work with TypeScript, C, Wireshark and scikit-learn.</p>
        </details>
        <details>
          <summary>Education &amp; training</summary>
          <p>B.Tech in Computer Science and Engineering, VIT Vellore. My coursework and training include Cisco networking and security fundamentals, machine learning and hands-on labs on TryHackMe.</p>
        </details>
        <details>
          <summary>How I got here</summary>
          <p>2024 — Started studying network traffic at home.<br />2025 — Built the scanner and worked with a team on Agro AI.<br />2026 — Exploring prompt injection defenses.</p>
        </details>
      </div>
    </section>

  );
}
