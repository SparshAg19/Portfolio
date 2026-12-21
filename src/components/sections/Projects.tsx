import { X } from "lucide-react";
import { projects } from "../data";

function Source({ url }: { url?: string }) {
  return url ? <a href={url} target="_blank" rel="noopener">Source code ↗</a> : null;
}

function Illustration({ index }: { index: number }) {
  return index === 0 ? (
    <button className="plate" data-open="work-0" aria-label="Explore ClauseIQ">
      <span className="paper">
        <i>Agreement</i>
        <s />
        <s style={{ width: "80%" }} />
        <mark>Renews automatically every 12 months.</mark>
        <s />
        <s style={{ width: "60%" }} />
      </span>
      <span className="annotation">
        <b>↳ Renewal</b>The agreement continues for another year.</span>
      <span className="tiny">Illustrative example</span>
    </button>
  ) : (
    <button className="plate radar" data-open="work-1" aria-label="Explore Network Vulnerability Scanner">
      <svg viewBox="0 0 480 300" aria-hidden="true">
        <rect x="96" y="25" width="288" height="250" rx="14" fill="#102443" />
        <g stroke="#6184ad" strokeWidth=".8" fill="none">
          <circle cx="240" cy="150" r="19" />
          <circle cx="240" cy="150" r="39" />
          <circle cx="240" cy="150" r="59" />
          <circle cx="240" cy="150" r="79" />
          <circle cx="240" cy="150" r="99" />
          <path d="M134 150H346M240 44V256M170 80L310 220M170 220L310 80" />
        </g>
        <g className="scan">
          <path d="M240 150L240 51A99 99 0 0 1 339 150Z" fill="#7ef2eb" opacity=".18" />
          <path d="M240 150H339" stroke="#7ef2eb" strokeWidth="2" />
        </g>
        <g fill="#7ef2eb">
          <circle cx="284" cy="116" r="5" />
          <circle cx="201" cy="197" r="4" />
          <circle cx="257" cy="212" r="3" />
          <circle cx="217" cy="87" r="3" />
        </g>
        <circle cx="182" cy="130" r="5" fill="#ff794f" />
        <circle cx="182" cy="130" r="11" stroke="#ff794f" fill="none" />
        <path stroke="#17362b" fill="#f8f6ed" strokeWidth="1.5" d="M33 84H155V117H33ZM326 184H448V217H326Z" />
        <path stroke="#17362b" d="M155 101L178 126M326 200L308 187" />
        <g fontFamily="monospace" fontSize="11" fill="#172d26">
          <text x="46" y="105">Review match</text>
          <text x="339" y="205">HTML + JSON</text>
        </g>
      </svg>
      <span className="tiny">Concept illustration</span>
    </button>
  );
}

export default function Projects() {
  return (
    <section className="zone" id="work" tabIndex={-1}>
      <div className="line">
        <h2>Selected <i>work</i><sup className="count" id="total" aria-live="polite">({String(projects.length).padStart(2, "0")})</sup></h2>
        <div className="filters" role="group" aria-label="Project filter">
          {["All", "Security", "Applied AI", "Backend"].map(type => (
            <button key={type} aria-pressed={type === "All"} data-filter={type}>{type}</button>
          ))}
        </div>
      </div>
      {projects.slice(0, 2).map((p, i) => (
        <div className={i === 1 ? "project feature reverse" : "project feature"} key={p.name} data-field={p.field} data-project={i}>
          <Illustration index={i} />
          <div className="copy">
            <div className="eyebrow">0{i + 1} / {p.field}</div>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <div className="stack">{p.stack}</div>
            <div className="links">
              <button data-open={`work-${i}`}>Project notes ↗</button>
              <Source url={p.repo} />
            </div>
          </div>
        </div>
      ))}
      <div className="more">
        {projects.slice(2).map((p, i) => (
          <button className="project row" key={p.name} data-project={i + 2} data-field={p.field} data-open={`work-${i + 2}`}>
            <span className="tiny">0{i + 3}</span><strong>{p.name}</strong>
            <span className="eyebrow">{p.field}</span><span>↗</span>
          </button>
        ))}
      </div>
      {projects.map((p, i) => (
        <dialog key={p.name} id={`work-${i}`} aria-labelledby={`title-${i}`}>
          <article className="inside">
            <div className="line">
              <span className="tiny">{p.field} / 0{i + 1}</span>
              <button className="icon" data-close aria-label="Close project"><X size={18} /></button>
            </div>
            <h3 id={`title-${i}`}>{p.name}</h3>
            <p>{p.text}</p><p>{p.detail}</p><p><b>What to check</b><br />{p.limit}</p>
            <div className="stack">{p.stack}</div>
            <div className="links"><Source url={p.repo} /><button data-next={i}>Next project →</button></div>
          </article>
        </dialog>
      ))}
    </section>
  );
}
