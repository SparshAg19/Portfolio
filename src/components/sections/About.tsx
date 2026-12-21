const background = [
  ["Skills", [
    ["Security", "Nmap, Wireshark, OWASP, vulnerability assessment"],
    ["AI & data", "Gemini API, scikit-learn, Pandas, NumPy"],
    ["Languages", "Python, TypeScript, JavaScript, C"],
    ["Web", "Next.js, React, HTML, CSS"]
  ]],
  ["Education & training", [
    ["VIT Vellore", "B.Tech in Computer Science & Engineering"],
    ["TryHackMe", "Security training (in progress)"],
    ["Google", "AI Fundamentals"],
    ["Cisco Networking Academy", "Introduction to Cybersecurity and Python Programming Essentials"],
    ["DeepLearning.AI", "Machine Learning Foundations"]
  ]],
  ["Timeline", [
    ["2026", "Prototyping filters to protect AI applications from prompt injection."],
    ["2025", "Built a network vulnerability scanner and worked with a team on Agro AI."],
    ["2024", "Started studying packet traffic and network security in a home lab."]
  ]]
] as const;

export default function About() {
  return (
    <section id="about">
      <h2>About me</h2>
      <div>
        <p>My first security project started with a question about my home network. Which services were running, and which ones needed attention?</p>
        <p>That question led me to build a scanner. I’m now exploring a similar problem in AI applications, where a model has to distinguish instructions from the documents it reads.</p>
        {background.map(([title, rows]) => (
          <details key={title}>
            <summary>{title}</summary>
            <dl>{rows.map(([label,value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}</dl>
          </details>
        ))}
      </div>
    </section>
  );
}
